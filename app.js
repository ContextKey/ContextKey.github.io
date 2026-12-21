const shots = {
  overview: { src: "assets/shots/overview.png", ru: "ContextKey — Обзор рабочего пространства", en: "ContextKey — Workspace Overview" },
  agent_rules: { src: "assets/shots/agent_rules.png", ru: "ContextKey — Студия правил агентов", en: "ContextKey — Agent Rules Studio" },
  map: { src: "assets/shots/map.png", ru: "ContextKey — Граф связей проектов", en: "ContextKey — Project Graph View" },
  tasks: { src: "assets/shots/tasks.png", ru: "ContextKey — Канбан задач и подзадачи", en: "ContextKey — Kanban & Subtasks" },
  projects: { src: "assets/shots/projects.png", ru: "ContextKey — Паспорта проектов", en: "ContextKey — Project Passports" },
  analytics: { src: "assets/shots/analytics.png", ru: "ContextKey — Статистика и тепловая карта", en: "ContextKey — Analytics & Heatmap" },
  connections: { src: "assets/shots/connections.png", ru: "ContextKey — Подключения и живой лог MCP", en: "ContextKey — Connections & Live MCP Log" },
  vault: { src: "assets/shots/vault.png", ru: "ContextKey — Сейф ключей AES-GCM 256", en: "ContextKey — Secrets Vault AES-GCM 256" }
};

const plans = {
  ru: {
    yearly: { price: "$10", period: "/ год" },
    monthly: { price: "$1", period: "/ месяц" },
    lifetime: { price: "$25", period: "навсегда (разовый платёж)" }
  },
  en: {
    yearly: { price: "$10", period: "/ year" },
    monthly: { price: "$1", period: "/ month" },
    lifetime: { price: "$25", period: "one-time payment" }
  }
};

const en = {
  "nav.app": "Interface",
  "nav.arch": "Architecture",
  "nav.vault": "Security",
  "nav.pricing": "Pricing",
  "nav.get": "Install",
  "hero.meta": "macOS 13+ · Windows 10/11 · Linux · Local-first",
  "hero.h1": 'Shared context and vault<br />for all your AI agents.',
  "hero.lead": "One local app & MCP server for macOS, Windows, and Linux: compact project passports, a Kanban board for tasks, and AES-GCM encrypted API keys that agents use without ever seeing them in chat.",
  "hero.copy": "Copy",
  "hero.dmg": "Download (macOS / Win / Linux)",
  "hero.trial": "14-day Pro trial",
  "hero.hint": 'After installing .dmg, run once: <code>xattr -dr com.apple.quarantine /Applications/ContextKey.app</code>',
  "shot.overview": "Overview & charts",
  "shot.agent_rules": "Agent Rules",
  "shot.map": "Graph View",
  "shot.tasks": "Task board",
  "shot.projects": "Project passports",
  "shot.analytics": "Analytics",
  "shot.connections": "Live MCP log",
  "shot.vault": "Secrets Vault",
  "prov.eyebrow": "1-CLICK AUTO SETUP",
  "arch.eyebrow": "WHY IT IS FASTER",
  "arch.h2": "Your agent knows the project in 1 call instead of 20 files",
  "arch.p": "Instead of scanning the whole repository on every new chat, ContextKey serves a compact structured brief via <code>project_context</code>.",
  "cmp.without": "Regular chat",
  "cmp.w1": "Reads README, package.json, Makefile, folder tree",
  "cmp.w2": "Has no idea about open tasks or blockers",
  "cmp.w3": "Forgets everything in the next chat window",
  "vault.eyebrow": "SECRETS VAULT · AES-GCM 256",
  "vault.h2": "Agents use your keys without seeing them",
  "vault.p": "A regular MCP server would print tokens straight into the LLM context. ContextKey decrypts keys only locally when writing <code>.env</code> or running a command.",
  "vt.1": "names and masked hints only (sk-••••9f2a)",
  "vt.2": "writes .env (0600) + .gitignore check",
  "vt.3": "runs command with env and replaces leaks with [REDACTED]",
  "g1.t": "23 MCP tools",
  "g1.d": "Memory, suggestions, tasks, project passports and secrets. Single JSON store with atomic writes and POSIX <code>flock</code>.",
  "g2.t": "Seamless updates",
  "g2.d": "When the app updates, running <code>contextkey-mcp</code> hot-swaps itself via <code>execv</code> without breaking active chats.",
  "g3.t": "Agent rules",
  "g3.d": "1-click installs instructions into <code>GEMINI.md</code>, <code>CLAUDE.md</code>, <code>AGENTS.md</code> and <code>.cursor/rules</code>.",
  "g4.t": "Analytics & Heatmap",
  "g4.d": "14-week activity heatmap, average cycle time, subtask completion rate and live MCP call log.",
  "price.eyebrow": "PRICING",
  "price.h2": "14 days of Pro included out of the box",
  "bill.yearly": "Yearly (−17%)",
  "bill.lifetime": "Lifetime",
  "bill.monthly": "Monthly",
  "price.forever": "forever",
  "price.freeDesc": "Complete local memory and task board for 1–2 agents.",
  "pf1": "Unlimited memory entries & edit history",
  "pf2": "Kanban task board & project passports",
  "pf3": "Up to 2 MCP client connections",
  "pf4": "Auto backups & JSON / CSV export",
  "price.downloadFree": "Download Free",
  "price.proDesc": "Built for developers running multiple projects and AI agents.",
  "pp1": "Unlimited MCP client connections",
  "pp2": "Secrets Vault AES-GCM 256 (<code>secret_exec</code>, <code>.env</code>)",
  "pp3": "1-click client setup & global agent rules",
  "pp4": "<code>AGENTS.md</code> sync & AI project briefs",
  "pp5": "Analytics heatmap & Personalization",
  "pp6": "Offline Ed25519 key for all your Macs",
  "price.buy": "Message to buy Pro",
  "foot.privacy": "Privacy",
  "foot.eula": "Terms / EULA"
};

