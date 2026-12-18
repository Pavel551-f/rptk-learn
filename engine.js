const DIAGRAMS = {
  resultant: `
    <svg width="260" height="92" viewBox="0 0 260 92" xmlns="http://www.w3.org/2000/svg">
      <line x1="25" y1="68" x2="115" y2="24" stroke="#1cb0f6" stroke-width="3" />
      <polygon points="115,24 104,24 109,34" fill="#1cb0f6" />
      <text x="58" y="34" font-size="13" font-weight="bold" fill="#0c5d85">F₁</text>
      <line x1="25" y1="68" x2="130" y2="68" stroke="#1cb0f6" stroke-width="3" />
      <polygon points="130,68 120,63 120,73" fill="#1cb0f6" />
      <text x="82" y="83" font-size="13" font-weight="bold" fill="#0c5d85">F₂</text>
      <line x1="25" y1="68" x2="130" y2="24" stroke="#7e22ce" stroke-width="3" stroke-dasharray="5,3" />
      <polygon points="130,24 119,24 123,33" fill="#7e22ce" />
      <text x="136" y="46" font-size="14" font-weight="bold" fill="#7e22ce">R = F₁ + F₂</text>
      <circle cx="25" cy="68" r="4" fill="#3c3c3c" />
    </svg>
  `,
  supports: `
    <svg width="270" height="96" viewBox="0 0 270 96" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="16" x2="80" y2="16" stroke="#3c3c3c" stroke-width="3" />
      <line x1="50" y1="16" x2="50" y2="72" stroke="#5c606a" stroke-width="2" />
      <line x1="50" y1="50" x2="50" y2="25" stroke="#58cc02" stroke-width="3" />
      <polygon points="50,25 45,34 55,34" fill="#58cc02" />
      <text x="60" y="40" font-size="13" font-weight="bold" fill="#46a302">T</text>
      <text x="22" y="86" font-size="12" font-weight="bold" fill="#5c606a">Нить → T</text>
      <line x1="125" y1="74" x2="185" y2="74" stroke="#3c3c3c" stroke-width="3" />
      <circle cx="155" cy="66" r="7" fill="#fff" stroke="#3c3c3c" stroke-width="2.5" />
      <line x1="155" y1="58" x2="155" y2="24" stroke="#1cb0f6" stroke-width="3" />
      <polygon points="155,24 150,33 160,33" fill="#1cb0f6" />
      <text x="164" y="38" font-size="13" font-weight="bold" fill="#0c5d85">N</text>
      <text x="120" y="90" font-size="12" font-weight="bold" fill="#5c606a">Шарнир → N</text>
      <line x1="220" y1="22" x2="220" y2="76" stroke="#3c3c3c" stroke-width="3" />
      <line x1="220" y1="50" x2="252" y2="50" stroke="#a855f7" stroke-width="2.5" />
      <polygon points="252,50 244,45 244,55" fill="#a855f7" />
      <text x="236" y="43" font-size="12" font-weight="bold" fill="#7e22ce">X</text>
      <line x1="220" y1="50" x2="220" y2="20" stroke="#a855f7" stroke-width="2.5" />
      <polygon points="220,20 215,28 225,28" fill="#a855f7" />
      <text x="227" y="24" font-size="12" font-weight="bold" fill="#7e22ce">Y</text>
    </svg>
  `,
  projections: `
    <svg width="260" height="96" viewBox="0 0 260 96" xmlns="http://www.w3.org/2000/svg">
      <line x1="30" y1="74" x2="225" y2="74" stroke="#3c3c3c" stroke-width="2" />
      <text x="230" y="78" font-size="13" font-weight="bold">X</text>
      <line x1="30" y1="74" x2="30" y2="14" stroke="#3c3c3c" stroke-width="2" />
      <text x="25" y="10" font-size="13" font-weight="bold">Y</text>
      <line x1="30" y1="74" x2="165" y2="24" stroke="#1cb0f6" stroke-width="3" />
      <polygon points="165,24 154,23 158,33" fill="#1cb0f6" />
      <text x="102" y="38" font-size="13" font-weight="bold" fill="#0c5d85">F</text>
      <line x1="165" y1="24" x2="165" y2="74" stroke="#9ca3af" stroke-width="1.5" stroke-dasharray="4,3" />
      <line x1="30" y1="74" x2="165" y2="74" stroke="#58cc02" stroke-width="3.5" />
      <text x="82" y="90" font-size="12" font-weight="bold" fill="#46a302">Fx = F·cos α</text>
      <text x="172" y="54" font-size="12" font-weight="bold" fill="#7e22ce">Fy</text>
    </svg>
  `,
  moment: `
    <svg width="260" height="96" viewBox="0 0 260 96" xmlns="http://www.w3.org/2000/svg">
      <line x1="25" y1="62" x2="235" y2="26" stroke="#9ca3af" stroke-width="1.5" stroke-dasharray="5,4" />
      <line x1="85" y1="52" x2="165" y2="38" stroke="#1cb0f6" stroke-width="3" />
      <polygon points="165,38 154,35 156,45" fill="#1cb0f6" />
      <text x="122" y="30" font-size="13" font-weight="bold" fill="#0c5d85">F</text>
      <circle cx="115" cy="80" r="4" fill="#a855f7" />
      <text x="109" y="93" font-size="13" font-weight="bold" fill="#7e22ce">O</text>
      <line x1="115" y1="80" x2="110" y2="47" stroke="#ff9600" stroke-width="2.5" />
      <text x="118" y="67" font-size="13" font-weight="bold" fill="#d97706">h</text>
    </svg>
  `,
  couple: `
    <svg width="260" height="96" viewBox="0 0 260 96" xmlns="http://www.w3.org/2000/svg">
      <line x1="55" y1="24" x2="195" y2="24" stroke="#1cb0f6" stroke-width="3" />
      <polygon points="195,24 185,19 185,29" fill="#1cb0f6" />
      <text x="202" y="28" font-size="13" font-weight="bold" fill="#0c5d85">F</text>
      <line x1="195" y1="68" x2="55" y2="68" stroke="#a855f7" stroke-width="3" />
      <polygon points="55,68 65,63 65,73" fill="#a855f7" />
      <text x="36" y="72" font-size="13" font-weight="bold" fill="#7e22ce">F</text>
      <line x1="125" y1="24" x2="125" y2="68" stroke="#ff9600" stroke-width="2" stroke-dasharray="4,3" />
      <text x="132" y="50" font-size="13" font-weight="bold" fill="#d97706">d</text>
      <path d="M 160 36 A 14 14 0 1 1 146 36" fill="none" stroke="#46a302" stroke-width="2" />
      <text x="148" y="20" font-size="11" font-weight="bold" fill="#46a302">M = ±F·d</text>
    </svg>
  `,
  loads: `
    <svg width="275" height="102" viewBox="0 0 275 102" xmlns="http://www.w3.org/2000/svg">
      <line x1="15" y1="66" x2="115" y2="66" stroke="#3c3c3c" stroke-width="3" />
      <line x1="65" y1="20" x2="65" y2="62" stroke="#ff4b4b" stroke-width="3" />
      <polygon points="65,62 60,52 70,52" fill="#ff4b4b" />
      <text x="72" y="34" font-size="13" font-weight="bold" fill="#c92a2a">F</text>
      <text x="20" y="88" font-size="11" font-weight="bold" fill="#555">Сосредоточенная</text>
      <line x1="145" y1="66" x2="255" y2="66" stroke="#3c3c3c" stroke-width="3" />
      <line x1="145" y1="32" x2="255" y2="32" stroke="#1cb0f6" stroke-width="2" />
      <line x1="155" y1="32" x2="155" y2="62" stroke="#1cb0f6" stroke-width="1.8" />
      <polygon points="155,62 152,56 158,56" fill="#1cb0f6" />
      <line x1="180" y1="32" x2="180" y2="62" stroke="#1cb0f6" stroke-width="1.8" />
      <polygon points="180,62 177,56 183,56" fill="#1cb0f6" />
      <line x1="205" y1="32" x2="205" y2="62" stroke="#1cb0f6" stroke-width="1.8" />
      <polygon points="205,62 202,56 208,56" fill="#1cb0f6" />
      <line x1="230" y1="32" x2="230" y2="62" stroke="#1cb0f6" stroke-width="1.8" />
      <polygon points="230,62 227,56 233,56" fill="#1cb0f6" />
      <text x="192" y="25" font-size="12" font-weight="bold" fill="#0c5d85">q (кН/м)</text>
      <text x="155" y="88" font-size="11" font-weight="bold" fill="#555">Q = q · l</text>
    </svg>
  `,
  centroid: `
    <svg width="260" height="106" viewBox="0 0 260 106" xmlns="http://www.w3.org/2000/svg">
      <line x1="30" y1="84" x2="230" y2="84" stroke="#3c3c3c" stroke-width="2" />
      <polygon points="230,84 222,80 222,88" fill="#3c3c3c" />
      <text x="234" y="88" font-size="12" font-weight="bold">x</text>
      <line x1="30" y1="84" x2="30" y2="14" stroke="#3c3c3c" stroke-width="2" />
      <polygon points="30,14 26,22 34,22" fill="#3c3c3c" />
      <text x="18" y="18" font-size="12" font-weight="bold">y</text>
      <rect x="45" y="34" width="90" height="50" fill="#e9d5ff" stroke="#7e22ce" stroke-width="2" />
      <rect x="135" y="54" width="55" height="30" fill="#dbeafe" stroke="#1cb0f6" stroke-width="2" />
      <circle cx="90" cy="59" r="3.5" fill="#7e22ce" />
      <text x="84" y="52" font-size="11" font-weight="bold" fill="#7e22ce">C₁</text>
      <circle cx="162" cy="69" r="3.5" fill="#0c5d85" />
      <text x="156" y="63" font-size="11" font-weight="bold" fill="#0c5d85">C₂</text>
      <circle cx="115" cy="63" r="4" fill="#ff4b4b" />
      <text x="121" y="75" font-size="12" font-weight="bold" fill="#c92a2a">C</text>
    </svg>
  `
};

