let currentCourse = null;
let currentCourseList = [];
let examplesCatalog = [];
let blueprintTrainer = [];
let exampleFilter = 'turning'; // 'turning' | 'milling'
let tasksMode = 'tasks'; // 'tasks' | 'blueprint'
let trainerFilter = 'turning'; // 'turning' | 'milling'
let activeTab = 'tests';
let notesView = 'systems'; // 'systems' | 'courses' | 'detail' | 'english'
let selectedSystem = 'fanuc';
let englishSection = 'vocab'; // 'vocab' | 'builder' | 'qa'
let englishTopic = 'all'; // 'all' | 'turning' | 'milling' | 'metrology' | 'setup'
let activeBuilderId = null;
let builderPickedWords = {};
let userVocabKnown = {};
let userQaAnswers = {};
const BUILD_TAG = String(Date.now());
const userTaskAnswers = {};
const userTestAnswers = {};
const userBlueprintAnswers = {};

let systemsMeta = [
  { id: 'fanuc', title: 'FANUC', subtitle: 'Стойки Fanuc', notes: [] },
  { id: 'iso', title: 'ISO', subtitle: 'Стандарт ISO 6983', notes: [] },
  {
    id: 'sinumerik-840d',
    title: 'SINUMERIK 840D (CTX 310 ecoline)',
    subtitle: 'Пульт, экран, включение и токарная обработка',
    notes: []
  }
];

const FALLBACK_COURSES_BY_SYSTEM = {
  'sinumerik-840d': [
    {
      id: 'sinumerik-startup',
      system: 'sinumerik-840d',
      title: 'Пошаговое включение станка',
      subtitle: 'От E-STOP и питания до готовности к работе',
      dataPath: './courses/sinumerik-startup.json',
      status: 'ready'
    },
    {
      id: 'sinumerik-turning',
      system: 'sinumerik-840d',
      title: 'Токарная обработка (SINUMERIK 840D)',
      subtitle: 'Оси X/Z, ShopTurn, привязка инструмента и нуля детали',
      dataPath: './courses/sinumerik-turning.json',
      status: 'ready'
    }
  ]
};

