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
    early: { price: "$0", period: "/ Early Access" },
    lifetime: { price: "$15", period: "/ единоразово (планируемая цена после EA)" }
  },
  en: {
    early: { price: "$0", period: "/ Early Access" },
    lifetime: { price: "$15", period: "/ one-time (planned post-EA)" }
  }
};

const i18n = {
  en: {
    "nav.app": "Interface",
    "nav.arch": "Architecture",
    "nav.vault": "Security",
    "nav.pricing": "Pricing",
    "nav.trust": "SHA-256",
    "nav.get": "Install",
    "hero.meta": "macOS 13+ · Windows 10/11 · 100% local, no cloud",
    "hero.h1": "Your AI agent remembers every project and uses your keys — without ever seeing them.",
    "hero.gatekeeper": "macOS Gatekeeper / Homebrew (unsigned Early Access)",
    "unsigned.t": "Why unsigned? (Closed-Source Indie Early Access)",
    "unsigned.d": "ContextKey is a closed-source, local-first indie app with no cloud and no telemetry (Proprietary EULA — not MIT/open-source). <code>github.com/ContextKey/ContextKey</code> hosts release binaries, <code>SHA256SUMS</code> checksums, and the issue tracker. During Early Access it is free, so Apple/Microsoft signing certificates will be funded from the first revenue. Before running, compare the SHA-256 checksum from the release notes with <code>shasum -a 256 ContextKey-4.4.0.dmg</code> and verify artifacts on VirusTotal. Note: <code>secret_exec</code> output scrubbing prevents <em>accidental</em> leaks into chat logs, not deliberate exfiltration by arbitrary shell commands.",
    "hero.lead": "Local secrets vault & cross-agent control plane. 100% local, no cloud: AES-GCM secrets with <code>[REDACTED]</code> output scrubbing, unified rules across 21+ MCP clients, and compact project handoffs in one local server.",
    "hero.copy": "Copy",
    "hero.earlyAccess": "Early Access — Free ($0)",
    "shot.overview": "Overview",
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
    "sim.without": "Regular chat (full repo scan)",
    "sim.context": "project_context (compact brief)",
    "sim.vault": "secret_exec ([REDACTED])",
    "vault.eyebrow": "SECRETS VAULT · AES-GCM 256",
    "vault.h2": "Agents use your keys without seeing them",
    "vault.p": "A regular MCP server would print tokens straight into the LLM context. ContextKey decrypts keys only locally when writing <code>.env</code> or running a command.",
    "vt.1": "names and masked hints only (sk-••••9f2a)",
    "vt.2": "writes .env (0600) + .gitignore check",
    "vt.3": "runs command with env and replaces leaks with [REDACTED]",
    "svg.vault": "Vault (AES-GCM)",
    "svg.llm": "LLM Chat",
    "svg.zeroKeys": "✕ zero raw keys",
    "svg.shell": "Shell Process",
    "g1.t": "27 MCP tools",
    "g1.d": "Memory, suggestions, tasks, project passports and secrets. Single JSON store with atomic writes and POSIX <code>flock</code>.",
    "g2.t": "Seamless updates",
    "g2.d": "When the app updates, running <code>contextkey-mcp</code> hot-swaps itself via <code>execv</code> without breaking active chats.",
    "g3.t": "Agent rules",
    "g3.d": "1-click installs instructions into <code>GEMINI.md</code>, <code>CLAUDE.md</code>, <code>AGENTS.md</code> and <code>.cursor/rules</code>.",
    "g4.t": "Live MCP log &amp; diagnostics",
    "g4.d": "Inspect every tool call in real time, verify client permissions, and review task cycle metrics locally.",
    "guide.eyebrow": "MCP SETUP GUIDES",
    "guide.h2": "Connect any AI client in 10 seconds",
    "cl.eyebrow": "RELEASE · v4.4.0",
    "cl.history": "View changelog →",
    "cl.h2": "What's new in ContextKey 4.4",
    "cl.1.t": "Vault &amp; E2EE Hardening",
    "cl.1.d": "Atomic <code>0600</code> file permissions, PBKDF2-HMAC-SHA256 (600k iterations, 12+ char passwords) for E2EE sync v2, and stricter <code>secret_exec</code> / <code>secret_export_env</code> repo scoping.",
    "cl.2.t": "MCP v3 Parity &amp; Smarter Errors",
    "cl.2.d": "Fixed false-positive secret detection, Cursor <code>alwaysApply: true</code> frontmatter, unified <code>AGENTS.md</code> markers, and clear argument/permission errors across macOS &amp; Desktop.",
    "cl.3.t": "Safer Onboarding &amp; Native Polish",
    "cl.3.d": "Zero silent wizard failures, unified default permissions, native PIN modal &amp; confirmation dialogs on Desktop, and improved Touch ID + clipboard safety on macOS.",
    "cl.4.t": "Path protection &amp; Safe Mode",
    "cl.4.d": "<code>workingDirectory</code> never hijacks nested Git repositories, and Safe Mode restores fail-closed read-only access when no prior profile backup exists.",
    "price.eyebrow": "PRICING",
    "price.h2": "Early Access — Free while we polish v4.4+",
    "bill.early": "Early Access",
    "bill.lifetime": "Planned Lifetime",
    "price.forever": "forever",
    "price.freeDesc": "Complete local memory and task board for 1–2 agents.",
    "pf1": "Unlimited memory entries &amp; edit history",
    "pf2": "Kanban task board &amp; project passports",
    "pf3": "Up to 2 MCP client connections",
    "pf4": "Auto backups &amp; JSON / CSV export",
    "price.downloadFree": "Download Free",
    "price.eaPeriod": "/ Early Access",
    "price.proDesc": "Early Access is completely free — every Pro feature is unlocked with zero limits. The core version stays free forever.",
    "pp1": "Unlimited MCP client connections",
    "pp2": "Secrets Vault AES-GCM 256 (<code>secret_exec</code>, <code>.env</code>)",
    "pp3": "1-click client setup &amp; global agent rules",
    "pp4": "<code>AGENTS.md</code> sync &amp; AI project briefs",
    "pp5": "Task analytics &amp; Personalization",
    "pp6": "Offline Ed25519 key support (for future releases)",
    "price.buy": "Download Early Access Free",
    "foot.privacy": "Privacy",
    "foot.eula": "Terms / EULA"
  },
  ru: {
    "nav.app": "Интерфейс",
    "nav.arch": "Архитектура",
    "nav.vault": "Безопасность",
    "nav.pricing": "Тарифы",
    "nav.trust": "SHA-256",
    "nav.get": "Установить",
    "hero.meta": "macOS 13+ · Windows 10/11 · 100% локально, без облака",
    "hero.h1": "ИИ-агент помнит весь проект и пользуется ключами — но никогда их не видит.",
    "hero.gatekeeper": "macOS Gatekeeper / Homebrew (неподписанный Early Access)",
    "unsigned.t": "Почему без подписи? (Закрытый код, Early Access)",
    "unsigned.d": "ContextKey — локальное инди-приложение с закрытым кодом, без облака и телеметрии (проприетарная EULA, не MIT/open-source). В <code>github.com/ContextKey/ContextKey</code> лежат релизы, бинарники, <code>SHA256SUMS</code> и issue tracker. В Early Access оно бесплатно, а сертификаты подписи Apple/Microsoft появятся с первых доходов. Перед запуском сверьте SHA-256 из релиза: <code>shasum -a 256 ContextKey-4.4.0.dmg</code> и проверьте файлы на VirusTotal. Важно: маскирование <code>secret_exec</code> защищает от <em>случайной</em> утечки в вывод и чат LLM, но не от намеренной эксфильтрации произвольной командой.",
    "hero.lead": "Локальный сейф ключей и Control Plane для ИИ-агентов. 100% локально, без облака: AES-GCM сейф с маскированием <code>[REDACTED]</code>, единые правила для 21+ MCP-клиентов и компактные паспорта проектов.",
    "hero.copy": "Копировать",
    "hero.earlyAccess": "Early Access — бесплатно ($0)",
    "shot.overview": "Обзор",
    "shot.agent_rules": "Правила агентов",
    "shot.map": "Граф связей",
    "shot.tasks": "Канбан задач",
    "shot.projects": "Паспорта проектов",
    "shot.analytics": "Статистика",
    "shot.connections": "Живой лог MCP",
    "shot.vault": "Сейф ключей",
    "prov.eyebrow": "АВТОПОДКЛЮЧЕНИЕ В 1 КЛИК",
    "arch.eyebrow": "ПОЧЕМУ ЭТО БЫСТРЕЕ",
    "arch.h2": "Агент понимает проект за 1 вызов, а не за 20 файлов",
    "arch.p": "Вместо того чтобы каждый новый чат сканировал весь репозиторий, ContextKey отдаёт сжатый структурированный паспорт через <code>project_context</code>.",
    "sim.without": "Обычный чат (полный скан репо)",
    "sim.context": "project_context (краткий паспорт)",
    "sim.vault": "secret_exec ([REDACTED])",
    "vault.eyebrow": "СЕЙФ КЛЮЧЕЙ · AES-GCM 256",
    "vault.h2": "Агенты используют ключи, но не видят их",
    "vault.p": "Обычный MCP-сервер отдал бы токен в текст ответа — и он сразу улетел бы в историю LLM. ContextKey работает иначе: секреты расшифровываются только локально в момент записи <code>.env</code> или запуска команды.",
    "vt.1": "только имена и маска sk-••••9f2a",
    "vt.2": "пишет в .env (0600) + проверка .gitignore",
    "vt.3": "запуск с env и заменой совпадений на [REDACTED]",
    "svg.vault": "Сейф (AES-GCM)",
    "svg.llm": "Чат с LLM",
    "svg.zeroKeys": "✕ 0 открытых ключей",
    "svg.shell": "Shell-процесс",
    "g1.t": "27 MCP-инструментов",
    "g1.d": "Память, предложения, задачи, паспорта проектов и ключи. Единый JSON-store с атомарной записью и POSIX-локом <code>flock</code>.",
    "g2.t": "Бесшовное обновление",
    "g2.d": "При обновлении приложения запущенный <code>contextkey-mcp</code> сам подменяет образ в памяти через <code>execv</code> без обрыва чата.",
    "g3.t": "Правила для агентов",
    "g3.d": "В 1 клик прописывает инструкции в <code>GEMINI.md</code>, <code>CLAUDE.md</code>, <code>AGENTS.md</code> и <code>.cursor/rules</code>, чтобы агенты сами вели задачи.",
    "g4.t": "Живой лог MCP и диагностика",
    "g4.d": "Просматривайте каждый вызов инструмента в реальном времени, проверяйте права клиентов и метрики задач локально.",
    "guide.eyebrow": "ИНСТРУКЦИИ MCP",
    "guide.h2": "Подключение любого ИИ-клиента за 10 секунд",
    "cl.eyebrow": "РЕЛИЗ · v4.4.0",
    "cl.history": "Посмотреть историю изменений →",
    "cl.h2": "Что нового в ContextKey 4.4",
    "cl.1.t": "Усиление Сейфа и E2EE",
    "cl.1.d": "Атомарные права <code>0600</code>, PBKDF2-HMAC-SHA256 (600 000 итераций, пароль от 12 символов) для E2EE sync v2 и жёсткая привязка <code>secret_exec</code> / <code>secret_export_env</code> к проекту.",
    "cl.2.t": "Паритет MCP v3 и понятные ошибки",
    "cl.2.d": "Убраны ложные срабатывания детектора секретов, починен <code>alwaysApply: true</code> для Cursor, единый маркер <code>AGENTS.md</code> и внятные ошибки параметров/прав.",
    "cl.3.t": "Безопасный онбординг и нативность",
    "cl.3.d": "Никаких тихих ошибок в мастере, единые права по умолчанию, модалка PIN и диалоги подтверждения на Desktop, улучшенный Touch ID и безопасный буфер обмена на macOS.",
    "cl.4.t": "Защита путей и Safe Mode",
    "cl.4.d": "<code>workingDirectory</code> не перехватывает вложенные Git-репозитории, а Safe Mode восстанавливает только read-only при отсутствии бэкапа прав.",
    "price.eyebrow": "ТАРИФЫ",
    "price.h2": "Early Access — бесплатно в v4.4+",
    "bill.early": "Early Access",
    "bill.lifetime": "Планируемый Lifetime",
    "price.forever": "навсегда",
    "price.freeDesc": "Полная локальная база и задачи для работы с 1–2 агентами.",
    "pf1": "Безлимит записей памяти и история версий",
    "pf2": "Канбан-доска задач и паспорта проектов",
    "pf3": "До 2 подключений MCP-клиентов",
    "pf4": "Автобэкапы и экспорт JSON / CSV",
    "price.downloadFree": "Скачать бесплатно",
    "price.eaPeriod": "/ Early Access",
    "price.proDesc": "Сейчас открыт бесплатный Early Access — все функции Pro доступны без ограничений. Базовая версия останется бесплатной навсегда.",
    "pp1": "Безлимитные подключения MCP-клиентов",
    "pp2": "Сейф ключей AES-GCM 256 (<code>secret_exec</code>, <code>.env</code>)",
    "pp3": "Автонастройка клиентов и правил агентов в 1 клик",
    "pp4": "Импорт/экспорт <code>AGENTS.md</code> и Бриф для ИИ",
    "pp5": "Аналитика задач и Персонализация",
    "pp6": "Офлайн-ключ Ed25519 (сохранён для будущих релизов)",
    "price.buy": "Скачать Early Access бесплатно",
    "foot.privacy": "Приватность",
    "foot.eula": "Оферта / EULA"
  }
};

