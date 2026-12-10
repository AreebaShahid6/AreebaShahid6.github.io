{
/* =========================================================================
   1) YOUR LINKS: paste each link between the quotes "".
      If you leave one empty "", its button hides itself automatically.
   ========================================================================= */
const ME = {
  email:     "shahidareeba922@gmail.com",
  linkedin:  "https://www.linkedin.com/in/areeba-shahid-1b53b2317",
  github:    "https://github.com/AreebaShahid6",
  kaggle:    "",                        // e.g. "https://www.kaggle.com/yourname"
  cv:        "",                        // e.g. "Areeba_Shahid_CV.pdf"  (PDF in the same folder as index.html)
  photo:     "",                        // e.g. "photo.jpg"             (photo in the same folder as index.html)
  paper:     "",                        // link to your paper (Google Drive / arXiv / ResearchGate)
  paperCode: "",                        // GitHub link for the paper's code
  heroVideo: ""                          // leave "" to show the AI detection animation at the top
};

/* =========================================================================
   2) YOUR PROJECTS
      video:  a file inside the "videos" folder, e.g. "videos/sheep-counting.mp4"
              OR a YouTube link, e.g. "https://youtu.be/abc123xyz11"
      github: link to the code          post: link to the LinkedIn post
      big:true makes the card double width (use it for your best one or two)
   ========================================================================= */
const PROJECTS = [
  { t:"EscalaFlow", s:"Multi-Escalator People Counter", cat:"Retail & Crowds", lbl:"person 0.97", big:true,
    d:"Counts people riding up and down several escalators at once from one CCTV view. Each escalator gets its own mouse-drawn zone and counting line, and an ID recovery layer keeps counts stable when people overlap.",
    tech:["YOLO11n (custom)","BoT-SORT","ID recovery","OpenCV"],
    video:"videos/escalators.mp4", github:"", post:"" },
  { t:"LaneVision", s:"Lane Detection with Segmentation", cat:"Traffic & Roads", lbl:"lane 0.98",
    d:"Segments the driving lane on dashcam footage, fills it in green and shows radius of curvature, vehicle offset from centre and a live steering wheel.",
    tech:["Segmentation","OpenCV","Python"],
    video:"videos/lane-detection.mp4", github:"", post:"" },
  { t:"Fall Guard", s:"Patient Fall-from-Bed Alert", cat:"Health & Farming", lbl:"fall alert",
    d:"Detects the hospital bed and the patient's pose and raises an alert the moment a patient falls from the bed.",
    tech:["YOLO Pose","BoT-SORT","Real-time alerts"],
    video:"videos/fall-guard.mp4", github:"", post:"" },
  { t:"WorkPulse", s:"Employee Working-Time Tracker", cat:"Workplace & Industry", lbl:"employee 0.94",
    d:"Tracks every employee across an office CCTV view with 14 cabins and builds a per-person working-time dashboard.",
    tech:["YOLO","BoT-SORT","Zones","Dashboard"],
    video:"videos/employee-time.mp4", github:"", post:"" },
  { t:"BaristaGuard", s:"Coffee Procedure Step Checker", cat:"Workplace & Industry", lbl:"step 3 ✓",
    d:"Watches the coffee bar and checks that each barista follows every step of the recipe, flagging any step that gets missed.",
    tech:["YOLO (custom)","Roboflow","Step logic"],
    video:"videos/coffee-steps.mp4", github:"", post:"" },
  { t:"FlockCount", s:"Sheep Counter", cat:"Health & Farming", lbl:"sheep 0.95",
    d:"Counts sheep passing through a chute across a line, with stable unique IDs and a clean count overlay.",
    tech:["YOLO","BoT-SORT","Line counting"],
    video:"videos/sheep-counting.mp4", github:"", post:"" },
  { t:"HerdSense AI", s:"Dairy Cow Entry Counter", cat:"Health & Farming", lbl:"cow 0.96",
    d:"Counts cows entering a dairy barn with unique IDs and line crossing, plus a movement heatmap and live dashboard.",
    tech:["YOLO26","BoT-SORT","Heatmap","Dashboard"],
    video:"videos/cow-counter.mp4", github:"", post:"" },
  { t:"TrafficEye AI", s:"Vehicle & Violation Analyzer", cat:"Traffic & Roads", lbl:"no helmet",
    d:"Detects and tracks vehicles and flags helmet and seatbelt violations on a live traffic dashboard.",
    tech:["YOLO (custom)","BoT-SORT","Dashboard"],
    video:"videos/traffic-analyzer.mp4", github:"", post:"" },
  { t:"NightWatch", s:"Night Traffic Detection", cat:"Traffic & Roads", lbl:"car 0.93",
    d:"Detects and tracks vehicles on low-light night traffic footage, where headlights and glare make detection hard.",
    tech:["YOLO26","BoT-SORT","Low-light video"],
    video:"videos/night-traffic.mp4", github:"", post:"" },
  { t:"RoadGuardian AI", s:"Pothole Detection", cat:"Traffic & Roads", lbl:"pothole 0.92",
    d:"Finds potholes and road hazards in road footage with custom-trained models, the base of my RoadSense road-health score.",
    tech:["YOLO (custom)","Kaggle","OpenCV"],
    video:"videos/pothole-detection.mp4", github:"", post:"" },
  { t:"ParkSpot AI", s:"Parking Space Monitor", cat:"Traffic & Roads", lbl:"free slot",
    d:"Watches a parking area and shows which spaces are occupied and which are free.",
    tech:["YOLO","Zones","OpenCV"],
    video:"videos/parking.mp4", github:"", post:"" },
  { t:"Queue Intelligence", s:"Crowd & Queue Analytics", cat:"Retail & Crowds", lbl:"queue 7",
    d:"Measures queue length and waiting time from CCTV and shows them on a live dashboard.",
    tech:["YOLO","Tracking","Wait-time","Dashboard"],
    video:"videos/crowd-analysis.mp4", github:"", post:"" },
  { t:"PitchIQ", s:"Football Match Analytics", cat:"Sports", lbl:"player 0.96",
    d:"Detects and tracks players and the ball through a football match for team and player analytics.",
    tech:["YOLO","Tracking","OpenCV"],
    video:"videos/football-v2.mp4", github:"", post:"" },
  { t:"EggTrack", s:"Conveyor Egg Counter", cat:"Workplace & Industry", lbl:"egg 0.97",
    d:"Counts eggs moving on a conveyor through a counting zone with a detector I trained myself.",
    tech:["YOLO26 (custom)","BoT-SORT","Zone counting"],
    video:"videos/egg-counting.mp4", github:"", post:"" },
  { t:"PackSense", s:"Packaged Food Detection", cat:"Workplace & Industry", lbl:"package 0.95",
    d:"Detects packaged food items moving on a production conveyor with a custom YOLO26 model trained on my own Roboflow dataset.",
    tech:["YOLO26 (custom)","Roboflow","Kaggle"],
    video:"videos/packaged-food.mp4", github:"", post:"" },
  { t:"OrchardCount", s:"Apple Counter", cat:"Health & Farming", lbl:"apple 0.94",
    d:"Detects and counts apples in video with unique tracking IDs so no fruit is counted twice.",
    tech:["YOLO","Tracking","Counting"],
    video:"videos/apple-counting.mp4", github:"", post:"" },
  { t:"SkipCount", s:"Rope Skipping Counter", cat:"Sports", lbl:"jump 105",
    d:"Counts double unders from foot keypoints crossing a ground line. On the Guinness record video it counted 105, matching the official count. Version 2 handles a 4-jumper Double Dutch relay.",
    tech:["YOLO","MediaPipe Pose","Python"],
    video:"videos/rope-skipping.mp4", github:"", post:"" },
  { t:"ZoneShield", s:"Forklift Safety Zone Monitoring", cat:"Workplace & Industry", lbl:"danger zone",
    d:"Draws a danger zone that moves with each forklift and alerts when a worker's feet enter it, with ID re-linking and an event log.",
    tech:["YOLO26","BoT-SORT","Event log"],
    video:"videos/forklift.mp4", github:"", post:"" }
];
/* ================= you don't need to edit anything below this line ================= */

const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;

/* ---------- boot screen ---------- */
if (!calm) {
  let seen = false;
  try { seen = sessionStorage.getItem("booted") === "1"; } catch (e) {}
  if (!seen) {
    const boot = document.createElement("div");
    boot.id = "boot";
    boot.innerHTML = '<div class="bx"><div class="bt" id="bt"></div><div class="bar"><i id="bb"></i></div><div class="pc"><span>Areeba Shahid · CV Engineer</span><span id="bp">0%</span></div></div>';
    document.body.appendChild(boot);
    const lines = ["> Loading YOLO weights...", "> Starting BoT-SORT tracker...", "> Calibrating cameras...", "> Vision system ready"];
    let pct = 0;
    const tick = setInterval(() => {
      pct = Math.min(100, pct + 4 + Math.random() * 7);
      document.getElementById("bb").style.width = pct + "%";
      document.getElementById("bp").textContent = Math.round(pct) + "%";
      document.getElementById("bt").textContent = lines[Math.min(3, Math.floor(pct / 26))];
      if (pct >= 100) { clearInterval(tick); setTimeout(() => boot.classList.add("done"), 250); setTimeout(() => boot.remove(), 900); }
    }, 70);
    try { sessionStorage.setItem("booted", "1"); } catch (e) {}
  }
}

/* ---------- links, photo, email ---------- */
document.querySelectorAll("[data-k]").forEach(a => {
  const v = ME[a.dataset.k];
  if (v) { a.href = v; if (/^https?:/.test(v)) { a.target = "_blank"; a.rel = "noopener"; } }
  else a.style.display = "none";
});
if (ME.photo) {
  const im = new Image(); im.alt = "Areeba Shahid"; im.src = ME.photo;
  im.onload = () => { const av = document.getElementById("avatar"); av.textContent = ""; av.appendChild(im); };
}
const mail = document.getElementById("mail");
mail.textContent = ME.email; mail.href = "mailto:" + ME.email;
document.getElementById("copy").addEventListener("click", async () => {
  const out = document.getElementById("copied");
  try { await navigator.clipboard.writeText(ME.email); out.textContent = "Copied!"; }
  catch (e) { out.textContent = ME.email; }
});

/* ---------- hero: AI detection scene (or your own video) ---------- */
const heroEl = document.getElementById("top");
const cv = document.getElementById("scene");
if (ME.heroVideo) {
  const v = document.createElement("video");
  v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = !calm; v.src = ME.heroVideo;
  v.addEventListener("error", () => v.remove());
  heroEl.insertBefore(v, cv.nextSibling);
}
const ctx = cv.getContext("2d");
let heroVis = true, W = 0, H = 0, walkers = [], nextId = 1, inC = 0, outC = 0, flash = 0, last = 0, bg = null, raf = 0, zoneOn = false;
const cinEl = document.getElementById("cin"), coutEl = document.getElementById("cout"), zEl = document.getElementById("zst");

const geo = () => {
  const wide = W > 900, xMin = wide ? W * 0.5 : 0, hz = H * 0.44;
  const span = W - xMin;
  return { wide, xMin, hz, lineX: xMin + span * 0.3, zx0: xMin + span * 0.56, zx1: xMin + span * 0.88, z0: 0.18, z1: 0.5 };
};
const yAt = (z, g) => g.hz + (H - g.hz) * (0.1 + 0.62 * z);
const hAt = z => Math.min(H * 0.34, H * (0.15 + 0.19 * z));

const spawn = (g, anywhere) => {
  const z = Math.random(), dir = Math.random() < 0.5 ? 1 : -1;
  const x = anywhere ? g.xMin + 40 + Math.random() * (W - g.xMin - 80) : (dir > 0 ? g.xMin - 40 : W + 40);
  return { x, z, dir, v: (26 + Math.random() * 26) * (0.7 + z * 0.8), id: nextId++, ph: Math.random() * 6, conf: (0.86 + Math.random() * 0.13).toFixed(2), tr: [], tt: 0 };
};

const paintBg = g => {
  bg = document.createElement("canvas");
  const d = Math.min(2, window.devicePixelRatio || 1);
  bg.width = W * d; bg.height = H * d;
  const b = bg.getContext("2d"); b.scale(d, d);
  let gr = b.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, "#0b0709"); gr.addColorStop(0.44, "#160a0f"); gr.addColorStop(1, "#0a0608");
  b.fillStyle = gr; b.fillRect(0, 0, W, H);
  // back wall racks
  for (let i = 0; i < 9; i++) {
    const x = g.xMin * 0.4 + i * (W / 8.2), w = W / 11, top = H * 0.12 + (i % 3) * 8;
    b.fillStyle = "#120a0e"; b.fillRect(x, top, w, g.hz - top);
    b.strokeStyle = "#24131a"; b.lineWidth = 1;
    for (let k = 1; k < 4; k++) { b.beginPath(); b.moveTo(x, top + (g.hz - top) * k / 4); b.lineTo(x + w, top + (g.hz - top) * k / 4); b.stroke(); }
    b.strokeRect(x, top, w, g.hz - top);
  }
  // glow
  gr = b.createRadialGradient(W * 0.72, H * 0.38, 10, W * 0.72, H * 0.38, W * 0.5);
  gr.addColorStop(0, "rgba(255,46,77,.22)"); gr.addColorStop(1, "rgba(255,46,77,0)");
  b.fillStyle = gr; b.fillRect(0, 0, W, H);
  // floor
  b.fillStyle = "#0e070a"; b.fillRect(0, g.hz, W, H - g.hz);
  b.strokeStyle = "rgba(255,46,77,.10)"; b.lineWidth = 1;
  const vx = W * 0.68, vy = g.hz - H * 0.25;
  for (let i = -12; i <= 24; i++) { b.beginPath(); b.moveTo(vx + (i - 6) * 4, g.hz); b.lineTo(vx + (i - 6) * W / 9, H * 1.4); b.stroke(); }
  for (let k = 0; k < 9; k++) { const y = g.hz + (H - g.hz) * Math.pow(k / 8, 1.7); b.beginPath(); b.moveTo(0, y); b.lineTo(W, y); b.stroke(); }
  // light beams
  const beam = (x1, w1, x2, w2, c) => {
    const lg = b.createLinearGradient(0, 0, 0, H);
    lg.addColorStop(0, c); lg.addColorStop(1, "rgba(0,0,0,0)");
    b.fillStyle = lg; b.beginPath(); b.moveTo(x1, -10); b.lineTo(x1 + w1, -10); b.lineTo(x2 + w2, H); b.lineTo(x2, H); b.closePath(); b.fill();
  };
  beam(W * 0.62, W * 0.05, W * 0.38, W * 0.2, "rgba(255,170,120,.10)");
  beam(W * 0.74, W * 0.04, W * 0.56, W * 0.16, "rgba(255,90,110,.08)");
  beam(W * 0.86, W * 0.03, W * 0.76, W * 0.12, "rgba(255,170,120,.06)");
  // CCTV camera
  const cx = W - Math.max(90, W * 0.08), cy = Math.max(70, H * 0.1);
  b.fillStyle = "#1d1418"; b.fillRect(cx + 30, 0, 8, cy - 6);
  b.save(); b.translate(cx, cy); b.rotate(-0.38);
  b.fillStyle = "#241a1f"; b.fillRect(-56, -16, 86, 32);
  b.fillStyle = "#33262c"; b.fillRect(-56, -16, 86, 8);
  b.fillStyle = "#0b0709"; b.beginPath(); b.arc(-58, 0, 14, 0, 7); b.fill();
  b.strokeStyle = "#4a3740"; b.lineWidth = 3; b.stroke();
  b.restore();
  // view cone
  const lx = cx - 54, ly = cy + 21;
  gr = b.createLinearGradient(lx, ly, g.xMin + (W - g.xMin) * 0.4, H);
  gr.addColorStop(0, "rgba(255,46,77,.14)"); gr.addColorStop(1, "rgba(255,46,77,0)");
  b.fillStyle = gr; b.beginPath(); b.moveTo(lx, ly); b.lineTo(g.xMin, H); b.lineTo(W, H); b.closePath(); b.fill();
  bg.lens = { x: lx, y: ly };
};

