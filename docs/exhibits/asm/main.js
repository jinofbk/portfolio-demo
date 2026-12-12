// 조립 순서 보기: buttonbox.glb(몸체, 조립된 자리) + buttonbox.json(검사를 통과한 걸음). exhibit-src/asm/buttonbox.py 가 만든다.
// 걸음 i 에서: 0..i 걸음의 몸체는 보이고, i 걸음의 몸체는 강조색으로 들어오는 방향에서 미끄러져 들어온다. 앞으로 올 몸체는 흐리게.
// three.js 는 vendor/three-0.170.0 (index.html 의 importmap). 빌드 단계 없음
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const $ = (id) => document.getElementById(id);
const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const key = "buttonbox";

const view = $("view");
let renderer;
try { renderer = new THREE.WebGLRenderer({ antialias: true }); } catch (e) {
  $("loading").textContent = "이 브라우저에서는 3D 화면을 열 수 없습니다 (WebGL 꺼짐).";
  throw e;
}
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
view.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(css("--stage"));
scene.add(new THREE.HemisphereLight(0xffffff, 0x445566, 2.2));   // ponytail: 조명 세기는 색이 아니라 숫자라 변수에 안 둠
const sun = new THREE.DirectionalLight(0xffffff, 1.6);
scene.add(sun);
const camera = new THREE.PerspectiveCamera(35, 1, 1, 20000);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

const mat = (v, o = 1) => new THREE.MeshStandardMaterial({ color: css(v), flatShading: true, metalness: 0.1, roughness: 0.6,
  transparent: o < 1, opacity: o, depthWrite: o === 1 });
const M = { frame: mat("--frame"), part: mat("--part"), fastener: mat("--fastener"), glass: mat("--glass", 0.45),
  now: mat("--now"), ghost: mat("--ghost", 0.07) };

const [gltf, info] = await Promise.all([
  new GLTFLoader().loadAsync(`${key}.glb`),
  fetch(`${key}.json`).then((r) => r.json()),
]);
const root = gltf.scene;
if (info.up === "-x") root.rotation.z = -Math.PI / 2;   // 문은 검사기 좌표에서 -x 가 위
scene.add(root);
const node = {};
const I = new THREE.Matrix4();
root.traverse((o) => { if (o.isMesh) node[o.name] = o; });
const steps = info.steps;
const firstAt = {};   // 몸체 → 처음 나오는 걸음
steps.forEach((s, i) => s.bodies.forEach((b) => { if (!(b in firstAt)) firstAt[b] = i; }));
const held = {};   // 따로 조립하는 묶음(뚜껑): lift 걸음 전까지 그 몸체는 from×lift 만큼 떨어진 자리에 있다
steps.forEach((s, i) => s.lift && s.bodies.forEach((b) => (held[b] = { at: i, m: new THREE.Matrix4().makeTranslation(...s.from.map((c) => c * s.lift)) })));

// 카메라: 전체가 들어오게(따로 띄운 묶음까지), 앞 위에서 상자 안이 보이게
pose(0, 0);
root.updateMatrixWorld(true);
const box = new THREE.Box3().setFromObject(root), size = box.getSize(new THREE.Vector3()).length(), mid = box.getCenter(new THREE.Vector3());
const fitDist = (d) => (d / 2 / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2))) * 1.1;
camera.position.copy(mid).add(new THREE.Vector3(0.5, 1.1, 1).normalize().multiplyScalar(fitDist(size)));
controls.target.copy(mid);
const home = { p: camera.position.clone(), q: controls.target.clone() };
let fly = null, zoomed = false;
function flyTo(p, q) { fly = { t0: performance.now(), p0: camera.position.clone(), q0: controls.target.clone(), p, q }; }
function zoomOn(names) {   // 빼는 길은 mm 단위 움직임이라 전체 화면에선 안 보인다 → 그 몸체를 옆에서 가까이
  const b = new THREE.Box3();
  names.forEach((n) => node[n] && b.expandByObject(node[n]));
  const c = b.getCenter(new THREE.Vector3()), r = b.getSize(new THREE.Vector3()).length();
  flyTo(c.clone().add(new THREE.Vector3(1, 0.3, 0.45).normalize().multiplyScalar(fitDist(r) * 1.3)), c);
  zoomed = true;
}
sun.position.copy(mid).add(new THREE.Vector3(1, 2, 3).multiplyScalar(size));
const reach = size * 0.08;   // 부품이 들어오는 거리

$("title").textContent = info.title;
$("origin").textContent = info.origin;
$("lead").textContent = info.lead;
const slider = $("step");
slider.max = steps.length;
$("total").textContent = steps.length;

