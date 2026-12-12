// 도면·기판 탭. main.js 의 케이스 3D 장면을 다 조립된 모습으로 세우고, 도면(drawing.svg)·회로도·배선 그림·기판 3D(board/)와
// 같은 부품을 묶어 강조한다. 부품 짝: 도면 = buttonbox.json 의 draw(id = 스위치 이름·boss_xy·post_n·board·usb),
// 기판 = board/board.json 의 parts(KiCad 참조 번호) + buttonbox.json 의 refs(케이스 안 자리)·board.json 의 links(스위치 → 커넥터)
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

export async function init(A) {
  const { THREE, $, css } = A;
  const main = document.querySelector(".asm"), canvas = A.renderer.domElement;
  const D = A.info.draw, REFS = A.info.refs, NAMES = A.info.names;
  let tab = "asm", B = null, boardRoot = null, stage = "board", sel = null, lit = null;
  const refNode = {}, boardMat = new THREE.MeshStandardMaterial({ color: css("--sel"), emissive: css("--sel"), emissiveIntensity: 0.35 });

  const helper = new THREE.Box3Helper(new THREE.Box3(), new THREE.Color(css("--sel")));
  helper.material.depthTest = false;
  helper.renderOrder = 30;
  helper.visible = false;
  A.scene.add(helper);

  // ── 공통: 케이스 3D 강조 (몸체가 있으면 색, 자리 상자는 늘 선) ──
  // 기판 탭의 케이스 3D 는 뚜껑 묶음(뚜껑·스위치)을 흐리게: 그래야 기판 위 부품이 보인다
  const lidGroup = new Set((A.info.steps.find((s) => s.group) || { bodies: [] }).bodies);
  let fadeIn = false;   // 도면 탭에서 안쪽 부품(기둥·기판·USB 구멍)을 고르면 뚜껑 묶음을 흐리게
  const baseMat = (n) => ((tab === "board" || fadeIn) && lidGroup.has(n) ? A.M.ghost : A.M[A.info.cls[n]] || A.M.part);
  function resetCase() { for (const [n, o] of Object.entries(A.node)) if (o.visible) o.material = baseMat(n); }
  function lightCase(body, box) {
    if (lit && A.node[lit]) A.node[lit].material = baseMat(lit);
    lit = body && A.node[body] ? body : null;
    if (lit) A.node[lit].material = A.M.sel;
    helper.visible = !!box;
    if (box) helper.box.set(new THREE.Vector3(...box.slice(0, 3)).addScalar(-0.6), new THREE.Vector3(...box.slice(3)).addScalar(0.6));
  }
  function pickLabel(t) { $("pick").hidden = !t; $("pick").textContent = t || ""; }
  const contains = (b, p, pad) => p.x >= b[0] - pad && p.y >= b[1] - pad && p.z >= b[2] - pad && p.x <= b[3] + pad && p.y <= b[4] + pad && p.z <= b[5] + pad;
  const vol = (b) => (b[3] - b[0]) * (b[4] - b[1]) * (b[5] - b[2]);
  function smallest(entries, p, pad) {   // 점을 품은 상자 중 가장 작은 것의 id
    let best = null;
    for (const [id, b] of entries) if (contains(b, p, pad) && (!best || vol(b) < vol(best[1]))) best = [id, b];
    return best && best[0];
  }

  // ── 3D 누르기: 끌기(돌리기)와 구분해 4 px 안에서 떼면 고른 것으로 ──
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let down = null;
  canvas.addEventListener("pointerdown", (e) => (down = [e.clientX, e.clientY]));
  canvas.addEventListener("pointerup", (e) => {
    if (!down || tab === "asm" || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 4) return;
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, A.camera);
    if (tab === "board" && stage === "board") {
      const hit = ray.intersectObject(boardRoot, true)[0];
      let o = hit && hit.object;
      while (o && !(B.parts[o.name])) o = o.parent;
      return selectRef(o ? o.name : null, hit ? "기판 판 자체입니다. 판 위의 부품을 눌러 보세요." : undefined);
    }
    const meshes = Object.entries(A.node).filter(([n, o]) => o.visible && n !== "lid").map(([, o]) => o);   // 뚜껑은 유리라 지나쳐 안을 고른다
    const hit = ray.intersectObjects(meshes, false)[0];
    if (!hit) return tab === "draw" ? selectDraw(null) : selectRef(null);
    const n = hit.object.name, p = hit.point, m = n.match(/^(screw|washer)_(\d)$/);
    if (tab === "draw") {
      if (D[n]) return selectDraw(n);
      if (m) return selectDraw(`post_${m[2]}`);
      if (n === "board" || /^J\d/.test(n)) return selectDraw("board");
      if (n === "case") {
        const id = smallest(Object.entries(D).filter(([k]) => /^(boss|post|usb)/.test(k)).map(([k, d]) => [k, d.box]), p, 1.5);
        return selectDraw(id, "몸통의 바닥·벽은 도면의 바깥선입니다. 모서리 기둥·기판 기둥·USB 구멍을 눌러 보세요.");
      }
      return selectDraw(null, `${NAMES[n] || n}: 도면에 따로 그리지 않은 부품입니다.`);
    }
    if (B.parts[n]) return selectRef(n);
    if (m) return selectRef(`H${m[2]}`);
    if (B.links[n]) return selectRef(B.links[n].ref);
    if (n === "board") return selectRef(smallest(Object.entries(REFS), p, 1), "기판 판 자체입니다. 판 위의 부품을 눌러 보세요.");
    selectRef(null, D[n] ? `${NAMES[n]}: 어느 입력 커넥터에 꽂을지는 아직 정하지 않았습니다 (선은 배선할 때 정함).` : `${NAMES[n] || n}: 기판 부품이 아닙니다.`);
  });

  // ── 탭 ──
  const TABS = ["asm", "draw", "board"];
  async function setTab(t) {
    if (t === tab) return;
    tab = t;
    main.dataset.tab = t;
    for (const x of TABS) {
      $(`tab-${x}`).setAttribute("aria-selected", String(x === t));
      $(`tab-${x}`).tabIndex = x === t ? 0 : -1;
      $(`pane-${x}`).hidden = x !== t;
    }
    selectDraw(null); if (B) selectRef(null);
    lightCase(null, null);
    pickLabel(null);
    $("stage-sw").hidden = t !== "board";
    if (boardRoot) boardRoot.visible = false;
    A.root.visible = true;
    if (t === "asm") return A.back();
    A.poseStatic();
    if (t === "draw") await loadDraw();
    if (t === "board") { await loadBoard(); setStage(stage); }
  }
  TABS.forEach((t, i) => {
    $(`tab-${t}`).onclick = () => setTab(t);
    $(`tab-${t}`).onkeydown = (e) => {   // 탭 목록: 좌우 화살표로 옮기기
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!k) return;
      const nx = TABS[(i + k + TABS.length) % TABS.length];
      $(`tab-${nx}`).focus();
      setTab(nx);
    };
  });

  // ── 도면 ──
  let dsvg = null;
  async function loadDraw() {
    if (dsvg) return;
    $("drawing").innerHTML = await (await fetch("drawing.svg")).text();
    dsvg = $("drawing").querySelector("svg");
    dsvg.addEventListener("click", (e) => { const g = e.target.closest(".p"); selectDraw(g ? g.dataset.part : null); });
    const tb = $("draw-table").tBodies[0];
    for (const [id, d] of Object.entries(D)) {
      const tr = tb.insertRow();
      tr.dataset.part = id;
      tr.tabIndex = 0;
      [d.label, d.size, d.x, id === "usb" ? "뒤 벽" : d.y].forEach((v) => (tr.insertCell().textContent = v));
      if (d.est.length) { const s = document.createElement("span"); s.className = "est"; s.textContent = " 어림"; tr.cells[0].append(s); }
      tr.onclick = () => selectDraw(id);
      tr.onkeydown = (e) => e.key === "Enter" && selectDraw(id);
    }
  }
  $("draw-big").onclick = () => {
    const on = $("drawing").classList.toggle("big");
    $("draw-big").setAttribute("aria-pressed", String(on));
    $("draw-big").textContent = on ? "맞춰 보기" : "크게 보기";
  };
  function selectDraw(id, note) {
    if (dsvg) {
      dsvg.querySelectorAll(".sel, .on").forEach((e) => e.classList.remove("sel", "on"));
      if (id) { dsvg.querySelector(`.p[data-part="${id}"]`)?.classList.add("sel"); dsvg.querySelector(`.pd[data-for="${id}"]`)?.classList.add("on"); }
      for (const tr of $("draw-table").tBodies[0].rows) tr.setAttribute("aria-selected", String(tr.dataset.part === id));
    }
    fadeIn = false;
    if (tab !== "draw") return;
    const d = id && D[id];
    fadeIn = !!d && !A.node[id];
    resetCase();
    lit = null;
    lightCase(d && A.node[id] ? id : null, d ? d.box : null);
    const info = $("draw-info");
    info.textContent = d ? `${d.label} · ${d.size}\n자리 X ${d.x}, ${id === "usb" ? "뒤 벽" : `Y ${d.y}`} (mm, 뒤 왼쪽 모서리에서)` : note || "부품을 하나 눌러 보세요.";
    if (d && d.est.length) { const s = document.createElement("span"); s.className = "est"; s.textContent = `\n어림값: ${d.est.join(", ")}`; info.append(s); }
    pickLabel(d ? `${d.label} · ${d.size}` : null);
  }

  // ── 기판 ──
  const view = {};   // 회로도·배선 그림: { svg, full: [x,y,w,h], hl }
  async function loadBoard() {
    if (B) return;
    B = await (await fetch("board/board.json")).json();
    $("board-origin").textContent = `출처: ${B.source}. 3D는 구리 배선을 빼고 기판·부품·실크만 (배선은 위 그림).`;
    await Promise.all([["sch", "board/schematic.svg", B.sch.viewBox, "sch"], ["pcb", "board/board.svg", B.pcb.viewBox, "pcb"]].map(async ([el, url, vb, key]) => {
      $(el).innerHTML = await (await fetch(url)).text();
      const svg = $(el).querySelector("svg"), hl = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      hl.setAttribute("class", "hl"); hl.style.display = "none"; svg.append(hl);
      svg.style.aspectRatio = `${vb[2]} / ${vb[3]}`;   // 확대해도 같은 비율의 창을 쓴다
      view[key] = { svg, full: vb, hl };
      svg.addEventListener("click", (e) => {   // 누른 점을 품은 가장 작은 부품 상자
        const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
        const q = pt.matrixTransform(svg.getScreenCTM().inverse());
        let best = null;
        for (const [ref, p] of Object.entries(B.parts)) {
          const b = p[key];
          if (b && q.x >= b[0] && q.x <= b[2] && q.y >= b[1] && q.y <= b[3] && (!best || (b[2] - b[0]) * (b[3] - b[1]) < best[1])) best = [ref, (b[2] - b[0]) * (b[3] - b[1])];
        }
        selectRef(best ? best[0] : null);
      });
    }));
    for (const ref of Object.keys(B.parts)) {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = ref; b.dataset.ref = ref; b.setAttribute("aria-pressed", "false");
      b.onclick = () => selectRef(ref);
      $("board-chips").append(b);
    }
    $("sch-all").onclick = () => zoom("sch", null);
    $("pcb-all").onclick = () => zoom("pcb", null);
    $("loading").textContent = "기판 3D 불러오는 중…"; $("loading").hidden = false;
    const g = await new GLTFLoader().loadAsync("board/board.glb");
    $("loading").hidden = true;
    boardRoot = g.scene;
    // KiCad GLB 는 m 단위 → mm, 기판 면이 위를 보게(가장 얇은 축을 위로)
    let bb = new THREE.Box3().setFromObject(boardRoot), s = bb.getSize(new THREE.Vector3());
    if (Math.max(s.x, s.y, s.z) < 5) boardRoot.scale.setScalar(1000);
    if (s.z < s.y && s.z < s.x) boardRoot.rotation.x = -Math.PI / 2;
    boardRoot.updateMatrixWorld(true);
    bb = new THREE.Box3().setFromObject(boardRoot);
    boardRoot.position.sub(bb.getCenter(new THREE.Vector3()));
    boardRoot.visible = false;
    A.scene.add(boardRoot);
    boardRoot.traverse((o) => { if (B.parts[o.name]) refNode[o.name] = o; if (o.isMesh) o.userData.mat = o.material; });
  }
  function zoom(key, b) {   // 고른 부품 둘레로 확대 (작은 글자를 폰에서도 읽게). b 없으면 전체
    const v = view[key];
    if (!v) return;
    if (!b) { v.svg.setAttribute("viewBox", v.full.join(" ")); return; }
    const [fx, fy, fw, fh] = v.full, cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
    const w = Math.min(fw, Math.max((b[2] - b[0]) * 3, (b[3] - b[1]) * 3 * (fw / fh), key === "sch" ? 70 : 34)), h = (w * fh) / fw;
    const x = Math.min(Math.max(cx - w / 2, fx), fx + fw - w), y = Math.min(Math.max(cy - h / 2, fy), fy + fh - h);
    v.svg.setAttribute("viewBox", `${x} ${y} ${w} ${h}`);
  }
  function mark(key, b) {
    const v = view[key];
    if (!v) return;
    v.hl.style.display = b ? "" : "none";
    if (b) [["x", b[0]], ["y", b[1]], ["width", b[2] - b[0]], ["height", b[3] - b[1]]].forEach(([k, val]) => v.hl.setAttribute(k, val));
    zoom(key, b);
  }
  function setStage(s) {
    stage = s;
    $("sw-board").setAttribute("aria-pressed", String(s === "board"));
    $("sw-case").setAttribute("aria-pressed", String(s === "case"));
    boardRoot.visible = s === "board";
    A.root.visible = s === "case";
    if (s === "board") {
      const bb = new THREE.Box3().setFromObject(boardRoot), c = bb.getCenter(new THREE.Vector3());
      A.flyTo(c.clone().add(new THREE.Vector3(0.25, 1.3, 0.75).normalize().multiplyScalar(A.fitDist(bb.getSize(new THREE.Vector3()).length()))), c);
      helper.visible = false;
    } else A.flyTo(A.home.p.clone(), A.home.q.clone());
    selectRef(sel);
  }
  $("sw-board").onclick = () => setStage("board");
  $("sw-case").onclick = () => setStage("case");

  function selectRef(ref, note) {
    sel = ref;
    if (!B) return;
    for (const b of $("board-chips").children) b.setAttribute("aria-pressed", String(b.dataset.ref === ref));
    const p = ref && B.parts[ref];
    mark("sch", p && p.sch);
    mark("pcb", p && p.pcb);
    if (boardRoot) boardRoot.traverse((o) => { if (o.isMesh) o.material = o.userData.mat; });
    if (p && refNode[ref]) refNode[ref].traverse((o) => { if (o.isMesh) o.material = boardMat; });
    if (tab !== "board") return;
    const link = p && Object.entries(B.links).find(([, l]) => l.ref === ref);
    if (stage === "case") {   // 기판 부품 몸체(커넥터)가 있으면 그것, 이어진 스위치·LED 띠가 있으면 그것도
      resetCase();
      lit = null;
      lightCase(p ? (A.node[ref] ? ref : link && link[0]) : null, p ? REFS[ref] : null);
      if (link) A.node[link[0]].material = A.M.sel;
    } else lightCase(null, null);
    const info = $("board-info");
    if (!p) { info.textContent = note || "부품을 하나 눌러 보세요."; pickLabel(null); return; }
    const nets = [...new Set(Object.values(p.pins))].filter((n) => !/^unconnected/i.test(n));
    info.textContent = `${ref} · ${p.kind} · ${p.value}${p.role ? ` — ${p.role}` : ""}` +
      (nets.length ? `\n연결된 선: ${nets.join(", ")}` : "") +
      (link ? `\n케이스에서 여기 꽂히는 부품: ${NAMES[link[0]]} — ${link[1].why}` : "") +
      (/^J\d/.test(ref) && !A.node[ref] ? "\n실물 기판에서는 비워 둔 자리라 케이스 3D에는 상자로만 표시합니다." : "") +
      (!p.sch ? "\n회로도에는 없는 부품입니다." : "");
    pickLabel(`${ref} · ${p.value}`);
  }
}