const SECTION_TESTS = [
  {
    id: "statics",
    sectionBadge: "Раздел 1",
    title: "Статика",
    subtitle: "Итоговый тест по конспектам раздела",
    enabled: true,
    passScore: 80,
    questions: [
      {
        type: "quiz",
        diagram: "resultant",
        question: "Как определяется равнодействующая R двух сходящихся сил F₁ и F₂?",
        options: [
          "По правилу параллелограмма: R = F₁ + F₂ (геометрическая сумма)",
          "Только алгебраической суммой модулей: R = |F₁| + |F₂|",
          "Произведением модулей на cos α",
          "Разностью меньшей силы из большей"
        ],
        correct: 0,
        explain: "Силы — векторы, поэтому равнодействующая находится геометрическим сложением (по правилу параллелограмма или треугольника)."
      },
      {
        type: "quiz",
        diagram: "supports",
        question: "Какие реакции возникают в жёсткой заделке на плоскости?",
        options: [
          "Только одна нормальная реакция N",
          "Две составляющие силы (X, Y) и реактивный момент M",
          "Только натяжение нити T",
          "Горизонтальная реакция X и вертикальная Y без момента"
        ],
        correct: 1,
        explain: "Жёсткая заделка запрещает смещения по X и Y, а также поворот — поэтому возникают X, Y и момент M."
      },
      {
        type: "quiz",
        diagram: "projections",
        question: "Чему равна проекция силы F на ось X, если угол между силой и положительным направлением оси равен α?",
        options: [
          "Fx = F · sin α",
          "Fx = F · tg α",
          "Fx = F · cos α",
          "Fx = F / cos α"
        ],
        correct: 2,
        explain: "Прилежащий к углу α катет равен гипотенузе на косинус: Fx = F · cos α."
      },
      {
        type: "quiz",
        diagram: "moment",
        question: "Что такое плечо силы h относительно точки O?",
        options: [
          "Длина отрезка от точки O до начала вектора F",
          "Кратчайшее расстояние (перпендикуляр) от точки O до линии действия силы",
          "Проекция силы на ось вращения",
          "Расстояние до центра тяжести балки"
        ],
        correct: 1,
        explain: "Плечо силы h — это длина перпендикуляра, опущенного из центра O на линию действия силы."
      },
      {
        type: "quiz",
        diagram: "couple",
        question: "Чему равен момент пары сил F, действующих на плече d?",
        options: [
          "M = F / d",
          "M = F · d (с учётом знака вращения)",
          "M = 2 · F · d",
          "M = F · d²"
        ],
        correct: 1,
        explain: "Главный вектор пары равен нулю, а её момент равен произведению модуля силы на расстояние между линиями действия: M = ±F · d."
      },
      {
        type: "quiz",
        diagram: "loads",
        question: "Как заменить равномерно распределённую нагрузку q (кН/м) на участке длиной l сосредоточенной силой?",
        options: [
          "Q = q / l, приложена в левом краю",
          "Q = q · l, приложена в середине участка (l / 2)",
          "Q = q · l², приложена в правом краю",
          "Q = q + l, приложена в центре масс опоры"
        ],
        correct: 1,
        explain: "Равнодействующая равномерной нагрузки равна Q = q · l и приложена в центре тяжести участка (на расстоянии l/2)."
      },
      {
        type: "quiz",
        diagram: "centroid",
        question: "По какой формуле вычисляется координата x_C центра тяжести составного плоского сечения?",
        options: [
          "x_C = (x₁ + x₂) / 2",
          "x_C = (A₁·x₁ + A₂·x₂) / (A₁ + A₂)",
          "x_C = (A₁ + A₂) / (x₁ + x₂)",
          "x_C = (A₁·x₁ − A₂·x₂) / A₁"
        ],
        correct: 1,
        explain: "Координата центра тяжести — это отношение суммы статических моментов частей к сумме их площадей."
      },
      {
        type: "quiz",
        question: "Сколько независимых уравнений равновесия имеет произвольная плоская система сил?",
        options: [
          "Два: ∑Fx = 0 и ∑Fy = 0",
          "Три: ∑Fx = 0, ∑Fy = 0 и ∑M_O = 0",
          "Одно: ∑M_O = 0",
          "Четыре: два по силам и два по моментам"
        ],
        correct: 1,
        explain: "Для произвольной плоской системы сил нужно три уравнения: проекции на две оси и сумма моментов относительно точки."
      },
      {
        type: "quiz",
        question: "Зачем при расчёте опорных реакций балки берут сумму моментов относительно опоры A (∑M_A = 0)?",
        options: [
          "Чтобы сразу обнулить реакции опоры A и найти реакцию второй опоры",
          "Чтобы определить длину пролёта балки",
          "Чтобы проверить прочность материала на сдвиг",
          "Чтобы не учитывать распределённую нагрузку"
        ],
        correct: 0,
        explain: "Линии действия реакций шарнирной опоры A проходят через точку A, их плечи равны 0 — уравнение ∑M_A = 0 сразу даёт реакцию второй опоры."
      },
      {
        type: "quiz",
        question: "Как учитывается отверстие (вырез) при нахождении центра тяжести пластины?",
        options: [
          "Игнорируется, берётся только внешний контур",
          "Прибавляется как дополнительная положительная площадь",
          "Учитывается с отрицательной площадью (−A_выреза) в сумме площадей и статических моментов",
          "Делится пополам между опорами"
        ],
        correct: 2,
        explain: "Метод отрицательных площадей: вырез вычитается из полной фигуры с учётом координат его собственного центра."
      }
    ]
  },
  {
    id: "kinematics",
    sectionBadge: "Раздел 2",
    title: "Кинематика",
    subtitle: "Скорости, ускорения и траектории (скоро)",
    enabled: false,
    passScore: 80,
    questions: []
  },
  {
    id: "dynamics",
    sectionBadge: "Раздел 3",
    title: "Динамика",
    subtitle: "Законы Ньютона, работа и энергия (скоро)",
    enabled: false,
    passScore: 80,
    questions: []
  }
];