const ENGLISH_MECH_DATA = {
  vocab: [
    { id: 'v1', topic: 'turning', en: 'chuck', ipa: '/tʃʌk/', ru: 'патрон (токарный)', exampleEn: 'Clamp the workpiece firmly in the three-jaw chuck.', exampleRu: 'Надёжно зажми заготовку в трёхкулачковом патроне.' },
    { id: 'v2', topic: 'turning', en: 'tailstock', ipa: '/ˈteɪl.stɒk/', ru: 'задняя бабка', exampleEn: 'Support a long shaft with the live center in the tailstock.', exampleRu: 'Подопри длинный вал вращающимся центром задней бабки.' },
    { id: 'v3', topic: 'turning', en: 'boring bar', ipa: '/ˈbɔː.rɪŋ bɑːr/', ru: 'расточной резец / борштанга', exampleEn: 'Use a carbide boring bar to finish the internal diameter.', exampleRu: 'Используй твердосплавную борштангу для чистового внутреннего диаметра.' },
    { id: 'v4', topic: 'milling', en: 'end mill', ipa: '/ˈend mɪl/', ru: 'концевая фреза', exampleEn: 'A four-flute end mill gives a smoother slot wall.', exampleRu: 'Четырёхпёрая концевая фреза даёт более чистую стенку паза.' },
    { id: 'v5', topic: 'milling', en: 'climb milling', ipa: '/klaɪm ˈmɪl.ɪŋ/', ru: 'попутное фрезерование', exampleEn: 'Prefer climb milling when the machine has no backlash.', exampleRu: 'Предпочитай попутное фрезерование, если у станка нет люфта.' },
    { id: 'v6', topic: 'metrology', en: 'tolerance', ipa: '/ˈtɒl.ər.əns/', ru: 'допуск', exampleEn: 'The bearing journal must stay within a plus-minus 0.02 mm tolerance.', exampleRu: 'Шейка под подшипник должна быть в допуске ±0.02 мм.' },
    { id: 'v7', topic: 'metrology', en: 'surface roughness', ipa: '/ˈsɜː.fɪs ˈrʌf.nəs/', ru: 'шероховатость поверхности (Ra)', exampleEn: 'Surface roughness Ra 1.6 requires a smaller nose radius feed.', exampleRu: 'Шероховатость Ra 1.6 требует меньшей подачи под радиус пластины.' },
    { id: 'v8', topic: 'setup', en: 'datum / work offset', ipa: '/ˈdeɪ.təm/', ru: 'база / смещение нуля детали (G54)', exampleEn: 'Touch off X and Z to set the G54 work offset.', exampleRu: 'Привяжи X и Z, чтобы задать смещение нуля детали G54.' },
    { id: 'v9', topic: 'setup', en: 'coolant', ipa: '/ˈkuː.lənt/', ru: 'СОЖ (смазочно-охлаждающая жидкость)', exampleEn: 'Turn on through-spindle coolant before deep drilling.', exampleRu: 'Включи подачу СОЖ через шпиндель перед глубоким сверлением.' },
    { id: 'v10', topic: 'setup', en: 'chip evacuation', ipa: '/tʃɪp ɪˌvækjʊˈeɪʃən/', ru: 'стружкоудаление', exampleEn: 'Peck drilling improves chip evacuation in stainless steel.', exampleRu: 'Сверление с выводом стружки улучшает стружкоудаление в нержавейке.' }
  ],
  builders: [
    { id: 'b1', topic: 'setup', ru: 'Сначала проверь вылет инструмента и смещение нуля G54.', words: ['First,', 'check', 'tool overhang', 'and', 'the G54', 'work offset.'], answer: 'First, check tool overhang and the G54 work offset.' },
    { id: 'b2', topic: 'metrology', ru: 'После чистового прохода измерь диаметр микрометром.', words: ['After', 'the finishing pass,', 'measure', 'the diameter', 'with a micrometer.'], answer: 'After the finishing pass, measure the diameter with a micrometer.' },
    { id: 'b3', topic: 'turning', ru: 'Уменьши подачу, чтобы избежать вибрации при расточке.', words: ['Reduce', 'the feed rate', 'to avoid', 'chatter', 'during boring.'], answer: 'Reduce the feed rate to avoid chatter during boring.' },
    { id: 'b4', topic: 'milling', ru: 'Включи СОЖ перед запуском цикла глубокого сверления.', words: ['Turn on', 'the coolant', 'before starting', 'the peck drilling', 'cycle.'], answer: 'Turn on the coolant before starting the peck drilling cycle.' }
  ],
  qa: [
    { id: 'q1', topic: 'setup', questionEn: 'How do you verify a CNC program before the first cut?', ruHint: 'Упомяни single block (покадровый режим), feed rate override (коррекцию подачи) и distance-to-go.', keywords: ['single block', 'override', 'offset', 'dry run', 'check'], sampleEn: 'I run it in single block with low feed rate override and verify the offsets and distance-to-go.' },
    { id: 'q2', topic: 'turning', questionEn: 'Why do you use constant surface speed (G96) on a lathe?', ruHint: 'Упомяни постоянную скорость резания и качество поверхности при изменении диаметра.', keywords: ['constant', 'surface', 'speed', 'diameter', 'finish'], sampleEn: 'It keeps cutting speed constant as the diameter changes, which improves surface finish and tool life.' },
    { id: 'q3', topic: 'metrology', questionEn: 'What do you do if a bore is slightly undersize after finishing?', ruHint: 'Упомяни корректор инструмента (wear offset) и повторный замер.', keywords: ['wear', 'offset', 'compensate', 'measure', 'recheck'], sampleEn: 'I adjust the tool wear offset slightly, take a spring pass if needed, and recheck with a bore gauge.' },
    { id: 'q4', topic: 'milling', questionEn: 'When is climb milling preferred over conventional milling?', ruHint: 'Упомяни люфт (backlash), стойкость кромки и чистоту поверхности.', keywords: ['backlash', 'surface', 'tool life', 'edge', 'rigid'], sampleEn: 'On rigid machines without backlash, climb milling gives better surface finish and longer tool life.' }
  ]
};