const legal = {
  ru: {
    privacy: {
      title: "Политика приватности",
      html: `<p>ContextKey работает полностью локально (<strong>local-first</strong>).</p>
             <p>Приложение и <code>contextkey-mcp</code> не отправляют телеметрию или ваши данные на сервер. База и зашифрованные ключи (AES-GCM 256) хранятся с правами <code>0600</code> локально:</p>
             <ul><li>macOS: <code>~/Library/Application Support/ContextKey/</code></li><li>Windows: <code>%LOCALAPPDATA%\\ContextKey\\</code></li><li>Linux: <code>~/.local/share/ContextKey/</code></li></ul>`
    },
    eula: {
      title: "Лицензионное соглашение (EULA)",
      html: `<p>Copyright © 2026 Osman Nuri Muspaev. All rights reserved. Проприетарное ПО (не MIT).</p>
             <p>1. Вы получаете персональную неисключительную лицензию на использование ContextKey на своих устройствах (macOS, Windows, Linux).</p>
             <p>2. Возврат средств возможен в течение 14 дней с момента покупки по обращению в поддержку (ключ при этом отзывается).</p>
             <p>3. Данные и бэкапы принадлежат только вам.</p>`
    }
  },
  en: {
    privacy: {
      title: "Privacy Policy",
      html: `<p>ContextKey is <strong>100% local-first</strong>.</p>
             <p>No telemetry or cloud tracking. Your data and AES-GCM encrypted secrets live locally (mode <code>0600</code> on Unix):</p>
             <ul><li>macOS: <code>~/Library/Application Support/ContextKey/</code></li><li>Windows: <code>%LOCALAPPDATA%\\ContextKey\\</code></li><li>Linux: <code>~/.local/share/ContextKey/</code></li></ul>`
    },
    eula: {
      title: "Terms / EULA",
      html: `<p>Copyright © 2026 Osman Nuri Muspaev. All rights reserved. Proprietary software (not MIT).</p>
             <p>1. Personal, non-exclusive license to run ContextKey on devices you own or control (macOS, Windows, and Linux).</p>
             <p>2. Refunds are available within 14 days of purchase.</p>
             <p>3. Your data and backups remain yours.</p>`
    }
  }
};

