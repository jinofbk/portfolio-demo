// 유로트럭 버튼박스 조립:buttonbox.glb(몸체, 조립된 자리) + buttonbox.json(검사를 통과한 걸음). exhibit-src/asm/buttonbox.py 가 만든다.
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

renderer.localClippingEnabled = true;
const CLIP = [];   // 단면: 켜면 평면 하나가 들어간다. 모든 재질이 같은 배열을 본다
const mat = (v, o = 1) => new THREE.MeshStandardMaterial({ color: css(v), flatShading: true, metalness: 0.1, roughness: 0.6,
  transparent: o < 1, opacity: o, depthWrite: o === 1, clippingPlanes: CLIP });
const M = { frame: mat("--frame"), part: mat("--part"), fastener: mat("--fastener"), glass: mat("--glass", 0.45),
  now: mat("--now"), ghost: mat("--ghost", 0.07), sel: mat("--sel"),
  clash: new THREE.MeshBasicMaterial({ color: css("--clash"), depthTest: false, transparent: true, opacity: 0.95 }) };   // 겹침은 가려도 보이게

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
const P = info.problem, EXTRA = new Set([P.case, P.clash]);   // 문제 보기에서만 쓰는 몸체
const gs = steps.find((s) => s.group), caseName = steps[0].bodies[0];
node[P.clash].renderOrder = 10;
const cap = {};   // 몸체 → 잘린 면 덮개: 같은 모양의 안쪽 뒷면을 그 몸체 색보다 어둡게 칠해, 잘린 단면처럼 보이게
const capMat = new Map();
const capOf = (m) => capMat.get(m) || capMat.set(m, new THREE.MeshBasicMaterial({ color: m.color.clone().multiplyScalar(0.55),
  side: THREE.BackSide, clippingPlanes: CLIP })).get(m);
for (const [b, o] of Object.entries(node)) if (b !== P.clash) o.add((cap[b] = new THREE.Mesh(o.geometry)));
function caps() {
  for (const [b, c] of Object.entries(cap)) {
    const o = node[b];
    c.visible = CLIP.length > 0 && o.visible && o.material.opacity === 1;
    if (c.visible) c.material = capOf(o.material);
  }
}

