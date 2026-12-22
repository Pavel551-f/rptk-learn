let currentCourse = null;
let currentCourseList = [];
let examplesCatalog = [];
let blueprintTrainer = [];
let exampleFilter = 'turning'; // 'turning' | 'milling'
let tasksMode = 'tasks'; // 'tasks' | 'blueprint'
let trainerFilter = 'turning'; // 'turning' | 'milling'
let activeTab = 'tests';
let notesView = 'systems'; // 'systems' | 'courses' | 'detail'
let selectedSystem = 'fanuc';
const userTaskAnswers = {};
const userTestAnswers = {};
const userBlueprintAnswers = {};

let systemsMeta = [
  { id: 'fanuc', title: 'FANUC', subtitle: 'Стойки Fanuc', notes: [] },
  { id: 'iso', title: 'ISO', subtitle: 'Стандарт ISO 6983', notes: [] }
];

function resolveCoursePath(path) {
  if (!path) return './courses/index.json';
  const trimmed = String(path).trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('/')) return `.${trimmed}`;
  return trimmed.startsWith('./') ? trimmed : `./${trimmed}`;
}

function toAppUrl(relPath) {
  return new URL(resolveCoursePath(relPath), document.baseURI).toString();
}

function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function highlightGcode(code = '') {
  const escaped = escapeHtml(code);
  return escaped
    .replace(/(\;[^\n]*|\([^\)]*\))/g, '<span class="gcode-comment">$1</span>')
    .replace(/\b(N\d+|O\d+)\b/g, '<span class="gcode-line">$1</span>')
    .replace(/\b(G\d+(?:\.\d+)?)\b/g, '<span class="gcode-g">$1</span>')
    .replace(/\b(M\d+)\b/g, '<span class="gcode-m">$1</span>')
    .replace(/\b([XYZUVWABCIJKRFSQP])(-?\d+(?:\.\d+)?)\b/g, '<span class="gcode-axis">$1</span><span class="gcode-num">$2</span>')
    .replace(/\b(T\d+)\b/g, '<span class="gcode-tool">$1</span>');
}