const legal = {
  ru: {
    privacy: {
      title: "Политика приватности",
      html: `<p>ContextKey работает полностью локально (<strong>local-first</strong>).</p>
             <p>Приложение и <code>contextkey-mcp</code> не отправляют телеметрию или ваши данные на сервер. База, задачи и зашифрованные ключи (AES-GCM 256) хранятся в <code>~/Library/Application Support/ContextKey/</code> с правами <code>0600</code>.</p>`
    },
    eula: {
      title: "Оферта / EULA",
      html: `<p>1. Вы получаете персональную неисключительную лицензию на использование ContextKey на своих компьютерах Mac.</p>
             <p>2. Возврат средств возможен в течение 14 дней с момента покупки по обращению в поддержку (ключ при этом отзывается).</p>
             <p>3. Данные и бэкапы принадлежат только вам.</p>`
    }
  },
  en: {
    privacy: {
      title: "Privacy Policy",
      html: `<p>ContextKey is <strong>100% local-first</strong>.</p>
             <p>No telemetry or cloud tracking. Your data and AES-GCM encrypted secrets live in <code>~/Library/Application Support/ContextKey/</code> (mode <code>0600</code>).</p>`
    },
    eula: {
      title: "Terms / EULA",
      html: `<p>1. Personal, non-exclusive license to run ContextKey on Macs you own or control.</p>
             <p>2. Refunds are available within 14 days of purchase.</p>`
    }
  }
};

let lang = localStorage.getItem("ck_lang") || "ru";
let currentShot = "overview";
let currentPlan = "yearly";
const ruCache = {};

function detectOS() {
  const ua = (navigator.userAgentData?.platform || navigator.platform || navigator.userAgent || "").toLowerCase();
  if (ua.includes("win")) return "windows";
  if (ua.includes("linux") && !ua.includes("android")) return "linux";
  return "macos";
}

let currentOS = detectOS();
let releaseState = {
  tag: "v2.1.2",
  releasesUrl: "https://github.com/ContextKey/ContextKey/releases/latest",
  macosDmg: "https://github.com/ContextKey/ContextKey/releases/download/v2.1.2/ContextKey-2.1.2.dmg",
  winExe: "https://github.com/ContextKey/ContextKey/releases/download/v2.1.2/ContextKey_2.1.2_x64-setup.exe",
  winMsi: "https://github.com/ContextKey/ContextKey/releases/download/v2.1.2/ContextKey_2.1.2_x64_en-US.msi",
  linuxAppImage: "https://github.com/ContextKey/ContextKey/releases/download/v2.1.2/ContextKey_2.1.2_amd64.AppImage",
  linuxDeb: "https://github.com/ContextKey/ContextKey/releases/download/v2.1.2/ContextKey_2.1.2_amd64.deb"
};