const STORAGE_KEY = "rptk_techmech_v11";

let catalog = [];
let activeCourse = null;
let lessons = [];
let tasks = [];

function loadData() {
  const base = {
    xp: 0,
    streak: 0,
    lastDate: null,
    doneIds: [],
    sectionResults: {},
    infoOpen: false,
    profileName: "Студент РПТК",
    theme: "light",
    courseId: "techmech"
  };
  try {
    return { ...base, ...JSON.parse(localStorage.getItem(STORAGE_KEY)) };
  } catch {
    return base;
  }
}

let data = loadData();
let screenMode = "path";
let popoverVisible = false;
let openNoteIdx = 0;
let openTaskIdx = 0;
let session = null;

function shuffleArray(items) {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildShuffledQuestion(q, qIndex, isRetry = false) {
  const rawOptions = q.options || [];
  const indexed = rawOptions.map((text, origIdx) => ({
    text,
    isCorrect: origIdx === q.correct
  }));
  const shuffled = shuffleArray(indexed);
  const newCorrect = shuffled.findIndex((item) => item.isCorrect);

  return {
    ...q,
    qIndex,
    options: shuffled.map((item) => item.text),
    correct: newCorrect === -1 ? 0 : newCorrect,
    isRetry
  };
}

function applyTheme() {
  document.body.classList.toggle("theme-dark", data.theme === "dark");
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function updateStreak() {
  const today = new Date().toISOString().slice(0, 10);
  if (data.lastDate === today) return;
  if (!data.lastDate) {
    data.streak = 1;
  } else {
    const diff = Math.round((new Date(today) - new Date(data.lastDate)) / 86400000);
    data.streak = diff === 1 ? data.streak + 1 : 1;
  }
  data.lastDate = today;
}

function getCourseScore() {
  const totalSections = SECTION_TESTS.filter((s) => s.enabled).length || 1;
  const passedCount = SECTION_TESTS.filter((s) => data.sectionResults?.[s.id]?.passed).length;
  if (passedCount === 0 && data.doneIds.length === 0) return 0;
  const ratio = Math.max(passedCount / totalSections, data.doneIds.length / Math.max(1, lessons.length));
  return Number(Math.min(5.0, ratio * 5.0).toFixed(1));
}

function formatRuNum(val) {
  return Number(val).toFixed(1).replace(".", ",");
}

function formatDuration(ms) {
  const sec = Math.max(1, Math.round(ms / 1000));
  const m = Math.floor(sec / 60);
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function syncDock(activeId) {
  const dock = document.getElementById("bottomDock");
  dock.style.display = (screenMode === "runner" || screenMode === "finish" || screenMode === "picker") ? "none" : "flex";
  document.getElementById("dockPath").classList.toggle("active", activeId === "path");
  document.getElementById("dockTasks").classList.toggle("active", activeId === "tasks");
  document.getElementById("dockNotes").classList.toggle("active", activeId === "notes");
  document.getElementById("dockSettings").classList.toggle("active", activeId === "settings");
}

function renderStatusBar() {
  const icon = activeCourse?.icon || "📐";
  return `
    <div class="status-bar">
      <button class="course-pill" id="openPopoverBtn" title="Выбор курса и оценка">
        <span>${icon}</span>
        <span>${formatRuNum(getCourseScore())}</span>
      </button>
      <div class="status-metrics">
        <span class="metric-item metric-streak">🔥 ${data.streak}</span>
        <span class="metric-item metric-xp">⚡ ${data.xp}</span>
      </div>
    </div>
  `;
}

function renderCoursePopover() {
  if (!popoverVisible) return "";
  const curr = getCourseScore();
  const passedCount = SECTION_TESTS.filter((s) => data.sectionResults?.[s.id]?.passed).length;
  const enabledCount = SECTION_TESTS.filter((s) => s.enabled).length;
  const pct = Math.min(100, Math.round((passedCount / Math.max(1, enabledCount)) * 100));
  const icon = activeCourse?.icon || "📐";
  const title = activeCourse?.title || "Техмех";

  return `
    <div class="course-popover" id="coursePopover">
      <div class="tiles-row">
        <div class="tile-col" id="popSelectCurrent">
          <div class="tile-box selected">${icon}</div>
          <div class="tile-name">${escapeHtml(title)}</div>
        </div>
        <div class="tile-col" id="popOpenPicker">
          <div class="tile-box plus">+</div>
          <div class="tile-name sub">Курс</div>
        </div>
      </div>

      <div class="score-box" style="margin-bottom:0;">
        <div class="score-ends">
          <span>0,0</span>
          <span>5,0</span>
        </div>
        <div class="score-track">
          <div class="score-fill" style="width:${pct}%"></div>
          <div class="score-star" style="left:${Math.max(8, Math.min(92, pct))}%">⭐</div>
        </div>
        <button class="link-btn" id="toggleScoreInfoBtn">ПОДРОБНЕЕ ОБ ОЦЕНКЕ (${escapeHtml(title.toUpperCase())})</button>
        ${data.infoOpen ? `
          <div class="score-details">
            Текущая оценка: <strong>${formatRuNum(curr)}</strong>. Сдано разделов: <strong>${passedCount} из ${enabledCount}</strong> (порог зачёта — 80%).
          </div>
        ` : ""}
      </div>
    </div>
  `;
}

function bindPopoverEvents(rerenderFn) {
  document.getElementById("openPopoverBtn")?.addEventListener("click", () => {
    popoverVisible = !popoverVisible;
    rerenderFn();
  });

  document.getElementById("popSelectCurrent")?.addEventListener("click", () => {
    popoverVisible = false;
    rerenderFn();
  });

  document.getElementById("popOpenPicker")?.addEventListener("click", () => {
    popoverVisible = false;
    renderPickerScreen();
  });

  document.getElementById("toggleScoreInfoBtn")?.addEventListener("click", () => {
    data.infoOpen = !data.infoOpen;
    saveData();
    rerenderFn();
  });
}

function renderPathScreen() {
  screenMode = "path";
  syncDock("path");

  const enabledSections = SECTION_TESTS.filter((s) => s.enabled);
  const passedCount = enabledSections.filter((s) => data.sectionResults?.[s.id]?.passed).length;

  const container = document.getElementById("appContainer");
  container.innerHTML = `
    ${renderStatusBar()}
    ${renderCoursePopover()}

    <div class="unit-banner">
      <div>
        <div class="unit-kicker">Проверка знаний по конспектам</div>
        <div class="unit-title">Тесты по разделам</div>
      </div>
      <div class="unit-badge">✅ ${passedCount}/${enabledSections.length} сдано</div>
    </div>

    <div class="cards-stack">
      ${SECTION_TESTS.map((sec) => {
        const res = data.sectionResults?.[sec.id];
        const qCount = sec.questions.length;
        const statusText = !sec.enabled
          ? "Скоро появится"
          : res
            ? (res.passed ? `Сдан · ${res.percent}%` : `Не сдан · ${res.percent}% (нужно ${sec.passScore}%)`)
            : `Не пройден · ${qCount} вопросов`;

        return `
          <div class="card-box" style="${!sec.enabled ? "opacity:0.65;" : ""}">
            <div class="card-head" style="cursor:default;">
              <div>
                <div class="unit-kicker" style="color:var(--purple);margin-bottom:2px;">${escapeHtml(sec.sectionBadge)}</div>
                <div class="card-title">${escapeHtml(sec.title)}</div>
                <div class="card-sub">${escapeHtml(sec.subtitle)}</div>
                <div class="card-sub" style="margin-top:6px;font-weight:800;color:${res?.passed ? "var(--green)" : "var(--muted)"}">
                  ${escapeHtml(statusText)}
                </div>
              </div>
              ${sec.enabled ? `
                <button type="button" class="btn-3d ${res?.passed ? "" : "btn-blue"}" data-start-section="${sec.id}" style="padding:11px 16px;font-size:13px;white-space:nowrap;">
                  ${res ? "Пересдать" : "Начать тест"}
                </button>
              ` : `
                <span class="unit-badge" style="background:var(--surface-soft);color:var(--muted);">🔒</span>
              `}
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;

  bindPopoverEvents(renderPathScreen);

  document.querySelectorAll("[data-start-section]").forEach((btn) => {
    btn.addEventListener("click", () => {
      popoverVisible = false;
      beginSectionTest(btn.getAttribute("data-start-section"));
    });
  });
}

function renderTasksScreen() {
  screenMode = "tasks";
  syncDock("tasks");

  const container = document.getElementById("appContainer");
  container.innerHTML = `
    ${renderStatusBar()}
    ${renderCoursePopover()}

    <div class="unit-banner">
      <div>
        <div class="unit-kicker">Практика и примеры из тетради</div>
        <div class="unit-title">Задачи и решения</div>
      </div>
      <div class="unit-badge">📚 ${tasks.length} задач</div>
    </div>

    <div class="cards-stack">
      ${tasks.map((task, idx) => {
        const isOpen = openTaskIdx === idx;
        const searchUrl = "https://www.google.com/search?q=" + encodeURIComponent(task.searchQuery || task.title);
        return `
          <div class="card-box">
            <button class="card-head" data-toggle-task="${idx}">
              <div>
                <div class="card-title">${escapeHtml(task.title)}</div>
                <div class="card-sub">${escapeHtml(task.shortDesc || "")}</div>
              </div>
              <span class="card-arrow">${isOpen ? "▲" : "▼"}</span>
            </button>
            ${isOpen ? `
              <div class="card-body">
                ${task.diagram && DIAGRAMS[task.diagram] ? `
                  <div class="diagram-wrap">${DIAGRAMS[task.diagram]}</div>
                ` : ""}
                <p style="margin:12px 0 8px;"><strong>Условие / пример:</strong> ${escapeHtml(task.condition)}</p>
                <div><strong>Решение по шагам:</strong></div>
                <ol class="solution-steps">
                  ${(task.steps || []).map((st) => `<li>${escapeHtml(st)}</li>`).join("")}
                </ol>
                ${task.answer ? `<div class="formula-box">Ответ / итог: ${escapeHtml(task.answer)}</div>` : ""}
                ${task.note ? `<div class="note-warn">${escapeHtml(task.note)}</div>` : ""}
                <div class="action-row-inline">
                  <a class="small-btn primary" href="${searchUrl}" target="_blank" rel="noopener noreferrer">
                    ▶ Найти разбор похожей задачи
                  </a>
                </div>
              </div>
            ` : ""}
          </div>
        `;
      }).join("")}
    </div>
  `;

  bindPopoverEvents(renderTasksScreen);

  document.querySelectorAll("[data-toggle-task]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-toggle-task"));
      openTaskIdx = openTaskIdx === idx ? -1 : idx;
      renderTasksScreen();
    });
  });
}