// ── 분해도: 각 걸음의 부품을 들어온 방향 반대로, 이미 벌린 부품 중 그 방향에서 겹쳐 보이는 것 너머로 쌓는다(모양 상자로 계산) ──
const exOff = {};   // 몸체 → 다 벌렸을 때 옮길 거리
{
  const GAP = 6, zero = new THREE.Vector3();
  const bb = (b) => (node[b].geometry.computeBoundingBox(), node[b].geometry.boundingBox.clone());
  const place = (bodies, from, stack, base) => {
    const k = from.findIndex((c) => c !== 0), sg = Math.sign(from[k]);
    const lo = (B) => (sg > 0 ? B.min.getComponent(k) : -B.max.getComponent(k)), hi = (B) => (sg > 0 ? B.max.getComponent(k) : -B.min.getComponent(k));
    const facing = (A, B) => [0, 1, 2].every((j) => j === k || (A.min.getComponent(j) < B.max.getComponent(j) && B.min.getComponent(j) < A.max.getComponent(j)));
    const own = bodies.map((b) => bb(b).translate(base));
    let t = 0;
    own.forEach((A) => stack.forEach((B) => facing(A, B) && (t = Math.max(t, hi(B) - lo(A) + GAP))));
    const v = new THREE.Vector3(...from).multiplyScalar(t);
    bodies.forEach((b, i) => { exOff[b] = base.clone().add(v); stack.push(own[i].translate(v)); });
  };
  const sub = new Set(gs ? gs.bodies : []), main = [];
  for (const s of steps) {
    if (s.group || sub.has(s.bodies[0])) continue;
    if (s.from) place(s.bodies, s.from, main, zero);
    else s.bodies.forEach((b) => { exOff[b] = zero; main.push(bb(b)); });
  }
  if (gs) {   // 따로 조립하는 묶음: 받침(뚜껑)을 몸통 쪽 더미 너머로, 그 위에 묶음 부품을 쌓는다
    const baseBodies = steps.find((s) => s.kind === "start" && sub.has(s.bodies[0])).bodies;
    place(baseBodies, gs.from, main, zero);
    const base = exOff[baseBodies[0]], subStack = baseBodies.map((b) => bb(b).translate(base));
    for (const s of steps) if (!s.group && s.from && sub.has(s.bodies[0])) place(s.bodies, s.from, subStack, base);
  }
}
let probOn = false;
const ex = () => (probOn ? 0 : $("explode").value / 100);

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
  if (probOn) return poseProblem(t);
  const s = steps[i], now = new Set(s.bodies), m = moveAt(s, t), e = ex();
  for (const [b, o] of Object.entries(node)) {
    o.matrixAutoUpdate = false;
    o.visible = !EXTRA.has(b);
    if (!o.visible) continue;
    o.material = now.has(b) ? M.now : firstAt[b] > i ? M.ghost : M[info.cls[b]] || M.part;
    const v = exOff[b];
    o.matrix.makeTranslation(v.x * e, v.y * e, v.z * e).multiply(held[b] && held[b].at > i ? held[b].m : I).multiply(m[b] || I);
  }
  caps();
}
// 문제 보기: 몸통을 하이박스 기둥 몸통으로 바꾸고, 뚜껑 묶음을 띄운 높이에서 검사가 처음 겹침을 찾은 높이(P.d)까지 내린다
function poseProblem(t) {
  const k = 1 - t, d = P.d + (gs.lift - P.d) * k * k, grp = new Set(gs.bodies);
  const up = new THREE.Matrix4().makeTranslation(...gs.from.map((c) => c * d));
  for (const [b, o] of Object.entries(node)) {
    o.matrixAutoUpdate = false;
    o.visible = b !== caseName && (b !== P.clash || t === 1);
    o.material = b === P.clash ? M.clash : b === P.body ? M.now : b === P.case ? M.frame : M[info.cls[b]] || M.part;
    o.matrix.copy(grp.has(b) ? up : I);
  }
  caps();
}
function go(i, animate = true) {
  if (probOn) setProblem(false);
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
$("again").onclick = () => (probOn ? setProblem(true) : go(cur));
$("last").onclick = () => { stop(); go(steps.length - 1); };
$("play").onclick = () => {
  if (playing) return stop();
  if (cur === steps.length - 1) go(0);
  $("play").textContent = "❚❚ 멈춤"; $("play").setAttribute("aria-pressed", "true");
  playing = setInterval(() => (cur < steps.length - 1 ? go(cur + 1) : stop()), 450);
};
addEventListener("keydown", (e) => {
  if (e.target.closest("input,button,a") || document.querySelector(".asm").dataset.tab !== "asm") return;   // 단계 슬라이더는 브라우저가 화살표로 한 칸 옮기고 input 을 낸다(여기서 또 옮기면 두 칸)
  if (e.key === "ArrowRight") { stop(); go(cur + 1); }
  if (e.key === "ArrowLeft") { stop(); go(cur - 1); }
});

// ── 살펴보기: 분해도 · 단면 · 가장 좁은 틈 · 문제 보기 ──
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const toward = (c, dir, dist) => c.clone().add(dir.normalize().multiplyScalar(dist));
function fitView() {   // 분해도: 지금 보이는 것 전체가 들어오게, 보는 방향은 그대로
  if (ex() === 0) { flyTo(home.p.clone(), home.q.clone()); zoomed = false; return; }
  root.updateMatrixWorld(true);
  const b = new THREE.Box3();
  Object.values(node).forEach((o) => o.visible && b.expandByObject(o));
  const c = b.getCenter(V()), dir = camera.position.clone().sub(controls.target);
  flyTo(toward(c, dir, fitDist(b.getSize(V()).length())), c);
  zoomed = false;
}
$("explode").addEventListener("input", () => { if (!anim) pose(cur, 1); });
$("explode").addEventListener("change", fitView);

const plane = new THREE.Plane();
node[caseName].geometry.computeBoundingBox();
const cb = node[caseName].geometry.boundingBox;
const RANGE = { x: [cb.min.x, cb.max.x], z: [-cb.max.z, -cb.min.z] };   // 세로 = 왼쪽 끝에서 x, 가로 = 앞면에서 (three z = −폭)
let cut = { axis: null, pos: 0 };
function applyCut() {   // 세로: x ≤ pos 를 남김(오른쪽에서 봄), 가로: 앞면에서 pos 보다 뒤를 남김(앞에서 봄)
  const p = cut.pos;
  if (cut.axis === "x") plane.set(V(-1, 0, 0), p); else plane.set(V(0, 0, -1), -p);
  $("cutpos").textContent = cut.axis === "x" ? `왼쪽 끝에서 ${p.toFixed(1)} mm를 세로로 자름` : `앞면에서 ${p.toFixed(1)} mm를 가로로 자름`;
}
function setCut(axis, pos, view = true) {
  if (axis) cut = { axis, pos: pos ?? (cut.axis === axis ? cut.pos : (RANGE[axis][0] + RANGE[axis][1]) / 2) };
  else cut = { axis: null, pos: 0 };
  for (const a of ["off", "x", "z"]) $(`cut-${a}`).setAttribute("aria-pressed", String((axis || "off") === a));
  const s = $("cut");
  s.disabled = !axis;
  CLIP.length = 0;
  if (axis) {
    s.min = RANGE[axis][0]; s.max = RANGE[axis][1]; s.value = cut.pos;
    applyCut();
    CLIP.push(plane);
    if (view) { flyTo(toward(home.q, axis === "x" ? V(1, 0.55, 0.3) : V(0.3, 0.55, 1), home.p.distanceTo(home.q)), home.q.clone()); zoomed = true; }
  } else $("cutpos").textContent = "";
  caps();
}
$("cut").addEventListener("input", () => { cut.pos = +$("cut").value; applyCut(); });
$("cut-off").onclick = () => setCut(null);
$("cut-x").onclick = () => setCut("x");
$("cut-z").onclick = () => setCut("z");

// 가장 좁은 틈: buttonbox.py 가 잰 두 점을 노란 선으로. 뚜껑을 덮은 마지막 단계·단면에서만 보인다
const marks = new THREE.Group(), gcol = css("--gapline");
scene.add(marks);
marks.visible = false;
function label(text, col = gcol) {
  const c = document.createElement("canvas"), g = c.getContext("2d"), font = "600 40px 'IBM Plex Mono', Consolas, monospace";
  g.font = font;
  c.width = Math.ceil(g.measureText(text).width) + 28; c.height = 60;
  g.font = font; g.fillStyle = css("--paper"); g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = col; g.lineWidth = 4; g.strokeRect(2, 2, c.width - 4, c.height - 4);
  g.fillStyle = col; g.textBaseline = "middle"; g.fillText(text, 14, c.height / 2 + 2);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false, sizeAttenuation: false }));
  sp.scale.set((0.032 * c.width) / c.height, 0.032, 1);
  sp.center.set(-0.15, 0.5);   // 선 오른쪽에: 1 mm 선을 가리지 않게
  return sp;
}
const center = (b) => (node[b].geometry.computeBoundingBox(), node[b].geometry.boundingBox.getCenter(V()));
info.gaps.forEach((g) => {
  const [a, b] = g.p.map((v) => V(...v)), geo = new THREE.BufferGeometry().setFromPoints([a, b]);
  const sp = label(`${g.d.toFixed(1)} mm${g.est.length ? " 어림" : ""}`);
  sp.position.copy(a).add(b).multiplyScalar(0.5);
  const m = new THREE.Group();
  m.userData.at = { x: sp.position.x, z: -sp.position.z };   // 자르는 자리 단위(세로 x, 가로 앞면에서)
  m.add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color: gcol, depthTest: false })),
    new THREE.Points(geo, new THREE.PointsMaterial({ color: gcol, size: 7, sizeAttenuation: false, depthTest: false })), sp);
  m.children.forEach((c) => (c.renderOrder = 20));
  marks.add(m);
  const btn = document.createElement("button"), bd = document.createElement("b"), sm = document.createElement("small");
  btn.type = "button";
  bd.textContent = `${g.d.toFixed(1)} mm`;
  sm.textContent = g.est.length ? `어림값 기준: ${g.est.join(", ")}` : "어림값 없이 잰 거리";
  btn.append(bd, g.label, sm);
  btn.onclick = () => {   // 그 틈을 지나게 자르고 가까이: 틈이 옆으로 나 있으면 가로로, 위아래면 세로로. 자르는 자리는 스위치 한가운데
    stop();
    $("explode").value = 0;
    go(steps.length - 1, false);
    const mid = a.clone().add(b).multiplyScalar(0.5), d = b.clone().sub(a), sw = center(g.a);
    const axis = Math.abs(d.x) > Math.abs(d.z) ? "z" : "x";
    setCut(axis, axis === "x" ? sw.x : -sw.z, false);
    flyTo(toward(mid, axis === "x" ? V(1, 0.35, 0.2) : V(0.2, 0.35, 1), 70), mid);
    zoomed = true;
    $("text").textContent = `${g.label} 사이 ${g.d.toFixed(1)} mm. 노란 선이 두 부품에서 가장 가까운 두 점입니다.` +
      (g.est.length ? ` 어림값(${g.est.join(", ")})으로 잰 거리라 실물과 다를 수 있습니다.` : "");
  };
  $("gaps").append(btn);
});