function getDiagramSvg(name) {
  const diagrams = {
    'g90-g91': `
      <svg viewBox="0 0 340 155" width="100%" style="max-width:340px; height:auto; display:block; margin:10px auto;">
        <rect x="2" y="2" width="336" height="151" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="85" y="22" text-anchor="middle" font-size="12" font-weight="900" fill="var(--purple)">G90 (Абсолютные)</text>
        <line x1="25" y1="125" x2="150" y2="125" stroke="var(--muted)" stroke-width="1.5"/>
        <line x1="25" y1="125" x2="25" y2="35" stroke="var(--muted)" stroke-width="1.5"/>
        <circle cx="25" cy="125" r="4" fill="#ef4444"/>
        <text x="19" y="140" font-size="9" font-weight="800" fill="#ef4444">0</text>
        <circle cx="70" cy="100" r="4" fill="var(--blue)"/>
        <text x="64" y="114" font-size="9" font-weight="700" fill="var(--ink)">P1</text>
        <circle cx="125" cy="60" r="4" fill="var(--green)"/>
        <text x="120" y="53" font-size="9" font-weight="700" fill="var(--ink)">P2</text>
        <line x1="25" y1="125" x2="68" y2="101" stroke="var(--blue)" stroke-width="2" stroke-dasharray="4 2"/>
        <line x1="25" y1="125" x2="122" y2="62" stroke="var(--green)" stroke-width="2" stroke-dasharray="4 2"/>
        <line x1="170" y1="18" x2="170" y2="138" stroke="var(--border)" stroke-width="1.5"/>
        <text x="255" y="22" text-anchor="middle" font-size="12" font-weight="900" fill="var(--purple)">G91 (Приращения)</text>
        <line x1="195" y1="125" x2="320" y2="125" stroke="var(--muted)" stroke-width="1.5"/>
        <line x1="195" y1="125" x2="195" y2="35" stroke="var(--muted)" stroke-width="1.5"/>
        <circle cx="195" cy="125" r="4" fill="#ef4444"/>
        <circle cx="240" cy="100" r="4" fill="var(--blue)"/>
        <circle cx="295" cy="60" r="4" fill="var(--green)"/>
        <line x1="195" y1="125" x2="237" y2="101" stroke="var(--blue)" stroke-width="2"/>
        <line x1="240" y1="100" x2="292" y2="62" stroke="var(--green)" stroke-width="2"/>
      </svg>
    `,
    'g00-g03': `
      <svg viewBox="0 0 340 130" width="100%" style="max-width:340px; height:auto; display:block; margin:10px auto;">
        <rect x="2" y="2" width="336" height="126" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>
        <line x1="24" y1="42" x2="115" y2="42" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="6 4"/>
        <text x="128" y="46" font-size="11" font-weight="800" fill="#ef4444">G00 — Холостой ход</text>
        <line x1="24" y1="74" x2="115" y2="74" stroke="var(--green)" stroke-width="3"/>
        <text x="128" y="78" font-size="11" font-weight="800" fill="var(--green)">G01 — Резание по прямой (F)</text>
        <path d="M 24 110 A 45 25 0 0 1 115 110" fill="none" stroke="var(--blue)" stroke-width="3"/>
        <text x="128" y="110" font-size="11" font-weight="800" fill="var(--blue)">G02 / G03 — Дуга</text>
      </svg>
    `,
    'drill-cone': `
      <svg viewBox="0 0 340 145" width="100%" style="max-width:340px; height:auto; display:block; margin:10px auto;">
        <rect x="2" y="2" width="336" height="141" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>
        <rect x="45" y="72" width="250" height="44" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
        <polygon points="145,20 195,20 195,88 170,116 145,88" fill="#e2e8f0" stroke="var(--blue)" stroke-width="2"/>
        <line x1="120" y1="88" x2="220" y2="88" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="4 3"/>
        <line x1="120" y1="116" x2="220" y2="116" stroke="var(--purple)" stroke-width="1.2" stroke-dasharray="4 3"/>
        <text x="235" y="92" font-size="10" font-weight="800" fill="#ef4444">Z (отв.)</text>
        <text x="235" y="118" font-size="10" font-weight="800" fill="var(--purple)">+ 0.3 × D</text>
        <text x="170" y="54" text-anchor="middle" font-size="11" font-weight="900" fill="var(--ink)">D</text>
        <text x="170" y="134" text-anchor="middle" font-size="10" font-weight="800" fill="var(--muted)">Компенсация конуса сверла (118°)</text>
      </svg>
    `,
    'drawing-turning-shaft': `
      <svg viewBox="0 0 360 175" width="100%" style="max-width:360px; height:auto; display:block; margin:10px auto;">
        <rect x="2" y="2" width="356" height="171" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>
        <line x1="18" y1="92" x2="342" y2="92" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="10 4 2 4"/>
        <path d="M 60 44 L 210 44 L 210 66 L 282 66 L 296 80 L 296 104 L 282 118 L 210 118 L 210 140 L 60 140 Z"
              fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
        <line x1="210" y1="146" x2="210" y2="162" stroke="var(--ink)" stroke-width="1"/>
        <line x1="296" y1="110" x2="296" y2="162" stroke="var(--ink)" stroke-width="1"/>
        <line x1="210" y1="156" x2="296" y2="156" stroke="var(--blue)" stroke-width="1.5"/>
        <text x="253" y="152" text-anchor="middle" font-size="10" font-weight="800" fill="var(--blue)">25</text>
        <line x1="60" y1="146" x2="60" y2="162" stroke="var(--ink)" stroke-width="1"/>
        <line x1="60" y1="156" x2="210" y2="156" stroke="var(--ink)" stroke-width="1.2"/>
        <text x="135" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">35</text>
        <text x="315" y="88" font-size="10" font-weight="900" fill="var(--green)">Ø36</text>
        <text x="24" y="96" font-size="10" font-weight="900" fill="var(--ink)">Ø50</text>
        <text x="292" y="56" font-size="10" font-weight="800" fill="var(--purple)">1.5×45°</text>
      </svg>
    `,
    'drawing-turning-thread': `
      <svg viewBox="0 0 360 175" width="100%" style="max-width:360px; height:auto; display:block; margin:10px auto;">
        <rect x="2" y="2" width="356" height="171" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>
        <line x1="18" y1="90" x2="342" y2="90" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="10 4 2 4"/>
        <rect x="55" y="52" width="140" height="76" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
        <rect x="195" y="66" width="18" height="48" fill="var(--surface)" stroke="#0f172a" stroke-width="1.8"/>
        <rect x="213" y="60" width="84" height="60" fill="#e2e8f0" stroke="var(--blue)" stroke-width="2" stroke-dasharray="4 2"/>
        <text x="255" y="45" text-anchor="middle" font-size="11" font-weight="900" fill="var(--blue)">M20×1.5</text>
        <line x1="213" y1="145" x2="297" y2="145" stroke="var(--purple)" stroke-width="1.5"/>
        <text x="255" y="160" text-anchor="middle" font-size="10" font-weight="800" fill="var(--purple)">L = 22 (канавка Ø17)</text>
      </svg>
    `,
    'drawing-turning-groove': `
      <svg viewBox="0 0 360 175" width="100%" style="max-width:360px; height:auto; display:block; margin:10px auto;">
        <rect x="2" y="2" width="356" height="171" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>
        <line x1="18" y1="90" x2="342" y2="90" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="10 4 2 4"/>
        <rect x="55" y="48" width="240" height="84" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
        <rect x="206" y="64" width="22" height="52" fill="var(--surface)" stroke="var(--purple)" stroke-width="2"/>
        <text x="217" y="40" text-anchor="middle" font-size="10" font-weight="900" fill="var(--purple)">Z-18 · 3мм</text>
        <text x="217" y="156" text-anchor="middle" font-size="10" font-weight="800" fill="var(--blue)">Дно Ø32 (верх Ø40)</text>
      </svg>
    `,
    'drawing-turning-taper': `
      <svg viewBox="0 0 360 175" width="100%" style="max-width:360px; height:auto; display:block; margin:10px auto;">
        <rect x="2" y="2" width="356" height="171" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>
        <line x1="18" y1="90" x2="342" y2="90" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="10 4 2 4"/>
        <polygon points="65,46 185,46 295,68 295,112 185,134 65,134" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
        <text x="318" y="94" font-size="10" font-weight="900" fill="var(--green)">Ø28</text>
        <text x="28" y="94" font-size="10" font-weight="900" fill="var(--ink)">Ø44</text>
        <text x="240" y="156" text-anchor="middle" font-size="10" font-weight="800" fill="var(--blue)">L = 30</text>
      </svg>
    `,
    'drawing-milling-plate': `
      <svg viewBox="0 0 360 185" width="100%" style="max-width:360px; height:auto; display:block; margin:10px auto;">
        <rect x="2" y="2" width="356" height="181" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>
        <rect x="70" y="34" width="220" height="114" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
        <line x1="180" y1="20" x2="180" y2="162" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="8 4 2 4"/>
        <line x1="52" y1="91" x2="308" y2="91" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="8 4 2 4"/>
        <circle cx="180" cy="91" r="4" fill="#ef4444"/>
        <text x="187" y="105" font-size="9" font-weight="900" fill="#ef4444">G54</text>
        <circle cx="115" cy="57" r="7" fill="var(--surface)" stroke="var(--blue)" stroke-width="2"/>
        <circle cx="245" cy="57" r="7" fill="var(--surface)" stroke="var(--blue)" stroke-width="2"/>
        <circle cx="245" cy="125" r="7" fill="var(--surface)" stroke="var(--blue)" stroke-width="2"/>
        <circle cx="115" cy="125" r="7" fill="var(--surface)" stroke="var(--blue)" stroke-width="2"/>
        <text x="180" y="28" text-anchor="middle" font-size="10" font-weight="900" fill="var(--ink)">100</text>
        <text x="44" y="95" text-anchor="middle" font-size="10" font-weight="900" fill="var(--ink)" transform="rotate(-90 44 95)">80</text>
        <text x="275" y="168" text-anchor="middle" font-size="10" font-weight="800" fill="var(--blue)">4×Ø8.5 (Z-14)</text>
      </svg>
    `,
    'drawing-milling-island': `
      <svg viewBox="0 0 360 185" width="100%" style="max-width:360px; height:auto; display:block; margin:10px auto;">
        <rect x="2" y="2" width="356" height="181" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>
        <rect x="65" y="30" width="230" height="124" rx="14" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
        <rect x="132" y="62" width="96" height="60" rx="6" fill="var(--surface)" stroke="var(--green)" stroke-width="2.2"/>
        <text x="180" y="96" text-anchor="middle" font-size="10" font-weight="900" fill="var(--green)">36×24 (Z0)</text>
        <text x="180" y="22" text-anchor="middle" font-size="10" font-weight="900" fill="var(--ink)">Карман 80×60 (Z−8)</text>
        <text x="180" y="170" text-anchor="middle" font-size="10" font-weight="800" fill="var(--blue)">Углы R6 · G41/G42</text>
      </svg>
    `,
    'drawing-milling-boltcircle': `
      <svg viewBox="0 0 360 185" width="100%" style="max-width:360px; height:auto; display:block; margin:10px auto;">
        <rect x="2" y="2" width="356" height="181" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>
        <circle cx="180" cy="92" r="56" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
        <circle cx="180" cy="92" r="40" fill="none" stroke="var(--blue)" stroke-width="1.4" stroke-dasharray="5 3"/>
        <circle cx="220" cy="92" r="5" fill="var(--purple)"/>
        <circle cx="200" cy="126.6" r="5" fill="var(--purple)"/>
        <circle cx="160" cy="126.6" r="5" fill="var(--purple)"/>
        <circle cx="140" cy="92" r="5" fill="var(--purple)"/>
        <circle cx="160" cy="57.4" r="5" fill="var(--purple)"/>
        <circle cx="200" cy="57.4" r="5" fill="var(--purple)"/>
        <text x="180" y="170" text-anchor="middle" font-size="10" font-weight="800" fill="var(--blue)">6×Ø6.5 по Ø80 · Фланец Ø110</text>
      </svg>
    `,
    'drawing-milling-chamfer': `
      <svg viewBox="0 0 360 180" width="100%" style="max-width:360px; height:auto; display:block; margin:10px auto;">
        <rect x="2" y="2" width="356" height="176" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>
        <polygon points="75,38 255,38 285,68 285,142 75,142" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
        <line x1="255" y1="38" x2="285" y2="68" stroke="var(--purple)" stroke-width="3"/>
        <text x="292" y="34" font-size="10" font-weight="900" fill="var(--purple)">C2 (45°)</text>
        <text x="180" y="162" text-anchor="middle" font-size="10" font-weight="800" fill="var(--blue)">Контур с фаской · G41/G42</text>
      </svg>
    `
  };
  return diagrams[name] || '';
}