function renderNotesScreen() {
  screenMode = "notes";
  syncDock("notes");

  const container = document.getElementById("appContainer");
  container.innerHTML = `
    ${renderStatusBar()}
    ${renderCoursePopover()}

    <div class="unit-banner">
      <div>
        <div class="unit-kicker">Конспекты · ${escapeHtml(activeCourse?.title || "Техмех")}</div>
        <div class="unit-title">Теория и схемы</div>
      </div>
      <div class="unit-badge">📖 ${lessons.length} тем</div>
    </div>

    <div class="cards-stack">
      ${lessons.map((lesson, idx) => {
        const theoryBlocks = (lesson.steps || []).filter((s) => s.type === "theory");
        const isOpen = openNoteIdx === idx;
        return `
          <div class="card-box">
            <button class="card-head" data-toggle-note="${idx}">
              <div>
                <div class="card-title">${escapeHtml(lesson.shortLabel)}. ${escapeHtml(lesson.title)}</div>
                <div class="card-sub">${theoryBlocks.length} блока теории</div>
              </div>
              <span class="card-arrow">${isOpen ? "▲" : "▼"}</span>
            </button>
            ${isOpen ? `
              <div class="card-body">
                ${theoryBlocks.map((b) => `
                  <div style="padding-top:12px;">
                    <div style="font-weight:900;margin-bottom:4px;">${escapeHtml(b.title)}</div>
                    <div>${escapeHtml(b.text)}</div>
                    ${b.diagram && DIAGRAMS[b.diagram] ? `
                      <div class="diagram-wrap">${DIAGRAMS[b.diagram]}</div>
                    ` : ""}
                    ${b.formula ? `<div class="formula-box">${escapeHtml(b.formula)}</div>` : ""}
                  </div>
                `).join("")}
              </div>
            ` : ""}
          </div>
        `;
      }).join("")}
    </div>
  `;

  bindPopoverEvents(renderNotesScreen);

  document.querySelectorAll("[data-toggle-note]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-toggle-note"));
      openNoteIdx = openNoteIdx === idx ? -1 : idx;
      renderNotesScreen();
    });
  });
}