let lang = localStorage.getItem("ck_lang") || "en";
let currentShot = "overview";
let currentPlan = "early";
let currentSim = "without";
let currentGuide = "cursor";

function detectOS() {
  const ua = (navigator.userAgentData?.platform || navigator.platform || navigator.userAgent || "").toLowerCase();
  if (ua.includes("win")) return "windows";
  if (ua.includes("linux") && !ua.includes("android")) return "linux";
  return "macos";
}

let currentOS = detectOS();
let releaseState = {
  tag: "v4.4.0",
  releasesUrl: "https://github.com/ContextKey/ContextKey/releases/latest",
  macosDmg: "https://github.com/ContextKey/ContextKey/releases/download/v4.4.0/ContextKey-4.4.0.dmg",
  winExe: "https://github.com/ContextKey/ContextKey/releases/download/v4.4.0/ContextKey_4.4.0_x64-setup.exe",
  winMsi: "https://github.com/ContextKey/ContextKey/releases/download/v4.4.0/ContextKey_4.4.0_x64_en-US.msi",
  linuxAppImage: null,
  linuxDeb: null
};

function renderInstallOS() {
  const brewRow = document.getElementById("brewRow");
  const primary = document.getElementById("primaryDownloadBtn");
  const secondary = document.getElementById("secondaryDownloadBtn");
  const hint = document.getElementById("installHint");
  const allLink = document.getElementById("allReleasesLink");
  const linuxTab = document.getElementById("linuxOsTab");
  if (!primary || !hint) return;

  const hasLinux = Boolean(releaseState.linuxAppImage || releaseState.linuxDeb);
  if (linuxTab) linuxTab.hidden = !hasLinux;
  if (currentOS === "linux" && !hasLinux) currentOS = "macos";

  document.querySelectorAll(".os-tab").forEach((b) => {
    b.classList.toggle("active", b.dataset.os === currentOS);
  });

  const badge = document.getElementById("versionBadge");
  if (badge) badge.textContent = releaseState.tag.replace(/^v/, "");
  const available = currentOS === "windows" ? releaseState.winExe || releaseState.winMsi
    : currentOS === "linux" ? releaseState.linuxAppImage || releaseState.linuxDeb : releaseState.macosDmg;
  primary.hidden = !available;
  if (!available) {
    if (brewRow) brewRow.hidden = true;
    primary.removeAttribute("href");
    if (secondary) { secondary.hidden = true; secondary.removeAttribute("href"); }
    hint.textContent = lang === "ru" ? "В этом релизе нет сборки для выбранной системы." : "This release has no build for the selected platform.";
  } else if (currentOS === "windows") {
    if (brewRow) brewRow.hidden = true;
    primary.href = available;
    primary.textContent = !releaseState.winExe ? (lang === "ru" ? "Скачать пакет .msi" : "Download .msi package") : lang === "ru" ? "Скачать для Windows (.exe)" : "Download for Windows (.exe)";
    if (secondary) {
      secondary.hidden = !(releaseState.winExe && releaseState.winMsi);
      if (secondary.hidden) secondary.removeAttribute("href");
      else secondary.href = releaseState.winMsi;
      secondary.textContent = lang === "ru" ? "Установщик .msi" : ".msi installer";
    }
    hint.innerHTML = lang === "ru"
      ? "Windows 10/11 (x64) · Обычный установщик с автообновлением. При окне SmartScreen: <code>Подробнее → Выполнить в любом случае</code>."
      : "Windows 10/11 (x64) · Standard installer with auto-updates. On SmartScreen: <code>More info → Run anyway</code>.";
  } else if (currentOS === "linux") {
    if (brewRow) brewRow.hidden = true;
    primary.href = available;
    primary.textContent = !releaseState.linuxAppImage ? (lang === "ru" ? "Скачать пакет .deb" : "Download .deb package") : lang === "ru" ? "Скачать для Linux (.AppImage)" : "Download for Linux (.AppImage)";
    if (secondary) {
      secondary.hidden = !(releaseState.linuxAppImage && releaseState.linuxDeb);
      if (secondary.hidden) secondary.removeAttribute("href");
      else secondary.href = releaseState.linuxDeb;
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
      ? `Релиз ${releaseState.tag}, бинарники, SHA-256 и issue tracker на GitHub →`
      : `Releases (${releaseState.tag}), binaries, SHA-256 & issue tracker on GitHub →`;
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
      macosDmg: find(/\.dmg$/i) || null,
      winExe: find(/-setup\.exe$/i) || find(/\.exe$/i) || null,
      winMsi: find(/\.msi$/i) || null,
      linuxAppImage: find(/\.AppImage$/i) || null,
      linuxDeb: find(/\.deb$/i) || null
    };
    renderInstallOS();
  })
  .catch(() => {});