function injectAppStyles() {
  if (document.getElementById('cnc-app-styles')) return;
  const style = document.createElement('style');
  style.id = 'cnc-app-styles';
  style.textContent = `
    .is-hidden { display:none !important; }
    .cnc-header { display:flex; flex-direction:column; gap:4px; margin-bottom:14px; }
    .cnc-header h1 { margin:0; font-size:21px; font-weight:900; color:var(--ink); }
    .cnc-subtitle { font-size:12.5px; color:var(--muted); font-weight:700; }
    .cnc-filter-row { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px; }
    .cnc-chip {
      padding:7px 12px; border-radius:999px; border:1.5px solid var(--border);
      background:var(--surface); color:var(--ink); font-weight:800; font-size:12px; cursor:pointer;
    }
    .cnc-chip.is-active { background:var(--purple); border-color:var(--purple-dark); color:#fff; }
    .cnc-progress {
      height:7px; border-radius:999px; background:var(--surface-soft);
      border:1px solid var(--border); overflow:hidden; margin-bottom:12px;
    }
    .cnc-progress > span { display:block; height:100%; background:var(--green); transition:width 0.2s ease; }
    .cnc-menu-list { display:flex; flex-direction:column; gap:10px; }
    .cnc-menu-card {
      width:100%; display:flex; align-items:center; justify-content:space-between; gap:12px;
      padding:15px; border-radius:18px; border:1.5px solid var(--border);
      background:var(--surface); color:var(--ink); text-align:left; cursor:pointer;
      box-shadow:0 4px 12px rgba(0,0,0,0.04); transition:transform 0.12s ease;
    }
    .cnc-menu-card:active { transform:scale(0.98); }
    .cnc-menu-title { font-size:15px; font-weight:900; margin-bottom:3px; }
    .cnc-menu-sub { font-size:12px; color:var(--muted); font-weight:600; line-height:1.35; }
    .cnc-menu-arrow { font-size:18px; font-weight:900; color:var(--purple); flex-shrink:0; }
    .cnc-back-btn {
      display:inline-flex; align-items:center; gap:6px; margin-bottom:12px;
      padding:8px 13px; border-radius:12px; border:1.5px solid var(--border);
      background:var(--surface); color:var(--ink); font-weight:800; font-size:13px; cursor:pointer;
    }
    .cnc-card {
      border:1.5px solid var(--border); border-left:4px solid var(--purple);
      border-radius:18px; padding:15px; margin-bottom:14px;
      background:var(--surface); color:var(--ink);
    }
    .cnc-card.is-solved { border-color: var(--green); border-left-color: var(--green); }
    .cnc-card.is-failed { border-color: var(--red); border-left-color: var(--red); }
    .cnc-card h3 { margin:0 0 8px; font-size:16px; font-weight:900; }
    .cnc-meta-badge {
      display:inline-block; font-size:11px; font-weight:900; padding:3px 8px;
      border-radius:8px; background:var(--surface-soft); color:var(--purple); margin-bottom:8px;
    }
    .cnc-list { margin:0; padding-left:18px; line-height:1.48; }
    .cnc-list li { margin-bottom:5px; font-size:13.5px; }
    .cnc-list code {
      font-family:ui-monospace,Consolas,monospace; font-weight:800;
      color:var(--purple); background:var(--surface-soft); padding:2px 6px; border-radius:6px;
    }
    .cnc-code-wrap { position:relative; }
    .cnc-copy-btn {
      position:absolute; top:8px; right:8px; z-index:2;
      padding:5px 10px; border-radius:8px; border:1px solid rgba(255,255,255,0.22);
      background:rgba(15,23,42,0.85); color:#e2e8f0; font-size:11px; font-weight:800;
      cursor:pointer;
    }
    .cnc-copy-btn.is-copied { border-color:var(--green); color:#4ade80; }
    .cnc-code {
      margin:10px 0; padding:12px; border-radius:12px; background:#0f172a; color:#e2e8f0;
      overflow-x:auto; font-family:ui-monospace,Consolas,monospace; font-size:12.5px; line-height:1.5;
    }
    .gcode-g { color:#38bdf8; font-weight:700; }
    .gcode-m { color:#f472b6; font-weight:700; }
    .gcode-axis { color:#4ade80; }
    .gcode-num { color:#fde047; }
    .gcode-tool { color:#fb923c; font-weight:700; }
    .gcode-line { color:#94a3b8; }
    .gcode-comment { color:#64748b; font-style:italic; }
    .cnc-check-row { display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; }
    .cnc-input {
      flex:1; min-width:180px; padding:10px 12px; border-radius:12px;
      border:1.5px solid var(--border); background:var(--surface-soft); color:var(--ink); font:inherit; font-weight:700;
    }
    .cnc-textarea {
      width:100%; min-height:150px; padding:11px 12px; border-radius:12px; box-sizing:border-box;
      border:1.5px solid var(--border); background:var(--surface-soft); color:var(--ink);
      font-family:ui-monospace,Consolas,monospace; font-size:12.5px; line-height:1.45; resize:vertical;
    }
    .cnc-btn {
      padding:10px 16px; border-radius:12px; border:0; background:var(--green); color:#fff;
      font-weight:900; cursor:pointer; box-shadow:0 3px 0 var(--green-dark);
    }
    .cnc-btn-secondary {
      padding:10px 14px; border-radius:12px; border:1.5px solid var(--border);
      background:var(--surface-soft); color:var(--ink); font-weight:800; cursor:pointer;
    }
    .cnc-feedback { margin-top:8px; font-size:12.5px; font-weight:800; }
    .cnc-feedback.ok, .cnc-feedback .ok { color:var(--green); }
    .cnc-feedback.err, .cnc-feedback .err { color:var(--red); }
    .cnc-audit-list { margin:10px 0 0; padding-left:18px; font-size:12.5px; line-height:1.5; }
    .cnc-audit-list li.warn { color:var(--red); font-weight:700; }
    .cnc-audit-list li.ok { color:var(--green); font-weight:700; }
    .cnc-task-actions { display:flex; gap:8px; flex-wrap:wrap; align-items:center; margin-top:10px; }
    .cnc-hint-btn {
      padding:6px 11px; border-radius:10px; border:1.5px solid var(--border);
      background:var(--surface-soft); color:var(--purple); font-weight:800; font-size:12px; cursor:pointer;
    }
    .cnc-hint-box {
      margin-top:8px; padding:10px 12px; border-radius:12px;
      background:var(--surface-soft); border-left:3px solid var(--purple);
      font-size:12.5px; color:var(--ink); line-height:1.45;
    }
    .cnc-explain { margin-top:8px; font-size:12.5px; color:var(--muted); line-height:1.45; }
    .cnc-options { display:flex; flex-direction:column; gap:8px; margin-top:10px; }
    .cnc-option {
      text-align:left; padding:11px 13px; border-radius:12px;
      border:1.5px solid var(--border); background:var(--surface-soft); color:var(--ink);
      font-weight:700; font-size:13px; cursor:pointer;
    }
    .cnc-option.is-correct { border-color:var(--green); background:rgba(72,184,75,0.16); }
    .cnc-option.is-wrong { border-color:var(--red); background:rgba(255,75,75,0.16); }
    .about-list { display:flex; flex-direction:column; gap:8px; margin:0; padding:0; list-style:none; }
    .about-list li {
      padding:9px 12px; border-radius:12px; background:var(--surface-soft);
      font-size:12.5px; font-weight:700; display:flex; justify-content:space-between; gap:8px;
    }
    .about-list span { color:var(--muted); font-weight:600; }
    #panel-settings { font-size:13px; }
    #panel-settings label { font-size:12.5px !important; }
    #bottomDock .dock-btn { padding:6px 2px !important; min-width:0 !important; gap:3px !important; }
    #bottomDock .dock-label {
      font-size:10px !important; line-height:1.1 !important;
      white-space:nowrap !important; letter-spacing:-0.02em !important;
    }
    .cnc-cheat-fab {
      position:fixed; right:14px; bottom:86px; z-index:40;
      padding:10px 14px; border-radius:999px; border:0;
      background:var(--purple); color:#fff; font-weight:900; font-size:12px;
      box-shadow:0 4px 14px rgba(0,0,0,0.22); cursor:pointer;
    }
    .cnc-cheat-modal {
      position:fixed; inset:0; z-index:60; background:rgba(15,23,42,0.55);
      display:flex; align-items:flex-end; justify-content:center; padding:12px;
    }
    .cnc-cheat-modal.is-hidden { display:none !important; }
    .cnc-cheat-sheet {
      width:100%; max-width:460px; max-height:78vh; overflow-y:auto;
      background:var(--surface); color:var(--ink); border:1.5px solid var(--border);
      border-radius:20px; padding:16px;
    }
    .cnc-cheat-head {
      display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;
    }
    .cnc-cheat-head h3 { margin:0; font-size:16px; font-weight:900; }
    .cnc-cheat-close {
      border:1.5px solid var(--border); background:var(--surface-soft); color:var(--ink);
      border-radius:10px; padding:6px 10px; font-weight:900; cursor:pointer;
    }
  `;
  document.head.appendChild(style);
}