const CALCULATOR_TABS = [
  {
    id: 'speeds',
    label: 'Режимы резания',
    formula: 'n = (1000 × Vc) / (π × D)   |   Fm = n × fz × z',
    legend: [
      ['n', 'обороты шпинделя (об/мин)'],
      ['Vc', 'скорость резания (м/мин)'],
      ['D', 'диаметр фрезы или заготовки (мм)'],
      ['Fm', 'минутная подача фрезерования (мм/мин)'],
      ['fz', 'подача на один зуб (мм/зуб)'],
      ['z', 'число режущих зубьев инструмента'],
      ['fn', 'подача на оборот для токарки (мм/об)']
    ],
    example: {
      text: 'Фреза Ø40 мм, z = 4, Vc = 180 м/мин, fz = 0.08 мм/зуб → n ≈ 1432 об/мин, Fm ≈ 458 мм/мин.',
      values: { calcVc: 180, calcD: 40, calcFz: 0.08, calcZ: 4, calcFnTurn: 0.2 }
    }
  },
  {
    id: 'drill',
    label: 'Конус сверла',
    formula: 'ΔZ = D / (2 × tan(α / 2))   |   Z_итог = −(Z + ΔZ)',
    legend: [
      ['ΔZ', 'высота конусной части сверла (мм)'],
      ['D', 'диаметр сверла (мм)'],
      ['α', 'угол при вершине сверла (обычно 118° для HSS, 140° для твёрдого сплава)'],
      ['Z', 'глубина цилиндрической части отверстия (мм)'],
      ['0.3 × D', 'быстрый цеховой ориентир для угла 118°']
    ],
    example: {
      text: 'Сверло Ø10 мм, угол 118°, глубина отверстия 20 мм → ΔZ ≈ 2.89 мм, ориентир по Z: около −22.89 мм.',
      values: { calcDrillD: 10, calcDrillAngle: 118, calcDrillTargetZ: 20 }
    }
  },
  {
    id: 'thread',
    label: 'Метрическая резьба',
    formula: 'H = 0.866025 × P   |   D1 = D − 1.0825 × P',
    legend: [
      ['H', 'теоретическая высота профиля метрической резьбы (мм)'],
      ['P', 'шаг резьбы (мм, например 1.5 для M20×1.5)'],
      ['D', 'наружный диаметр резьбы (мм)'],
      ['D1', 'ориентировочный диаметр сверла под внутреннюю резьбу (мм)'],
      ['P (G76)', 'глубина резьбы во 2-й строке цикла G76 в микронах (1 мм = 1000 мкм)']
    ],
    example: {
      text: 'Резьба M20×1.5 → H ≈ 1.299 мм, сверло под гайку D1 ≈ 18.38 мм, ориентир G76: около P974 (зависит от стандарта).',
      values: { calcThreadD: 20, calcThreadP: 1.5 }
    }
  },
  {
    id: 'tap',
    label: 'Метчик G84',
    formula: 'n = (1000 × Vc) / (π × D)   |   F = n × P',
    legend: [
      ['n', 'обороты шпинделя для нарезания резьбы (об/мин)'],
      ['Vc', 'рекомендуемая скорость резания метчиком (м/мин)'],
      ['D', 'номинальный диаметр резьбы (мм)'],
      ['P', 'шаг резьбы (мм)'],
      ['F', 'минутная подача в цикле G84 (мм/мин, строго равна n × P)']
    ],
    example: {
      text: 'Метчик M10×1.5, Vc = 15 м/мин → n ≈ 477 об/мин, подача F ≈ 716.2 мм/мин.',
      values: { calcTapD: 10, calcTapP: 1.5, calcTapVc: 15 }
    }
  },
  {
    id: 'taper',
    label: 'Конусность',
    formula: 'K = (D − d) / L   |   α/2 = arctan((D − d) / (2 × L))',
    legend: [
      ['K', 'конусность (безразмерная величина, также пишут 1 : (1/K))'],
      ['D', 'больший диаметр конуса (мм)'],
      ['d', 'меньший диаметр конуса (мм)'],
      ['L', 'длина конусного участка (мм)'],
      ['α/2', 'половинный угол конуса (градусы)']
    ],
    example: {
      text: 'Конус Ø44 → Ø28 на длине 30 мм → K ≈ 0.5333 (1:1.9), половинный угол ≈ 14.93°.',
      values: { calcTaperBigD: 44, calcTaperSmallD: 28, calcTaperL: 30 }
    }
  },
  {
    id: 'mrr',
    label: 'MRR и Ra',
    formula: 'Q = (ae × ap × Fm) / 1000   |   f ≈ √(0.008 × Ra × rε)',
    legend: [
      ['Q (MRR)', 'объёмный съём материала (см³/мин)'],
      ['ae', 'ширина резания / поперечный шаг (мм)'],
      ['ap', 'глубина резания (мм)'],
      ['Fm', 'минутная подача (мм/мин)'],
      ['Ra', 'шероховатость поверхности (мкм)'],
      ['rε', 'радиус при вершине пластины / скругления (мм)']
    ],
    example: {
      text: 'ae = 6 мм, ap = 3 мм, Fm = 800 мм/мин → Q = 14.4 см³/мин; при Ra = 1.6 мкм и rε = 0.8 мм ориентир подачи ≈ 0.101.',
      values: { calcAe: 6, calcAp: 3, calcFm: 800, calcRa: 1.6, calcTipR: 0.8 }
    }
  }
];

