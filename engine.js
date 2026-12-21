let currentCourse = null;
let currentCourseList = [];
let activeTab = 'theory';
const userTaskAnswers = {};
const userTestAnswers = {};

// --- Нормализация путей для GitHub Pages и Vercel ---
function resolveCoursePath(path) {
  if (!path) return './courses/index.json';
  const trimmed = String(path).trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('/')) return `.${trimmed}`;
  return trimmed.startsWith('./') ? trimmed : `./${trimmed}`;
}

function toAppUrl(relPath) {
  const safe = resolveCoursePath(relPath);
  return new URL(safe, document.baseURI).toString();
}

// --- Экранирование и подсветка G-кода ---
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
    .replace(/\b(N\d+)\b/g, '<span class="gcode-line">$1</span>')
    .replace(/\b(G0?0|G0?1|G0?2|G0?3|G21|G28|G5[4-9]|G7[1-6]|G8[1-3]|G90|G91|G94|G95|G97)\b/g, '<span class="gcode-g">$1</span>')
    .replace(/\b(M0?0|M0?3|M0?4|M0?5|M0?6|M0?8|M0?9|M30)\b/g, '<span class="gcode-m">$1</span>')
    .replace(/\b([XYZIJKRFS])(-?\d+(?:\.\d+)?)\b/g, '<span class="gcode-axis">$1</span><span class="gcode-num">$2</span>')
    .replace(/\b(T\d+)\b/g, '<span class="gcode-tool">$1</span>');
}

// --- Поиск контейнеров (поддерживает разные id в index.html) ---
function pickEl(ids) {
  for (const id of ids) {
    const el = document.getElementById(id);
    if (el) return el;
  }
  return null;
}

function ensureAppShell() {
  const titleEl = pickEl(['course-title', 'app-title']);
  const switcherEl = pickEl(['course-switcher', 'courses-dock', 'course-dock']);
  const theoryEl = pickEl(['theory-container', 'theory-list', 'tab-theory']);
  const tasksEl = pickEl(['tasks-container', 'tasks-list', 'tab-tasks']);
  const testsEl = pickEl(['tests-container', 'tests-list', 'tab-tests']);

  if (theoryEl && tasksEl && testsEl) {
    return { titleEl, switcherEl, theoryEl, tasksEl, testsEl };
  }

  // Если в index.html ещё нет готовых блоков — создаём аккуратный каркас автоматически
  let root = pickEl(['app', 'root']);
  if (!root) {
    root = document.createElement('main');
    root.id = 'app';
    document.body.prepend(root);
  }

  root.innerHTML = `
    <header class="cnc-header">
      <h1 id="course-title">CNC Lab</h1>
      <div id="course-switcher" class="cnc-switcher"></div>
      <nav class="cnc-tabs" role="tablist">
        <button type="button" class="cnc-tab is-active" data-tab="theory">Теория</button>
        <button type="button" class="cnc-tab" data-tab="tasks">Задачи</button>
        <button type="button" class="cnc-tab" data-tab="tests">Тесты</button>
      </nav>
    </header>
    <section id="theory-container" class="cnc-panel"></section>
    <section id="tasks-container" class="cnc-panel is-hidden"></section>
    <section id="tests-container" class="cnc-panel is-hidden"></section>
  `;

  injectDefaultStyles();
  bindTabs();

  return {
    titleEl: document.getElementById('course-title'),
    switcherEl: document.getElementById('course-switcher'),
    theoryEl: document.getElementById('theory-container'),
    tasksEl: document.getElementById('tasks-container'),
    testsEl: document.getElementById('tests-container')
  };
}

function bindTabs() {
  const tabs = document.querySelectorAll('.cnc-tab[data-tab]');
  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab;
      tabs.forEach((b) => b.classList.toggle('is-active', b === btn));
      document.getElementById('theory-container')?.classList.toggle('is-hidden', activeTab !== 'theory');
      document.getElementById('tasks-container')?.classList.toggle('is-hidden', activeTab !== 'tasks');
      document.getElementById('tests-container')?.classList.toggle('is-hidden', activeTab !== 'tests');
    });
  });
}