function renderInstallOS() {
  const brewRow = document.getElementById("brewRow");
  const primary = document.getElementById("primaryDownloadBtn");
  const secondary = document.getElementById("secondaryDownloadBtn");
  const hint = document.getElementById("installHint");
  const allLink = document.getElementById("allReleasesLink");
  if (!primary || !hint) return;

  document.querySelectorAll(".os-tab").forEach((b) => {
    b.classList.toggle("active", b.dataset.os === currentOS);
  });

  if (currentOS === "windows") {
    if (brewRow) brewRow.hidden = true;
    primary.href = releaseState.winExe;
    primary.textContent = lang === "ru" ? "Скачать для Windows (.exe)" : "Download for Windows (.exe)";
    if (secondary) {
      secondary.hidden = false;
      secondary.href = releaseState.winMsi;
      secondary.textContent = lang === "ru" ? "Установщик .msi" : ".msi installer";
    }
    hint.innerHTML = lang === "ru"
      ? "Windows 10/11 (x64) · Обычный установщик с автообновлением. При окне SmartScreen: <code>Подробнее → Выполнить в любом случае</code>."
      : "Windows 10/11 (x64) · Standard installer with auto-updates. On SmartScreen: <code>More info → Run anyway</code>.";
  } else if (currentOS === "linux") {
    if (brewRow) brewRow.hidden = true;
    primary.href = releaseState.linuxAppImage;
    primary.textContent = lang === "ru" ? "Скачать для Linux (.AppImage)" : "Download for Linux (.AppImage)";
    if (secondary) {
      secondary.hidden = false;
      secondary.href = releaseState.linuxDeb;
      secondary.textContent = lang === "ru" ? "Пакет .deb" : ".deb package";
    }
    hint.innerHTML = lang === "ru"
      ? "Запуск AppImage: <code>chmod +x ContextKey_*.AppImage && ./ContextKey_*.AppImage</code> (или <code>sudo apt install ./ContextKey_*.deb</code>)."
      : "Run AppImage: <code>chmod +x ContextKey_*.AppImage && ./ContextKey_*.AppImage</code> (or <code>sudo apt install ./ContextKey_*.deb</code>).";
  } else {
    if (brewRow) brewRow.hidden = false;
    primary.href = releaseState.macosDmg;
    primary.textContent = lang === "ru" ? "Скачать для macOS (.dmg)" : "Download for macOS (.dmg)";
    if (secondary) secondary.hidden = true;
    hint.innerHTML = lang === "ru"
      ? "Для установки из .dmg выполните один раз: <code>xattr -dr com.apple.quarantine /Applications/ContextKey.app</code>"
      : "After installing .dmg, run once: <code>xattr -dr com.apple.quarantine /Applications/ContextKey.app</code>";
  }

  if (allLink) {
    allLink.href = releaseState.releasesUrl;
    allLink.textContent = lang === "ru"
      ? `Все файлы релиза ${releaseState.tag} на GitHub →`
      : `All ${releaseState.tag} release files on GitHub →`;
  }
}

fetch("https://api.github.com/repos/ContextKey/ContextKey/releases/latest")
  .then((r) => (r.ok ? r.json() : null))
  .then((data) => {
    if (!data || !Array.isArray(data.assets)) return;
    const find = (re) => data.assets.find((a) => re.test(a.name))?.browser_download_url;
    releaseState = {
      tag: data.tag_name || releaseState.tag,
      releasesUrl: data.html_url || releaseState.releasesUrl,
      macosDmg: find(/\.dmg$/i) || releaseState.macosDmg,
      winExe: find(/-setup\.exe$/i) || find(/\.exe$/i) || releaseState.winExe,
      winMsi: find(/\.msi$/i) || releaseState.winMsi,
      linuxAppImage: find(/\.AppImage$/i) || releaseState.linuxAppImage,
      linuxDeb: find(/\.deb$/i) || releaseState.linuxDeb
    };
    renderInstallOS();
  })
  .catch(() => {});

