let currentCourse = null;
let currentCourseList = [];
let activeTab = 'tests'; // По умолчанию открываются Тесты
const userTaskAnswers = {};
const userTestAnswers = {};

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
    .replace(/\b(N\d+)\b/g, '<span class="gcode-line">$1</span>')
    .replace(/\b(G\d+(?:\.\d+)?)\b/g, '<span class="gcode-g">$1</span>')
    .replace(/\b(M\d+)\b/g, '<span class="gcode-m">$1</span>')
    .replace(/\b([XYZUVWABCIJKRFSQP])(-?\d+(?:\.\d+)?)\b/g, '<span class="gcode-axis">$1</span><span class="gcode-num">$2</span>')
    .replace(/\b(T\d+)\b/g, '<span class="gcode-tool">$1</span>');
}

function injectAppStyles() {
  if (document.getElementById('cnc-app-styles')) return;
  const style = document.createElement('style');
  style.id = 'cnc-app-styles';
  style.textContent = `
    .cnc-header { display:flex; flex-direction:column; gap:6px; margin-bottom:14px; }
    .cnc-header h1 { margin:0; font-size:22px; font-weight:900; color:var(--ink); }
    .cnc-subtitle { font-size:13px; color:var(--muted); font-weight:700; }
    .cnc-panel.is-hidden { display:none; }
    .cnc-switcher { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:14px; }
    .cnc-course-btn {
      flex:1; min-width:140px; padding:10px 14px; border-radius:14px;
      border:1.5px solid var(--border); background:var(--surface);
      color:var(--ink); font-weight:800; font-size:14px; cursor:pointer;
      transition: all 0.15s ease;
    }
    .cnc-course-btn.is-active {
      background:var(--purple); border-color:var(--purple-dark); color:#fff;
      box-shadow:0 3px 0 var(--purple-dark);
    }
    .cnc-card {
      border:1.5px solid var(--border); border-radius:18px; padding:16px;
      margin-bottom:14px; background:var(--surface); color:var(--ink);
      box-shadow:0 4px 12px rgba(0,0,0,0.04);
    }
    .cnc-card h3 { margin:0 0 10px; font-size:17px; font-weight:900; }
    .cnc-list { margin:0; padding-left:18px; line-height:1.5; }
    .cnc-list li { margin-bottom:8px; font-size:14px; }
    .cnc-list code {
      font-family:ui-monospace,Consolas,monospace; font-weight:800;
      color:var(--purple); background:var(--surface-soft);
      padding:2px 6px; border-radius:6px;
    }
    .cnc-code {
      margin:10px 0; padding:12px; border-radius:12px;
      background:#0f172a; color:#e2e8f0; overflow-x:auto;
      font-family:ui-monospace,Consolas,monospace; font-size:14px; line-height:1.5;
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
      border:1.5px solid var(--border); background:var(--surface-soft);
      color:var(--ink); font:inherit; font-weight:700;
    }
    .cnc-btn {
      padding:10px 16px; border-radius:12px; border:0;
      background:var(--green); color:#fff; font-weight:900;
      cursor:pointer; box-shadow:0 3px 0 var(--green-dark);
    }
    .cnc-feedback { margin-top:8px; font-size:13px; font-weight:800; }
    .cnc-feedback.ok, .cnc-feedback .ok { color:var(--green); }
    .cnc-feedback.err, .cnc-feedback .err { color:var(--red); }
    .cnc-options { display:flex; flex-direction:column; gap:8px; margin-top:10px; }
    .cnc-option {
      text-align:left; padding:12px 14px; border-radius:12px;
      border:1.5px solid var(--border); background:var(--surface-soft);
      color:var(--ink); font-weight:700; font-size:14px; cursor:pointer;
    }
    .cnc-option.is-correct { border-color:var(--green); background:rgba(72,184,75,0.16); }
    .cnc-option.is-wrong { border-color:var(--red); background:rgba(255,75,75,0.16); }
  `;
  document.head.appendChild(style);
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
    <section id="panel-notes" class="cnc-panel is-hidden">
      <div id="course-switcher" class="cnc-switcher"></div>
      <div id="theory-container"></div>
    </section>
    <section id="panel-settings" class="cnc-panel is-hidden">
      <div class="cnc-card">
        <h3>Оформление</h3>
        <div class="theme-pills">
          <button type="button" class="theme-pill" id="btnLightTheme">☀️ Светлая</button>
          <button type="button" class="theme-pill" id="btnDarkTheme">🌙 Тёмная</button>
        </div>
      </div>
      <div class="cnc-card">
        <h3>О приложении</h3>
        <p style="margin:0; font-size:14px; color:var(--muted);">Тренажёр G-кода, M-кодов и наладки ЧПУ (база Fanuc / ISO).</p>
      </div>
    </section>
  `;

  initTheme();
  bindBottomDock();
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

function switchTab(tab) {
  activeTab = tab;
  const subtitles = {
    tests: 'Тесты и самопроверка',
    tasks: 'Практические задачи и разбор кадров',
    notes: 'Полный справочник и конспекты',
    settings: 'Настройки приложения'
  };
  const subEl = document.getElementById('tab-subtitle');
  if (subEl) subEl.textContent = subtitles[tab] || '';

  ['tests', 'tasks', 'notes', 'settings'].forEach((name) => {
    document.getElementById(`panel-${name}`)?.classList.toggle('is-hidden', name !== tab);
  });

  const btnMap = {
    tests: document.getElementById('dockPath') || document.getElementById('dockTests'),
    tasks: document.getElementById('dockTasks'),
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
  const btnNotes = document.getElementById('dockNotes');
  const btnSettings = document.getElementById('dockSettings');

  btnTests?.addEventListener('click', () => switchTab('tests'));
  btnTasks?.addEventListener('click', () => switchTab('tasks'));
  btnNotes?.addEventListener('click', () => switchTab('notes'));
  btnSettings?.addEventListener('click', () => switchTab('settings'));
}

function renderCourseSwitcher(courses) {
  const switcherEl = document.getElementById('course-switcher');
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
        <ul class="cnc-list">
          ${(block.items || [])
            .map(
              (item) =>
                `<li><code>${escapeHtml(item.term || '')}</code> — ${escapeHtml(item.definition || '')}</li>`
            )
            .join('')}
        </ul>
      </article>
    `
    )
    .join('');
}