const person = (x, fy, h, ph, a) => {
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = "rgba(0,0,0,.45)"; ctx.beginPath(); ctx.ellipse(x, fy, h * 0.16, h * 0.035, 0, 0, 7); ctx.fill();
  const s = Math.sin(ph) * h * 0.11, hr = h * 0.075, sh = fy - h + hr * 2.4, hip = fy - h * 0.46;
  ctx.lineCap = "round";
  ctx.strokeStyle = "#2a1820"; ctx.lineWidth = h * 0.075;
  ctx.beginPath(); ctx.moveTo(x, hip); ctx.lineTo(x + s, fy); ctx.moveTo(x, hip); ctx.lineTo(x - s, fy); ctx.stroke();
  ctx.lineWidth = h * 0.055;
  ctx.beginPath(); ctx.moveTo(x, sh + h * 0.03); ctx.lineTo(x - s * 0.8, hip + h * 0.05); ctx.moveTo(x, sh + h * 0.03); ctx.lineTo(x + s * 0.8, hip + h * 0.05); ctx.stroke();
  ctx.fillStyle = "#3a222c";
  ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x - h * 0.1, sh, h * 0.2, hip - sh + h * 0.04, h * 0.05) : ctx.rect(x - h * 0.1, sh, h * 0.2, hip - sh + h * 0.04); ctx.fill();
  ctx.fillStyle = "#c48a97"; ctx.beginPath(); ctx.arc(x, fy - h + hr, hr, 0, 7); ctx.fill();
  ctx.fillStyle = "rgba(255,120,140,.35)"; ctx.fillRect(x + h * 0.06, sh + 2, h * 0.04, hip - sh - 4);
  ctx.restore();
};