function analyzeUserGcode(code = '', drillDiameter = 0) {
  const raw = String(code || '').trim();
  if (!raw) {
    return {
      issues: ['Вставь фрагмент G-кода перед проверкой.'],
      goods: [],
      report: ''
    };
  }

  const issues = [];
  const goods = [];

  // Убираем комментарии, но сохраняем строки и номера кадров для понятного отчёта.
  const sourceLines = raw.split(/\r?\n/);
  const blocks = [];

  sourceLines.forEach((sourceLine, index) => {
    let codePart = '';
    let commentDepth = 0;

    for (let i = 0; i < sourceLine.length; i += 1) {
      const ch = sourceLine[i];

      if (ch === '(') {
        commentDepth += 1;
        continue;
      }
      if (ch === ')' && commentDepth > 0) {
        commentDepth -= 1;
        continue;
      }
      if (ch === ';' && commentDepth === 0) break;
      if (commentDepth === 0) codePart += ch;
    }

    const clean = codePart.toUpperCase().trim();
    if (!clean) return;

    // Читаем слова G-кода без привязки к пробелам: G01Z0.F300 и G01 Z0 F300 равнозначны.
    const words = [];
    const wordRegex = /([A-Z])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))/g;
    let match;

    while ((match = wordRegex.exec(clean)) !== null) {
      words.push({
        letter: match[1],
        value: Number(match[2]),
        rawValue: match[2],
        token: `${match[1]}${match[2]}`
      });
    }

    blocks.push({
      lineNumber: index + 1,
      text: clean,
      words
    });
  });

  const codeOnlyText = blocks.map((block) => block.text).join('\n');
  if (/\d,\d/.test(codeOnlyText)) {
    issues.push('Найдены десятичные запятые (например, 52,5). Для большинства систем ЧПУ в числах используют точку: 52.5.');
  }

  // G00 не выполняет рабочее перемещение с подачей F. F в том же кадре
  // не означает, что G00 превратился в G01; на разных стойках обработка F
  // в таком кадре может отличаться, поэтому это справка, а не ошибка.
  blocks.forEach((block) => {
    const hasRapid = block.words.some((word) => word.letter === 'G' && Math.abs(word.value) < 0.000001);
    const feedWord = block.words.find((word) => word.letter === 'F');

    if (hasRapid && feedWord) {
      goods.push(
        `Кадр ${block.lineNumber}: F${feedWord.rawValue} записана вместе с G00. G00 выполняет быстрый ход, а не рабочую подачу; значение F может сохраняться для последующих движений G01 — проверь поведение своей стойки.`
      );
    }
  });

  // Проверяем циклы по порядку: сохраняем первый кадр незакрытого цикла до G80.
  let activeCycleLine = null;
  blocks.forEach((block) => {
    const gCodes = block.words
      .filter((word) => word.letter === 'G')
      .map((word) => Math.round(word.value * 100) / 100);

    if (activeCycleLine === null && gCodes.some((g) => [73, 81, 83, 84].includes(g))) {
      activeCycleLine = block.lineNumber;
    }
    if (gCodes.includes(80)) {
      activeCycleLine = null;
    }
  });

  if (activeCycleLine !== null) {
    issues.push(`Цикл сверления/резьбы включён (кадр ${activeCycleLine}), но после него не найден G80 для отмены цикла.`);
  }

  // Аналогично проверяем коррекцию радиуса: сохраняем первый кадр G41/G42 до G40.
  let compensationLine = null;
  blocks.forEach((block) => {
    const gCodes = block.words
      .filter((word) => word.letter === 'G')
      .map((word) => Math.round(word.value * 100) / 100);

    if (compensationLine === null && (gCodes.includes(41) || gCodes.includes(42))) {
      compensationLine = block.lineNumber;
    }
    if (gCodes.includes(40)) {
      compensationLine = null;
    }
  });

  if (compensationLine !== null) {
    issues.push(`Включена коррекция радиуса G41/G42 (кадр ${compensationLine}), но после неё не найден G40 для отмены.`);
  }

  const hasM30 = blocks.some((block) =>
    block.words.some((word) => word.letter === 'M' && Math.round(word.value * 100) / 100 === 30)
  );

  if (!hasM30) {
    issues.push('Не найден M30 (конец программы). Если это полный текст управляющей программы, проверь завершение.');
  }

  // Дополнительная подсказка о подаче: учитываем F в любом кадре,
  // не приписывая её всем G00 в программе.
  const hasG01 = blocks.some((block) =>
    block.words.some((word) => word.letter === 'G' && Math.round(word.value * 100) / 100 === 1)
  );
  const hasFeed = blocks.some((block) => block.words.some((word) => word.letter === 'F'));

  if (hasG01 && !hasFeed) {
    issues.push('Найдены движения G01, но в программе не задано ни одного значения F. Проверь, задана ли рабочая подача модально или в другом фрагменте.');
  }

  const diameter = Number(drillDiameter);
  if (Number.isFinite(diameter) && diameter > 0) {
    const cone = Number((diameter * 0.3).toFixed(2));
    const negativeZ = [];

    blocks.forEach((block) => {
      block.words.forEach((word) => {
        if (word.letter === 'Z' && word.value < 0) negativeZ.push(Math.abs(word.value));
      });
    });

    if (negativeZ.length) {
      const depth = Math.max(...negativeZ);
      const calcTotal = Number((depth + cone).toFixed(2));
      goods.push(`Для сверла Ø${diameter} мм ориентировочная поправка на конус 118° составляет ${cone} мм. При максимальной отрицательной координате Z−${depth} ориентир полной глубины: около Z−${calcTotal} мм. Проверь расчёт по чертежу и геометрии конкретного сверла.`);
    } else {
      goods.push(`Для сверла Ø${diameter} мм ориентировочная поправка на конус 118° составляет ${cone} мм. Отрицательная координата Z в коде не найдена, поэтому глубину автоматически не рассчитывал.`);
    }
  }

  if (!issues.length && !goods.length) {
    goods.push('По базовым проверкам явных проблем не найдено. Это не заменяет проверку управляющей программы на симуляторе и у наладчика.');
  } else if (!issues.length) {
    goods.push('Критичных замечаний по выполненным базовым проверкам не найдено. Информационные подсказки приведены выше.');
  }

  const report = [
    'Проверка G-кода (профиль):',
    ...issues.map((item) => `- ОШИБКА/ВНИМАНИЕ: ${item}`),
    ...goods.map((item) => `- ОК/СПРАВКА: ${item}`),
    '',
    'Код:',
    raw
  ].join('\n');

  return { issues, goods, report };
}

