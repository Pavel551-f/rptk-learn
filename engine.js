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

const FALLBACK_SINUMERIK_COURSES = [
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
];

const ENGLISH_MECH_DATA = {
  vocab: [
    {
      id: 'v1',
      topic: 'turning',
      en: 'chuck',
      ipa: '/tʃʌk/',
      ru: 'патрон (токарный)',
      exampleEn: 'Clamp the workpiece firmly in the three-jaw chuck.',
      exampleRu: 'Надёжно зажми заготовку в трёхкулачковом патроне.'
    },
    {
      id: 'v2',
      topic: 'turning',
      en: 'tailstock',
      ipa: '/ˈteɪl.stɒk/',
      ru: 'задняя бабка',
      exampleEn: 'Support a long shaft with the live center in the tailstock.',
      exampleRu: 'Подопри длинный вал вращающимся центром задней бабки.'
    },
    {
      id: 'v3',
      topic: 'turning',
      en: 'boring bar',
      ipa: '/ˈbɔː.rɪŋ bɑːr/',
      ru: 'расточной резец / борштанга',
      exampleEn: 'Use a carbide boring bar to finish the internal diameter.',
      exampleRu: 'Используй твердосплавную борштангу для чистового внутреннего диаметра.'
    },
    {
      id: 'v4',
      topic: 'milling',
      en: 'end mill',
      ipa: '/ˈend mɪl/',
      ru: 'концевая фреза',
      exampleEn: 'A four-flute end mill gives a smoother slot wall.',
      exampleRu: 'Четырёхпёрая концевая фреза даёт более чистую стенку паза.'
    },
    {
      id: 'v5',
      topic: 'milling',
      en: 'climb milling',
      ipa: '/klaɪm ˈmɪl.ɪŋ/',
      ru: 'попутное фрезерование',
      exampleEn: 'Prefer climb milling when the machine has no backlash.',
      exampleRu: 'Предпочитай попутное фрезерование, если у станка нет люфта.'
    },
    {
      id: 'v6',
      topic: 'metrology',
      en: 'tolerance',
      ipa: '/ˈtɒl.ər.əns/',
      ru: 'допуск',
      exampleEn: 'The bearing journal must stay within a plus-minus 0.02 mm tolerance.',
      exampleRu: 'Шейка под подшипник должна быть в допуске ±0.02 мм.'
    },
    {
      id: 'v7',
      topic: 'metrology',
      en: 'surface roughness',
      ipa: '/ˈsɜː.fɪs ˈrʌf.nəs/',
      ru: 'шероховатость поверхности (Ra)',
      exampleEn: 'Surface roughness Ra 1.6 requires a smaller nose radius feed.',
      exampleRu: 'Шероховатость Ra 1.6 требует меньшей подачи под радиус пластины.'
    },
    {
      id: 'v8',
      topic: 'setup',
      en: 'datum / work offset',
      ipa: '/ˈdeɪ.təm/',
      ru: 'база / смещение нуля детали (G54)',
      exampleEn: 'Touch off X and Z to set the G54 work offset.',
      exampleRu: 'Привяжи X и Z, чтобы задать смещение нуля детали G54.'
    },
    {
      id: 'v9',
      topic: 'setup',
      en: 'coolant',
      ipa: '/ˈkuː.lənt/',
      ru: 'СОЖ (смазочно-охлаждающая жидкость)',
      exampleEn: 'Turn on through-spindle coolant before deep drilling.',
      exampleRu: 'Включи подачу СОЖ через шпиндель перед глубоким сверлением.'
    },
    {
      id: 'v10',
      topic: 'setup',
      en: 'chip evacuation',
      ipa: '/tʃɪp ɪˌvækjʊˈeɪʃən/',
      ru: 'стружкоудаление',
      exampleEn: 'Peck drilling improves chip evacuation in stainless steel.',
      exampleRu: 'Сверление с выводом стружки улучшает стружкоудаление в нержавейке.'
    }
  ],
  builders: [
    {
      id: 'b1',
      topic: 'setup',
      ru: 'Сначала проверь вылет инструмента и смещение нуля G54.',
      words: ['First,', 'check', 'tool overhang', 'and', 'the G54', 'work offset.'],
      answer: 'First, check tool overhang and the G54 work offset.'
    },
    {
      id: 'b2',
      topic: 'metrology',
      ru: 'После чистового прохода измерь диаметр микрометром.',
      words: ['After', 'the finishing pass,', 'measure', 'the diameter', 'with a micrometer.'],
      answer: 'After the finishing pass, measure the diameter with a micrometer.'
    },
    {
      id: 'b3',
      topic: 'turning',
      ru: 'Уменьши подачу, чтобы избежать вибрации при расточке.',
      words: ['Reduce', 'the feed rate', 'to avoid', 'chatter', 'during boring.'],
      answer: 'Reduce the feed rate to avoid chatter during boring.'
    },
    {
      id: 'b4',
      topic: 'milling',
      ru: 'Включи СОЖ перед запуском цикла глубокого сверления.',
      words: ['Turn on', 'the coolant', 'before starting', 'the peck drilling', 'cycle.'],
      answer: 'Turn on the coolant before starting the peck drilling cycle.'
    }
  ],
  qa: [
    {
      id: 'q1',
      topic: 'setup',
      questionEn: 'How do you verify a CNC program before the first cut?',
      ruHint: 'Упомяни single block (покадровый режим), feed rate override (коррекцию подачи) и distance-to-go.',
      keywords: ['single block', 'override', 'offset', 'dry run', 'check'],
      sampleEn: 'I run it in single block with low feed rate override and verify the offsets and distance-to-go.'
    },
    {
      id: 'q2',
      topic: 'turning',
      questionEn: 'Why do you use constant surface speed (G96) on a lathe?',
      ruHint: 'Упомяни постоянную скорость резания и качество поверхности при изменении диаметра.',
      keywords: ['constant', 'surface', 'speed', 'diameter', 'finish'],
      sampleEn: 'It keeps cutting speed constant as the diameter changes, which improves surface finish and tool life.'
    },
    {
      id: 'q3',
      topic: 'metrology',
      questionEn: 'What do you do if a bore is slightly undersize after finishing?',
      ruHint: 'Упомяни корректор инструмента (wear offset) и повторный замер.',
      keywords: ['wear', 'offset', 'compensate', 'measure', 'recheck'],
      sampleEn: 'I adjust the tool wear offset slightly, take a spring pass if needed, and recheck with a bore gauge.'
    },
    {
      id: 'q4',
      topic: 'milling',
      questionEn: 'When is climb milling preferred over conventional milling?',
      ruHint: 'Упомяни люфт (backlash), стойкость кромки и чистоту поверхности.',
      keywords: ['backlash', 'surface', 'tool life', 'edge', 'rigid'],
      sampleEn: 'On rigid machines without backlash, climb milling gives better surface finish and longer tool life.'
    }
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
  } catch {
    // Игнорируем ограничения браузера по озвучке
  }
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
        <rect x="166" y="54" width="28" height="22" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="174" y="76" width="12" height="28" fill="#64748b" stroke="#0f172a" stroke-width="1.5"/>
        <circle cx="180" cy="54" r="4.5" fill="#7c3aed"/>
        <text x="190" y="57" font-size="10" font-weight="900" fill="#7c3aed">N (торец шпинделя)</text>
        <circle cx="180" cy="104" r="4.5" fill="#2563eb"/>
        <text x="190" y="106" font-size="10" font-weight="900" fill="#2563eb">N1 (режущая кромка)</text>
        <line x1="142" y1="54" x2="142" y2="104" stroke="#7c3aed" stroke-width="1.6"/>
        <line x1="137" y1="54" x2="147" y2="54" stroke="#7c3aed" stroke-width="1.4"/>
        <line x1="137" y1="104" x2="147" y2="104" stroke="#7c3aed" stroke-width="1.4"/>
        <text x="108" y="83" font-size="10" font-weight="900" fill="#7c3aed">L = N−N1</text>
        <circle cx="120" cy="114" r="4.5" fill="#16a34a"/>
        <text x="72" y="112" font-size="10" font-weight="900" fill="#16a34a">W (нуль</text>
        <text x="72" y="123" font-size="10" font-weight="900" fill="#16a34a">детали)</text>
        <circle cx="30" cy="156" r="4.5" fill="#ef4444"/>
        <text x="38" y="149" font-size="10" font-weight="900" fill="#ef4444">M (ноль станка)</text>
        <circle cx="316" cy="34" r="4.5" fill="#f59e0b"/>
        <text x="275" y="25" font-size="9.5" font-weight="900" fill="#d97706">R (базовая/</text>
        <text x="275" y="36" font-size="9.5" font-weight="900" fill="#d97706">референт.)</text>
        <line x1="30" y1="198" x2="88" y2="198" stroke="#0f172a" stroke-width="1.5"/>
        <text x="94" y="202" font-size="10" font-weight="900" fill="#0f172a">X (вдоль стола)</text>
        <line x1="210" y1="198" x2="268" y2="198" stroke="#0f172a" stroke-width="1.5"/>
        <text x="274" y="202" font-size="10" font-weight="900" fill="#0f172a">Z (вверх/вниз)</text>
      </svg>
    `,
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
        <text x="255" y="22" text-anchor="middle" font-size="12" font-weight="900" fill="var(--purple)">G91 (Инкрементальные)</text>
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
    `,
    'sinumerik-840d-panel': `
      <svg viewBox="0 0 1120 760" width="100%" style="max-width:920px; height:auto; display:block; margin:10px auto;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Пульт управления SINUMERIK 840D CTX 310 ecoline">
        <defs>
          <linearGradient id="housingGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2b2636"/>
            <stop offset="100%" stop-color="#191622"/>
          </linearGradient>
          <linearGradient id="panelGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#363142"/>
            <stop offset="100%" stop-color="#23202c"/>
          </linearGradient>
          <linearGradient id="lcdGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#18263b"/>
            <stop offset="100%" stop-color="#0f1726"/>
          </linearGradient>
        </defs>
        <rect x="8" y="8" width="1104" height="744" rx="20" fill="url(#housingGrad)" stroke="#5b5270" stroke-width="2.5"/>
        <text x="32" y="38" fill="#f3eefc" font-family="system-ui, sans-serif" font-size="17" font-weight="800">CTX 310 ecoline · SINUMERIK 840D — Пульт управления</text>
        <text x="1088" y="38" text-anchor="end" fill="#a79ec0" font-family="system-ui, sans-serif" font-size="12" font-weight="700">Схема 1/2: Пульт и клавиши</text>
        <rect x="28" y="54" width="1064" height="236" rx="14" fill="#14121a" stroke="#474059" stroke-width="2"/>
        <rect x="196" y="66" width="698" height="176" rx="8" fill="url(#lcdGrad)" stroke="#6895c7" stroke-width="2"/>
        <text x="214" y="92" fill="#93c5fd" font-family="monospace" font-size="13" font-weight="700">JOG  |  G54  |  PROG: /_N_WKS_DIR/SHAFT.MPF</text>
        <text x="214" y="124" fill="#f8fafc" font-family="monospace" font-size="18" font-weight="800">X1  -3.894     Z1  460.081     C1  0.000</text>
        <text x="214" y="154" fill="#86efac" font-family="monospace" font-size="14" font-weight="700">ACTIVE: S4 (MAIN)   F 0%   S 100%   DOOR: OPEN</text>
        <text x="214" y="184" fill="#fde047" font-family="monospace" font-size="13">ALARM 700016: Close safety door for spindle/feed</text>
        <text x="214" y="218" fill="#cbd5e1" font-family="system-ui, sans-serif" font-size="12">Детали содержимого экрана вынесены на Схему 2/2</text>
        <g fill="#2d2938" stroke="#6d6582" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" text-anchor="middle">
          <rect x="904" y="68" width="64" height="25" rx="4"/><text x="936" y="84" fill="#e2e8f0">SK1</text>
          <rect x="904" y="98" width="64" height="25" rx="4"/><text x="936" y="114" fill="#e2e8f0">SK2</text>
          <rect x="904" y="128" width="64" height="25" rx="4"/><text x="936" y="144" fill="#e2e8f0">SK3</text>
          <rect x="904" y="158" width="64" height="25" rx="4"/><text x="936" y="174" fill="#e2e8f0">SK4</text>
          <rect x="904" y="188" width="64" height="25" rx="4"/><text x="936" y="204" fill="#e2e8f0">SK5</text>
          <rect x="904" y="218" width="64" height="24" rx="4"/><text x="936" y="234" fill="#e2e8f0">SK6</text>
        </g>
        <g fill="#2d2938" stroke="#6d6582" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" text-anchor="middle">
          <rect x="206" y="250" width="80" height="28" rx="4"/><text x="246" y="268" fill="#e2e8f0">Machine</text>
          <rect x="294" y="250" width="80" height="28" rx="4"/><text x="334" y="268" fill="#e2e8f0">Param</text>
          <rect x="382" y="250" width="80" height="28" rx="4"/><text x="422" y="268" fill="#e2e8f0">Program</text>
          <rect x="470" y="250" width="80" height="28" rx="4"/><text x="510" y="268" fill="#e2e8f0">Offset</text>
          <rect x="558" y="250" width="80" height="28" rx="4"/><text x="598" y="268" fill="#e2e8f0">Diag</text>
          <rect x="646" y="250" width="80" height="28" rx="4"/><text x="686" y="268" fill="#e2e8f0">Startup</text>
          <rect x="734" y="250" width="80" height="28" rx="4"/><text x="774" y="268" fill="#e2e8f0">MENU</text>
        </g>
        <rect x="28" y="304" width="166" height="430" rx="14" fill="url(#panelGrad)" stroke="#5b5270" stroke-width="1.8"/>
        <circle cx="111" cy="352" r="22" fill="#2e7d32" stroke="#bbf7d0" stroke-width="2.5"/>
        <text x="111" y="356" text-anchor="middle" fill="#fff" font-size="11" font-weight="900">PWR</text>
        <text x="111" y="390" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">Питание</text>
        <circle cx="111" cy="446" r="30" fill="#dc2626" stroke="#fde047" stroke-width="4"/>
        <text x="111" y="450" text-anchor="middle" fill="#fff" font-size="10" font-weight="900">E-STOP</text>
        <text x="111" y="492" text-anchor="middle" fill="#fecaca" font-size="10" font-weight="700">Аварийный стоп</text>
        <circle cx="111" cy="566" r="40" fill="#1e1b26" stroke="#94a3b8" stroke-width="3"/>
        <circle cx="111" cy="566" r="11" fill="#64748b"/>
        <text x="111" y="622" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">Маховик</text>
        <circle cx="111" cy="686" r="30" fill="#1e1b26" stroke="#fbbf24" stroke-width="2.5"/>
        <text x="111" y="690" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="800">FEED %</text>
        <text x="111" y="726" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Коррекция подачи</text>
        <rect x="206" y="304" width="546" height="430" rx="14" fill="url(#panelGrad)" stroke="#5b5270" stroke-width="1.8"/>
        <g font-family="system-ui, sans-serif" font-size="9" font-weight="800" text-anchor="middle">
          <rect x="220" y="318" width="66" height="32" rx="5" fill="#451a1a" stroke="#f87171"/><text x="253" y="337" fill="#fecaca">ALARM CLR</text>
          <rect x="292" y="318" width="58" height="32" rx="5" fill="#334155" stroke="#94a3b8"/><text x="321" y="337" fill="#f8fafc">HELP</text>
          <rect x="356" y="318" width="58" height="32" rx="5" fill="#334155" stroke="#94a3b8"/><text x="385" y="337" fill="#f8fafc">SHIFT</text>
          <rect x="420" y="318" width="62" height="32" rx="5" fill="#334155" stroke="#94a3b8"/><text x="451" y="337" fill="#f8fafc">CHAN</text>
        </g>
        <g font-family="system-ui, sans-serif" font-size="8.5" font-weight="800" text-anchor="middle">
          <rect x="494" y="318" width="40" height="32" rx="4" fill="#1e293b" stroke="#60a5fa"/><text x="514" y="337" fill="#dbeafe">MACH</text>
          <rect x="538" y="318" width="40" height="32" rx="4" fill="#1e293b" stroke="#60a5fa"/><text x="558" y="337" fill="#dbeafe">PROG</text>
          <rect x="582" y="318" width="40" height="32" rx="4" fill="#1e293b" stroke="#60a5fa"/><text x="602" y="337" fill="#dbeafe">OFST</text>
          <rect x="626" y="318" width="40" height="32" rx="4" fill="#1e293b" stroke="#60a5fa"/><text x="646" y="337" fill="#dbeafe">MGR</text>
          <rect x="670" y="318" width="40" height="32" rx="4" fill="#1e293b" stroke="#60a5fa"/><text x="690" y="337" fill="#dbeafe">ALRM</text>
          <rect x="714" y="318" width="26" height="32" rx="4" fill="#1e293b" stroke="#60a5fa"/><text x="727" y="337" fill="#dbeafe">CST</text>
        </g>
        <rect x="220" y="362" width="420" height="162" rx="8" fill="#1b1824" stroke="#475569"/>
        <g fill="#2e2a3b" stroke="#64748b" font-family="monospace" font-size="10" font-weight="700" text-anchor="middle">
          <rect x="230" y="374" width="360" height="24" rx="4"/><text x="410" y="390" fill="#e2e8f0">1  2  3  4  5  6  7  8  9  0  -  =  BACKSPACE</text>
          <rect x="230" y="405" width="360" height="24" rx="4"/><text x="410" y="421" fill="#e2e8f0">TAB   Q  W  E  R  T  Y  U  I  O  P  [  ]  \\</text>
          <rect x="230" y="436" width="360" height="24" rx="4"/><text x="410" y="452" fill="#e2e8f0">CAPS    A  S  D  F  G  H  J  K  L  ;  '</text>
          <rect x="230" y="467" width="360" height="24" rx="4"/><text x="410" y="483" fill="#e2e8f0">SHIFT     Z  X  C  V  B  N  M  ,  .  /  SHIFT</text>
          <rect x="230" y="498" width="240" height="20" rx="4"/><text x="350" y="512" fill="#cbd5e1">CTRL   ALT        SPACE        ALT   CTRL</text>
        </g>
        <rect x="650" y="362" width="88" height="44" rx="6" fill="#334155" stroke="#94a3b8"/>
        <text x="694" y="388" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="900">INSERT</text>
        <rect x="650" y="416" width="88" height="108" rx="8" fill="#eab308" stroke="#fef08a" stroke-width="2"/>
        <text x="694" y="475" text-anchor="middle" fill="#18181b" font-size="14" font-weight="900">INPUT</text>
        <rect x="220" y="538" width="518" height="184" rx="10" fill="#1b1824" stroke="#475569"/>
        <g fill="#2563eb" stroke="#93c5fd" font-weight="900" font-size="12" text-anchor="middle">
          <rect x="330" y="554" width="54" height="40" rx="6"/><text x="357" y="579" fill="#fff">↑</text>
          <rect x="330" y="656" width="54" height="40" rx="6"/><text x="357" y="681" fill="#fff">↓</text>
          <rect x="268" y="605" width="54" height="40" rx="6"/><text x="295" y="630" fill="#fff">←</text>
          <rect x="392" y="605" width="54" height="40" rx="6"/><text x="419" y="630" fill="#fff">→</text>
        </g>
        <rect x="330" y="605" width="54" height="40" rx="6" fill="#0ea5e9" stroke="#e0f2fe"/>
        <text x="357" y="629" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="900">SELECT</text>
        <rect x="478" y="564" width="84" height="46" rx="6" fill="#334155" stroke="#94a3b8"/>
        <text x="520" y="591" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="800">PAGE ↑</text>
        <rect x="478" y="628" width="84" height="46" rx="6" fill="#334155" stroke="#94a3b8"/>
        <text x="520" y="655" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="800">PAGE ↓</text>
        <rect x="578" y="564" width="144" height="110" rx="8" fill="#2d2938" stroke="#64748b"/>
        <text x="650" y="612" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="800">DEL / CANCEL</text>
        <text x="650" y="634" text-anchor="middle" fill="#94a3b8" font-size="9.5">Списки и поля</text>
        <rect x="764" y="304" width="328" height="430" rx="14" fill="url(#panelGrad)" stroke="#5b5270" stroke-width="1.8"/>
        <g font-family="system-ui, sans-serif" font-size="9.5" font-weight="900" text-anchor="middle">
          <rect x="780" y="320" width="66" height="36" rx="6" fill="#1d4ed8" stroke="#93c5fd"/><text x="813" y="342" fill="#fff">JOG</text>
          <rect x="780" y="364" width="66" height="36" rx="6" fill="#334155" stroke="#94a3b8"/><text x="813" y="386" fill="#fff">AUTO</text>
          <rect x="780" y="408" width="66" height="36" rx="6" fill="#334155" stroke="#94a3b8"/><text x="813" y="430" fill="#fff">SBL</text>
          <rect x="780" y="452" width="66" height="36" rx="6" fill="#7c2d12" stroke="#fb923c"/><text x="813" y="474" fill="#ffedd5">RESET</text>
          <rect x="854" y="320" width="106" height="36" rx="6" fill="#ca8a04" stroke="#fef08a"/><text x="907" y="342" fill="#18181b">FEED LIM %</text>
          <rect x="854" y="364" width="106" height="58" rx="6" fill="#dc2626" stroke="#fecaca"/><text x="907" y="397" fill="#fff">NC STOP</text>
          <rect x="854" y="430" width="106" height="58" rx="6" fill="#16a34a" stroke="#bbf7d0"/><text x="907" y="463" fill="#fff">NC START</text>
        </g>
        <rect x="970" y="320" width="106" height="168" rx="8" fill="#1b1824" stroke="#38bdf8"/>
        <text x="1023" y="344" text-anchor="middle" fill="#7dd3fc" font-size="10" font-weight="900">SPINDLE</text>
        <rect x="984" y="360" width="78" height="44" rx="6" fill="#0f172a" stroke="#38bdf8"/>
        <text x="1023" y="387" text-anchor="middle" fill="#e0f2fe" font-size="14" font-weight="900">1</text>
        <rect x="984" y="416" width="78" height="44" rx="6" fill="#0f172a" stroke="#38bdf8"/>
        <text x="1023" y="443" text-anchor="middle" fill="#e0f2fe" font-size="14" font-weight="900">4</text>
        <g font-family="system-ui, sans-serif" font-size="8.5" font-weight="800" text-anchor="middle">
          <rect x="780" y="502" width="54" height="34" rx="5" fill="#1e293b" stroke="#64748b"/><text x="807" y="522" fill="#e2e8f0">СОЖ 1</text>
          <rect x="839" y="502" width="54" height="34" rx="5" fill="#1e293b" stroke="#64748b"/><text x="866" y="522" fill="#e2e8f0">СОЖ 0</text>
          <rect x="898" y="502" width="54" height="34" rx="5" fill="#1e293b" stroke="#64748b"/><text x="925" y="522" fill="#e2e8f0">КОНВ 1</text>
          <rect x="957" y="502" width="54" height="34" rx="5" fill="#1e293b" stroke="#64748b"/><text x="984" y="522" fill="#e2e8f0">КОНВ 0</text>
          <rect x="1016" y="502" width="60" height="34" rx="5" fill="#1e293b" stroke="#fbbf24"/><text x="1046" y="522" fill="#fde68a">DIAG</text>
          <rect x="780" y="544" width="54" height="34" rx="5" fill="#1e293b" stroke="#64748b"/><text x="807" y="564" fill="#e2e8f0">S -%</text>
          <rect x="839" y="544" width="54" height="34" rx="5" fill="#1e293b" stroke="#64748b"/><text x="866" y="564" fill="#e2e8f0">S 100%</text>
          <rect x="898" y="544" width="54" height="34" rx="5" fill="#1e293b" stroke="#64748b"/><text x="925" y="564" fill="#e2e8f0">S +%</text>
          <rect x="957" y="544" width="58" height="34" rx="5" fill="#1e293b" stroke="#64748b"/><text x="986" y="564" fill="#e2e8f0">ЧУК 4</text>
          <rect x="1020" y="544" width="56" height="34" rx="5" fill="#1e293b" stroke="#64748b"/><text x="1048" y="564" fill="#e2e8f0">БАБКА</text>
          <rect x="780" y="586" width="84" height="34" rx="5" fill="#1e293b" stroke="#a855f7"/><text x="822" y="606" fill="#f3e8ff">REV + / -</text>
          <rect x="870" y="586" width="94" height="34" rx="5" fill="#1e293b" stroke="#a855f7"/><text x="917" y="606" fill="#f3e8ff">LOCK CHUCK</text>
          <rect x="970" y="586" width="106" height="34" rx="5" fill="#1e293b" stroke="#34d399"/><text x="1023" y="606" fill="#d1fae5">CW / STP / CCW</text>
          <rect x="780" y="628" width="184" height="44" rx="6" fill="#1b1824" stroke="#60a5fa"/><text x="872" y="654" fill="#bfdbfe">ОСИ X / Z (вкл. диагонали)</text>
          <rect x="970" y="628" width="106" height="44" rx="6" fill="#1b1824" stroke="#60a5fa"/><text x="1023" y="654" fill="#bfdbfe">C+ / C-</text>
          <rect x="780" y="680" width="92" height="40" rx="6" fill="#1e293b" stroke="#94a3b8"/><text x="826" y="704" fill="#f8fafc">DOOR OPEN</text>
          <rect x="878" y="680" width="96" height="40" rx="6" fill="#1e293b" stroke="#94a3b8"/><text x="926" y="704" fill="#f8fafc">TAILSTOCK</text>
          <rect x="980" y="680" width="96" height="40" rx="6" fill="#1e293b" stroke="#94a3b8"/><text x="1028" y="704" fill="#f8fafc">CONV MOVE</text>
        </g>
      </svg>
    `,
    'sinumerik-840d-screen': `
      <svg viewBox="0 0 1040 580" width="100%" style="max-width:860px; height:auto; display:block; margin:10px auto;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Экран стойки SINUMERIK 840D">
        <defs>
          <linearGradient id="screenBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1b2a42"/>
            <stop offset="100%" stop-color="#0f1726"/>
          </linearGradient>
        </defs>
        <rect x="10" y="10" width="1020" height="560" rx="18" fill="#1c1926" stroke="#6d6582" stroke-width="2.5"/>
        <text x="34" y="26" fill="#cbd5e1" font-family="system-ui, sans-serif" font-size="11" font-weight="700">Схема 2/2: Экран стойки SINUMERIK 840D</text>
        <rect x="28" y="34" width="888" height="466" rx="10" fill="url(#screenBg)" stroke="#60a5fa" stroke-width="2"/>
        <rect x="36" y="42" width="872" height="44" rx="6" fill="#0b1220"/>
        <rect x="46" y="48" width="76" height="32" rx="4" fill="#2563eb"/>
        <text x="84" y="69" text-anchor="middle" fill="#fff" font-family="monospace" font-size="14" font-weight="900">JOG</text>
        <text x="138" y="69" fill="#e2e8f0" font-family="monospace" font-size="14" font-weight="700">G54   |   CHANNEL 1   |   SBL   |   FEED LIM</text>
        <text x="892" y="69" text-anchor="end" fill="#86efac" font-family="monospace" font-size="13" font-weight="700">READY</text>
        <rect x="36" y="98" width="440" height="230" rx="8" fill="#101a2d" stroke="#334155"/>
        <text x="54" y="126" fill="#93c5fd" font-family="monospace" font-size="13" font-weight="700">ACTUAL VALUES (WCS)</text>
        <text x="54" y="174" fill="#f8fafc" font-family="monospace" font-size="28" font-weight="800">X1   -3.894</text>
        <text x="54" y="224" fill="#f8fafc" font-family="monospace" font-size="28" font-weight="800">Z1  460.081</text>
        <text x="54" y="270" fill="#a5f3fc" font-family="monospace" font-size="22" font-weight="700">C1    0.000</text>
        <text x="54" y="312" fill="#fde047" font-family="monospace" font-size="14">T 02   D 1   S4: 0 rpm (100%)   F: 0 mm/min</text>
        <rect x="490" y="98" width="408" height="230" rx="8" fill="#101a2d" stroke="#334155"/>
        <text x="508" y="126" fill="#93c5fd" font-family="monospace" font-size="13" font-weight="700">OFFSET / PROGRAM CONTEXT</text>
        <text x="508" y="158" fill="#e2e8f0" font-family="monospace" font-size="13">G54  X:  0.000   Z:  460.081</text>
        <text x="508" y="186" fill="#cbd5e1" font-family="monospace" font-size="13">Wear T02  dX: +0.015  dZ: -0.010</text>
        <text x="508" y="222" fill="#86efac" font-family="monospace" font-size="13">Chuck 4: CLAMPED   Tailstock: READY</text>
        <text x="508" y="250" fill="#cbd5e1" font-family="monospace" font-size="13">Coolant: AUTO (OFF)  Chip conv: STOP</text>
        <text x="508" y="290" fill="#94a3b8" font-family="monospace" font-size="12">Folder: /_N_MPF_DIR  (Free: 5.3 MB)</text>
        <rect x="36" y="340" width="862" height="148" rx="8" fill="#1c1319" stroke="#ef4444" stroke-width="1.5"/>
        <text x="54" y="368" fill="#fca5a5" font-family="monospace" font-size="13" font-weight="800">ALARMS &amp; MESSAGES (DIAG)</text>
        <text x="54" y="398" fill="#fecaca" font-family="monospace" font-size="13">700016  Safety door open — manual spindle/feed blocked</text>
        <text x="54" y="426" fill="#fde68a" font-family="monospace" font-size="13">300500  Safety test reminder (every 8h of operation)</text>
        <text x="54" y="458" fill="#cbd5e1" font-family="monospace" font-size="12">Reset: RESET / ALARM CANCEL   Help: HELP key</text>
        <g fill="#2d2938" stroke="#94a3b8" font-family="system-ui, sans-serif" font-size="10" font-weight="800" text-anchor="middle">
          <rect x="928" y="42" width="96" height="64" rx="6"/><text x="976" y="78" fill="#f8fafc">T / Offset</text>
          <rect x="928" y="118" width="96" height="64" rx="6"/><text x="976" y="154" fill="#f8fafc">Zero Offs</text>
          <rect x="928" y="194" width="96" height="64" rx="6"/><text x="976" y="230" fill="#f8fafc">Magazine</text>
          <rect x="928" y="270" width="96" height="64" rx="6"/><text x="976" y="306" fill="#f8fafc">Alarm Log</text>
          <rect x="928" y="346" width="96" height="64" rx="6"/><text x="976" y="382" fill="#f8fafc">Service</text>
          <rect x="928" y="422" width="96" height="72" rx="6"/><text x="976" y="462" fill="#f8fafc">Back</text>
        </g>
        <g fill="#2d2938" stroke="#94a3b8" font-family="system-ui, sans-serif" font-size="11" font-weight="800" text-anchor="middle">
          <rect x="28" y="512" width="116" height="44" rx="6"/><text x="86" y="538" fill="#f8fafc">Machine</text>
          <rect x="154" y="512" width="116" height="44" rx="6"/><text x="212" y="538" fill="#f8fafc">Parameter</text>
          <rect x="280" y="512" width="116" height="44" rx="6"/><text x="338" y="538" fill="#f8fafc">Program</text>
          <rect x="406" y="512" width="116" height="44" rx="6"/><text x="464" y="538" fill="#f8fafc">Offset</text>
          <rect x="532" y="512" width="116" height="44" rx="6"/><text x="590" y="538" fill="#f8fafc">Diagnosis</text>
          <rect x="658" y="512" width="116" height="44" rx="6"/><text x="716" y="538" fill="#f8fafc">Startup</text>
          <rect x="784" y="512" width="132" height="44" rx="6"/><text x="850" y="538" fill="#fde047">MENU SELECT</text>
        </g>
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
    .cnc-menu-list { display:flex; flex-direction:column; gap:10px; margin-top:12px; }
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
      flex:1; min-width:140px; padding:10px 12px; border-radius:12px;
      border:1.5px solid var(--border); background:var(--surface-soft); color:var(--ink); font:inherit; font-weight:700;
    }
    .cnc-calc-grid {
      display:grid; grid-template-columns:repeat(auto-fit, minmax(135px, 1fr)); gap:8px; margin-top:8px;
    }
    .cnc-field { display:flex; flex-direction:column; gap:4px; }
    .cnc-field label { font-size:11.5px; color:var(--muted); font-weight:800; }
    .cnc-calc-out {
      margin-top:10px; padding:10px 12px; border-radius:12px;
      background:var(--surface-soft); border:1px solid var(--border);
      font-size:12.5px; line-height:1.55;
    }
    .cnc-calc-out strong { color:var(--purple); }
    .cnc-calc-tabs { display:flex; gap:6px; flex-wrap:wrap; margin:8px 0 10px; }
    .cnc-calc-ref { margin-top:10px; display:flex; flex-direction:column; gap:8px; }
    .cnc-calc-ref-block {
      padding:10px 12px; border-radius:12px;
      background:var(--surface-soft); border:1px solid var(--border);
    }
    .cnc-calc-ref-title {
      font-size:11px; font-weight:900; text-transform:uppercase;
      letter-spacing:0.04em; color:var(--purple); margin-bottom:5px;
    }
    .cnc-calc-formula code {
      display:block; font-family:ui-monospace,Consolas,monospace;
      font-size:12.5px; font-weight:800; color:var(--ink); white-space:pre-wrap;
    }
    .cnc-calc-example { margin:0 0 8px; font-size:12.5px; line-height:1.45; color:var(--ink); }
    .cnc-textarea {
      width:100%; min-height:120px; padding:11px 12px; border-radius:12px; box-sizing:border-box;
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
    .cnc-word-bank { display:flex; flex-wrap:wrap; gap:7px; margin:10px 0; }
    .cnc-word-btn {
      padding:7px 11px; border-radius:10px; border:1.5px solid var(--border);
      background:var(--surface-soft); color:var(--ink); font-weight:800; font-size:12.5px; cursor:pointer;
    }
    .cnc-word-btn.is-used { opacity:0.4; }
    .cnc-sentence-box {
      min-height:44px; padding:10px 12px; border-radius:12px;
      border:1.5px dashed var(--border); background:var(--surface-soft);
      font-size:13.5px; font-weight:800; line-height:1.45;
    }
    .cnc-vocab-top { display:flex; align-items:baseline; justify-content:space-between; gap:8px; flex-wrap:wrap; }
    .cnc-vocab-en { font-size:18px; font-weight:900; color:var(--purple); }
    .cnc-vocab-ipa { font-size:12.5px; color:var(--muted); font-family:ui-monospace,Consolas,monospace; }
  `;
  document.head.appendChild(style);
}