const frame = t => {
  const g = geo();
  const dt = last ? Math.min(0.05, (t - last) / 1000) : 0; last = t;
  ctx.clearRect(0, 0, W, H);
  if (bg) ctx.drawImage(bg, 0, 0, W, H);
  if (bg && bg.lens && Math.floor(t / 600) % 2 === 0) { ctx.fillStyle = "#ff2e4d"; ctx.shadowColor = "#ff2e4d"; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(bg.lens.x + 6, bg.lens.y - 30, 3.5, 0, 7); ctx.fill(); ctx.shadowBlur = 0; }

  // move
  let inZone = false;
  for (const w of walkers) {
    const prev = w.x;
    w.x += w.dir * w.v * dt; w.ph += dt * w.v * 0.09; w.tt += dt;
    const fy = yAt(w.z, g);
    if (w.tt > 0.15) { w.tt = 0; w.tr.push([w.x, fy]); if (w.tr.length > 9) w.tr.shift(); }
    if (prev < g.lineX && w.x >= g.lineX) { inC++; flash = 1; }
    if (prev > g.lineX && w.x <= g.lineX) { outC++; flash = 1; }
    w.zone = w.x > g.zx0 && w.x < g.zx1 && w.z > g.z0 && w.z < g.z1;
    if (w.zone) inZone = true;
  }
  walkers = walkers.map(w => (w.x > W + 60 || w.x < g.xMin - 60) ? spawn(g, false) : w);

  // zone
  const zy0 = yAt(g.z0, g), zy1 = yAt(g.z1, g), sk = 26;
  ctx.beginPath(); ctx.moveTo(g.zx0 + sk, zy0); ctx.lineTo(g.zx1 + sk, zy0); ctx.lineTo(g.zx1 - sk, zy1); ctx.lineTo(g.zx0 - sk, zy1); ctx.closePath();
  ctx.fillStyle = inZone ? "rgba(255,46,77,.22)" : "rgba(77,255,145,.05)"; ctx.fill();
  ctx.setLineDash([8, 6]); ctx.lineWidth = 2; ctx.strokeStyle = inZone ? "#ff2e4d" : "rgba(77,255,145,.7)"; ctx.stroke(); ctx.setLineDash([]);
  ctx.font = "700 12px 'Chakra Petch', sans-serif";
  const zl = inZone ? "ALERT · ZONE BREACH" : "RESTRICTED ZONE";
  const zw = ctx.measureText(zl).width + 14;
  ctx.fillStyle = inZone ? "#ff2e4d" : "rgba(10,30,18,.85)"; ctx.fillRect(g.zx0 + sk, zy0 - 22, zw, 20);
  ctx.fillStyle = inZone ? "#fff" : "#4dff91"; ctx.fillText(zl, g.zx0 + sk + 7, zy0 - 8);

  // counting line
  const ly0 = yAt(0, g) - 6, ly1 = yAt(1, g) + 4;
  ctx.save();
  ctx.strokeStyle = "#ffd23f"; ctx.lineWidth = 3; ctx.setLineDash([12, 8]);
  if (flash > 0) { ctx.shadowColor = "#ffd23f"; ctx.shadowBlur = 20 * flash; ctx.lineWidth = 3 + 3 * flash; }
  ctx.beginPath(); ctx.moveTo(g.lineX + 30, ly0); ctx.lineTo(g.lineX - 30, ly1); ctx.stroke();
  ctx.restore();
  flash = Math.max(0, flash - dt * 2.2);
  ctx.fillStyle = "#ffd23f"; ctx.font = "700 12px 'Chakra Petch', sans-serif";
  ctx.fillText("COUNT LINE", g.lineX + 36, ly0 + 4);

  // people + boxes
  const sorted = walkers.slice().sort((a, b) => a.z - b.z);
  for (const w of sorted) {
    const fy = yAt(w.z, g), h = hAt(w.z);
    const a = g.wide ? Math.max(0, Math.min(1, (w.x - g.xMin) / 140)) : 1;
    if (a <= 0) continue;
    person(w.x, fy, h, w.ph, a);
    const col = w.zone ? "#ff2e4d" : "#4dff91";
    ctx.save(); ctx.globalAlpha = a;
    ctx.fillStyle = col;
    w.tr.forEach((p, k) => { ctx.globalAlpha = a * (k + 1) / w.tr.length * 0.6; ctx.beginPath(); ctx.arc(p[0], p[1], 2.2, 0, 7); ctx.fill(); });
    ctx.globalAlpha = a;
    const bw = h * 0.5, bx = w.x - bw / 2, by = fy - h - 6, bh = h + 10, c = Math.min(14, bw * 0.25);
    ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.globalAlpha = a * 0.55; ctx.strokeRect(bx, by, bw, bh);
    ctx.globalAlpha = a; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(bx, by + c); ctx.lineTo(bx, by); ctx.lineTo(bx + c, by);
    ctx.moveTo(bx + bw - c, by); ctx.lineTo(bx + bw, by); ctx.lineTo(bx + bw, by + c);
    ctx.moveTo(bx + bw, by + bh - c); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw - c, by + bh);
    ctx.moveTo(bx + c, by + bh); ctx.lineTo(bx, by + bh); ctx.lineTo(bx, by + bh - c);
    ctx.stroke();
    const txt = "ID " + w.id + " · " + w.conf;
    ctx.font = "700 " + (h > 150 ? 13 : 11) + "px 'Chakra Petch', sans-serif";
    const tw = ctx.measureText(txt).width + 10, th = h > 150 ? 19 : 16;
    ctx.fillStyle = col; ctx.fillRect(bx, by - th, tw, th);
    ctx.fillStyle = w.zone ? "#fff" : "#04140a"; ctx.fillText(txt, bx + 5, by - (th > 16 ? 5 : 4));
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(w.x, fy, 3.5, 0, 7); ctx.fill();
    ctx.restore();
  }

  cinEl.textContent = inC; coutEl.textContent = outC;
  if (inZone !== zoneOn) { zoneOn = inZone; zEl.textContent = inZone ? "ALERT" : "CLEAR"; zEl.className = inZone ? "al" : ""; }
  if (!calm && heroVis) raf = requestAnimationFrame(frame);
};