function buildShell() {
  injectAppStyles();
  const root = document.getElementById('appContainer') || document.body;
  if (document.getElementById('panel-tests')) return;

  root.innerHTML = `
    <header class="cnc-header">
      <h1 id="course-title">CNC Lab</h1>
      <div class="cnc-subtitle" id="tab-subtitle">Проверка знаний</div>
    </header>
    <section id="panel-tests" class="cnc-panel"></section>
    <section id="panel-tasks" class="cnc-panel is-hidden">
      <div class="cnc-filter-row" id="tasks-mode-switch">
        <button type="button" class="cnc-chip is-active" data-mode="tasks">Задачи</button>
        <button type="button" class="cnc-chip" data-mode="blueprint">Тренажёр по чертежам</button>
      </div>
      <div id="tasks-list-wrap"></div>
      <div id="blueprint-wrap" class="is-hidden">
        <div class="cnc-filter-row" id="trainer-filters">
          <button type="button" class="cnc-chip is-active" data-filter="turning">Токарные</button>
          <button type="button" class="cnc-chip" data-filter="milling">Фрезерные</button>
        </div>
        <div id="blueprint-trainer"></div>
      </div>
    </section>
    <section id="panel-examples" class="cnc-panel is-hidden">
      <div class="cnc-filter-row" id="examples-filters">
        <button type="button" class="cnc-chip is-active" data-filter="turning">Токарные</button>
        <button type="button" class="cnc-chip" data-filter="milling">Фрезерные</button>
      </div>
      <div id="examples-list"></div>
    </section>
    <section id="panel-notes" class="cnc-panel is-hidden">
      <div id="notes-systems-view"></div>
      <div id="notes-courses-view" class="is-hidden">
        <button type="button" class="cnc-back-btn" id="btnBackToSystems">← Назад к стойкам</button>
        <div id="notes-system-notes"></div>
        <div id="notes-courses-list"></div>
      </div>
      <div id="notes-detail-view" class="is-hidden">
        <button type="button" class="cnc-back-btn" id="btnBackToCourses">← Назад к списку</button>
        <div id="theory-container"></div>
      </div>
    </section>
    <section id="panel-settings" class="cnc-panel is-hidden">
      <div class="cnc-card" id="codeCheckerCard">
        <h3>Проверить код</h3>
        <p style="font-size:12.5px; color:var(--muted); margin:0 0 8px;">
          Вставь свой G-код с пары — проверим базовые ошибки и скопируем отчёт для глубокой проверки в чате.
        </p>
        <textarea id="userCodeInput" class="cnc-textarea" placeholder="Например:&#10;G73 X-30. Y20. Z-10. R4. Q3. F100. M8;&#10;G80;"></textarea>
        <div class="cnc-check-row">
          <input type="number" id="drillDiameterInput" class="cnc-input" placeholder="Ø сверла (необяз., напр. 8)" step="0.5" min="0">
          <button type="button" class="cnc-btn" id="btnCheckUserCode">Проверить код</button>
          <button type="button" class="cnc-btn-secondary" id="btnCopyAuditReport">Копировать отчёт</button>
        </div>
        <div id="codeAuditResult"></div>
      </div>
      <div class="cnc-card">
        <h3>Оформление</h3>
        <div class="theme-pills">
          <button type="button" class="theme-pill" id="btnLightTheme">☀️ Светлая</button>
          <button type="button" class="theme-pill" id="btnDarkTheme">🌙 Тёмная</button>
        </div>
      </div>
      <div class="cnc-card">
        <h3>Шпаргалка</h3>
        <label style="display:flex; align-items:center; gap:10px; font-weight:700; font-size:12.5px; cursor:pointer;">
          <input type="checkbox" id="toggleCheatSheet" style="width:18px; height:18px;">
          Показывать кнопку «Шпаргалка» поверх экрана
        </label>
      </div>
      <div class="cnc-card">
        <h3>О приложении</h3>
        <ul class="about-list">
          <li>Раздел <span>G-код, примеры и чертежи</span></li>
          <li>Оборудование <span>Наладка станков ЧПУ</span></li>
          <li>Стойки <span>FANUC / ISO</span></li>
          <li>Версия <span>2.4</span></li>
        </ul>
      </div>
    </section>
    <button type="button" class="cnc-cheat-fab is-hidden" id="cheatFab">Шпаргалка</button>
    <div class="cnc-cheat-modal is-hidden" id="cheatModal">
      <div class="cnc-cheat-sheet">
        <div class="cnc-cheat-head">
          <h3>Быстрая шпаргалка ЧПУ</h3>
          <button type="button" class="cnc-cheat-close" id="cheatClose">✕</button>
        </div>
        <ul class="cnc-list">
          <li><code>G20 / G21</code> — дюймы / миллиметры</li>
          <li><code>G90 / G91</code> — абсолютные / приращения</li>
          <li><code>G94 / G95</code> — мм/мин / мм/об</li>
          <li><code>G96 / G97</code> — пост. скорость резания / пост. обороты</li>
          <li><code>G17 / G18 / G19</code> — плоскости XY / ZX / YZ</li>
          <li><code>G40 / G49 / G80</code> — отмена радиуса / длины / циклов</li>
          <li><code>M03 / M04 / M05</code> — шпиндель по ЧС / против / стоп</li>
          <li><code>M06</code> — смена инструмента</li>
          <li><code>M08 / M09</code> — СОЖ вкл / выкл</li>
          <li><code>M00 / M01 / M30</code> — стоп / по выбору / конец УП</li>
        </ul>
      </div>
    </div>
  `;

  document.getElementById('btnBackToSystems')?.addEventListener('click', () => renderNotesSystems());
  document.getElementById('btnBackToCourses')?.addEventListener('click', () => renderNotesCourses(selectedSystem));

  let lastAuditReport = '';
  document.getElementById('btnCheckUserCode')?.addEventListener('click', () => {
    const codeVal = document.getElementById('userCodeInput')?.value || '';
    const dVal = Number(document.getElementById('drillDiameterInput')?.value || 0);
    const res = analyzeUserGcode(codeVal, dVal);
    lastAuditReport = res.report;
    const out = document.getElementById('codeAuditResult');
    if (!out) return;
    const lines = [
      ...(res.issues || []).map((t) => `<li class="warn">${escapeHtml(t)}</li>`),
      ...(res.goods || []).map((t) => `<li class="ok">${escapeHtml(t)}</li>`)
    ];
    out.innerHTML = `<ul class="cnc-audit-list">${lines.join('')}</ul>`;
  });

  document.getElementById('btnCopyAuditReport')?.addEventListener('click', async () => {
    const codeVal = document.getElementById('userCodeInput')?.value || '';
    const dVal = Number(document.getElementById('drillDiameterInput')?.value || 0);
    const text = lastAuditReport || analyzeUserGcode(codeVal, dVal).report;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    const btn = document.getElementById('btnCopyAuditReport');
    if (btn) {
      const prev = btn.textContent;
      btn.textContent = 'Скопировано';
      setTimeout(() => { btn.textContent = prev; }, 1500);
    }
  });

  document.querySelectorAll('#tasks-mode-switch .cnc-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      tasksMode = chip.dataset.mode || 'tasks';
      document.querySelectorAll('#tasks-mode-switch .cnc-chip').forEach((c) => c.classList.toggle('is-active', c === chip));
      document.getElementById('tasks-list-wrap')?.classList.toggle('is-hidden', tasksMode !== 'tasks');
      document.getElementById('blueprint-wrap')?.classList.toggle('is-hidden', tasksMode !== 'blueprint');
      if (tasksMode === 'blueprint') renderBlueprintTrainer(blueprintTrainer);
      updateTasksSubtitle();
    });
  });

  document.querySelectorAll('#examples-filters .cnc-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      exampleFilter = chip.dataset.filter || 'turning';
      document.querySelectorAll('#examples-filters .cnc-chip').forEach((c) => c.classList.toggle('is-active', c === chip));
      renderExamples(examplesCatalog);
    });
  });

  document.querySelectorAll('#trainer-filters .cnc-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      trainerFilter = chip.dataset.filter || 'turning';
      document.querySelectorAll('#trainer-filters .cnc-chip').forEach((c) => c.classList.toggle('is-active', c === chip));
      renderBlueprintTrainer(blueprintTrainer);
    });
  });

  const cheatToggle = document.getElementById('toggleCheatSheet');
  const cheatFab = document.getElementById('cheatFab');
  const cheatModal = document.getElementById('cheatModal');
  const cheatClose = document.getElementById('cheatClose');

  const applyCheat = (on) => {
    if (cheatToggle) cheatToggle.checked = on;
    cheatFab?.classList.toggle('is-hidden', !on);
    localStorage.setItem('cnc-cheat-enabled', on ? '1' : '0');
  };

  applyCheat(localStorage.getItem('cnc-cheat-enabled') === '1');
  cheatToggle?.addEventListener('change', (e) => applyCheat(e.target.checked));
  cheatFab?.addEventListener('click', () => cheatModal?.classList.remove('is-hidden'));
  cheatClose?.addEventListener('click', () => cheatModal?.classList.add('is-hidden'));
  cheatModal?.addEventListener('click', (e) => {
    if (e.target === cheatModal) cheatModal.classList.add('is-hidden');
  });

  initTheme();
  bindBottomDock();
}