function parsePositiveNum(id) {
  const raw = document.getElementById(id)?.value;
  if (raw === undefined || raw === null || String(raw).trim() === '') return null;
  const val = Number(raw);
  return Number.isFinite(val) && val > 0 ? val : null;
}

function fmtNum(val, digits = 2) {
  if (!Number.isFinite(val)) return '—';
  return Number(val.toFixed(digits)).toString();
}

function renderCalculatorReferenceCard(tabId) {
  const meta = CALCULATOR_TABS.find((t) => t.id === tabId);
  if (!meta) return '';

  const legendItems = meta.legend
    .map(([sym, desc]) => `<li><code>${escapeHtml(sym)}</code> — ${escapeHtml(desc)}</li>`)
    .join('');

  return `
    <div class="cnc-calc-ref">
      <div class="cnc-calc-ref-block">
        <div class="cnc-calc-ref-title">Формула</div>
        <div class="cnc-calc-formula"><code>${escapeHtml(meta.formula)}</code></div>
      </div>
      <div class="cnc-calc-ref-block">
        <div class="cnc-calc-ref-title">Что означают буквы и цифры</div>
        <ul class="cnc-list">${legendItems}</ul>
      </div>
      <div class="cnc-calc-ref-block">
        <div class="cnc-calc-ref-title">Пример</div>
        <p class="cnc-calc-example">${escapeHtml(meta.example.text)}</p>
        <button type="button" class="cnc-hint-btn" data-calc-example="${escapeHtml(meta.id)}">
          Подставить пример в поля
        </button>
      </div>
    </div>
  `;
}