const sizeScene = () => {
  const r = cv.getBoundingClientRect();
  if (!r.width || !r.height) return;
  W = r.width; H = r.height;
  const d = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.round(W * d); cv.height = Math.round(H * d);
  ctx.setTransform(d, 0, 0, d, 0, 0);
  const g = geo();
  paintBg(g);
  nextId = 1;
  walkers = Array.from({ length: g.wide ? 5 : 4 }, () => spawn(g, true));
  cancelAnimationFrame(raf); last = 0;
  if (calm) { walkers[0].x = (g.zx0 + g.zx1) / 2; walkers[0].z = (g.z0 + g.z1) / 2; }
  raf = requestAnimationFrame(frame);
};
const sceneRO = new ResizeObserver(sizeScene);
sceneRO.observe(cv);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(sizeScene);
const heroIO = new IntersectionObserver(es => {
  heroVis = es[0].isIntersecting;
  if (heroVis && !calm && W) { cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(frame); }
});
heroIO.observe(heroEl);

/* ---------- live Pakistan clock ---------- */
const clock = document.getElementById("clock");
const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
const tickClock = () => { clock.textContent = "PKT " + fmt.format(new Date()); };
tickClock(); setInterval(tickClock, 1000);

/* ---------- typing text ---------- */
const typed = document.getElementById("typed");
const words = ["Object detection", "Multi-object tracking", "Pose estimation", "People counting", "Safety alerts", "Video analytics"];
if (!calm) {
  let w = 0, c = 0, del = false;
  const step = () => {
    const word = words[w];
    c += del ? -1 : 1;
    typed.textContent = word.slice(0, c);
    let wait = del ? 40 : 85;
    if (!del && c === word.length) { del = true; wait = 1400; }
    else if (del && c === 0) { del = false; w = (w + 1) % words.length; wait = 300; }
    setTimeout(step, wait);
  };
  setTimeout(step, 1200);
}