function renderSettingsScreen() {
  screenMode = "settings";
  syncDock("settings");
  applyTheme();

  const passedCount = SECTION_TESTS.filter((s) => data.sectionResults?.[s.id]?.passed).length;
  const enabledCount = SECTION_TESTS.filter((s) => s.enabled).length;

  const container = document.getElementById("appContainer");
  container.innerHTML = `
    ${renderStatusBar()}
    ${renderCoursePopover()}

    <div class="settings-hero">
      <div>
        <div class="settings-hero-kicker">ПАРАМЕТРЫ</div>
        <div class="settings-hero-title">Профиль и настройки</div>
      </div>
      <div class="settings-hero-icon">⚙️</div>
    </div>

    <div class="profile-card">
      <div class="profile-card-head">
        <div class="profile-card-title">Профиль</div>
        <div class="profile-avatar-badge">🧑🏻‍🎓</div>
      </div>

      <label class="field-label" for="profileNameInput">Имя / подпись</label>
      <div class="input-wrap">
        <input
          class="input-control"
          id="profileNameInput"
          type="text"
          value="${escapeHtml(data.profileName)}"
        />
        <span class="input-pen">✎</span>
      </div>

      <label class="field-label">Фон / Тема оформления</label>
      <div class="theme-pills">
        <button type="button" class="theme-pill ${data.theme !== "dark" ? "active" : ""}" id="themeLightBtn">
          <span>☀️</span>
          <span>Белый</span>
        </button>
        <button type="button" class="theme-pill ${data.theme === "dark" ? "active" : ""}" id="themeDarkBtn">
          <span>🌗</span>
          <span>Тёмный</span>
        </button>
      </div>

      <div class="stats-section-title">Ваша статистика</div>
      <div class="mini-stats-grid">
        <div class="mini-stat-card">
          <div class="mini-stat-label">Streak:</div>
          <div class="mini-stat-val">🔥 ${data.streak} дн.</div>
        </div>
        <div class="mini-stat-card">
          <div class="mini-stat-label">XP:</div>
          <div class="mini-stat-val">⚡ ${data.xp} XP</div>
        </div>
        <div class="mini-stat-card">
          <div class="mini-stat-label">Tests:</div>
          <div class="mini-stat-val">✅ ${passedCount}/${enabledCount}</div>
        </div>
      </div>

      <div class="profile-actions">
        <button type="button" class="btn-save" id="saveSettingsBtn">✓ SAVE</button>
        <button type="button" class="btn-reset" id="resetAllBtn">Reset progress</button>
      </div>
      <div class="save-toast" id="saveToast" style="display:none;">Сохранено</div>
    </div>
  `;

  bindPopoverEvents(renderSettingsScreen);

  document.getElementById("themeLightBtn").addEventListener("click", () => {
    data.theme = "light";
    saveData();
    renderSettingsScreen();
  });

  document.getElementById("themeDarkBtn").addEventListener("click", () => {
    data.theme = "dark";
    saveData();
    renderSettingsScreen();
  });

  document.getElementById("saveSettingsBtn").addEventListener("click", () => {
    const val = document.getElementById("profileNameInput").value.trim();
    data.profileName = val || "Студент РПТК";
    saveData();
    renderSettingsScreen();
    const toast = document.getElementById("saveToast");
    if (toast) toast.style.display = "block";
  });

  document.getElementById("resetAllBtn").addEventListener("click", () => {
    data = {
      xp: 0,
      streak: 0,
      lastDate: null,
      doneIds: [],
      sectionResults: {},
      infoOpen: false,
      profileName: data.profileName,
      theme: data.theme,
      courseId: data.courseId
    };
    popoverVisible = false;
    saveData();
    renderPathScreen();
  });
}