document.querySelectorAll("[data-i18n]").forEach((el) => {
  ruCache[el.dataset.i18n] = el.innerHTML;
});

function setLang(next) {
  lang = next;
  localStorage.setItem("ck_lang", lang);
  document.documentElement.lang = lang;
  document.getElementById("langBtn").textContent = lang === "ru" ? "EN" : "RU";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    el.innerHTML = lang === "en" ? (en[k] || ruCache[k]) : ruCache[k];
  });
  setShot(currentShot);
  setPlan(currentPlan);
  renderInstallOS();
}

function setShot(key) {
  currentShot = key;
  const item = shots[key];
  const img = document.getElementById("shotImg");
  if (img.getAttribute("src") !== item.src) {
    img.style.opacity = "0.4";
    img.src = item.src;
    img.onload = () => { img.style.opacity = "1"; };
  }
  document.getElementById("shotCaption").textContent = item[lang];
  document.querySelectorAll(".sc-tab").forEach((b) => b.classList.toggle("active", b.dataset.shot === key));
}

function setPlan(plan) {
  currentPlan = plan;
  const p = plans[lang][plan];
  document.getElementById("proPrice").textContent = p.price;
  document.getElementById("proPeriod").textContent = p.period;
  document.querySelectorAll(".seg[data-plan]").forEach((b) => b.classList.toggle("active", b.dataset.plan === plan));
}

document.getElementById("langBtn").addEventListener("click", () => setLang(lang === "ru" ? "en" : "ru"));
document.querySelectorAll(".os-tab").forEach((b) => b.addEventListener("click", () => {
  currentOS = b.dataset.os;
  renderInstallOS();
}));
document.querySelectorAll(".sc-tab").forEach((b) => b.addEventListener("click", () => setShot(b.dataset.shot)));
document.querySelectorAll(".seg[data-plan]").forEach((b) => b.addEventListener("click", () => setPlan(b.dataset.plan)));

document.getElementById("copyBrew").addEventListener("click", async () => {
  await navigator.clipboard.writeText(document.getElementById("brewCmd").textContent);
  const t = document.getElementById("toast");
  t.textContent = lang === "ru" ? "Команда скопирована" : "Copied to clipboard";
  t.hidden = false;
  clearTimeout(window._tt);
  window._tt = setTimeout(() => { t.hidden = true; }, 2000);
});

// Cursor spotlight on panels
document.querySelectorAll(".spotlight").forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
  el.addEventListener("mouseleave", () => {
    el.style.setProperty("--mx", "-999px");
    el.style.setProperty("--my", "-999px");
  });
});

// Modal
const overlay = document.getElementById("modalOverlay");
document.querySelectorAll("[data-modal]").forEach((b) => {
  b.addEventListener("click", () => {
    const item = legal[lang][b.dataset.modal];
    document.getElementById("modalTitle").textContent = item.title;
    document.getElementById("modalBody").innerHTML = item.html;
    overlay.hidden = false;
  });
});
document.getElementById("modalClose").addEventListener("click", () => { overlay.hidden = true; });
overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.hidden = true; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") overlay.hidden = true; });

// Reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Interactive token & vault simulator
const simModes = {
  without: {
    label: "Обычный чат без ContextKey",
    tokens: "~14 200 tokens",
    bad: true,
    code: `1. Scans README.md, package.json, Cargo.toml, project.yml (~6 400 tok)\n2. Lists directory tree & reads unrelated files (~5 900 tok)\n3. Still has NO idea about open tasks, blockers, or handoffs (~1 900 tok)\n4. Repeats the entire scan on every single new chat window`
  },
  context: {
    label: 'project_context("ContextKey", maxChars: 1500)',
    tokens: "~340 tokens (−97%)",
    bad: false,
    code: `# Project: ContextKey\nWriteLang: en\nRepo:  ~/Проекты/ContextKey\nStack: Swift 5.10, SwiftUI, Rust/Tauri, MCP stdio\nBuild: xcodegen generate && xcodebuild build\nTest:  Scripts/verify_cli.py (74/74)\nTasks: [inProgress] v1.3 Token Profiler (2/4)\nRules: Use task_comment_add; never store raw secrets`
  },
  vault: {
    label: 'secret_exec("curl -H Authorization: Bearer $OPENAI_API_KEY ...")',
    tokens: "0 leaked keys",
    bad: false,
    code: `> Vault decrypts OPENAI_API_KEY (sk-••••9f2a) in memory only\n> Injects env var directly into child process\n> stdout/stderr scrubbed before returning to LLM:\n\nHTTP/1.1 200 OK\nAuthorization: Bearer [REDACTED]`
  }
};

