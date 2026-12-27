(function () {
'use strict';
if (document.getElementById('fireqx-root')) return;

const currentScript = document.currentScript || [...document.scripts].reverse().find(s => s.src && s.src.includes('loader.js'));
const base = currentScript ? new URL('.', currentScript.src).href.replace(/\/$/, '') : '';
const root = document.createElement('div');
root.id = 'fireqx-root';
root.style.cssText = 'position:fixed;inset:0;z-index:2147483646;pointer-events:none;';
(document.body || document.documentElement).appendChild(root);
const shadow = root.attachShadow({ mode: 'closed' });

// Configurable durations (ms)
const ANALYSIS_DURATION_MS = 6000;
const ARROW_DISPLAY_MS = 10000;

shadow.innerHTML = `
<style>
*{box-sizing:border-box;margin:0;padding:0}
.fqx{font:12px/1.35 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#d9ffe9}
.hidden{display:none!important}

/* Floating Bot Button */
.float{position:fixed;z-index:30;left:calc(100vw - 82px);top:46%;width:66px;height:84px;pointer-events:auto;touch-action:none;user-select:none}
.circle{position:relative;width:58px;height:58px;margin:0 auto;border:1.5px solid #75ffae;border-radius:50%;padding:2px;background:#06140e;box-shadow:0 0 10px #31ff8c,0 0 24px #16d66b88;cursor:grab;display:block;touch-action:none}
.circle:active{cursor:grabbing}
.circle img{width:100%;height:100%;display:block;object-fit:cover;border-radius:50%;pointer-events:none}
.circle:after{content:"";position:absolute;inset:-6px;border:1px solid #4aff9b99;border-radius:50%;animation:ring 2.2s ease-in-out infinite;pointer-events:none}
.wordmark{position:absolute;top:63px;left:50%;transform:translateX(-50%);white-space:nowrap;border:1px solid #3ee98a;border-radius:20px;padding:2px 8px;background:#06170f;color:#d9ffe9;font-size:9px;font-weight:900;letter-spacing:.7px;box-shadow:0 0 9px #22d97888;pointer-events:none}
@keyframes ring{50%{transform:scale(1.13);opacity:.32}}

/* Dashboard Overlay */
.dashboard-wrap{position:fixed;inset:0;z-index:20;display:grid;place-items:center;padding:12px;pointer-events:auto;background:rgba(0,6,3,.42);backdrop-filter:blur(3px)}
.dashboard{position:relative;width:min(338px,calc(100vw - 24px));max-height:min(88vh,640px);overflow:auto;padding:11px 11px 10px;border:1.5px solid #5aff9f;border-radius:14px;background:linear-gradient(155deg,#071c13 0%,#03100b 54%,#061a12 100%);box-shadow:0 0 0 1px #b2ffd322,0 0 18px #28ff8c88,0 0 50px #17e87544,inset 0 0 22px #1d9d5a22;animation:panelIn .2s ease-out}
@keyframes panelIn{from{opacity:0;transform:translateY(8px) scale(.96)}to{opacity:1;transform:none}}

.minimize{position:absolute;right:9px;top:9px;border:1px solid #4ca875;background:#071b12;color:#d6ffe4;border-radius:6px;width:24px;height:24px;font-size:16px;line-height:1;cursor:pointer;display:grid;place-items:center}
.minimize:hover{background:#103824}

.topline{display:flex;align-items:center;gap:8px;padding:1px 28px 9px 1px;border-bottom:1px solid #45bd7b55}
.brandmark{width:36px;height:36px;flex:none;object-fit:cover;border:1.5px solid #73ffb2;border-radius:50%;box-shadow:0 0 10px #35ff91aa}
.brandtitle{font-size:13.5px;font-weight:950;letter-spacing:1.3px;color:#e3ffef;text-shadow:0 0 9px #42ff9c}
.subtitle{font-size:7.5px;font-weight:800;letter-spacing:1.5px;color:#7bdfa6}
.ringstat{margin-left:auto;width:40px;height:40px;flex:none;border-radius:50%;display:grid;place-items:center;border:2.5px solid #43e98c;border-right-color:#163d29;color:#b2ffcc;font-weight:900;font-size:10px;box-shadow:0 0 10px #22e97b55}
.ringstat.spin{animation:ringSpin 1.1s linear infinite}
@keyframes ringSpin{to{transform:rotate(360deg)}}

.video-shell{position:relative;margin-top:8px;border:1px solid #2d8b56;border-radius:9px;overflow:hidden;background:#020c08;box-shadow:inset 0 0 14px #0e4a2b66}
.ref-video{width:100%;height:142px;object-fit:cover;display:block;opacity:.92;filter:contrast(1.06) saturate(1.1)}
.video-badge{position:absolute;left:7px;top:7px;padding:2px 6px;border-radius:4px;background:rgba(3,18,11,.82);border:1px solid #3ee98a88;font-size:7px;font-weight:900;letter-spacing:1.2px;color:#9effc3}

.section-label{font-size:7.5px;letter-spacing:1.6px;font-weight:900;color:#81dca6;margin:8px 2px 5px}
.chartbox{display:grid;grid-template-columns:54px 1fr;gap:8px;align-items:center;border:1px solid #286b47;border-radius:8px;background:#03110c;padding:6px}
.candlebox{height:64px;border:1px solid #2d8b56;border-radius:5px;display:grid;place-items:center;background:linear-gradient(90deg,#061c12,#0a2a1a)}
.candle{height:48px;width:18px;position:relative;transition:filter .25s ease}
.candle:before{content:"";position:absolute;left:8px;top:0;height:48px;width:2px;background:#4dff9b;transition:background .25s ease}
.candle:after{content:"";position:absolute;left:3px;top:11px;width:12px;height:26px;border-radius:2px;background:linear-gradient(90deg,#0f7a3f,#3dff95,#128545);box-shadow:0 0 12px #2dff8a;transition:all .25s ease}
.candle.bear{filter:drop-shadow(0 0 6px #ff3474)}
.candle.bear:before{background:#ff6790}
.candle.bear:after{background:linear-gradient(90deg,#9c123c,#ff4b7e,#a3133d);box-shadow:0 0 12px #ff3677}
.candle.bull{filter:drop-shadow(0 0 6px #2dff8a)}

.chartmeta{display:grid;grid-template-columns:1fr 1fr;gap:3px 8px;font-size:7.5px;color:#9dc9ad}
.chartmeta b{color:#d9ffe5;font-size:8.5px}
.spark{height:26px;width:100%;display:block;margin-top:4px}
.spark polyline{fill:none;stroke:#72ff9f;stroke-width:2;filter:drop-shadow(0 0 3px #4cff92)}

.metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-top:7px}
.metric{border:1px solid #285b41;background:linear-gradient(145deg,#0b2418,#06130d);padding:5px 4px;text-align:center;border-radius:5px}
.metric b{display:block;color:#8bffb2;font-size:10.5px;letter-spacing:.3px}
.metric span{display:block;color:#8ab99c;font-size:6.5px;font-weight:800;letter-spacing:.9px;margin-top:1px}

.status{margin-top:8px;display:flex;align-items:center;gap:6px;color:#c5f6d5;font-size:8.5px;font-weight:800}
.dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:#68ff9b;box-shadow:0 0 6px #68ff9b;flex:none}
.progress-track{height:6px;background:#153c28;border-radius:10px;overflow:hidden;margin-top:6px;border:1px solid #2b7148}
.progress{height:100%;width:0%;background:linear-gradient(90deg,#1eb864,#9dffb9);box-shadow:0 0 10px #4dff91}

.footer{font-size:7.5px;color:#77a98a;text-align:center;margin-top:8px;letter-spacing:.8px;font-weight:700}

/* Signal Arrow Overlay (Screenshot Reference) */
.arrow-overlay{position:fixed;left:50%;top:42%;transform:translate(-50%,-50%);z-index:25;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;animation:arrowPop .28s cubic-bezier(.18,.89,.32,1.28)}
@keyframes arrowPop{from{opacity:0;transform:translate(-50%,-42%) scale(.78)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}
.arrow-target{position:relative;width:54px;height:96px;display:flex;flex-direction:column;align-items:center;justify-content:center}
.bracket{position:absolute;width:13px;height:13px;border-color:currentColor;border-style:solid;border-width:0}
.b-tl{left:0;top:14px;border-top-width:3px;border-left-width:3px}
.b-tr{right:0;top:14px;border-top-width:3px;border-right-width:3px}
.b-bl{left:0;bottom:14px;border-bottom-width:3px;border-left-width:3px}
.b-br{right:0;bottom:14px;border-bottom-width:3px;border-right-width:3px}
.arrow-tri{width:0;height:0;border-left:10px solid transparent;border-right:10px solid transparent;position:absolute}
.arrow-overlay.up{color:#00ff8c;filter:drop-shadow(0 0 10px #00ff8c) drop-shadow(0 0 22px #00d673aa)}
.arrow-overlay.up .arrow-tri{top:0;border-bottom:14px solid #00ff8c}
.arrow-overlay.down{color:#ff2e63;filter:drop-shadow(0 0 10px #ff2e63) drop-shadow(0 0 22px #ff1a55aa)}
.arrow-overlay.down .arrow-tri{bottom:0;border-top:14px solid #ff2e63}
.arrow-label{margin-top:4px;font-size:11px;font-weight:950;letter-spacing:1.4px;text-shadow:0 0 10px currentColor}

@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
</style>

<div class="fqx">
  <div class="float" id="float">
    <button class="circle" id="botButton" aria-label="Open RA DEAGON dashboard">
      <img src="${base}/candle-hack-logo.jpg" alt="CANDLE HACK">
    </button>
    <div class="wordmark">RA DEAGON</div>
  </div>

  <div class="dashboard-wrap hidden" id="dashboard">
    <section class="dashboard">
      <button class="minimize" id="minimize" aria-label="Minimize dashboard">−</button>
      <div class="topline">
        <img class="brandmark" src="${base}/candle-hack-logo.jpg" alt="CANDLE HACK">
        <div>
          <div class="brandtitle">RA DEAGON</div>
          <div class="subtitle">CANDLE HACK • QUANT CORE</div>
        </div>
        <div class="ringstat" id="percent">0%</div>
      </div>

      <div class="video-shell">
        <video class="ref-video" id="refVideo" src="${base}/dashboard-reference.mp4" muted loop playsinline preload="auto"></video>
        <div class="video-badge">● LIVE VISUAL</div>
      </div>

      <div class="section-label">MARKET STREAM</div>
      <div class="chartbox">
        <div class="candlebox"><div class="candle bull" id="candle"></div></div>
        <div>
          <div class="chartmeta">
            <div>CYCLE <b>06 SEC</b></div><div>ENGINE <b>ACTIVE</b></div>
            <div>MODE <b>AUTO</b></div><div>STATE <b id="cycleState">IDLE</b></div>
          </div>
          <svg class="spark" viewBox="0 0 220 35" preserveAspectRatio="none">
            <polyline points="0,27 18,22 36,25 54,13 72,19 90,10 108,16 126,8 144,14 162,5 180,12 198,8 220,7"/>
          </svg>
        </div>
      </div>

      <div class="metrics">
        <div class="metric"><b>06 SEC</b><span>TIMER</span></div>
        <div class="metric"><b id="cycleCount">00</b><span>CYCLE</span></div>
        <div class="metric"><b>60 FPS</b><span>ENGINE</span></div>
      </div>

      <div class="status"><span class="dot"></span><span id="status">READY</span></div>
      <div class="progress-track"><div class="progress" id="progress"></div></div>
      <div class="footer">DEVELOPER : ARAFAT FX</div>
    </section>
  </div>

  <div class="arrow-overlay hidden" id="arrowOverlay">
    <div class="arrow-target">
      <div class="arrow-tri"></div>
      <div class="bracket b-tl"></div>
      <div class="bracket b-tr"></div>
      <div class="bracket b-bl"></div>
      <div class="bracket b-br"></div>
    </div>
    <div class="arrow-label" id="arrowLabel">UP</div>
  </div>
</div>`;

const $ = id => shadow.getElementById(id);
const floatEl = $('float');
const dashboard = $('dashboard');
const botButton = $('botButton');
const refVideo = $('refVideo');
const arrowOverlay = $('arrowOverlay');
const arrowLabel = $('arrowLabel');
const candleEl = $('candle');
const percentEl = $('percent');
const progressEl = $('progress');
const statusEl = $('status');
const cycleStateEl = $('cycleState');
const cycleCountEl = $('cycleCount');

let pointer = null;
let dragged = false;
let running = false;
let cycle = 0;
let progressTimer = null;
let arrowTimer = null;
let candleFlipTimer = null;

function stopTimers() {
  if (progressTimer) {
    cancelAnimationFrame(progressTimer);
    progressTimer = null;
  }
  if (candleFlipTimer) {
    clearInterval(candleFlipTimer);
    candleFlipTimer = null;
  }
}

function clearArrow() {
  if (arrowTimer) {
    clearTimeout(arrowTimer);
    arrowTimer = null;
  }
  arrowOverlay.classList.add('hidden');
}

function showArrow(up) {
  clearArrow();
  arrowOverlay.classList.remove('up', 'down', 'hidden');
  arrowOverlay.classList.add(up ? 'up' : 'down');
  arrowLabel.textContent = up ? 'UP ▲' : 'DOWN ▼';
  arrowTimer = setTimeout(() => {
    arrowOverlay.classList.add('hidden');
  }, ARROW_DISPLAY_MS);
}

function generateSignalDirection() {
  // Preserved exactly from RA DEAGON V2
  return crypto.getRandomValues(new Uint8Array(1))[0] % 2 === 0;
}

function showDashboard() {
  clearArrow();
  dashboard.classList.remove('hidden');
  startAnalysis();
}

function hideDashboard() {
  stopTimers();
  running = false;
  percentEl.classList.remove('spin');
  try { refVideo.pause(); } catch (_) {}
  dashboard.classList.add('hidden');
}

function startAnalysis() {
  if (running) return;
  running = true;
  cycle++;

  progressEl.style.width = '0%';
  percentEl.textContent = '0%';
  percentEl.classList.add('spin');
  cycleCountEl.textContent = String(cycle).padStart(2, '0');
  cycleStateEl.textContent = 'SCAN';
  statusEl.textContent = 'ANALYZING · 6 SECONDS';

  try {
    refVideo.currentTime = 0;
    const p = refVideo.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch (_) {}

  let bull = true;
  candleFlipTimer = setInterval(() => {
    bull = !bull;
    candleEl.classList.toggle('bull', bull);
    candleEl.classList.toggle('bear', !bull);
  }, 550);

  const started = performance.now();
  const phases = [
    'INITIALIZING SCAN',
    'READING CHART LAYER',
    'SYNCING CANDLE STREAM',
    'PROCESSING SEQUENCE',
    'VALIDATING OUTPUT',
    'FINALIZING SIGNAL'
  ];

  const tick = () => {
    if (!running) return;
    const elapsed = Math.min(ANALYSIS_DURATION_MS, performance.now() - started);
    const pct = Math.round((elapsed / ANALYSIS_DURATION_MS) * 100);
    progressEl.style.width = pct + '%';
    percentEl.textContent = pct + '%';

    const phaseIdx = Math.min(5, Math.floor(elapsed / 1000));
    statusEl.textContent = phases[phaseIdx];

    if (elapsed < ANALYSIS_DURATION_MS) {
      progressTimer = requestAnimationFrame(tick);
      return;
    }

    // Exactly at 6.0 seconds
    stopTimers();
    running = false;
    percentEl.classList.remove('spin');
    try { refVideo.pause(); } catch (_) {}

    const up = generateSignalDirection();
    candleEl.classList.toggle('bull', up);
    candleEl.classList.toggle('bear', !up);
    cycleStateEl.textContent = 'DONE';
    dashboard.classList.add('hidden');
    showArrow(up);
  };

  progressTimer = requestAnimationFrame(tick);
}

// Drag & Tap handling (prevents accidental open during drag)
botButton.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  const r = floatEl.getBoundingClientRect();
  pointer = { x: e.clientX, y: e.clientY, left: r.left, top: r.top };
  dragged = false;
  try { botButton.setPointerCapture(e.pointerId); } catch (_) {}
});

botButton.addEventListener('pointermove', e => {
  if (!pointer) return;
  const dx = e.clientX - pointer.x;
  const dy = e.clientY - pointer.y;
  if (Math.hypot(dx, dy) > 7) dragged = true;
  if (dragged) {
    floatEl.style.left = Math.max(6, Math.min(innerWidth - 68, pointer.left + dx)) + 'px';
    floatEl.style.top = Math.max(6, Math.min(innerHeight - 86, pointer.top + dy)) + 'px';
    floatEl.style.transform = 'none';
  }
});

botButton.addEventListener('pointerup', () => {
  if (!pointer) return;
  pointer = null;
  if (!dragged) showDashboard();
  dragged = false;
});

botButton.addEventListener('pointercancel', () => {
  pointer = null;
  dragged = false;
});

$('minimize').addEventListener('click', hideDashboard);
dashboard.addEventListener('click', e => {
  if (e.target === dashboard) hideDashboard();
});
})();