function updateTasksSubtitle() {
  const subEl = document.getElementById('tab-subtitle');
  if (!subEl || activeTab !== 'tasks') return;
  if (tasksMode === 'blueprint') {
    const filtered = blueprintTrainer.filter((q) => q.machineType === trainerFilter);
    const ok = filtered.filter((q) => userBlueprintAnswers[q.id] === q.answer).length;
    subEl.textContent = `Тренажёр чертежей: ${ok} из ${filtered.length} решено`;
  } else {
    const tasks = currentCourse?.tasks || [];
    const ok = tasks.filter((t) => userTaskAnswers[t.id] && evaluateTask(t, userTaskAnswers[t.id]).ok).length;
    subEl.textContent = `Задачи: ${ok} из ${tasks.length} решено`;
  }
}

function initTheme() {
  const saved = localStorage.getItem('cnc-theme') || 'light';
  const apply = (theme) => {
    document.body.classList.toggle('theme-dark', theme === 'dark');
    localStorage.setItem('cnc-theme', theme);
    document.getElementById('btnLightTheme')?.classList.toggle('active', theme === 'light');
    document.getElementById('btnDarkTheme')?.classList.toggle('active', theme === 'dark');
  };
  apply(saved);
  document.getElementById('btnLightTheme')?.addEventListener('click', () => apply('light'));
  document.getElementById('btnDarkTheme')?.addEventListener('click', () => apply('dark'));
}

function setNotesView(view) {
  notesView = view;
  document.getElementById('notes-systems-view')?.classList.toggle('is-hidden', view !== 'systems');
  document.getElementById('notes-courses-view')?.classList.toggle('is-hidden', view !== 'courses');
  document.getElementById('notes-detail-view')?.classList.toggle('is-hidden', view !== 'detail');

  const titleEl = document.getElementById('course-title');
  const subEl = document.getElementById('tab-subtitle');
  if (view === 'systems') {
    if (titleEl) titleEl.textContent = 'Конспекты';
    if (subEl) subEl.textContent = 'Выбери стойку: FANUC или ISO';
  } else if (view === 'courses') {
    const sys = systemsMeta.find((s) => s.id === selectedSystem);
    if (titleEl) titleEl.textContent = sys ? sys.title : 'Конспекты';
    if (subEl) subEl.textContent = 'Выбери тему конспекта';
  } else if (view === 'detail') {
    if (titleEl && currentCourse?.title) titleEl.textContent = currentCourse.title;
    if (subEl) subEl.textContent = 'Справочник и схемы';
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderNotesSystems() {
  setNotesView('systems');
  const el = document.getElementById('notes-systems-view');
  if (!el) return;
  el.innerHTML = '<div class="cnc-menu-list"></div>';
  const list = el.firstElementChild;

  systemsMeta.forEach((sys) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cnc-menu-card';
    btn.innerHTML = `
      <div>
        <div class="cnc-menu-title">${escapeHtml(sys.title)}</div>
        <div class="cnc-menu-sub">${escapeHtml(sys.subtitle)}</div>
      </div>
      <div class="cnc-menu-arrow">→</div>
    `;
    btn.addEventListener('click', () => {
      selectedSystem = sys.id;
      renderNotesCourses(sys.id);
    });
    list.appendChild(btn);
  });
}

function renderSystemNotesCards(systemId) {
  const container = document.getElementById('notes-system-notes');
  if (!container) return;
  const sys = systemsMeta.find((s) => s.id === systemId);
  const notes = Array.isArray(sys?.notes) ? sys.notes : [];
  if (!notes.length) {
    container.innerHTML = '';
    return;
  }
  container.innerHTML = notes
    .map(
      (block) => `
      <article class="cnc-card">
        <h3>${escapeHtml(block.title || '')}</h3>
        <ul class="cnc-list">
          ${(block.items || [])
            .map((item) => `<li><code>${escapeHtml(item.term || '')}</code> — ${escapeHtml(item.definition || '')}</li>`)
            .join('')}
        </ul>
      </article>
    `
    )
    .join('');
}

function renderNotesCourses(systemId) {
  selectedSystem = systemId;
  setNotesView('courses');
  renderSystemNotesCards(systemId);

  const listEl = document.getElementById('notes-courses-list');
  if (!listEl) return;

  const filtered = currentCourseList.filter((c) => (c.system || 'fanuc') === systemId);
  if (!filtered.length) {
    listEl.innerHTML = '<div class="cnc-card">Для этой стойки конспектов пока нет.</div>';
    return;
  }

  listEl.innerHTML = '<div class="cnc-menu-list"></div>';
  const list = listEl.firstElementChild;

  filtered.forEach((course) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cnc-menu-card';
    btn.innerHTML = `
      <div>
        <div class="cnc-menu-title">${escapeHtml(course.title || course.id)}</div>
        <div class="cnc-menu-sub">${escapeHtml(course.subtitle || 'Открыть конспект')}</div>
      </div>
      <div class="cnc-menu-arrow">→</div>
    `;
    btn.addEventListener('click', async () => {
      if (course.dataPath) {
        await loadCourse(course.dataPath);
        setNotesView('detail');
      }
    });
    list.appendChild(btn);
  });
}

function renderExamples(items = []) {
  const listEl = document.getElementById('examples-list');
  if (!listEl) return;

  const filtered = items.filter((ex) => ex.machineType === exampleFilter);
  if (!filtered.length) {
    listEl.innerHTML = '<div class="cnc-card">Примеров для этого раздела пока нет.</div>';
    return;
  }

  listEl.innerHTML = filtered
    .map((ex) => {
      const kind = ex.machineType === 'milling' ? 'Фрезерный пример' : 'Токарный пример';
      const sys = String(ex.system || 'FANUC').toUpperCase();
      const dims = Array.isArray(ex.dimensions) && ex.dimensions.length
        ? `<h4>Размеры и допуски</h4><ul class="cnc-list">${ex.dimensions.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul>`
        : '';
      const reqs = Array.isArray(ex.requirements) && ex.requirements.length
        ? `<h4 style="margin-top:10px;">Техтребования</h4><ul class="cnc-list">${ex.requirements.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}</ul>`
        : '';
      const codeHtml = ex.code
        ? `
          <div class="cnc-code-wrap">
            <button type="button" class="cnc-copy-btn" data-code="${escapeHtml(ex.code)}">Копировать УП</button>
            <pre class="cnc-code"><code>${highlightGcode(ex.code)}</code></pre>
          </div>
        `
        : '';

      return `
        <article class="cnc-card">
          <div class="cnc-meta-badge">${kind} · ${escapeHtml(sys)}</div>
          <h3>${escapeHtml(ex.title || '')}</h3>
          ${ex.diagram ? getDiagramSvg(ex.diagram) : ''}
          ${dims}
          ${reqs}
          ${codeHtml}
        </article>
      `;
    })
    .join('');

  listEl.querySelectorAll('.cnc-copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.code || '';
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      const prev = btn.textContent;
      btn.textContent = 'Скопировано';
      btn.classList.add('is-copied');
      setTimeout(() => {
        btn.textContent = prev;
        btn.classList.remove('is-copied');
      }, 1500);
    });
  });
}