function renderTasks(tasks = []) {
  const tasksEl = document.getElementById('panel-tasks');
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

    const stepsList = Array.isArray(task.steps) && task.steps.length
      ? `<details style="margin-top:10px;"><summary style="font-weight:800; cursor:pointer;">Показать разбор</summary><ol style="margin-top:6px; padding-left:20px;">${task.steps
          .map((s) => `<li style="margin-bottom:4px; font-size:14px;">${escapeHtml(s)}</li>`)
          .join('')}</ol></details>`
      : '';

    const savedVal = userTaskAnswers[task.id] || '';
    card.innerHTML = `
      <h3>${escapeHtml(task.title || '')}</h3>
      ${task.given ? `<p style="font-size:14px; margin:0 0 8px;">${escapeHtml(task.given)}</p>` : ''}
      ${codeBlock}
      <div class="cnc-check-row">
        <input type="text" class="cnc-input" placeholder="Введи кадр или ответ..." value="${escapeHtml(savedVal)}">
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
        : /G0?1/.test(normalized);

      if (matched) {
        feedback.className = 'cnc-feedback ok';
        feedback.textContent = 'Верно! Отличная работа.';
      } else {
        feedback.className = 'cnc-feedback err';
        feedback.textContent = 'Не совсем — загляни в разбор ниже или проверь код.';
      }
    });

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
      });
    });

    testsEl.appendChild(card);
  });
}

async function initCoursesApp() {
  buildShell();
  switchTab('tests');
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
    document.getElementById('panel-tests').innerHTML =
      '<div class="cnc-card">Ошибка загрузки <code>./courses/index.json</code>.</div>';
  }
}

async function loadCourse(dataPath) {
  try {
    const res = await fetch(toAppUrl(dataPath), { cache: 'no-store' });
    if (!res.ok) throw new Error(`course load failed (${dataPath}): ${res.status}`);
    currentCourse = await res.json();

    const titleEl = document.getElementById('course-title');
    if (titleEl && currentCourse.title) titleEl.textContent = currentCourse.title;

    renderCourseSwitcher(currentCourseList);
    renderTheory(currentCourse.theory || []);
    renderTasks(currentCourse.tasks || []);
    renderTests(currentCourse.tests || []);
  } catch (err) {
    console.error('[loadCourse]', err);
    document.getElementById('theory-container').innerHTML =
      `<div class="cnc-card">Не удалось загрузить файл: <code>${escapeHtml(dataPath)}</code></div>`;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCoursesApp);
} else {
  initCoursesApp();
}