// 문제 보기
let cutBefore = null;
const clashTag = label("겹침", css("--clash"));   // 0.3 mm 짜리 빨강은 폰에서 놓치기 쉬워 이름표를 단다
node[P.clash].geometry.computeBoundingBox();
node[P.clash].geometry.boundingBox.getCenter(clashTag.position);
clashTag.center.set(1.15, 0.5);   // 빨강 왼쪽에 (오른쪽은 버튼)
clashTag.renderOrder = 20;
clashTag.visible = false;
scene.add(clashTag);
function setProblem(on) {
  if (on && !probOn) cutBefore = { ...cut };
  probOn = on;
  $("problem").setAttribute("aria-pressed", String(on));
  $("explode").disabled = on;
  $("lg-clash").hidden = !on;
  $("text").classList.toggle("bad", on);
  if (!on) { setCut(cutBefore.axis, cutBefore.pos, false); return; }
  stop();
  $("text").textContent = P.text;
  const g = node[P.clash].geometry;
  g.computeBoundingBox();
  const c = g.boundingBox.getCenter(V());
  setCut("z", -center(P.body).z, false);   // 버튼 한가운데를 가로로 잘라 앞에서 보면 기둥 옆모습과 버튼 옆모습이 나란히 보인다
  flyTo(toward(c, V(0.25, 0.3, 1), 85), c);
  zoomed = true;
  anim = { t0: performance.now() + 900, ms: 1400 };
  pose(cur, 0);
}
$("problem").onclick = () => { if (probOn) { setProblem(false); go(cur, false); } else setProblem(true); };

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
  // 틈은 뚜껑을 덮은 자리에서 잰 값 → 마지막 단계·분해 안 함·단면일 때, 자르는 면에서 15 mm 안의 틈만
  let mv = CLIP.length > 0 && cur === steps.length - 1 && ex() === 0 && !probOn && !anim;
  marks.children.forEach((m) => (m.visible = mv && Math.abs(m.userData.at[cut.axis] - cut.pos) < 15));
  mv = marks.children.some((m) => m.visible);
  if (marks.visible !== mv) { marks.visible = mv; $("lg-gap").hidden = !mv; }
  clashTag.visible = probOn && !anim;
  controls.update();
  renderer.render(scene, camera);
});
go(0);
$("loading").hidden = true;

// ── 도면·기판 탭(views.js)에 넘기는 것: 조립을 멈추고 다 조립된 모습(재질 = 종류 색)으로 세우기, 조립 탭으로 돌아오기 ──
function poseStatic() {
  if (probOn) setProblem(false);
  stop();
  anim = null;
  $("explode").value = 0;
  setCut(null);
  for (const [b, o] of Object.entries(node)) {
    o.matrixAutoUpdate = false;
    o.visible = !EXTRA.has(b);
    o.material = M[info.cls[b]] || M.part;
    o.matrix.identity();
  }
  caps();
  flyTo(home.p.clone(), home.q.clone());
  zoomed = false;
}
function back() { flyTo(home.p.clone(), home.q.clone()); zoomed = false; go(cur, false); }
const views = await import("./views.js");
await views.init({ THREE, $, css, scene, camera, controls, renderer, root, node, M, info, flyTo, fitDist, home, poseStatic, back });
document.body.dataset.ready = "1";