function bindMachinistCalculators() {
  document.querySelectorAll('#calcModeTabs .cnc-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const mode = chip.dataset.calc || 'speeds';
      document.querySelectorAll('#calcModeTabs .cnc-chip').forEach((c) => c.classList.toggle('is-active', c === chip));
      document.querySelectorAll('.cnc-calc-pane').forEach((pane) => {
        pane.classList.toggle('is-hidden', pane.dataset.calcPane !== mode);
      });
    });
  });

  const calcSpeeds = () => {
    const out = document.getElementById('calcSpeedsOut');
    if (!out) return;
    const vc = parsePositiveNum('calcVc');
    const d = parsePositiveNum('calcD');
    const fz = parsePositiveNum('calcFz');
    const z = parsePositiveNum('calcZ');
    const fnTurn = parsePositiveNum('calcFnTurn');

    if (!vc || !d) {
      out.innerHTML = 'Укажи скорость резания <strong>Vc</strong> и диаметр <strong>D</strong>.';
      return;
    }
    const rpm = (1000 * vc) / (Math.PI * d);
    const lines = [`<strong>n (об/мин):</strong> ${fmtNum(rpm, 0)} об/мин`];
    if (fz && z) lines.push(`<strong>Подача фрезерования Fm:</strong> ${fmtNum(rpm * fz * z, 0)} мм/мин`);
    if (fnTurn) lines.push(`<strong>Эквивалент подачи точения:</strong> ${fmtNum(rpm * fnTurn, 0)} мм/мин`);
    out.innerHTML = lines.join('<br>');
  };

  ['calcVc', 'calcD', 'calcFz', 'calcZ', 'calcFnTurn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', calcSpeeds);
  });
  calcSpeeds();

  const calcDrill = () => {
    const out = document.getElementById('calcDrillOut');
    if (!out) return;
    const d = parsePositiveNum('calcDrillD');
    const angle = parsePositiveNum('calcDrillAngle') || 118;
    const targetZ = parsePositiveNum('calcDrillTargetZ');

    if (!d) {
      out.innerHTML = 'Укажи диаметр сверла <strong>D</strong>.';
      return;
    }
    const halfRad = ((angle / 2) * Math.PI) / 180;
    const tanHalf = Math.tan(halfRad);
    const coneExact = tanHalf > 0 ? d / (2 * tanHalf) : d * 0.3;
    const lines = [
      `<strong>Конус сверла (${fmtNum(angle, 1)}°):</strong> ${fmtNum(coneExact, 2)} мм (ориентир 0.3×D: ${fmtNum(d * 0.3, 2)} мм)`
    ];
    if (targetZ) lines.push(`<strong>Полная глубина (сквозное/конус):</strong> Z−${fmtNum(targetZ + coneExact, 2)} мм`);
    out.innerHTML = lines.join('<br>');
  };

  ['calcDrillD', 'calcDrillAngle', 'calcDrillTargetZ'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', calcDrill);
  });
  calcDrill();

  const calcThread = () => {
    const out = document.getElementById('calcThreadOut');
    if (!out) return;
    const d = parsePositiveNum('calcThreadD');
    const p = parsePositiveNum('calcThreadP');
    if (!d || !p) {
      out.innerHTML = 'Укажи наружный диаметр <strong>D</strong> и шаг <strong>P</strong>.';
      return;
    }
    const hProfile = 0.866025 * p;
    const minorHole = d - 1.0825 * p;
    const g76Microns = Math.round(0.6495 * p * 1000);
    out.innerHTML = [
      `<strong>Высота профиля H:</strong> ${fmtNum(hProfile, 3)} мм`,
      `<strong>Сверло под внутреннюю резьбу (D1):</strong> Ø${fmtNum(minorHole, 2)} мм`,
      `<strong>Ориентир для G76 (P в мкм):</strong> P${g76Microns}`
    ].join('<br>');
  };

  ['calcThreadD', 'calcThreadP'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', calcThread);
  });
  calcThread();

  const calcTap = () => {
    const out = document.getElementById('calcTapOut');
    if (!out) return;
    const d = parsePositiveNum('calcTapD');
    const p = parsePositiveNum('calcTapP');
    const vc = parsePositiveNum('calcTapVc') || 15;
    if (!d || !p) {
      out.innerHTML = 'Укажи диаметр резьбы <strong>D</strong> и шаг <strong>P</strong>.';
      return;
    }
    const rpm = (1000 * vc) / (Math.PI * d);
    out.innerHTML = [
      `<strong>Обороты (при Vc=${fmtNum(vc, 1)} м/мин):</strong> ${fmtNum(rpm, 0)} об/мин`,
      `<strong>Подача для G84:</strong> F${fmtNum(rpm * p, 1)} мм/мин`
    ].join('<br>');
  };

  ['calcTapD', 'calcTapP', 'calcTapVc'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', calcTap);
  });
  calcTap();

  const calcTaper = () => {
    const out = document.getElementById('calcTaperOut');
    if (!out) return;
    const bigD = parsePositiveNum('calcTaperBigD');
    const smallD = parsePositiveNum('calcTaperSmallD');
    const length = parsePositiveNum('calcTaperL');
    if (!bigD || !smallD || !length || bigD <= smallD) {
      out.innerHTML = 'Укажи <strong>Dбольш &gt; Dмал</strong> и длину <strong>L</strong>.';
      return;
    }
    const taper = (bigD - smallD) / length;
    const halfAngleDeg = (Math.atan((bigD - smallD) / (2 * length)) * 180) / Math.PI;
    out.innerHTML = [
      `<strong>Конусность K:</strong> ${fmtNum(taper, 4)} (1:${fmtNum(1 / taper, 1)})`,
      `<strong>Угол наклона (половинный):</strong> ${fmtNum(halfAngleDeg, 2)}°`
    ].join('<br>');
  };

  ['calcTaperBigD', 'calcTaperSmallD', 'calcTaperL'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', calcTaper);
  });
  calcTaper();

  const calcMrr = () => {
    const out = document.getElementById('calcMrrOut');
    if (!out) return;
    const ae = parsePositiveNum('calcAe');
    const ap = parsePositiveNum('calcAp');
    const fm = parsePositiveNum('calcFm');
    const ra = parsePositiveNum('calcRa');
    const rTip = parsePositiveNum('calcTipR');

    const lines = [];
    if (ae && ap && fm) {
      lines.push(`<strong>Съём металла Q:</strong> ${fmtNum((ae * ap * fm) / 1000, 2)} см³/мин`);
    } else {
      lines.push('Для <strong>Q</strong> укажи ae, ap и Fm.');
    }
    if (ra && rTip) {
      lines.push(`<strong>Ориентир подачи по Ra:</strong> ${fmtNum(Math.sqrt(0.008 * ra * rTip), 3)} мм/об (или зуб)`);
    }
    out.innerHTML = lines.join('<br>');
  };

  ['calcAe', 'calcAp', 'calcFm', 'calcRa', 'calcTipR'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', calcMrr);
  });
  calcMrr();

  const recomputeCallbacks = {
    speeds: calcSpeeds,
    drill: calcDrill,
    thread: calcThread,
    tap: calcTap,
    taper: calcTaper,
    mrr: calcMrr
  };

  document.querySelectorAll('[data-calc-example]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.calcExample;
      const meta = CALCULATOR_TABS.find((t) => t.id === tabId);
      if (!meta?.example?.values) return;
      Object.entries(meta.example.values).forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el) el.value = String(val);
      });
      recomputeCallbacks[tabId]?.();
    });
  });
}