function injectDefaultStyles() {
  if (document.getElementById('cnc-engine-styles')) return;
  const style = document.createElement('style');
  style.id = 'cnc-engine-styles';
  style.textContent = `
    .cnc-header { display:flex; flex-direction:column; gap:12px; margin-bottom:20px; }
    .cnc-switcher { display:flex; flex-wrap:wrap; gap:8px; }
    .cnc-course-btn, .cnc-tab {
      padding:8px 14px; border-radius:10px; border:1px solid #334155;
      background:#0f172a; color:#e2e8f0; cursor:pointer; font:inherit;
    }
    .cnc-course-btn.is-active, .cnc-tab.is-active {
      background:#2563eb; border-color:#3b82f6; color:#fff;
    }
    .cnc-tabs { display:flex; gap:8px; flex-wrap:wrap; }
    .cnc-panel.is-hidden { display:none; }
    .cnc-card {
      border:1px solid #334155; border-radius:14px; padding:16px;
      margin-bottom:14px; background:#111827; color:#f1f5f9;
    }
    .cnc-code {
      margin:10px 0; padding:12px; border-radius:10px;
      background:#020617; overflow-x:auto; font-family:ui-monospace,Consolas,monospace;
      font-size:14px; line-height:1.5; border:1px solid #1e293b;
    }
    .gcode-g { color:#38bdf8; font-weight:600; }
    .gcode-m { color:#f472b6; font-weight:600; }
    .gcode-axis { color:#4ade80; }
    .gcode-num { color:#fde047; }
    .gcode-tool { color:#fb923c; font-weight:600; }
    .gcode-line { color:#94a3b8; }
    .gcode-comment { color:#64748b; font-style:italic; }
    .cnc-check-row { display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; }
    .cnc-input {
      flex:1; min-width:220px; padding:8px 12px; border-radius:8px;
      border:1px solid #475569; background:#020617; color:#f8fafc; font:inherit;
    }
    .cnc-btn {
      padding:8px 14px; border-radius:8px; border:0;
      background:#16a34a; color:#fff; cursor:pointer; font:inherit;
    }
    .cnc-feedback { margin-top:8px; font-size:14px; }
    .cnc-feedback.ok { color:#4ade80; }
    .cnc-feedback.err { color:#f87171; }
    .cnc-options { display:flex; flex-direction:column; gap:6px; margin-top:8px; }
    .cnc-option { text-align:left; padding:8px 12px; border-radius:8px; border:1px solid #334155; background:#0f172a; color:#e2e8f0; cursor:pointer; }
    .cnc-option.is-selected { border-color:#60a5fa; background:#1e3a8a; }
    .cnc-option.is-correct { border-color:#22c55e; background:#14532d; }
    .cnc-option.is-wrong { border-color:#ef4444; background:#7f1d1d; }
  `;
  document.head.appendChild(style);
}

// --- Рендер переключателя курсов ---
function renderCourseSwitcher(courses) {
  const { switcherEl } = ensureAppShell();
  if (!switcherEl) return;

  switcherEl.innerHTML = '';
  courses.forEach((course) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cnc-course-btn';
    btn.textContent = course.title || course.id;
    if (currentCourse && currentCourse.courseId === course.id) {
      btn.classList.add('is-active');
    }
    btn.addEventListener('click', () => {
      if (course.dataPath) loadCourse(course.dataPath);
    });
    switcherEl.appendChild(btn);
  });
}

// --- Рендер теории ---
function renderTheory(theory = []) {
  const { theoryEl } = ensureAppShell();
  if (!theoryEl) return;

  if (!theory.length) {
    theoryEl.innerHTML = '<div class="cnc-card">Раздел теории пока пуст.</div>';
    return;
  }

  theoryEl.innerHTML = theory
    .map(
      (block) => `
      <article class="cnc-card">
        <h3>${escapeHtml(block.title || '')}</h3>
        <ul>
          ${(block.items || [])
            .map(
              (item) =>
                `<li><strong>${escapeHtml(item.term || '')}:</strong> ${escapeHtml(item.definition || '')}</li>`
            )
            .join('')}
        </ul>
      </article>
    `
    )
    .join('');
}