function resolveCoursePath(path) {
  if (!path) return './courses/index.json';
  const trimmed = String(path).trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('/')) return `.${trimmed}`;
  return trimmed.startsWith('./') ? trimmed : `./${trimmed}`;
}

function toAppUrl(relPath, bustCache = true) {
  const url = new URL(resolveCoursePath(relPath), document.baseURI);
  if (bustCache) url.searchParams.set('v', BUILD_TAG);
  return url.toString();
}

function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function speakEnglish(text = '') {
  if (!('speechSynthesis' in window) || !text) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  } catch {}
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
    'base-points-milling': `
      <svg viewBox="0 0 360 215" width="100%" style="max-width:360px; height:auto; display:block; margin:10px auto;">
        <rect x="2" y="2" width="356" height="211" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>
        <rect x="30" y="156" width="300" height="28" rx="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
        <text x="180" y="174" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">Стол станка</text>
        <rect x="120" y="114" width="120" height="42" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
        <text x="180" y="139" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">Деталь</text>
        <rect x="152" y="18" width="56" height="36" fill="#94a3b8" stroke="#0f172a" stroke-width="1.6"/>
        <text x="180" y="40" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fff">Шпиндель</text>
        <circle cx="180" cy="54" r="4.5" fill="#7c3aed"/>
        <circle cx="120" cy="114" r="4.5" fill="#16a34a"/>
        <circle cx="30" cy="156" r="4.5" fill="#ef4444"/>
      </svg>
    `,
    'sinumerik-840d-panel': `
      <svg viewBox="0 0 1120 340" width="100%" style="max-width:920px; height:auto; display:block; margin:10px auto;">
        <rect x="8" y="8" width="1104" height="324" rx="18" fill="#23202c" stroke="#6d6582" stroke-width="2.5"/>
        <text x="32" y="40" fill="#f8fafc" font-size="17" font-weight="800">CTX 310 ecoline · SINUMERIK 840D — Пульт управления</text>
        <circle cx="110" cy="110" r="24" fill="#2e7d32"/><text x="110" y="115" text-anchor="middle" fill="#fff" font-size="12" font-weight="900">PWR</text>
        <circle cx="110" cy="195" r="30" fill="#dc2626" stroke="#fde047" stroke-width="4"/><text x="110" y="200" text-anchor="middle" fill="#fff" font-size="10" font-weight="900">E-STOP</text>
        <rect x="210" y="75" width="460" height="170" rx="10" fill="#111827" stroke="#60a5fa" stroke-width="2"/>
        <text x="235" y="115" fill="#93c5fd" font-family="monospace" font-size="16">JOG | G54 | X1 -3.894 | Z1 460.081</text>
        <text x="235" y="155" fill="#86efac" font-family="monospace" font-size="15">S4 (MAIN) | F 0% | S 100% | FEED LIM</text>
        <text x="235" y="195" fill="#fde047" font-family="monospace" font-size="14">RESET / ALARM CANCEL — сброс сообщений</text>
        <rect x="705" y="75" width="110" height="44" rx="6" fill="#334155"/><text x="760" y="102" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">INSERT</text>
        <rect x="705" y="130" width="110" height="115" rx="8" fill="#eab308"/><text x="760" y="194" text-anchor="middle" fill="#111" font-size="15" font-weight="900">INPUT</text>
        <rect x="845" y="75" width="110" height="48" rx="6" fill="#1d4ed8"/><text x="900" y="104" text-anchor="middle" fill="#fff" font-size="13" font-weight="900">JOG / AUTO</text>
        <rect x="845" y="134" width="110" height="52" rx="6" fill="#dc2626"/><text x="900" y="165" text-anchor="middle" fill="#fff" font-size="13" font-weight="900">NC STOP</text>
        <rect x="845" y="197" width="110" height="52" rx="6" fill="#16a34a"/><text x="900" y="228" text-anchor="middle" fill="#fff" font-size="13" font-weight="900">NC START</text>
      </svg>
    `,
    'sinumerik-840d-screen': `
      <svg viewBox="0 0 1040 280" width="100%" style="max-width:860px; height:auto; display:block; margin:10px auto;">
        <rect x="10" y="10" width="1020" height="260" rx="16" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
        <text x="36" y="52" fill="#93c5fd" font-family="monospace" font-size="16" font-weight="700">JOG | G54 | CHANNEL 1 | SBL | FEED LIM | READY</text>
        <text x="36" y="112" fill="#f8fafc" font-family="monospace" font-size="26" font-weight="800">X1 -3.894   Z1 460.081   C1 0.000</text>
        <text x="36" y="165" fill="#86efac" font-family="monospace" font-size="16">Chuck 4: CLAMPED   Door: CLOSED   S4: MAIN</text>
        <text x="36" y="218" fill="#fde047" font-family="monospace" font-size="15">Alarms: none (700016 cleared after door close)</text>
      </svg>
    `
  };
  return diagrams[name] || '';
}