function renderPickerScreen() {
  screenMode = "picker";
  syncDock("path");

  const available = catalog.filter((c) => c.enabled);
  const upcoming = catalog.filter((c) => !c.enabled);

  const container = document.getElementById("appContainer");
  container.innerHTML = `
    <div class="picker-top">
      <button class="close-btn" id="closePicker">✕</button>
    </div>

    <div class="coach-row">
      <div class="coach-avatar">🎓</div>
      <div class="coach-bubble">Что вы хотите изучать?</div>
    </div>

    <div class="group-title">Доступно сейчас</div>
    ${available.map((c) => `
      <button class="subject-option ${c.id === activeCourse?.id ? "active" : ""}" data-pick-course="${c.id}">
        <span>${escapeHtml(c.icon || "📐")}</span>
        <span>${escapeHtml(c.pickerLabel || c.title)}</span>
      </button>
    `).join("")}

    ${upcoming.length ? `
      <div class="group-title">Следующие предметы</div>
      ${upcoming.map((c) => `
        <div class="subject-option disabled">
          <span>${escapeHtml(c.icon || "📘")}</span>
          <span>${escapeHtml(c.pickerLabel || c.title)}</span>
        </div>
      `).join("")}
    ` : ""}

    <div style="margin-top:20px;">
      <button class="btn-3d btn-blue" style="width:100%;padding:14px;" id="confirmSubject">ПРОДОЛЖИТЬ</button>
    </div>
  `;

  document.getElementById("closePicker").addEventListener("click", renderPathScreen);
  document.getElementById("confirmSubject").addEventListener("click", renderPathScreen);

  document.querySelectorAll("[data-pick-course]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-pick-course");
      await selectCourse(id);
      renderPathScreen();
    });
  });
}