function renderBlueprintTrainer(items = []) {
  const container = document.getElementById('blueprint-trainer');
  if (!container) return;

  const filtered = items.filter((q) => q.machineType === trainerFilter);
  if (!filtered.length) {
    container.innerHTML = '<div class="cnc-card">Вопросов по чертежам для этого раздела нет.</div>';
    return;
  }

  const solvedCount = filtered.filter((q) => userBlueprintAnswers[q.id] === q.answer).length;
  const pct = filtered.length ? Math.round((solvedCount / filtered.length) * 100) : 0;
  container.innerHTML = `
    <div class="cnc-subtitle" style="margin-bottom:6px;">Решено: ${solvedCount} из ${filtered.length} (${pct}%)</div>
    <div class="cnc-progress"><span style="width:${pct}%"></span></div>
  `;

  filtered.forEach((item) => {
    const card = document.createElement('article');
    const picked = userBlueprintAnswers[item.id];
    const isCorrect = picked === item.answer;
    card.className = `cnc-card ${picked === undefined ? '' : isCorrect ? 'is-solved' : 'is-failed'}`;

    const kind = item.machineType === 'milling' ? 'Фрезеровка' : 'Токарка';
    const sys = String(item.system || 'FANUC/ISO').toUpperCase();
    const optionsHtml = (item.options || [])
      .map((opt, idx) => {
        let cls = 'cnc-option';
        if (picked !== undefined) {
          if (idx === item.answer) cls += ' is-correct';
          else if (idx === picked) cls += ' is-wrong';
        }
        return `<button type="button" class="${cls}" data-idx="${idx}">${escapeHtml(opt)}</button>`;
      })
      .join('');

    card.innerHTML = `
      <div class="cnc-meta-badge">Чертёж · ${kind} · ${escapeHtml(sys)}</div>
      <h3>${escapeHtml(item.title || '')}</h3>
      ${item.diagram ? getDiagramSvg(item.diagram) : ''}
      <p style="font-size:13px; margin:6px 0 10px; line-height:1.45;">${escapeHtml(item.prompt || '')}</p>
      <div class="cnc-options">${optionsHtml}</div>
      ${
        picked === undefined
          ? ''
          : `
            <div class="cnc-feedback ${isCorrect ? 'ok' : 'err'}">
              ${isCorrect ? 'Верно!' : 'Неверно — правильный вариант выделен зелёным.'}
            </div>
            ${item.explain ? `<div class="cnc-explain">${escapeHtml(item.explain)}</div>` : ''}
          `
      }
    `;

    card.querySelectorAll('.cnc-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        userBlueprintAnswers[item.id] = Number(btn.dataset.idx);
        renderBlueprintTrainer(items);
        updateTasksSubtitle();
      });
    });

    container.appendChild(card);
  });
}

function switchTab(tab) {
  activeTab = tab;
  const titleEl = document.getElementById('course-title');
  const subEl = document.getElementById('tab-subtitle');

  ['tests', 'tasks', 'examples', 'notes', 'settings'].forEach((name) => {
    document.getElementById(`panel-${name}`)?.classList.toggle('is-hidden', name !== tab);
  });

  if (tab === 'tests') {
    const tests = currentCourse?.tests || [];
    const ok = tests.filter((t) => userTestAnswers[t.id] === t.answer).length;
    if (titleEl) titleEl.textContent = currentCourse?.title || 'Тесты';
    if (subEl) subEl.textContent = `Тесты: ${ok} из ${tests.length} правильно`;
  } else if (tab === 'tasks') {
    if (titleEl) titleEl.textContent = tasksMode === 'blueprint' ? 'Тренажёр по чертежам' : (currentCourse?.title || 'Задачи');
    updateTasksSubtitle();
    if (tasksMode === 'blueprint') renderBlueprintTrainer(blueprintTrainer);
  } else if (tab === 'examples') {
    if (titleEl) titleEl.textContent = 'Примеры и чертежи';
    if (subEl) subEl.textContent = 'Размеры, техтребования и УП';
    renderExamples(examplesCatalog);
  } else if (tab === 'notes') {
    setNotesView(notesView);
  } else if (tab === 'settings') {
    if (titleEl) titleEl.textContent = 'Профиль и настройки';
    if (subEl) subEl.textContent = 'Проверка кода, тема и информация';
  }

  const btnMap = {
    tests: document.getElementById('dockPath') || document.getElementById('dockTests'),
    tasks: document.getElementById('dockTasks'),
    examples: document.getElementById('dockExamples'),
    notes: document.getElementById('dockNotes'),
    settings: document.getElementById('dockSettings')
  };
  Object.entries(btnMap).forEach(([name, btn]) => {
    btn?.classList.toggle('active', name === tab);
  });
}

function bindBottomDock() {
  const btnTests = document.getElementById('dockPath') || document.getElementById('dockTests');
  const btnTasks = document.getElementById('dockTasks');
  const btnExamples = document.getElementById('dockExamples');
  const btnNotes = document.getElementById('dockNotes');
  const btnSettings = document.getElementById('dockSettings');

  btnTests?.addEventListener('click', () => switchTab('tests'));
  btnTasks?.addEventListener('click', () => switchTab('tasks'));
  btnExamples?.addEventListener('click', () => switchTab('examples'));
  btnNotes?.addEventListener('click', () => {
    renderNotesSystems();
    switchTab('notes');
  });
  btnSettings?.addEventListener('click', () => switchTab('settings'));
}

function renderTheory(theory = []) {
  const theoryEl = document.getElementById('theory-container');
  if (!theoryEl) return;
  if (!theory.length) {
    theoryEl.innerHTML = '<div class="cnc-card">Раздел конспектов пока пуст.</div>';
    return;
  }
  theoryEl.innerHTML = theory
    .map(
      (block) => `
      <article class="cnc-card">
        <h3>${escapeHtml(block.title || '')}</h3>
        ${block.diagram ? getDiagramSvg(block.diagram) : ''}
        <ul class="cnc-list">
          ${(block.items || [])
            .map((item) => `<li><code>${escapeHtml(item.term || '')}</code> — ${escapeHtml(item.definition || '')}</li>`)
            .join('')}
        </ul>
      </article>
    `
    )
    .join('');
}