// ── 걸음 하나의 움직임: t 0→1 사이 각 몸체의 행렬 ──
const mat4 = (a) => new THREE.Matrix4().set(...a);   // cad-lab 자세는 행 우선 4x4
function moveAt(s, t) {   // 몸체 이름 → 행렬
  const out = {};
  if (s.from) {
    const k = 1 - t, d = (s.lift ?? (s.group ? 2.5 : 1) * reach) * k * k;
    const v = new THREE.Vector3(...s.from).multiplyScalar(d);
    s.bodies.forEach((b) => (out[b] = new THREE.Matrix4().makeTranslation(v.x, v.y, v.z)));
  } else if (s.axis) {   // 경첩 축으로 돌리기
    const p = new THREE.Vector3(...s.about), a = THREE.MathUtils.degToRad(s.deg) * t;
    const m = new THREE.Matrix4().makeTranslation(p.x, p.y, p.z).multiply(new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(...s.axis), a))
      .multiply(new THREE.Matrix4().makeTranslation(-p.x, -p.y, -p.z));
    s.bodies.forEach((b) => (out[b] = m));
  } else if (s.poses) {   // 빼는 길: 노브를 먼저 풀고(aside), 다리 끝 자세를 차례로 잇는다
    const legs = [I, ...s.poses.map(mat4)], n = legs.length - 1;
    const ta = Math.min(1, t * (n + 1)), tl = Math.max(0, t * (n + 1) - 1);   // 첫 1/(n+1) 은 노브 풀기, 나머지는 다리 n 개
    (s.aside || []).forEach((a) => {
      const v = new THREE.Vector3(...a.from).multiplyScalar(a.d * ta);
      a.bodies.forEach((b) => (out[b] = new THREE.Matrix4().makeTranslation(v.x, v.y, v.z)));
    });
    const k = Math.min(n - 1, Math.floor(tl)), f = Math.min(1, tl - k);
    const A = [new THREE.Vector3(), new THREE.Quaternion(), new THREE.Vector3()], B = [new THREE.Vector3(), new THREE.Quaternion(), new THREE.Vector3()];
    legs[k].decompose(...A); legs[k + 1].decompose(...B);
    const m = new THREE.Matrix4().compose(A[0].lerp(B[0], f), A[1].slerp(B[1], f), A[2]);
    s.bodies.forEach((b) => (out[b] = m));
  }
  return out;
}

let cur = 0, anim = null, playing = null;
function pose(i, t) {
  const s = steps[i], now = new Set(s.bodies), m = moveAt(s, t);
  for (const [b, o] of Object.entries(node)) {
    o.visible = true;
    o.material = now.has(b) ? M.now : firstAt[b] > i ? M.ghost : M[info.cls[b]] || M.part;
    o.matrixAutoUpdate = false;
    o.matrix.copy(held[b] && held[b].at > i ? held[b].m : I).multiply(m[b] || I);
  }
}
function go(i, animate = true) {
  cur = Math.max(0, Math.min(steps.length - 1, i));
  slider.value = cur + 1;
  $("n").textContent = cur + 1;
  $("text").textContent = steps[cur].text;
  $("prev").disabled = cur === 0;
  $("next").disabled = cur === steps.length - 1;
  const long = steps[cur].poses ? 4500 : steps[cur].group ? 1100 : 700;
  pose(cur, 0);   // 확대할 상자는 제자리에서 잰다
  if (steps[cur].poses && !steps[cur].axis) zoomOn(steps[cur].bodies);
  else if (steps[cur].axis) {   // 문을 돌리면 처음 화면 밖으로 나간다 → 다 연 자세까지 들어오게 물러선다
    pose(cur, 1);
    const b = new THREE.Box3().setFromObject(root), c = b.getCenter(new THREE.Vector3());
    pose(cur, 0);
    flyTo(c.clone().add(home.p.clone().sub(home.q).normalize().multiplyScalar(fitDist(b.getSize(new THREE.Vector3()).length()))), c);
    zoomed = true;
  }
  else if (zoomed) { flyTo(home.p.clone(), home.q.clone()); zoomed = false; }
  const wait = fly ? 900 : 0;   // 카메라가 다 온 뒤에 움직인다
  anim = animate || steps[cur].poses ? { t0: performance.now() + wait, ms: long } : null;
  pose(cur, anim ? 0 : 1);
}
function stop() { clearInterval(playing); playing = null; $("play").textContent = "▶ 자동"; $("play").setAttribute("aria-pressed", "false"); }
slider.addEventListener("input", () => { stop(); go(slider.value - 1, false); });
$("prev").onclick = () => { stop(); go(cur - 1); };
$("next").onclick = () => { stop(); go(cur + 1); };
$("again").onclick = () => go(cur);
$("last").onclick = () => { stop(); go(steps.length - 1); };
$("play").onclick = () => {
  if (playing) return stop();
  if (cur === steps.length - 1) go(0);
  $("play").textContent = "❚❚ 멈춤"; $("play").setAttribute("aria-pressed", "true");
  playing = setInterval(() => (cur < steps.length - 1 ? go(cur + 1) : stop()), 450);
};
addEventListener("keydown", (e) => {
  if (e.target.closest("input,button,a") && e.target !== slider) return;
  if (e.key === "ArrowRight") { stop(); go(cur + 1); }
  if (e.key === "ArrowLeft") { stop(); go(cur - 1); }
});

function resize() {
  const w = view.clientWidth, h = view.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(view);
resize();
renderer.setAnimationLoop(() => {
  if (fly) {
    const t = Math.min(1, (performance.now() - fly.t0) / 900), e = t * t * (3 - 2 * t);
    camera.position.lerpVectors(fly.p0, fly.p, e);
    controls.target.lerpVectors(fly.q0, fly.q, e);
    if (t === 1) fly = null;
  }
  if (anim) {
    const t = Math.max(0, Math.min(1, (performance.now() - anim.t0) / anim.ms));
    pose(cur, t);
    if (t === 1) anim = null;
  }
  controls.update();
  renderer.render(scene, camera);
});
go(0);
$("loading").hidden = true;
document.body.dataset.ready = "1";