function beginSectionTest(sectionId) {
  const section = SECTION_TESTS.find((s) => s.id === sectionId && s.enabled);
  if (!section || !section.questions.length) return;
  screenMode = "runner";
  syncDock("path");

  const shuffledQuestions = shuffleArray(
    section.questions.map((q, idx) => ({ q, idx }))
  ).map(({ q, idx }) => buildShuffledQuestion(q, idx, false));

  session = {
    section,
    queue: shuffledQuestions,
    totalBase: shuffledQuestions.length,
    doneBase: 0,
    firstTryCorrect: 0,
    mistakes: 0,
    gainedXp: 0,
    answered: false,
    startTime: Date.now()
  };

  renderStepScreen();
}

function renderStepScreen() {
  const container = document.getElementById("appContainer");
  const step = session.queue[0];
  const pct = Math.min(100, Math.round((session.doneBase / Math.max(1, session.totalBase)) * 100));
  session.answered = false;

  const badgeCls = step.isRetry ? "retry" : "quiz";
  const badgeTxt = step.isRetry
    ? "Повтор ошибки"
    : `Вопрос ${Math.min(session.doneBase + 1, session.totalBase)} из ${session.totalBase}`;

  container.innerHTML = `
    <div class="runner-header">
      <button class="close-btn" id="quitLessonBtn">✕</button>
      <div class="runner-bar-bg">
        <div class="runner-bar-fill" style="width:${pct}%"></div>
      </div>
    </div>

    <span class="step-badge ${badgeCls}">${escapeHtml(sectionBadgeLabel(badgeTxt))}</span>

    <h2 class="question-heading">${escapeHtml(step.question)}</h2>
    ${step.diagram && DIAGRAMS[step.diagram] ? `
      <div class="diagram-wrap" style="margin-bottom:14px;">${DIAGRAMS[step.diagram]}</div>
    ` : ""}
    <div class="answers-stack">
      ${(step.options || []).map((opt, i) => `
        <button class="answer-btn" data-choice="${i}">${escapeHtml(opt)}</button>
      `).join("")}
    </div>
    <div class="feedback-box" id="answerFeedback"></div>

    <div class="runner-actions">
      <button class="btn-3d" id="stepContinueBtn">Продолжить</button>
    </div>
  `;

  document.getElementById("quitLessonBtn").addEventListener("click", renderPathScreen);
  document.getElementById("stepContinueBtn").addEventListener("click", nextStep);

  container.querySelectorAll("[data-choice]").forEach((btn) => {
    btn.addEventListener("click", () => checkChoice(Number(btn.getAttribute("data-choice"))));
  });
}

function sectionBadgeLabel(txt) {
  return `${session.section.title} · ${txt}`;
}

function checkChoice(choiceIdx) {
  if (session.answered) return;
  session.answered = true;

  const step = session.queue[0];
  const buttons = document.querySelectorAll(".answer-btn");
  buttons.forEach((b) => (b.disabled = true));

  const box = document.getElementById("answerFeedback");
  if (choiceIdx === step.correct) {
    buttons[choiceIdx].classList.add("ok");
    if (!step.isRetry) {
      session.firstTryCorrect += 1;
      session.gainedXp += 15;
    } else {
      session.gainedXp += 5;
    }
    box.className = "feedback-box ok";
    box.innerHTML = `<strong>Верно!</strong> ${escapeHtml(step.explain)}`;
  } else {
    buttons[choiceIdx].classList.add("bad");
    buttons[step.correct].classList.add("ok");
    session.mistakes += 1;
    const original = session.section.questions[step.qIndex] || step;
    session.queue.push(buildShuffledQuestion(original, step.qIndex, true));
    box.className = "feedback-box bad";
    box.innerHTML = `<strong>Неверно.</strong> ${escapeHtml(step.explain)}`;
  }
}