// --- Рендер задач + проверка ответа ---
function renderTasks(tasks = []) {
  const { tasksEl } = ensureAppShell();
  if (!tasksEl) return;

  if (!tasks.length) {
    tasksEl.innerHTML = '<div class="cnc-card">Задачи пока не добавлены.</div>';
    return;
  }

  tasksEl.innerHTML = '';
  tasks.forEach((task) => {
    const card = document.createElement('article');
    card.className = 'cnc-card';

    const codeBlock = task.codeSnippet
      ? `<pre class="cnc-code"><code>${highlightGcode(task.codeSnippet)}</code></pre>`
      : '';

    const stepsList = Array.isArray(task.steps) && task.steps.length
      ? `<details style="margin-top:10px;"><summary>Разбор по шагам</summary><ol>${task.steps
          .map((s) => `<li>${escapeHtml(s)}</li>`)
          .join('')}</ol></details>`
      : '';

    const savedVal = userTaskAnswers[task.id] || '';
    card.innerHTML = `
      <h3>${escapeHtml(task.title || '')}</h3>
      ${task.given ? `<p>${escapeHtml(task.given)}</p>` : ''}
      ${codeBlock}
      <div class="cnc-check-row">
        <input type="text" class="cnc-input" placeholder="Введи команду или ответ (например: G01 Z0.0 F0.2)" value="${escapeHtml(savedVal)}">
        <button type="button" class="cnc-btn">Проверить</button>
      </div>
      <div class="cnc-feedback"></div>
      ${stepsList}
    `;

    const input = card.querySelector('.cnc-input');
    const btn = card.querySelector('.cnc-btn');
    const feedback = card.querySelector('.cnc-feedback');

    btn.addEventListener('click', () => {
      const val = input.value.trim();
      userTaskAnswers[task.id] = val;
      if (!val) {
        feedback.className = 'cnc-feedback err';
        feedback.textContent = 'Напиши ответ перед проверкой.';
        return;
      }

      const expectedList = Array.isArray(task.expected) ? task.expected : [];
      const normalized = val.replace(/\s+/g, ' ').toUpperCase();
      const matched = expectedList.length
        ? expectedList.some((exp) => normalized.includes(String(exp).replace(/\s+/g, ' ').toUpperCase()))
        : /G0?1/.test(normalized) && !/G0?0\s+Z-/.test(normalized);

      if (matched) {
        feedback.className = 'cnc-feedback ok';
        feedback.textContent = 'Верно! Логика кадра соответствует задаче.';
      } else {
        feedback.className = 'cnc-feedback err';
        feedback.textContent = 'Проверь код: сверь команду перемещения (G00/G01), координаты и подачу.';
      }
    });

    tasksEl.appendChild(card);
  });
}

// --- Рендер тестов ---
function renderTests(tests = []) {
  const { testsEl } = ensureAppShell();
  if (!testsEl) return;

  if (!tests.length) {
    testsEl.innerHTML = '<div class="cnc-card">Тестов пока нет.</div>';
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
            ? '<span class="ok">Правильно</span>'
            : '<span class="err">Неверно — правильный вариант подсвечен зелёным</span>'
      }</div>
    `;

    card.querySelectorAll('.cnc-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        userTestAnswers[item.id] = Number(btn.dataset.idx);
        renderTests(tests);
      });
    });

    testsEl.appendChild(card);
  });
}

// --- Загрузка реестра и курса ---
async function initCoursesApp() {
  const { switcherEl, theoryEl } = ensureAppShell();
  try {
    const res = await fetch(toAppUrl('./courses/index.json'), { cache: 'no-store' });
    if (!res.ok) throw new Error(`courses/index.json: ${res.status}`);

    const index = await res.json();
    currentCourseList = Array.isArray(index.courses) ? index.courses : [];
    renderCourseSwitcher(currentCourseList);

    const activeCourse = currentCourseList.find((c) => c.status === 'ready') || currentCourseList[0];
    if (activeCourse?.dataPath) {
      await loadCourse(activeCourse.dataPath);
    }
  } catch (err) {
    console.error('[initCoursesApp]', err);
    if (switcherEl) switcherEl.textContent = 'Ошибка загрузки списка курсов';
    if (theoryEl) {
      theoryEl.innerHTML = `<div class="cnc-card">Не удалось загрузить <code>./courses/index.json</code>. Проверь путь и консоль (F12).</div>`;
    }
  }
}

async function loadCourse(dataPath) {
  const { titleEl, theoryEl } = ensureAppShell();
  try {
    const res = await fetch(toAppUrl(dataPath), { cache: 'no-store' });
    if (!res.ok) throw new Error(`course load failed (${dataPath}): ${res.status}`);

    currentCourse = await res.json();
    if (titleEl && currentCourse.title) titleEl.textContent = currentCourse.title;

    renderCourseSwitcher(currentCourseList);
    renderTheory(currentCourse.theory || []);
    renderTasks(currentCourse.tasks || []);
    renderTests(currentCourse.tests || []);
  } catch (err) {
    console.error('[loadCourse]', err);
    if (theoryEl) {
      theoryEl.innerHTML = `<div class="cnc-card">Ошибка загрузки курса: <code>${escapeHtml(dataPath)}</code></div>`;
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCoursesApp);
} else {
  initCoursesApp();
}