function renderBlockDiagrams(block = {}) {
  const names = Array.isArray(block.diagrams)
    ? block.diagrams
    : block.diagram
      ? [block.diagram]
      : [];
  return names.map((name) => getDiagramSvg(name)).join('');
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
    .cnc-chip { padding:7px 12px; border-radius:999px; border:1.5px solid var(--border); background:var(--surface); color:var(--ink); font-weight:800; font-size:12px; cursor:pointer; }
    .cnc-chip.is-active { background:var(--purple); border-color:var(--purple-dark); color:#fff; }
    .cnc-progress { height:7px; border-radius:999px; background:var(--surface-soft); border:1px solid var(--border); overflow:hidden; margin-bottom:12px; }
    .cnc-progress > span { display:block; height:100%; background:var(--green); transition:width 0.2s ease; }
    .cnc-menu-list { display:flex; flex-direction:column; gap:10px; margin-top:12px; margin-bottom:14px; }
    .cnc-menu-card { width:100%; display:flex; align-items:center; justify-content:space-between; gap:12px; padding:15px; border-radius:18px; border:1.5px solid var(--border); background:var(--surface); color:var(--ink); text-align:left; cursor:pointer; box-shadow:0 4px 12px rgba(0,0,0,0.04); }
    .cnc-menu-title { font-size:15px; font-weight:900; margin-bottom:3px; }
    .cnc-menu-sub { font-size:12px; color:var(--muted); font-weight:600; line-height:1.35; }
    .cnc-menu-arrow { font-size:18px; font-weight:900; color:var(--purple); flex-shrink:0; }
    .cnc-back-btn { display:inline-flex; align-items:center; gap:6px; margin-bottom:12px; padding:8px 13px; border-radius:12px; border:1.5px solid var(--border); background:var(--surface); color:var(--ink); font-weight:800; font-size:13px; cursor:pointer; }
    .cnc-card { border:1.5px solid var(--border); border-left:4px solid var(--purple); border-radius:18px; padding:15px; margin-bottom:14px; background:var(--surface); color:var(--ink); }
    .cnc-card.is-solved { border-color:var(--green); border-left-color:var(--green); }
    .cnc-card.is-failed { border-color:var(--red); border-left-color:var(--red); }
    .cnc-card h3 { margin:0 0 8px; font-size:16px; font-weight:900; }
    .cnc-meta-badge { display:inline-block; font-size:11px; font-weight:900; padding:3px 8px; border-radius:8px; background:var(--surface-soft); color:var(--purple); margin-bottom:8px; }
    .cnc-list { margin:0; padding-left:18px; line-height:1.48; }
    .cnc-list li { margin-bottom:5px; font-size:13.5px; }
    .cnc-list code { font-family:ui-monospace,Consolas,monospace; font-weight:800; color:var(--purple); background:var(--surface-soft); padding:2px 6px; border-radius:6px; }
    .cnc-code-wrap { position:relative; }
    .cnc-copy-btn { position:absolute; top:8px; right:8px; z-index:2; padding:5px 10px; border-radius:8px; border:1px solid rgba(255,255,255,0.22); background:rgba(15,23,42,0.85); color:#e2e8f0; font-size:11px; font-weight:800; cursor:pointer; }
    .cnc-code { margin:10px 0; padding:12px; border-radius:12px; background:#0f172a; color:#e2e8f0; overflow-x:auto; font-family:ui-monospace,Consolas,monospace; font-size:12.5px; line-height:1.5; }
    .cnc-check-row { display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; }
    .cnc-input { flex:1; min-width:140px; padding:10px 12px; border-radius:12px; border:1.5px solid var(--border); background:var(--surface-soft); color:var(--ink); font:inherit; font-weight:700; }
    .cnc-btn { padding:10px 16px; border-radius:12px; border:0; background:var(--green); color:#fff; font-weight:900; cursor:pointer; }
    .cnc-btn-secondary { padding:10px 14px; border-radius:12px; border:1.5px solid var(--border); background:var(--surface-soft); color:var(--ink); font-weight:800; cursor:pointer; }
    .cnc-options { display:flex; flex-direction:column; gap:8px; margin-top:10px; }
    .cnc-option { text-align:left; padding:11px 13px; border-radius:12px; border:1.5px solid var(--border); background:var(--surface-soft); color:var(--ink); font-weight:700; font-size:13px; cursor:pointer; }
    .cnc-option.is-correct { border-color:var(--green); background:rgba(72,184,75,0.16); }
    .cnc-option.is-wrong { border-color:var(--red); background:rgba(255,75,75,0.16); }
  `;
  document.head.appendChild(style);
}

function getCoursesForSystem(systemId) {
  const fromIndex = currentCourseList.filter((c) => (c.system || 'fanuc') === systemId);
  const fallback = FALLBACK_COURSES_BY_SYSTEM[systemId] || [];
  const seen = new Set(fromIndex.map((c) => c.id));
  return [...fromIndex, ...fallback.filter((c) => !seen.has(c.id))];
}

function setNotesView(view) {
  notesView = view;
  document.getElementById('notes-systems-view')?.classList.toggle('is-hidden', view !== 'systems');
  document.getElementById('notes-courses-view')?.classList.toggle('is-hidden', view !== 'courses');
  document.getElementById('notes-detail-view')?.classList.toggle('is-hidden', view !== 'detail');
  document.getElementById('notes-english-view')?.classList.toggle('is-hidden', view !== 'english');
  const titleEl = document.getElementById('course-title');
  const subEl = document.getElementById('tab-subtitle');
  if (view === 'systems') {
    if (titleEl) titleEl.textContent = 'Конспекты';
    if (subEl) subEl.textContent = 'Выбери стойку или английский для машиностроения';
  } else if (view === 'courses') {
    const sys = systemsMeta.find((s) => s.id === selectedSystem);
    if (titleEl) titleEl.textContent = sys ? sys.title : 'Конспекты';
    if (subEl) subEl.textContent = 'Подразделы и справочник';
  } else if (view === 'detail') {
    if (titleEl && currentCourse?.title) titleEl.textContent = currentCourse.title;
    if (subEl) subEl.textContent = 'Справочник и схемы';
  }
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

  const enBtn = document.createElement('button');
  enBtn.type = 'button';
  enBtn.className = 'cnc-menu-card';
  enBtn.innerHTML = `
    <div>
      <div class="cnc-menu-title">English · Машиностроение</div>
      <div class="cnc-menu-sub">Слова, сборка предложений и ответы на вопросы по ЧПУ</div>
    </div>
    <div class="cnc-menu-arrow">→</div>
  `;
  enBtn.addEventListener('click', () => renderEnglishModule());
  list.appendChild(enBtn);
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
    .map((block, idx) => {
      const normalizedBlock = { ...block };
      if (!normalizedBlock.diagrams && !normalizedBlock.diagram) {
        if (block.id === 'fanuc-base-points') normalizedBlock.diagram = 'base-points-milling';
        else if (idx === 0 && sys?.id === 'sinumerik-840d') {
          normalizedBlock.diagrams = ['sinumerik-840d-panel', 'sinumerik-840d-screen'];
        }
      }
      return `
        <article class="cnc-card">
          <h3>${escapeHtml(block.title || '')}</h3>
          ${renderBlockDiagrams(normalizedBlock)}
          <ul class="cnc-list">
            ${(block.items || [])
              .map((item) => `<li><code>${escapeHtml(item.term || '')}</code> — ${escapeHtml(item.definition || '')}</li>`)
              .join('')}
          </ul>
        </article>
      `;
    })
    .join('');
}

function renderNotesCourses(systemId) {
  selectedSystem = systemId;
  setNotesView('courses');

  const listEl = document.getElementById('notes-courses-list');
  if (listEl) {
    const filtered = getCoursesForSystem(systemId);
    listEl.innerHTML = '<div class="cnc-menu-list"></div>';
    const list = listEl.firstElementChild;

    filtered.forEach((course) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cnc-menu-card';
      btn.innerHTML = `
        <div>
          <div class="cnc-menu-title">${escapeHtml(course.title || course.id)}</div>
          <div class="cnc-menu-sub">${escapeHtml(course.subtitle || 'Открыть справочник')}</div>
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

  renderSystemNotesCards(systemId);
}

function renderTheory(theory = []) {
  const theoryEl = document.getElementById('theory-container');
  if (!theoryEl) return;
  theoryEl.innerHTML = theory
    .map(
      (block) => `
        <article class="cnc-card">
          <h3>${escapeHtml(block.title || '')}</h3>
          ${renderBlockDiagrams(block)}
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

function renderEnglishModule() {
  setNotesView('english');
  const container = document.getElementById('english-app-container');
  if (!container) return;
  container.innerHTML = ENGLISH_MECH_DATA.vocab
    .map((v) => `<article class="cnc-card"><h3>${escapeHtml(v.en)} — ${escapeHtml(v.ru)}</h3><p>${escapeHtml(v.exampleEn)}</p></article>`)
    .join('');
}

function switchTab(tab) {
  activeTab = tab;
  ['tests', 'tasks', 'examples', 'notes', 'settings'].forEach((name) => {
    document.getElementById(`panel-${name}`)?.classList.toggle('is-hidden', name !== tab);
  });
  if (tab === 'notes') setNotesView(notesView);
  const btnMap = {
    tests: document.getElementById('dockPath') || document.getElementById('dockTests'),
    tasks: document.getElementById('dockTasks'),
    examples: document.getElementById('dockExamples'),
    notes: document.getElementById('dockNotes'),
    settings: document.getElementById('dockSettings')
  };
  Object.entries(btnMap).forEach(([name, btn]) => btn?.classList.toggle('active', name === tab));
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
    <section id="panel-tasks" class="cnc-panel is-hidden"></section>
    <section id="panel-examples" class="cnc-panel is-hidden"></section>
    <section id="panel-notes" class="cnc-panel is-hidden">
      <div id="notes-systems-view"></div>
      <div id="notes-courses-view" class="is-hidden">
        <button type="button" class="cnc-back-btn" id="btnBackToSystems">← Назад к стойкам</button>
        <div id="notes-courses-list"></div>
        <div id="notes-system-notes"></div>
      </div>
      <div id="notes-detail-view" class="is-hidden">
        <button type="button" class="cnc-back-btn" id="btnBackToCourses">← Назад к списку</button>
        <div id="theory-container"></div>
      </div>
      <div id="notes-english-view" class="is-hidden">
        <button type="button" class="cnc-back-btn" id="btnBackFromEnglish">← Назад к стойкам</button>
        <div id="english-app-container"></div>
      </div>
    </section>
    <section id="panel-settings" class="cnc-panel is-hidden"></section>
  `;

  document.getElementById('btnBackToSystems')?.addEventListener('click', () => renderNotesSystems());
  document.getElementById('btnBackToCourses')?.addEventListener('click', () => renderNotesCourses(selectedSystem));
  document.getElementById('btnBackFromEnglish')?.addEventListener('click', () => renderNotesSystems());
  bindBottomDock();
}

function renderTests(tests = []) {
  const testsEl = document.getElementById('panel-tests');
  if (!testsEl) return;
  testsEl.innerHTML = tests
    .map((item) => {
      const picked = userTestAnswers[item.id];
      return `
        <article class="cnc-card">
          <h3>${item.id}. ${escapeHtml(item.q || '')}</h3>
          <div class="cnc-options">
            ${(item.options || [])
              .map((opt, idx) => {
                let cls = 'cnc-option';
                if (picked !== undefined) {
                  if (idx === item.answer) cls += ' is-correct';
                  else if (idx === picked) cls += ' is-wrong';
                }
                return `<button type="button" class="${cls}" data-qid="${item.id}" data-idx="${idx}">${escapeHtml(opt)}</button>`;
              })
              .join('')}
          </div>
        </article>
      `;
    })
    .join('');

  testsEl.querySelectorAll('.cnc-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      userTestAnswers[Number(btn.dataset.qid)] = Number(btn.dataset.idx);
      renderTests(currentCourse?.tests || []);
    });
  });
}

async function loadSystemFiles(systemFiles = {}) {
  const entries = Object.entries(systemFiles || {});
  if (!entries.some(([id]) => id === 'sinumerik-840d')) {
    entries.push(['sinumerik-840d', './courses/systems-sinumerik-840d.json']);
  }

  systemsMeta = await Promise.all(
    entries.map(async ([id, filePath]) => {
      try {
        const res = await fetch(toAppUrl(filePath, true), { cache: 'no-store' });
        if (!res.ok) throw new Error(`${filePath}: ${res.status}`);
        const data = await res.json();
        return {
          id: data.id || id,
          title: data.title || id.toUpperCase(),
          subtitle: data.subtitle || '',
          notes: Array.isArray(data.notes) ? data.notes : []
        };
      } catch {
        return {
          id,
          title: id === 'sinumerik-840d' ? 'SINUMERIK 840D (CTX 310 ecoline)' : id.toUpperCase(),
          subtitle: id === 'sinumerik-840d' ? 'Пульт, экран, включение и токарная обработка' : '',
          notes: []
        };
      }
    })
  );
}

async function loadCourse(dataPath) {
  const res = await fetch(toAppUrl(dataPath, true), { cache: 'no-store' });
  if (!res.ok) throw new Error(`course load failed: ${dataPath}`);
  currentCourse = await res.json();
  renderTheory(currentCourse.theory || []);
  renderTests(currentCourse.tests || []);
}

async function initCoursesApp() {
  buildShell();
  renderNotesSystems();
  switchTab('tests');

  try {
    const res = await fetch(toAppUrl('./courses/index.json', true), { cache: 'no-store' });
    const index = await res.json();
    currentCourseList = Array.isArray(index.courses) ? index.courses : [];
    await loadSystemFiles(index.systemFiles);
    renderNotesSystems();

    const firstReady = currentCourseList.find((c) => c.status === 'ready') || currentCourseList[0];
    if (firstReady?.dataPath) {
      await loadCourse(firstReady.dataPath);
    }
  } catch (err) {
    console.error('[initCoursesApp]', err);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCoursesApp);
} else {
  initCoursesApp();
}