function normalizeGcodeLine(str = '') {
  return String(str)
    .toUpperCase()
    .replace(/[;(].*$/, '')
    .replace(/\b0+(\d)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function matchesToken(line, token) {
  const clean = normalizeGcodeLine(token);
  if (!clean) return false;
  if (/^[A-Z]-?\d+(?:\.\d+)?$/.test(clean)) {
    const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(^|[^A-Z0-9.])${escaped}(?=$|[^0-9.])`).test(line);
  }
  if (/^[GMT]\d+$/.test(clean)) {
    return new RegExp(`(^|[^A-Z0-9])${clean}(?=$|[^0-9.])`).test(line);
  }
  return line.includes(clean);
}

function isRegexPattern(pattern = '') {
  return /[\\^$*+?()[\]{}|]/.test(pattern);
}

function evaluateTask(task, rawInput) {
  const line = normalizeGcodeLine(rawInput);
  if (!line) return { ok: false, message: 'Напиши ответ перед проверкой.' };

  const hasAll = Array.isArray(task.expectedAll) && task.expectedAll.length > 0;
  const hasAny = Array.isArray(task.expected) && task.expected.length > 0;

  if (hasAll) {
    const allMatched = task.expectedAll.every((pattern) => {
      try {
        return isRegexPattern(pattern) ? new RegExp(pattern, 'i').test(line) : matchesToken(line, pattern);
      } catch {
        return matchesToken(line, pattern);
      }
    });
    return allMatched
      ? { ok: true, message: 'Верно! Все условия кадра выполнены.' }
      : { ok: false, message: 'Неверно — проверь обязательные команды и точные значения координат.' };
  }

  if (hasAny) {
    const matched = task.expected.some((exp) => matchesToken(line, exp));
    return matched
      ? { ok: true, message: 'Верно! Отличная работа.' }
      : { ok: false, message: 'Неверно — сверь команду и числовые значения с условием.' };
  }

  return { ok: false, message: 'Для этой задачи ещё не задан эталон проверки в JSON.' };
}

function renderTasks(tasks = []) {
  const tasksEl = document.getElementById('tasks-list-wrap');
  if (!tasksEl) return;
  if (!tasks.length) {
    tasksEl.innerHTML = '<div class="cnc-card">Задачи для этого раздела скоро появятся.</div>';
    return;
  }

  tasksEl.innerHTML = '';
  tasks.forEach((task) => {
    const card = document.createElement('article');
    card.className = 'cnc-card';

    const codeBlock = task.codeSnippet
      ? `<pre class="cnc-code"><code>${highlightGcode(task.codeSnippet)}</code></pre>`
      : '';

    const hintBtn = task.hint
      ? `<button type="button" class="cnc-hint-btn">Подсказка</button>`
      : '';

    const hintBox = task.hint
      ? `<div class="cnc-hint-box is-hidden">${escapeHtml(task.hint)}</div>`
      : '';

    const stepsList = Array.isArray(task.steps) && task.steps.length
      ? `<details style="margin:0;"><summary style="font-weight:800; cursor:pointer; font-size:13px;">Показать разбор</summary><ol style="margin-top:6px; padding-left:20px;">${task.steps
          .map((s) => `<li style="margin-bottom:4px; font-size:13.5px;">${escapeHtml(s)}</li>`)
          .join('')}</ol></details>`
      : '';

    const savedVal = userTaskAnswers[task.id] || '';
    card.innerHTML = `
      <h3>${escapeHtml(task.title || '')}</h3>
      ${task.given ? `<p style="font-size:13.5px; margin:0 0 8px;">${escapeHtml(task.given)}</p>` : ''}
      ${codeBlock}
      <div class="cnc-check-row">
        <input type="text" class="cnc-input" placeholder="Введи кадр или ответ..." value="${escapeHtml(savedVal)}">
        <button type="button" class="cnc-btn">Проверить</button>
      </div>
      <div class="cnc-feedback"></div>
      ${hintBox}
      ${(hintBtn || stepsList) ? `<div class="cnc-task-actions">${hintBtn}${stepsList}</div>` : ''}
    `;

    const input = card.querySelector('.cnc-input');
    const btn = card.querySelector('.cnc-btn');
    const feedback = card.querySelector('.cnc-feedback');
    const toggleHintBtn = card.querySelector('.cnc-hint-btn');
    const hintEl = card.querySelector('.cnc-hint-box');

    toggleHintBtn?.addEventListener('click', () => {
      if (!hintEl) return;
      const isHidden = hintEl.classList.toggle('is-hidden');
      toggleHintBtn.textContent = isHidden ? 'Подсказка' : 'Скрыть подсказку';
    });

    const runCheck = () => {
      const val = input.value.trim();
      userTaskAnswers[task.id] = val;
      const result = evaluateTask(task, val);
      card.classList.toggle('is-solved', result.ok);
      card.classList.toggle('is-failed', !result.ok && Boolean(val));
      feedback.className = result.ok ? 'cnc-feedback ok' : 'cnc-feedback err';
      feedback.textContent = result.message;
      updateTasksSubtitle();
    };

    if (savedVal) runCheck();
    btn.addEventListener('click', runCheck);
    tasksEl.appendChild(card);
  });
}

function renderTests(tests = []) {
  const testsEl = document.getElementById('panel-tests');
  if (!testsEl) return;
  if (!tests.length) {
    testsEl.innerHTML = '<div class="cnc-card">Тестов для этого раздела пока нет.</div>';
    return;
  }

  testsEl.innerHTML = '';
  tests.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'cnc-card';
    const picked = userTestAnswers[item.id];

    const optionsHtml = (item.options || [])
      .map((opt, idx) => {
        let cls = 'cnc-option';
        if (picked !== undefined) {
          if (idx === item.answer) cls += ' is-correct';
          else if (idx === picked) cls += ' is-wrong';
        }
        return `<button type="button" class="${cls}" data-idx="${idx}">${escapeHtml(opt)}</button>`;
      })
      .join('');

    card.innerHTML = `
      <h3>${item.id}. ${escapeHtml(item.q || '')}</h3>
      <div class="cnc-options">${optionsHtml}</div>
      <div class="cnc-feedback">${
        picked === undefined
          ? ''
          : picked === item.answer
            ? '<span class="ok">Правильно!</span>'
            : '<span class="err">Неверно — правильный ответ зелёный</span>'
      }</div>
    `;

    card.querySelectorAll('.cnc-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        userTestAnswers[item.id] = Number(btn.dataset.idx);
        renderTests(tests);
        if (activeTab === 'tests') {
          const ok = tests.filter((t) => userTestAnswers[t.id] === t.answer).length;
          const subEl = document.getElementById('tab-subtitle');
          if (subEl) subEl.textContent = `Тесты: ${ok} из ${tests.length} правильно`;
        }
      });
    });

    testsEl.appendChild(card);
  });
}

async function loadSystemFiles(systemFiles = {}) {
  const entries = [
    ['fanuc', systemFiles.fanuc || './courses/systems-fanuc.json'],
    ['iso', systemFiles.iso || './courses/systems-iso.json']
  ];
  systemsMeta = await Promise.all(
    entries.map(async ([id, filePath]) => {
      try {
        const res = await fetch(toAppUrl(filePath), { cache: 'no-store' });
        if (!res.ok) throw new Error(`${filePath}: ${res.status}`);
        const data = await res.json();
        return {
          id: data.id || id,
          title: data.title || id.toUpperCase(),
          subtitle: data.subtitle || '',
          notes: Array.isArray(data.notes) ? data.notes : []
        };
      } catch (err) {
        console.warn('[loadSystemFiles]', err);
        return { id, title: id.toUpperCase(), subtitle: '', notes: [] };
      }
    })
  );
}

async function loadExamplesCatalog(examplesPath = './courses/examples-catalog.json') {
  try {
    const res = await fetch(toAppUrl(examplesPath), { cache: 'no-store' });
    if (!res.ok) throw new Error(`${examplesPath}: ${res.status}`);
    const data = await res.json();
    examplesCatalog = Array.isArray(data.examples) ? data.examples : [];
    blueprintTrainer = Array.isArray(data.blueprintTrainer) ? data.blueprintTrainer : [];
    renderExamples(examplesCatalog);
    renderBlueprintTrainer(blueprintTrainer);
  } catch (err) {
    console.warn('[loadExamplesCatalog]', err);
    examplesCatalog = [];
    blueprintTrainer = [];
    renderExamples([]);
    renderBlueprintTrainer([]);
  }
}

async function initCoursesApp() {
  buildShell();
  renderNotesSystems();
  switchTab('tests');
  try {
    const res = await fetch(toAppUrl('./courses/index.json'), { cache: 'no-store' });
    if (!res.ok) throw new Error(`courses/index.json: ${res.status}`);
    const index = await res.json();

    await Promise.all([
      loadSystemFiles(index.systemFiles),
      loadExamplesCatalog(index.examplesPath)
    ]);
    renderNotesSystems();

    currentCourseList = Array.isArray(index.courses) ? index.courses : [];
    const activeCourse = currentCourseList.find((c) => c.status === 'ready') || currentCourseList[0];
    if (activeCourse?.dataPath) {
      await loadCourse(activeCourse.dataPath);
    }
    switchTab(activeTab);
  } catch (err) {
    console.error('[initCoursesApp]', err);
    const testsPanel = document.getElementById('panel-tests');
    if (testsPanel) {
      testsPanel.innerHTML =
        '<div class="cnc-card">Ошибка загрузки <code>./courses/index.json</code>.</div>';
    }
  }
}

async function loadCourse(dataPath) {
  try {
    const res = await fetch(toAppUrl(dataPath), { cache: 'no-store' });
    if (!res.ok) throw new Error(`course load failed (${dataPath}): ${res.status}`);
    currentCourse = await res.json();

    renderTheory(currentCourse.theory || []);
    renderTasks(currentCourse.tasks || []);
    renderTests(currentCourse.tests || []);
    if (activeTab === 'tests' || activeTab === 'tasks') {
      switchTab(activeTab);
    }
  } catch (err) {
    console.error('[loadCourse]', err);
    const theoryEl = document.getElementById('theory-container');
    if (theoryEl) {
      theoryEl.innerHTML =
        `<div class="cnc-card">Не удалось загрузить файл: <code>${escapeHtml(dataPath)}</code></div>`;
    }
    const testsPanel = document.getElementById('panel-tests');
    if (testsPanel && activeTab === 'tests') {
      testsPanel.innerHTML =
        `<div class="cnc-card">Не удалось загрузить курс: <code>${escapeHtml(dataPath)}</code></div>`;
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCoursesApp);
} else {
  initCoursesApp();
}