function analyzeUserGcode(code = '', drillDiameter = 0) {
  const raw = String(code || '').trim();
  if (!raw) {
    return { issues: ['Вставь фрагмент G-кода перед проверкой.'], goods: [], report: '' };
  }

  const issues = [];
  const goods = [];
  const sourceLines = raw.split(/\r?\n/);
  const blocks = [];

  sourceLines.forEach((sourceLine, index) => {
    let codePart = '';
    let commentDepth = 0;

    for (let i = 0; i < sourceLine.length; i += 1) {
      const ch = sourceLine[i];
      if (ch === '(') { commentDepth += 1; continue; }
      if (ch === ')' && commentDepth > 0) { commentDepth -= 1; continue; }
      if (ch === ';' && commentDepth === 0) break;
      if (commentDepth === 0) codePart += ch;
    }

    const clean = codePart.toUpperCase().trim();
    if (!clean) return;

    const words = [];
    const wordRegex = /([A-Z])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))/g;
    let match;
    while ((match = wordRegex.exec(clean)) !== null) {
      words.push({ letter: match[1], value: Number(match[2]), rawValue: match[2], token: `${match[1]}${match[2]}` });
    }
    blocks.push({ lineNumber: index + 1, text: clean, words });
  });

  const codeOnlyText = blocks.map((block) => block.text).join('\n');
  if (/\d,\d/.test(codeOnlyText)) {
    issues.push('Найдены десятичные запятые (например, 52,5). Для большинства систем ЧПУ в числах используют точку: 52.5.');
  }

  blocks.forEach((block) => {
    const hasRapid = block.words.some((word) => word.letter === 'G' && Math.abs(word.value) < 0.000001);
    const feedWord = block.words.find((word) => word.letter === 'F');
    if (hasRapid && feedWord) {
      goods.push(`Кадр ${block.lineNumber}: F${feedWord.rawValue} записана вместе с G00. Проверь поведение стойки.`);
    }
  });

  let activeCycleLine = null;
  let compensationLine = null;
  blocks.forEach((block) => {
    const gCodes = block.words.filter((w) => w.letter === 'G').map((w) => Math.round(w.value * 100) / 100);
    if (activeCycleLine === null && gCodes.some((g) => [73, 81, 83, 84].includes(g))) activeCycleLine = block.lineNumber;
    if (gCodes.includes(80)) activeCycleLine = null;
    if (compensationLine === null && (gCodes.includes(41) || gCodes.includes(42))) compensationLine = block.lineNumber;
    if (gCodes.includes(40)) compensationLine = null;
  });

  if (activeCycleLine !== null) issues.push(`Цикл сверления/резьбы включён (кадр ${activeCycleLine}), но не найден G80.`);
  if (compensationLine !== null) issues.push(`Включена коррекция G41/G42 (кадр ${compensationLine}), но не найден G40.`);

  const hasM30 = blocks.some((b) => b.words.some((w) => w.letter === 'M' && Math.round(w.value * 100) / 100 === 30));
  if (!hasM30) issues.push('Не найден M30 (конец программы).');

  const hasG01 = blocks.some((b) => b.words.some((w) => w.letter === 'G' && Math.round(w.value * 100) / 100 === 1));
  const hasFeed = blocks.some((b) => b.words.some((w) => w.letter === 'F'));
  if (hasG01 && !hasFeed) issues.push('Найдены движения G01, но не задано ни одного значения F.');

  const diameter = Number(drillDiameter);
  if (Number.isFinite(diameter) && diameter > 0) {
    const cone = Number((diameter * 0.3).toFixed(2));
    const negativeZ = blocks.flatMap((b) => b.words.filter((w) => w.letter === 'Z' && w.value < 0).map((w) => Math.abs(w.value)));
    if (negativeZ.length) {
      const depth = Math.max(...negativeZ);
      goods.push(`Для сверла Ø${diameter} мм ориентир конуса ~${cone} мм, при Z−${depth} итоговый ориентир около Z−${Number((depth + cone).toFixed(2))} мм.`);
    } else {
      goods.push(`Для сверла Ø${diameter} мм ориентир конуса ~${cone} мм.`);
    }
  }

  if (!issues.length) goods.push('Критичных замечаний по базовым проверкам не найдено.');
  const report = ['Проверка G-кода (профиль):', ...issues.map((i) => `- ОШИБКА: ${i}`), ...goods.map((g) => `- ОК: ${g}`), '', 'Код:', raw].join('\n');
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
    <section id="panel-settings" class="cnc-panel is-hidden">
      <div class="cnc-card" id="codeCheckerCard">
        <h3>Проверить код</h3>
        <textarea id="userCodeInput" class="cnc-textarea" placeholder="Например:&#10;G73 X-30. Y20. Z-10. R4. Q3. F100. M8;&#10;G80;"></textarea>
        <div class="cnc-check-row">
          <input type="number" id="drillDiameterInput" class="cnc-input" placeholder="Ø сверла (необяз., напр. 8)" step="0.5" min="0">
          <button type="button" class="cnc-btn" id="btnCheckUserCode">Проверить код</button>
          <button type="button" class="cnc-btn-secondary" id="btnCopyAuditReport">Копировать отчёт</button>
        </div>
        <div id="codeAuditResult"></div>
      </div>

      <div class="cnc-card" id="machinistCalculatorsCard">
        <h3>Калькуляторы наладчика</h3>
        <div class="cnc-calc-tabs" id="calcModeTabs">
          <button type="button" class="cnc-chip is-active" data-calc="speeds">Режимы резания</button>
          <button type="button" class="cnc-chip" data-calc="drill">Конус сверла</button>
          <button type="button" class="cnc-chip" data-calc="thread">Метрическая резьба</button>
          <button type="button" class="cnc-chip" data-calc="tap">Метчик G84</button>
          <button type="button" class="cnc-chip" data-calc="taper">Конусность</button>
          <button type="button" class="cnc-chip" data-calc="mrr">MRR и Ra</button>
        </div>

        <div class="cnc-calc-pane" data-calc-pane="speeds">
          <div class="cnc-calc-grid">
            <div class="cnc-field"><label for="calcVc">Vc (м/мин)</label><input type="number" id="calcVc" class="cnc-input" value="180" step="5" min="1"></div>
            <div class="cnc-field"><label for="calcD">Ø D (мм)</label><input type="number" id="calcD" class="cnc-input" value="40" step="0.5" min="0.1"></div>
            <div class="cnc-field"><label for="calcFz">fz (мм/зуб)</label><input type="number" id="calcFz" class="cnc-input" value="0.08" step="0.01" min="0"></div>
            <div class="cnc-field"><label for="calcZ">Число зубьев z</label><input type="number" id="calcZ" class="cnc-input" value="4" step="1" min="1"></div>
            <div class="cnc-field"><label for="calcFnTurn">fn токарка (мм/об)</label><input type="number" id="calcFnTurn" class="cnc-input" value="0.2" step="0.02" min="0"></div>
          </div>
          <div class="cnc-calc-out" id="calcSpeedsOut"></div>
          ${renderCalculatorReferenceCard('speeds')}
        </div>

        <div class="cnc-calc-pane is-hidden" data-calc-pane="drill">
          <div class="cnc-calc-grid">
            <div class="cnc-field"><label for="calcDrillD">Ø сверла (мм)</label><input type="number" id="calcDrillD" class="cnc-input" value="10" step="0.5" min="0.1"></div>
            <div class="cnc-field"><label for="calcDrillAngle">Угол при вершине (°)</label><input type="number" id="calcDrillAngle" class="cnc-input" value="118" step="1" min="60" max="180"></div>
            <div class="cnc-field"><label for="calcDrillTargetZ">Глубина Z (необяз.)</label><input type="number" id="calcDrillTargetZ" class="cnc-input" placeholder="напр. 20" step="0.5" min="0"></div>
          </div>
          <div class="cnc-calc-out" id="calcDrillOut"></div>
          ${renderCalculatorReferenceCard('drill')}
        </div>

        <div class="cnc-calc-pane is-hidden" data-calc-pane="thread">
          <div class="cnc-calc-grid">
            <div class="cnc-field"><label for="calcThreadD">Наружный Ø D (мм)</label><input type="number" id="calcThreadD" class="cnc-input" value="20" step="0.5" min="1"></div>
            <div class="cnc-field"><label for="calcThreadP">Шаг P (мм)</label><input type="number" id="calcThreadP" class="cnc-input" value="1.5" step="0.25" min="0.2"></div>
          </div>
          <div class="cnc-calc-out" id="calcThreadOut"></div>
          ${renderCalculatorReferenceCard('thread')}
        </div>

        <div class="cnc-calc-pane is-hidden" data-calc-pane="tap">
          <div class="cnc-calc-grid">
            <div class="cnc-field"><label for="calcTapD">Ø резьбы (мм)</label><input type="number" id="calcTapD" class="cnc-input" value="10" step="0.5" min="1"></div>
            <div class="cnc-field"><label for="calcTapP">Шаг P (мм)</label><input type="number" id="calcTapP" class="cnc-input" value="1.5" step="0.25" min="0.2"></div>
            <div class="cnc-field"><label for="calcTapVc">Vc (м/мин)</label><input type="number" id="calcTapVc" class="cnc-input" value="15" step="1" min="1"></div>
          </div>
          <div class="cnc-calc-out" id="calcTapOut"></div>
          ${renderCalculatorReferenceCard('tap')}
        </div>

        <div class="cnc-calc-pane is-hidden" data-calc-pane="taper">
          <div class="cnc-calc-grid">
            <div class="cnc-field"><label for="calcTaperBigD">Большой Ø (мм)</label><input type="number" id="calcTaperBigD" class="cnc-input" value="44" step="0.5" min="0.1"></div>
            <div class="cnc-field"><label for="calcTaperSmallD">Малый Ø (мм)</label><input type="number" id="calcTaperSmallD" class="cnc-input" value="28" step="0.5" min="0.1"></div>
            <div class="cnc-field"><label for="calcTaperL">Длина L (мм)</label><input type="number" id="calcTaperL" class="cnc-input" value="30" step="0.5" min="0.1"></div>
          </div>
          <div class="cnc-calc-out" id="calcTaperOut"></div>
          ${renderCalculatorReferenceCard('taper')}
        </div>

        <div class="cnc-calc-pane is-hidden" data-calc-pane="mrr">
          <div class="cnc-calc-grid">
            <div class="cnc-field"><label for="calcAe">ae (мм)</label><input type="number" id="calcAe" class="cnc-input" value="6" step="0.5" min="0.1"></div>
            <div class="cnc-field"><label for="calcAp">ap (мм)</label><input type="number" id="calcAp" class="cnc-input" value="3" step="0.5" min="0.1"></div>
            <div class="cnc-field"><label for="calcFm">Fm (мм/мин)</label><input type="number" id="calcFm" class="cnc-input" value="800" step="50" min="1"></div>
            <div class="cnc-field"><label for="calcRa">Ra (мкм)</label><input type="number" id="calcRa" class="cnc-input" value="1.6" step="0.2" min="0.1"></div>
            <div class="cnc-field"><label for="calcTipR">Радиус rε (мм)</label><input type="number" id="calcTipR" class="cnc-input" value="0.8" step="0.4" min="0.1"></div>
          </div>
          <div class="cnc-calc-out" id="calcMrrOut"></div>
          ${renderCalculatorReferenceCard('mrr')}
        </div>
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
          <li>Раздел <span>G-код, примеры, чертежи и English</span></li>
          <li>Оборудование <span>Наладка станков ЧПУ</span></li>
          <li>Стойки <span>FANUC / ISO / SINUMERIK 840D</span></li>
          <li>Версия <span>3.2</span></li>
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
          <li><code>G90 / G91</code> — абсолютные / инкрементальные</li>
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
  document.getElementById('btnBackFromEnglish')?.addEventListener('click', () => renderNotesSystems());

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
    try { await navigator.clipboard.writeText(text); } catch {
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

  bindMachinistCalculators();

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
  document.getElementById('notes-english-view')?.classList.toggle('is-hidden', view !== 'english');

  const titleEl = document.getElementById('course-title');
  const subEl = document.getElementById('tab-subtitle');
  if (view === 'systems') {
    if (titleEl) titleEl.textContent = 'Конспекты';
    if (subEl) subEl.textContent = 'Выбери стойку или английский для машиностроения';
  } else if (view === 'courses') {
    const sys = systemsMeta.find((s) => s.id === selectedSystem);
    if (titleEl) titleEl.textContent = sys ? sys.title : 'Конспекты';
    if (subEl) subEl.textContent = 'Справочник и темы';
  } else if (view === 'detail') {
    if (titleEl && currentCourse?.title) titleEl.textContent = currentCourse.title;
    if (subEl) subEl.textContent = 'Справочник и схемы';
  } else if (view === 'english') {
    if (titleEl) titleEl.textContent = 'English · Машиностроение';
    if (subEl) subEl.textContent = 'Слова, сборка фраз и ответы на вопросы';
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderEnglishModule() {
  setNotesView('english');
  const container = document.getElementById('english-app-container');
  if (!container) return;

  const topics = [
    ['all', 'Все темы'],
    ['turning', 'Токарка'],
    ['milling', 'Фрезеровка'],
    ['metrology', 'Измерения'],
    ['setup', 'Наладка']
  ];

  const sections = [
    ['vocab', 'Слова и термины'],
    ['builder', 'Составление фраз'],
    ['qa', 'Ответы (Q&A)']
  ];

  const knownCount = ENGLISH_MECH_DATA.vocab.filter((v) => userVocabKnown[v.id]).length;

  let bodyHtml = '';
  if (englishSection === 'vocab') {
    const items = ENGLISH_MECH_DATA.vocab.filter((v) => englishTopic === 'all' || v.topic === englishTopic);
    bodyHtml = `
      <div class="cnc-subtitle" style="margin-bottom:6px;">Выучено терминов: ${knownCount} из ${ENGLISH_MECH_DATA.vocab.length}</div>
      <div class="cnc-progress"><span style="width:${Math.round((knownCount / ENGLISH_MECH_DATA.vocab.length) * 100)}%"></span></div>
      ${items
        .map((v) => {
          const isKnown = Boolean(userVocabKnown[v.id]);
          return `
            <article class="cnc-card ${isKnown ? 'is-solved' : ''}">
              <div class="cnc-vocab-top">
                <div class="cnc-vocab-en">${escapeHtml(v.en)}</div>
                <div class="cnc-vocab-ipa">${escapeHtml(v.ipa)}</div>
              </div>
              <div style="font-size:14px; font-weight:800; margin:4px 0 8px;">${escapeHtml(v.ru)}</div>
              <div style="font-size:13px; line-height:1.45;">«${escapeHtml(v.exampleEn)}»</div>
              <div style="font-size:12px; color:var(--muted); margin-top:2px;">${escapeHtml(v.exampleRu)}</div>
              <div class="cnc-check-row">
                <button type="button" class="cnc-btn-secondary" data-speak="${escapeHtml(v.en)}">🔊 Произнести</button>
                <button type="button" class="cnc-btn" data-vocab-toggle="${v.id}">${isKnown ? 'Выучено ✓' : 'Отметить выученным'}</button>
              </div>
            </article>
          `;
        })
        .join('')}
    `;
  } else if (englishSection === 'builder') {
    const items = ENGLISH_MECH_DATA.builders.filter((b) => englishTopic === 'all' || b.topic === englishTopic);
    bodyHtml = items
      .map((b) => {
        const pickedIndices = builderPickedWords[b.id] || [];
        const sentence = pickedIndices.map((idx) => b.words[idx]).join(' ');
        const checked = activeBuilderId === b.id;
        const isOk = checked && sentence.trim() === b.answer;
        return `
          <article class="cnc-card ${checked ? (isOk ? 'is-solved' : 'is-failed') : ''}">
            <div class="cnc-meta-badge">Сборка предложения</div>
            <div style="font-size:14px; font-weight:800; margin-bottom:8px;">${escapeHtml(b.ru)}</div>
            <div class="cnc-sentence-box">${escapeHtml(sentence || 'Нажимай на блоки слов ниже...')}</div>
            <div class="cnc-word-bank">
              ${b.words
                .map((w, idx) => {
                  const used = pickedIndices.includes(idx);
                  return `<button type="button" class="cnc-word-btn ${used ? 'is-used' : ''}" data-builder-id="${b.id}" data-word-idx="${idx}">${escapeHtml(w)}</button>`;
                })
                .join('')}
            </div>
            <div class="cnc-check-row">
              <button type="button" class="cnc-btn" data-builder-check="${b.id}">Проверить</button>
              <button type="button" class="cnc-btn-secondary" data-builder-clear="${b.id}">Сбросить</button>
              <button type="button" class="cnc-btn-secondary" data-speak="${escapeHtml(b.answer)}">🔊 Эталон</button>
            </div>
            ${
              checked
                ? `<div class="cnc-feedback ${isOk ? 'ok' : 'err'}">${isOk ? 'Отлично! Фраза собрана верно.' : `Эталон: ${escapeHtml(b.answer)}`}</div>`
                : ''
            }
          </article>
        `;
      })
      .join('');
  } else {
    const items = ENGLISH_MECH_DATA.qa.filter((q) => englishTopic === 'all' || q.topic === englishTopic);
    bodyHtml = items
      .map((q) => {
        const saved = userQaAnswers[q.id] || '';
        const lower = saved.toLowerCase();
        const hits = q.keywords.filter((kw) => lower.includes(kw));
        const hasResult = saved.trim().length > 0 && hits.length >= 2;
        return `
          <article class="cnc-card ${hasResult ? 'is-solved' : ''}">
            <div class="cnc-meta-badge">Вопрос по технологии</div>
            <h3>${escapeHtml(q.questionEn)}</h3>
            <div class="cnc-hint-box"><strong>Подсказка:</strong> ${escapeHtml(q.ruHint)}</div>
            <textarea class="cnc-textarea" style="margin-top:10px; min-height:86px;" data-qa-input="${q.id}" placeholder="Напиши ответ на английском...">${escapeHtml(saved)}</textarea>
            <div class="cnc-check-row">
              <button type="button" class="cnc-btn" data-qa-check="${q.id}">Проверить ответ</button>
              <button type="button" class="cnc-btn-secondary" data-speak="${escapeHtml(q.sampleEn)}">🔊 Озвучить пример</button>
            </div>
            <div class="cnc-feedback" data-qa-feedback="${q.id}"></div>
            <details style="margin-top:10px;">
              <summary style="font-weight:800; cursor:pointer; font-size:13px;">Пример сильного ответа</summary>
              <div class="cnc-hint-box">${escapeHtml(q.sampleEn)}</div>
            </details>
          </article>
        `;
      })
      .join('');
  }

  container.innerHTML = `
    <div class="cnc-filter-row">
      ${sections.map(([id, label]) => `<button type="button" class="cnc-chip ${englishSection === id ? 'is-active' : ''}" data-en-sec="${id}">${label}</button>`).join('')}
    </div>
    <div class="cnc-filter-row">
      ${topics.map(([id, label]) => `<button type="button" class="cnc-chip ${englishTopic === id ? 'is-active' : ''}" data-en-topic="${id}">${label}</button>`).join('')}
    </div>
    ${bodyHtml}
  `;

  container.querySelectorAll('[data-en-sec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      englishSection = btn.dataset.enSec;
      renderEnglishModule();
    });
  });

  container.querySelectorAll('[data-en-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      englishTopic = btn.dataset.enTopic;
      renderEnglishModule();
    });
  });

  container.querySelectorAll('[data-speak]').forEach((btn) => {
    btn.addEventListener('click', () => speakEnglish(btn.dataset.speak || ''));
  });

  container.querySelectorAll('[data-vocab-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.vocabToggle;
      userVocabKnown[id] = !userVocabKnown[id];
      renderEnglishModule();
    });
  });

  container.querySelectorAll('[data-builder-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.builderId;
      const idx = Number(btn.dataset.wordIdx);
      const arr = builderPickedWords[id] ? [...builderPickedWords[id]] : [];
      if (arr.includes(idx)) return;
      arr.push(idx);
      builderPickedWords[id] = arr;
      activeBuilderId = null;
      renderEnglishModule();
    });
  });

  container.querySelectorAll('[data-builder-clear]').forEach((btn) => {
    btn.addEventListener('click', () => {
      builderPickedWords[btn.dataset.builderClear] = [];
      activeBuilderId = null;
      renderEnglishModule();
    });
  });

  container.querySelectorAll('[data-builder-check]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeBuilderId = btn.dataset.builderCheck;
      renderEnglishModule();
    });
  });

  container.querySelectorAll('[data-qa-check]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.qaCheck;
      const ta = container.querySelector(`[data-qa-input="${id}"]`);
      const fb = container.querySelector(`[data-qa-feedback="${id}"]`);
      const q = ENGLISH_MECH_DATA.qa.find((item) => item.id === id);
      if (!ta || !fb || !q) return;
      const val = ta.value.trim();
      userQaAnswers[id] = val;
      if (!val) {
        fb.className = 'cnc-feedback err';
        fb.textContent = 'Напиши ответ перед проверкой.';
        return;
      }
      const lower = val.toLowerCase();
      const hits = q.keywords.filter((kw) => lower.includes(kw));
      if (hits.length >= 2) {
        fb.className = 'cnc-feedback ok';
        fb.textContent = `Хороший ответ! Совпали ключевые термины: ${hits.join(', ')}.`;
      } else {
        fb.className = 'cnc-feedback err';
        fb.textContent = `Добавь больше технических терминов (ожидаются: ${q.keywords.slice(0, 3).join(', ')}).`;
      }
    });
  });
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
        if (block.id === 'fanuc-base-points') {
          normalizedBlock.diagram = 'base-points-milling';
        } else if (idx === 0 && sys?.id === 'sinumerik-840d') {
          normalizedBlock.diagrams = ['sinumerik-840d-panel', 'sinumerik-840d-screen'];
        } else if (idx === 0 && sys?.diagram) {
          normalizedBlock.diagram = sys.diagram;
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

function getCoursesForSystem(systemId) {
  const fromIndex = currentCourseList.filter((c) => (c.system || 'fanuc') === systemId);
  if (systemId !== 'sinumerik-840d') return fromIndex;

  const existingIds = new Set(fromIndex.map((c) => c.id));
  const missingFallbacks = FALLBACK_SINUMERIK_COURSES.filter((c) => !existingIds.has(c.id));
  return [...fromIndex, ...missingFallbacks];
}

function renderNotesCourses(systemId) {
  selectedSystem = systemId;
  setNotesView('courses');
  renderSystemNotesCards(systemId);

  const listEl = document.getElementById('notes-courses-list');
  if (!listEl) return;

  const filtered = getCoursesForSystem(systemId);
  if (!filtered.length) {
    listEl.innerHTML = '';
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
          ${renderBlockDiagrams(ex)}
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
      try { await navigator.clipboard.writeText(text); } catch {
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
      setTimeout(() => { btn.textContent = prev; btn.classList.remove('is-copied'); }, 1500);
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
      ${renderBlockDiagrams(item)}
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
    if (subEl) subEl.textContent = 'Проверка кода, калькуляторы и тема';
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
    theoryEl.innerHTML = '<div class="cnc-card">Раздел справочника пока пуст.</div>';
    return;
  }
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
      try { return isRegexPattern(pattern) ? new RegExp(pattern, 'i').test(line) : matchesToken(line, pattern); }
      catch { return matchesToken(line, pattern); }
    });
    return allMatched ? { ok: true, message: 'Верно! Все условия кадра выполнены.' } : { ok: false, message: 'Неверно — проверь команды и координаты.' };
  }

  if (hasAny) {
    return task.expected.some((exp) => matchesToken(line, exp))
      ? { ok: true, message: 'Верно! Отличная работа.' }
      : { ok: false, message: 'Неверно — сверь команду и числовые значения.' };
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
    const codeBlock = task.codeSnippet ? `<pre class="cnc-code"><code>${highlightGcode(task.codeSnippet)}</code></pre>` : '';
    const hintBtn = task.hint ? `<button type="button" class="cnc-hint-btn">Подсказка</button>` : '';
    const hintBox = task.hint ? `<div class="cnc-hint-box is-hidden">${escapeHtml(task.hint)}</div>` : '';
    const stepsList = Array.isArray(task.steps) && task.steps.length
      ? `<details style="margin:0;"><summary style="font-weight:800; cursor:pointer; font-size:13px;">Показать разбор</summary><ol style="margin-top:6px; padding-left:20px;">${task.steps.map((s) => `<li style="margin-bottom:4px; font-size:13.5px;">${escapeHtml(s)}</li>`).join('')}</ol></details>`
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
        picked === undefined ? '' : picked === item.answer ? '<span class="ok">Правильно!</span>' : '<span class="err">Неверно — правильный ответ зелёный</span>'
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
  const rawEntries = Object.entries(systemFiles || {});
  const entries = rawEntries.length
    ? rawEntries
    : [
        ['fanuc', './courses/systems-fanuc.json'],
        ['iso', './courses/systems-iso.json'],
        ['sinumerik-840d', './courses/systems-sinumerik-840d.json']
      ];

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
          diagram: data.diagram || '',
          notes: Array.isArray(data.notes) ? data.notes : []
        };
      } catch (err) {
        console.warn('[loadSystemFiles]', err);
        return {
          id,
          title: id === 'sinumerik-840d' ? 'SINUMERIK 840D (CTX 310 ecoline)' : id.toUpperCase(),
          subtitle: id === 'sinumerik-840d' ? 'Пульт, экран, включение и токарная обработка' : '',
          diagram: '',
          notes: []
        };
      }
    })
  );
}