// Interactive token & vault simulator
const simModes = {
  without: {
    label: {
      en: "Regular chat without ContextKey",
      ru: "Обычный чат без ContextKey"
    },
    tokens: {
      en: "Multiple file reads",
      ru: "Много лишних чтений"
    },
    bad: true,
    code: {
      en: `1. Scans README.md, package.json, Cargo.toml, project.yml\n2. Lists directory tree & reads unrelated files\n3. Still has NO idea about open tasks, blockers, or handoffs\n4. Repeats the entire scan on every single new chat window`,
      ru: `1. Сканирует README.md, package.json, Cargo.toml, project.yml\n2. Читает дерево каталогов и лишние файлы\n3. Всё равно НЕ знает об открытых задачах и блокерах\n4. Повторяет сканирование в каждом новом окне чата`
    }
  },
  context: {
    label: {
      en: 'project_context("ContextKey", maxChars: 1400)',
      ru: 'project_context("ContextKey", maxChars: 1400)'
    },
    tokens: {
      en: "1 bounded MCP call",
      ru: "1 ограниченный вызов MCP"
    },
    bad: false,
    code: {
      en: `# Project: ContextKey\nWriteLang: en\nRepo:  ~/Projects/ContextKey\nStack: Swift 5.10, SwiftUI, Rust/Tauri, MCP stdio\nBuild: cargo test --workspace && npm run build\nTasks: [inProgress] v4.4.0 Security & MCP Parity\nRules: Use task_update on completion; never store raw secrets`,
      ru: `# Project: ContextKey\nWriteLang: ru\nRepo:  ~/Проекты/ContextKey\nStack: Swift 5.10, SwiftUI, Rust/Tauri, MCP stdio\nBuild: cargo test --workspace && npm run build\nTasks: [inProgress] v4.4.0 Security & MCP Parity\nRules: Обновляйте task_update при завершении; не храните секреты в памяти`
    }
  },
  vault: {
    label: {
      en: 'secret_exec("curl -H Authorization: Bearer $OPENAI_API_KEY ...")',
      ru: 'secret_exec("curl -H Authorization: Bearer $OPENAI_API_KEY ...")'
    },
    tokens: {
      en: "0 leaked keys",
      ru: "0 утечек ключей"
    },
    bad: false,
    code: {
      en: `> Vault decrypts OPENAI_API_KEY (sk-••••9f2a) in memory only\n> Injects env var directly into child process\n> stdout/stderr scrubbed before returning to LLM:\n\nHTTP/1.1 200 OK\nAuthorization: Bearer [REDACTED]`,
      ru: `> Сейф расшифровывает OPENAI_API_KEY (sk-••••9f2a) только в памяти\n> Передаёт env-переменную напрямую в дочерний процесс\n> stdout/stderr очищаются перед возвратом в LLM:\n\nHTTP/1.1 200 OK\nAuthorization: Bearer [REDACTED]`
    }
  }
};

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