document.querySelectorAll("#simTabs [data-sim]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = simModes[btn.dataset.sim];
    if (!mode) return;
    document.querySelectorAll("#simTabs [data-sim]").forEach((b) => b.classList.toggle("active", b === btn));
    const lbl = document.getElementById("simLabel");
    const tok = document.getElementById("simTokens");
    const code = document.getElementById("simCode");
    if (lbl) lbl.textContent = mode.label;
    if (tok) {
      tok.textContent = mode.tokens;
      tok.className = mode.bad ? "num-bad" : "num-good";
    }
    if (code) code.textContent = mode.code;
  });
});

// Client setup guide tabs
const clientGuides = {
  cursor: {
    path: "~/.cursor/mcp.json",
    code: `{\n  "mcpServers": {\n    "contextkey": {\n      "command": "/Applications/ContextKey.app/Contents/Resources/contextkey-mcp",\n      "args": ["--connection", "YOUR_PROFILE_UUID"]\n    }\n  }\n}`
  },
  claude: {
    path: "~/.claude.json",
    code: `{\n  "mcpServers": {\n    "contextkey": {\n      "command": "/Applications/ContextKey.app/Contents/Resources/contextkey-mcp",\n      "args": ["--connection", "YOUR_PROFILE_UUID"]\n    }\n  }\n}`
  },
  antigravity: {
    path: "~/.gemini/config/mcp_config.json",
    code: `{\n  "mcpServers": {\n    "contextkey": {\n      "command": "/Applications/ContextKey.app/Contents/Resources/contextkey-mcp",\n      "args": ["--connection", "YOUR_PROFILE_UUID"]\n    }\n  }\n}`
  },
  codex: {
    path: "~/.codex/config.toml",
    code: `[mcp_servers.contextkey]\ncommand = "/Applications/ContextKey.app/Contents/Resources/contextkey-mcp"\nargs = ["--connection", "YOUR_PROFILE_UUID"]`
  },
  vscode: {
    path: ".vscode/mcp.json",
    code: `{\n  "servers": {\n    "contextkey": {\n      "type": "stdio",\n      "command": "/Applications/ContextKey.app/Contents/Resources/contextkey-mcp",\n      "args": ["--connection", "YOUR_PROFILE_UUID"]\n    }\n  }\n}`
  },
  windsurf: {
    path: "~/.codeium/windsurf/mcp_config.json",
    code: `{\n  "mcpServers": {\n    "contextkey": {\n      "command": "/Applications/ContextKey.app/Contents/Resources/contextkey-mcp",\n      "args": ["--connection", "YOUR_PROFILE_UUID"]\n    }\n  }\n}`
  }
};

document.querySelectorAll("#guideTabs [data-guide]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const g = clientGuides[btn.dataset.guide];
    if (!g) return;
    document.querySelectorAll("#guideTabs [data-guide]").forEach((b) => b.classList.toggle("active", b === btn));
    const pathEl = document.getElementById("guidePath");
    const codeEl = document.getElementById("guideSnippet");
    if (pathEl) pathEl.innerHTML = `${lang === "ru" ? "Файл" : "File"}: <code>${g.path}</code>`;
    const binPath = currentOS === "windows"
      ? "%LOCALAPPDATA%\\\\ContextKey\\\\contextkey-mcp.exe"
      : currentOS === "linux"
        ? "~/.local/share/ContextKey/bin/contextkey-mcp"
        : "/Applications/ContextKey.app/Contents/Resources/contextkey-mcp";
    if (codeEl) codeEl.textContent = g.code.replaceAll("/Applications/ContextKey.app/Contents/Resources/contextkey-mcp", binPath);
  });
});

setLang(lang);