/* ---------- count-up numbers ---------- */
const countUp = el => {
  const end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), suf = el.dataset.suf || "";
  if (calm || isNaN(end)) return;
  const t0 = performance.now(), dur = 1400;
  const run = now => {
    const k = Math.min(1, (now - t0) / dur), e = 1 - (1 - k) ** 3;
    el.textContent = (end * e).toFixed(dec) + suf;
    if (k < 1) requestAnimationFrame(run);
  };
  requestAnimationFrame(run);
};
setTimeout(() => document.querySelectorAll("[data-count]").forEach(countUp), calm ? 0 : 1300);

/* ---------- scroll reveal ---------- */
root.classList.add("anim");
const revealer = new IntersectionObserver(es => {
  for (const e of es) if (e.isIntersecting) { const t = e.target; t.classList.add("in"); revealer.unobserve(t); setTimeout(() => { t.style.transitionDelay = ""; }, 1200); }
}, { threshold: 0.12 });
const watchReveal = () => document.querySelectorAll(".rv:not(.in)").forEach((el, k) => {
  el.style.transitionDelay = (el.classList.contains("card") ? (k % 3) * 90 : 0) + "ms";
  revealer.observe(el);
});
setTimeout(() => document.querySelectorAll(".rv").forEach(el => el.classList.add("in")), 4000);