function renderSim(key) {
  currentSim = key;
  const mode = simModes[key];
  if (!mode) return;
  document.querySelectorAll("#simTabs [data-sim]").forEach((b) => b.classList.toggle("active", b.dataset.sim === key));
  const lbl = document.getElementById("simLabel");
  const tok = document.getElementById("simTokens");
  const code = document.getElementById("simCode");
  if (lbl) lbl.textContent = mode.label[lang];
  if (tok) {
    tok.textContent = mode.tokens[lang];
    tok.className = mode.bad ? "num-bad" : "num-good";
  }
  if (code) code.textContent = mode.code[lang];
}

function renderGuide(key) {
  currentGuide = key;
  const g = clientGuides[key];
  if (!g) return;
  document.querySelectorAll("#guideTabs [data-guide]").forEach((b) => b.classList.toggle("active", b.dataset.guide === key));
  const pathEl = document.getElementById("guidePath");
  const codeEl = document.getElementById("guideSnippet");
  if (pathEl) pathEl.innerHTML = `${lang === "ru" ? "Файл" : "File"}: <code>${g.path}</code>`;
  const binPath = currentOS === "windows"
    ? "%LOCALAPPDATA%\\\\ContextKey\\\\contextkey-mcp.exe"
    : currentOS === "linux"
      ? "~/.local/share/ContextKey/bin/contextkey-mcp"
      : "/Applications/ContextKey.app/Contents/Resources/contextkey-mcp";
  if (codeEl) codeEl.textContent = g.code.replaceAll("/Applications/ContextKey.app/Contents/Resources/contextkey-mcp", binPath);
}