async function loadExamplesCatalog(examplesPath = './courses/examples-catalog.json') {
  try {
    const res = await fetch(toAppUrl(examplesPath, true), { cache: 'no-store' });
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
    const res = await fetch(toAppUrl('./courses/index.json', true), { cache: 'no-store' });
    if (!res.ok) throw new Error(`courses/index.json: ${res.status}`);
    const index = await res.json();

    currentCourseList = Array.isArray(index.courses) ? index.courses : [];
    await Promise.all([
      loadSystemFiles(index.systemFiles),
      loadExamplesCatalog(index.examplesPath)
    ]);
    renderNotesSystems();

    const activeCourse = currentCourseList.find((c) => c.status === 'ready') || currentCourseList[0];
    if (activeCourse?.dataPath) {
      await loadCourse(activeCourse.dataPath);
    }
    switchTab(activeTab);
  } catch (err) {
    console.error('[initCoursesApp]', err);
    const testsPanel = document.getElementById('panel-tests');
    if (testsPanel) {
      testsPanel.innerHTML = '<div class="cnc-card">Ошибка загрузки <code>./courses/index.json</code>.</div>';
    }
  }
}

async function loadCourse(dataPath) {
  try {
    const res = await fetch(toAppUrl(dataPath, true), { cache: 'no-store' });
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
      theoryEl.innerHTML = `<div class="cnc-card">Не удалось загрузить файл: <code>${escapeHtml(dataPath)}</code></div>`;
    }
    const testsPanel = document.getElementById('panel-tests');
    if (testsPanel && activeTab === 'tests') {
      testsPanel.innerHTML = `<div class="cnc-card">Не удалось загрузить курс: <code>${escapeHtml(dataPath)}</code></div>`;
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCoursesApp);
} else {
  initCoursesApp();
}