/* ---------- project media ---------- */
const ytId = u => { const m = String(u).match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/); return m ? m[1] : ""; };
const isFile = u => /\.(mp4|webm|mov)(\?|#|$)/i.test(u);

const drawing = (p, i) => {
  let s = (i + 7) * 48271;
  const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  const word = p.lbl.split(" ")[0].toUpperCase();
  const boxes = [0, 1, 2].map(k => {
    const w = 50 + r() * 40, h = 56 + r() * 50, x = 24 + k * 98 + r() * 14, y = 150 - h - r() * 14;
    return '<rect x="' + x.toFixed(0) + '" y="' + y.toFixed(0) + '" width="' + w.toFixed(0) + '" height="' + h.toFixed(0) + '" fill="rgba(255,46,77,.1)" stroke="#ff2e4d" stroke-width="2"/>' +
      '<rect x="' + x.toFixed(0) + '" y="' + (y - 15).toFixed(0) + '" width="' + (word.length * 7.5 + 12) + '" height="15" fill="#ff2e4d"/>' +
      '<text x="' + (x + 5).toFixed(0) + '" y="' + (y - 4).toFixed(0) + '" font-size="11" fill="#fff" font-family="Chakra Petch,sans-serif" font-weight="700">' + esc(word) + '</text>';
  }).join("");
  return '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g' + i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0609"/><stop offset="1" stop-color="#2a0c14"/></linearGradient></defs>' +
    '<rect width="320" height="180" fill="url(#g' + i + ')"/><path d="M0 152 H320" stroke="#4dff91" stroke-width="1.5" stroke-dasharray="8 6"/>' + boxes + '</svg>';
};

const media = (p, i) => {
  const id = ytId(p.video);
  if (id) return '<div class="media">' + drawing(p, i) + '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '" title="' + esc(p.t) + '" loading="lazy" allowfullscreen></iframe></div>';
  const vid = isFile(p.video) ? '<video data-src="' + esc(p.video) + '" muted loop playsinline preload="none"></video>' : '';
  return '<button class="media" type="button" data-i="' + i + '" aria-label="Watch ' + esc(p.t) + ' demo">' + drawing(p, i) + vid +
    '<span class="lbl">' + esc(p.lbl) + '</span>' +
    (vid ? '<span class="play"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg></span>' : '') + '</button>';
};

/* ---------- filters + cards ---------- */
const cats = ["All", ...new Set(PROJECTS.map(p => p.cat))];
let cur = "All";
const chips = document.getElementById("chips"), grid = document.getElementById("grid");

const player = new IntersectionObserver(entries => {
  for (const e of entries) {
    const v = e.target;
    if (e.isIntersecting) {
      if (!v.src) v.src = v.dataset.src;
      if (!calm) v.play().catch(() => {});
    } else v.pause();
  }
}, { threshold: 0.35 });

const draw = () => {
  chips.innerHTML = cats.map(c => {
    const n = c === "All" ? PROJECTS.length : PROJECTS.filter(p => p.cat === c).length;
    return '<button class="chip" type="button" aria-pressed="' + (c === cur) + '" data-c="' + esc(c) + '">' + esc(c) + '<small>' + n + '</small></button>';
  }).join("");
  player.disconnect();
  grid.innerHTML = PROJECTS.map((p, i) => ({ p, i })).filter(o => cur === "All" || o.p.cat === cur).map(({ p, i }) =>
    '<article class="card rv' + (p.big && cur === "All" ? ' big' : '') + '">' + media(p, i) + '<div class="bd">' +
    '<span class="cat">' + esc(p.cat) + '</span><h3>' + esc(p.t) + '<small>' + esc(p.s) + '</small></h3><p>' + esc(p.d) + '</p>' +
    '<div class="tags">' + p.tech.map(t => '<span class="tag">' + esc(t) + '</span>').join("") + '</div>' +
    '<div class="links">' +
      (p.github ? '<a href="' + esc(p.github) + '" target="_blank" rel="noopener">View code ↗</a>' : '') +
      (p.post ? '<a href="' + esc(p.post) + '" target="_blank" rel="noopener">LinkedIn post ↗</a>' : '') +
    '</div></div></article>').join("");
  grid.querySelectorAll("video").forEach(v => {
    v.addEventListener("error", () => { const m = v.parentNode; v.remove(); const pl = m && m.querySelector(".play"); if (pl) pl.remove(); });
    player.observe(v);
  });
  watchReveal();
};
chips.addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) { cur = b.dataset.c; draw(); grid.querySelectorAll(".rv").forEach(el => el.classList.add("in")); } });

/* ---------- big player ---------- */
const dlg = document.getElementById("dlg"), dv = document.getElementById("dlgVid");
grid.addEventListener("click", e => {
  const m = e.target.closest("button.media"); if (!m) return;
  const p = PROJECTS[+m.dataset.i];
  if (!isFile(p.video) || !m.querySelector("video")) return;
  document.getElementById("dlgT").textContent = p.t + " · " + p.s;
  document.getElementById("dlgD").textContent = p.d;
  dv.src = p.video;
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  dv.play().catch(() => {});
});
const closeDlg = () => { dv.pause(); dv.removeAttribute("src"); dv.load(); if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); };
document.getElementById("dlgX").addEventListener("click", closeDlg);
dlg.addEventListener("click", e => { if (e.target === dlg) closeDlg(); });
dlg.addEventListener("cancel", () => dv.pause());

draw();
watchReveal();
}