function nextStep() {
  const step = session.queue[0];
  if (!session.answered) return;

  const isBaseStep = !step.isRetry;
  session.queue.shift();
  if (isBaseStep) {
    session.doneBase += 1;
  }

  if (session.queue.length > 0) {
    renderStepScreen();
  } else {
    const percent = Math.round((session.firstTryCorrect / Math.max(1, session.totalBase)) * 100);
    const passed = percent >= session.section.passScore;
    session.percent = percent;
    session.passed = passed;
    session.gainedXp += passed ? 30 : 10;
    session.durationMs = Date.now() - session.startTime;
    renderFinishScreen();
  }
}

function renderFinishScreen() {
  screenMode = "finish";
  syncDock("path");

  const passed = session.passed;
  const winEmoji = passed ? (session.mistakes === 0 ? "🏆" : "🎉") : "📘";
  const speedStr = formatDuration(session.durationMs);
  const nextStreak = data.lastDate === new Date().toISOString().slice(0, 10)
    ? Math.max(1, data.streak)
    : data.streak + 1;

  const container = document.getElementById("appContainer");
  container.innerHTML = `
    <div class="finish-screen">
      <div class="win-stage">
        <span class="confetti c1">✨</span>
        <span class="confetti c2">🎊</span>
        <span class="confetti c3">⭐</span>
        <span class="confetti c4">🔥</span>
        <div class="win-glow"></div>
        <div class="win-emoji">${winEmoji}</div>
      </div>

      <h1 class="finish-title">${passed ? `Раздел «${escapeHtml(session.section.title)}» сдан!` : "Нужно ещё повторить конспект"}</h1>
      <p class="finish-sub">
        Результат: <strong>${session.percent}%</strong> (${session.firstTryCorrect} из ${session.totalBase} с первого раза). Порог зачёта: ${session.section.passScore}%.
      </p>

      <div class="stat-grid">
        <div class="stat-card xp">
          <div class="stat-top">Очки опыта</div>
          <div class="stat-val">⚡ ${session.gainedXp}</div>
        </div>
        <div class="stat-card streak">
          <div class="stat-top">Серия</div>
          <div class="stat-val">🔥 x${nextStreak}</div>
        </div>
        <div class="stat-card speed">
          <div class="stat-top">Время</div>
          <div class="stat-val">⏱ ${speedStr}</div>
        </div>
      </div>

      <div class="finish-bar">
        <button class="share-square" id="copyWinBtn" title="Скопировать итог">⇪</button>
        <button class="btn-3d btn-blue claim-wide" id="claimRewardBtn">ЗАБРАТЬ ОПЫТ</button>
      </div>
    </div>
  `;

  document.getElementById("copyWinBtn").addEventListener("click", () => {
    const txt = `Тест «${session.section.title}»: ${session.percent}% (+${session.gainedXp} XP за ${speedStr})`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(txt).catch(() => {});
    }
  });

  document.getElementById("claimRewardBtn").addEventListener("click", () => {
    data.xp += session.gainedXp;
    updateStreak();
    const prev = data.sectionResults[session.section.id];
    data.sectionResults[session.section.id] = {
      passed: Boolean(prev?.passed || session.passed),
      percent: Math.max(prev?.percent || 0, session.percent)
    };
    if (session.passed && !data.doneIds.includes(session.section.id)) {
      data.doneIds.push(session.section.id);
    }
    saveData();
    renderPathScreen();
  });
}

async function selectCourse(courseId) {
  const found = catalog.find((c) => c.id === courseId) || catalog[0];
  if (!found) return;
  activeCourse = found;
  data.courseId = found.id;
  saveData();

  const [lessonsRes, tasksRes] = await Promise.all([
    fetch(found.lessonsUrl),
    fetch(found.tasksUrl)
  ]);

  const lessonsJson = await lessonsRes.json();
  const tasksJson = await tasksRes.json();

  lessons = Array.isArray(lessonsJson) ? lessonsJson : (lessonsJson.lessons || []);
  tasks = Array.isArray(tasksJson) ? tasksJson : (tasksJson.tasks || []);
}

async function initApp() {
  applyTheme();
  try {
    const res = await fetch("courses/index.json");
    const indexJson = await res.json();
    catalog = Array.isArray(indexJson) ? indexJson : (indexJson.courses || []);
    await selectCourse(data.courseId);
    renderPathScreen();
  } catch {
    renderPathScreen();
  }
}

document.getElementById("dockPath").addEventListener("click", () => {
  popoverVisible = false;
  renderPathScreen();
});

document.getElementById("dockTasks").addEventListener("click", () => {
  popoverVisible = false;
  renderTasksScreen();
});

document.getElementById("dockNotes").addEventListener("click", () => {
  popoverVisible = false;
  renderNotesScreen();
});

document.getElementById("dockSettings").addEventListener("click", () => {
  popoverVisible = false;
  renderSettingsScreen();
});
function initAppleDockFeel() {
  const dock = document.getElementById("bottomDock");
  if (!dock) return;

  const updatePointer = (e) => {
    const btn = e.target.closest(".dock-btn");
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const clientX = e.touches?.[0]?.clientX ?? e.clientX;
    const clientY = e.touches?.[0]?.clientY ?? e.clientY;
    if (typeof clientX !== "number" || typeof clientY !== "number") return;
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    btn.style.setProperty("--dock-x", `${Math.max(0, Math.min(100, x))}%`);
    btn.style.setProperty("--dock-y", `${Math.max(0, Math.min(100, y))}%`);
  };

  dock.addEventListener("pointerdown", updatePointer, { passive: true });
  dock.addEventListener("pointermove", updatePointer, { passive: true });
  dock.addEventListener("touchstart", updatePointer, { passive: true });
}

initAppleDockFeel();
initApp();