function setLang(next) {
  lang = next === "ru" ? "ru" : "en";
  localStorage.setItem("ck_lang", lang);
  document.documentElement.lang = lang;
  document.getElementById("langBtn").textContent = lang === "ru" ? "EN" : "RU";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    const val = i18n[lang][k] || i18n.en[k];
    if (val !== undefined) {
      if (el instanceof SVGElement) el.textContent = val;
      else el.innerHTML = val;
    }
  });
  setShot(currentShot);
  setPlan(currentPlan);
  renderInstallOS();
  renderSim(currentSim);
  renderGuide(currentGuide);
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
  currentPlan = plans[lang][plan] ? plan : "early";
  const p = plans[lang][currentPlan];
  document.getElementById("proPrice").textContent = p.price;
  document.getElementById("proPeriod").textContent = p.period;
  document.querySelectorAll(".seg[data-plan]").forEach((b) => b.classList.toggle("active", b.dataset.plan === currentPlan));
}

document.getElementById("langBtn").addEventListener("click", () => setLang(lang === "ru" ? "en" : "ru"));
document.querySelectorAll(".os-tab").forEach((b) => b.addEventListener("click", () => {
  currentOS = b.dataset.os;
  renderInstallOS();
  renderGuide(currentGuide);
}));
document.querySelectorAll(".sc-tab").forEach((b) => b.addEventListener("click", () => setShot(b.dataset.shot)));
document.querySelectorAll(".seg[data-plan]").forEach((b) => b.addEventListener("click", () => setPlan(b.dataset.plan)));
document.querySelectorAll("#simTabs [data-sim]").forEach((btn) => btn.addEventListener("click", () => renderSim(btn.dataset.sim)));
document.querySelectorAll("#guideTabs [data-guide]").forEach((btn) => btn.addEventListener("click", () => renderGuide(btn.dataset.guide)));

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

// Reveal (also unlock any section already above the viewport after anchor jumps)
const revealEls = Array.from(document.querySelectorAll(".reveal"));
const revealPassed = () => {
  const limit = window.innerHeight + 80;
  revealEls.forEach((el) => {
    if (el.getBoundingClientRect().top <= limit) el.classList.add("visible");
  });
};
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) e.target.classList.add("visible");
  });
  revealPassed();
}, { threshold: 0.05 });
revealEls.forEach((el) => io.observe(el));
window.addEventListener("hashchange", () => setTimeout(revealPassed, 50));
window.addEventListener("scroll", revealPassed, { passive: true });
revealPassed();

let changelogData = null;
function escHtml(s) {
  return String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}
function renderLatestChangelog() {
  if (!changelogData || !Array.isArray(changelogData.releases)) return;
  const target =
    changelogData.releases.find((r) => r.tag === changelogData.latestCompleteTag) ||
    changelogData.releases.find((r) => r.complete) ||
    changelogData.releases[0];
  if (!target) return;
  const eyebrow = document.getElementById("changelogEyebrow");
  const title = document.getElementById("changelogTitle");
  const grid = document.getElementById("changelogGrid");
  const ru = lang === "ru";
  if (eyebrow) eyebrow.textContent = `${ru ? "РЕЛИЗ" : "RELEASE"} · ${target.tag}`;
  if (title) {
    const tText = (target.title && (target.title[lang] || target.title.en)) || target.tag;
    title.textContent = ru ? `Что нового в ContextKey ${target.tag.replace(/^v/, "")} — ${tText}` : `What's new in ContextKey ${target.tag.replace(/^v/, "")}`;
  }
  if (grid && Array.isArray(target.items) && target.items.length > 0) {
    grid.innerHTML = target.items.slice(0, 4).map((it) => `
      <div class="hg-cell">
        <h3>${escHtml(it.t && (it.t[lang] || it.t.en))}</h3>
        <p>${escHtml(it.d && (it.d[lang] || it.d.en))}</p>
      </div>
    `).join("");
  }
}
const _origLangBtn = document.getElementById("langBtn");
if (_origLangBtn) _origLangBtn.addEventListener("click", () => setTimeout(renderLatestChangelog, 0));

setLang(lang);
fetch("changelog.json", { cache: "no-store" })
  .then((r) => r.json())
  .then((json) => { changelogData = json; renderLatestChangelog(); })
  .catch(() => {});
