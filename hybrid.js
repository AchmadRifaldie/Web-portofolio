const root = document.documentElement;
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const progressBar = document.querySelector(".scroll-progress");
const themeToggle = document.querySelector(".theme-toggle");
const dialog = document.querySelector("#project-dialog");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const projectCards = [...document.querySelectorAll(".project-card")];
const projectCarousel = document.querySelector("#project-carousel");
const projectGrid = document.querySelector("#project-grid");
const projectPrev = document.querySelector("#project-prev");
const projectNext = document.querySelector("#project-next");
const projectCounter = document.querySelector("#project-counter");
const systemTabs = [...document.querySelectorAll(".system-tab")];
const focusStatus = document.querySelector("#focus-status");

const projects = {
  satellite: {
    category: "#1 DETECT · AI & TELEMETRY",
    title: "Satellite Anomaly Copilot",
    description: "AI copilot combining ML anomaly detection with LLM-based root-cause diagnostics to flag satellite telemetry faults and recommend operator actions.",
    challenge: "Satellite telemetry streams generate continuous high-volume sensor data. Manually inspecting raw readings makes subtle anomalies easy to miss and slow to diagnose.",
    solution: "Combined NumPy telemetry simulation, rolling-window feature engineering in pandas, Isolation Forest anomaly detection, IBM Granite explanations via watsonx.ai, and an interactive Streamlit dashboard.",
    result: "Delivered an end-to-end prototype from raw telemetry ingestion to anomaly detection, root-cause explanation, and operator recommendations, evaluated with precision, recall, and F1 against simulated ground truth.",
    tags: ["Python", "scikit-learn", "Streamlit", "LLM"],
    repoUrl: "https://github.com/achmadrifaldi/satellite-anomaly-copilot"
  },
  fraud: {
    category: "#2 CLASSIFY · MACHINE LEARNING",
    title: "Credit Card Fraud Detection",
    description: "End-to-end credit card fraud detection pipeline for Kaggle Playground Series s6e11 focused on extreme class imbalance, leakage prevention, and gradient-boosted ensembles.",
    challenge: "The dataset exhibits severe class imbalance (98.33% legitimate transactions vs. 1.67% fraud), requiring models that capture rare fraudulent patterns without leaking validation fold statistics.",
    solution: "Implemented out-of-fold target encoding, composite risk features, 10-fold cross-validation, and rank averaging across 10 LightGBM and 10 XGBoost models.",
    result: "Achieved a best recorded public leaderboard ROC-AUC of 0.94785 (rank #584) using a shallow-trees ensemble.",
    tags: ["Python", "LightGBM", "XGBoost", "Kaggle"],
    repoUrl: "https://github.com/achmadrifaldi/kaggle-credit-card-fraud-s6e11"
  },
  scout: {
    category: "#3 CAMPUS · FOOTBALL DATA TOOL",
    title: "Scout Young Player",
    description: "Python CLI tool enabling scouts to discover emerging football talent from the FIFA 19 dataset with search, combined filtering, custom sorting, and player comparison.",
    challenge: "The raw FIFA 19 dataset contains 18,207 players, whereas youth scouting workflows require fast discovery, filtering, and side-by-side comparison of high-potential under-21 prospects.",
    solution: "Curated the dataset to 1,988 players aged ≤21 with potential ≥75, added row validation during CSV ingestion, and built search, multi-criteria filtering, manual Selection Sort, and comparison slots using the Python standard library.",
    result: "Completed as a final exam project loading 1,983 valid players (safely skipping 5 malformed rows), verified by 19 automated unit tests and an end-to-end CLI scouting workflow.",
    tags: ["Python", "CSV", "OOP", "Unit Test"],
    repoUrl: "https://github.com/achmadrifaldi/Scout-Young-Player"
  },
  codequest: {
    category: "#4 BUILD · WEB & EDUCATION",
    title: "CodeQuest",
    description: "Free Indonesian coding education platform built around a Learn → Practice → Build workflow, featuring in-browser code editors and offline local-first progress tracking.",
    challenge: "Beginner coding resources are often fragmented, account-gated, or dependent on constant internet access. The goal was a self-paced learning environment that works reliably across desktop and mobile browsers.",
    solution: "Built 61 courses and 427 lessons with in-browser Python, JavaScript, SQLite, HTML, and CSS runtimes, local progress persistence, exercise validation, guided projects, and full offline PWA support.",
    result: "Shipped 61 courses, 427 lessons, 5 interactive code runtimes, and offline PWA capabilities in a zero-account, ad-free, backend-free web application.",
    tags: ["JavaScript", "PWA", "Local-first", "Education"],
    liveUrl: "https://achmadrifaldi.github.io/codequest/",
    repoUrl: "https://github.com/achmadrifaldi/codequest"
  }
};

const focusMessages = {
  ai: "Building local-first AI tools, ML pipelines, and practical web applications.",
  ml: "Designing reproducible ML pipelines with rigorous cross-validation and feature engineering.",
  agents: "Developing LLM applications, RAG pipelines, and tool-using agentic workflows."
};

const themeDesigns = {
  hermes: {
    label: "Hermes",
    icon: "◈",
    metaColor: "#0a0d24",
    description: "Dark navy + cobalt blueprint editorial (default)",
    matrixHead: "rgba(225, 230, 255, 0.95)",
    matrixTail: [99, 119, 255]
  },
  paper: {
    label: "Paper",
    icon: "☼",
    metaColor: "#f0efe8",
    description: "Warm Swiss paper light editorial",
    matrixHead: "rgba(225, 230, 255, 0.95)",
    matrixTail: [99, 119, 255]
  },
  matrix: {
    label: "Matrix",
    icon: "⌘",
    metaColor: "#040a06",
    description: "CRT phosphor green hacker terminal + scanlines",
    matrixHead: "rgba(215, 255, 228, 0.96)",
    matrixTail: [0, 255, 102]
  },
  sunset: {
    label: "Sunset",
    icon: "✦",
    metaColor: "#13091f",
    description: "Synthwave neon magenta-amber + rounded UI",
    matrixHead: "rgba(255, 235, 200, 0.96)",
    matrixTail: [255, 46, 136]
  },
  brutalist: {
    label: "Brutalist",
    icon: "■",
    metaColor: "#f6f4eb",
    description: "Neo-brutalist acid print + bold black borders",
    matrixHead: "rgba(255, 230, 0, 0.96)",
    matrixTail: [255, 77, 0]
  },
  glass: {
    label: "Glass",
    icon: "◇",
    metaColor: "#0b1120",
    description: "Glassmorphism frosted panels + luminous aurora mesh",
    matrixHead: "rgba(224, 242, 254, 0.95)",
    matrixTail: [56, 189, 248]
  },
  win95: {
    label: "Win95",
    icon: "⊞",
    metaColor: "#008080",
    description: "Retro Windows 95 teal desktop + 3D beveled chrome",
    matrixHead: "rgba(255, 255, 255, 0.95)",
    matrixTail: [0, 255, 0]
  },
  mono: {
    label: "Mono",
    icon: "◐",
    metaColor: "#fafafa",
    description: "Minimalist monochrome black & white editorial",
    matrixHead: "rgba(255, 255, 255, 0.95)",
    matrixTail: [175, 175, 175]
  }
};

const themeOrder = Object.keys(themeDesigns);
const themeAliases = {
  dark: "hermes",
  default: "hermes",
  cobalt: "hermes",
  light: "paper",
  swiss: "paper",
  clean: "paper",
  hacker: "matrix",
  crt: "matrix",
  green: "matrix",
  synthwave: "sunset",
  neon: "sunset",
  vapor: "sunset",
  cyber: "sunset",
  brutal: "brutalist",
  acid: "brutalist",
  print: "brutalist",
  glassmorphism: "glass",
  frosted: "glass",
  aurora: "glass",
  windows95: "win95",
  w95: "win95",
  retro: "win95",
  classic: "win95",
  monochrome: "mono",
  minimal: "mono",
  minimalist: "mono",
  bw: "mono"
};

const themeChips = [...document.querySelectorAll("[data-theme-pick]")];
const heroThemeMeta = document.querySelector("#hero-theme-meta");
const terminalThemeBadge = document.querySelector("#terminal-theme-badge");
const terminalStatusMode = document.querySelector("#terminal-status-mode");

function resolveThemeName(rawName) {
  if (!rawName) return null;
  const normalized = rawName.trim().toLowerCase();
  const mapped = themeAliases[normalized] || normalized;
  return themeDesigns[mapped] ? mapped : null;
}

function getCurrentTheme() {
  return resolveThemeName(root.dataset.theme) || "hermes";
}

function applyTheme(themeKey, persist = true) {
  const resolved = resolveThemeName(themeKey) || "hermes";
  const config = themeDesigns[resolved];
  root.dataset.theme = resolved;

  if (persist) {
    try {
      localStorage.setItem("portfolio-hybrid-theme", resolved);
    } catch {}
  }

  themeToggle.querySelector(".theme-label").textContent = config.label;
  themeToggle.querySelector(".theme-icon").textContent = config.icon;
  themeToggle.setAttribute("aria-label", `Active theme: ${config.label}. Click to switch theme.`);
  document.querySelector('meta[name="theme-color"]').content = config.metaColor;

  if (heroThemeMeta) heroThemeMeta.textContent = `THEME: ${resolved.toUpperCase()}`;
  if (terminalThemeBadge) terminalThemeBadge.textContent = `active: ${resolved}`;
  if (terminalStatusMode) terminalStatusMode.textContent = `THEME: ${resolved.toUpperCase()}`;

  themeChips.forEach((chip) => {
    const active = chip.dataset.themePick === resolved;
    chip.classList.toggle("active", active);
    chip.setAttribute("aria-pressed", String(active));
  });

  if (typeof drawMatrix === "function" && typeof reducedMotion !== "undefined" && reducedMotion.matches) {
    drawMatrix(performance.now(), true);
  }

  return resolved;
}

function cycleTheme(step = 1) {
  const current = getCurrentTheme();
  const nextIndex = (themeOrder.indexOf(current) + step + themeOrder.length) % themeOrder.length;
  return applyTheme(themeOrder[nextIndex]);
}

themeToggle.addEventListener("click", () => {
  cycleTheme(1);
});

applyTheme(getCurrentTheme(), false);

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  siteNav.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
}

menuToggle.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuToggle.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) setMenu(false);
});

function updateScrollState() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  progressBar.style.transform = `scaleX(${Math.min(progress, 1)})`;

  const sectionLinks = navLinks.filter((link) => link.getAttribute("href").startsWith("#"));
  let current = "beranda";
  sectionLinks.forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (section && section.getBoundingClientRect().top <= 150) current = section.id;
  });

  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
    current = sectionLinks.at(-1).getAttribute("href").slice(1);
  }

  navLinks.forEach((link) => {
    const active = link.getAttribute("href") === `#${current}`;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

let scrollTicking = false;
window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(() => {
      updateScrollState();
      scrollTicking = false;
    });
    scrollTicking = true;
  }
}, { passive: true });

updateScrollState();

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: "0px 0px -24px" });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

function getVisibleProjects() {
  return projectCards.filter((card) => !card.hidden);
}

function getVisibleProjectLimit() {
  if (window.matchMedia("(max-width: 760px)").matches) return 1;
  if (window.matchMedia("(max-width: 980px)").matches) return 2;
  return 3;
}

function updateProjectNavigation() {
  const visibleProjects = getVisibleProjects();
  const maxScroll = Math.max(0, projectCarousel.scrollWidth - projectCarousel.clientWidth);
  const atStart = projectCarousel.scrollLeft <= 2;
  const atEnd = maxScroll - projectCarousel.scrollLeft <= 2;
  const canMove = maxScroll > 2;

  projectPrev.disabled = !canMove || atStart;
  projectNext.disabled = !canMove || atEnd;

  if (!visibleProjects.length) {
    projectCounter.textContent = "00 / 00";
    return;
  }

  const carouselLeft = projectCarousel.getBoundingClientRect().left;
  const firstVisibleIndex = visibleProjects.findIndex((card) => card.getBoundingClientRect().right > carouselLeft + 2);
  const startIndex = Math.max(0, firstVisibleIndex);
  const columns = Number(projectGrid.dataset.columns) || 1;
  const endIndex = Math.min(startIndex + columns, visibleProjects.length);
  const format = (value) => String(value).padStart(2, "0");

  projectCounter.textContent = `${format(startIndex + 1)} — ${format(endIndex)} / ${format(visibleProjects.length)}`;
}

function updateProjectCarousel(reset = false) {
  const visibleProjects = getVisibleProjects();
  const columns = getVisibleProjectLimit();
  const gap = Number.parseFloat(window.getComputedStyle(projectGrid).columnGap) || 0;
  const width = projectCarousel.clientWidth;

  projectGrid.dataset.columns = String(columns);
  if (width > 0) {
    const columnWidth = (width - gap * (columns - 1)) / columns;
    projectGrid.style.setProperty("--project-column-width", `${columnWidth}px`);
  }
  if (reset) projectCarousel.scrollLeft = 0;
  updateProjectNavigation();
}

function moveProjectCarousel(direction) {
  const visibleProjects = getVisibleProjects();
  const columns = Number(projectGrid.dataset.columns) || 1;
  const gap = Number.parseFloat(window.getComputedStyle(projectGrid).columnGap) || 0;
  const cardWidth = visibleProjects[0]?.getBoundingClientRect().width || projectCarousel.clientWidth;
  const step = (cardWidth + gap) * Math.min(columns, visibleProjects.length);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  projectCarousel.scrollBy({ left: direction * step, behavior: reducedMotion ? "auto" : "smooth" });
}

projectPrev.addEventListener("click", () => moveProjectCarousel(-1));
projectNext.addEventListener("click", () => moveProjectCarousel(1));
projectCarousel.addEventListener("scroll", updateProjectNavigation, { passive: true });
projectCarousel.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  moveProjectCarousel(event.key === "ArrowLeft" ? -1 : 1);
});
window.addEventListener("resize", () => updateProjectCarousel());
updateProjectCarousel();

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    projectCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
    updateProjectCarousel(true);
  });
});

systemTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    systemTabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    focusStatus.innerHTML = `<span class="status-dot" aria-hidden="true"></span> ${focusMessages[tab.dataset.focus]}`;
  });
});

function openProject(projectKey) {
  const project = projects[projectKey];
  if (!project) return;

  document.querySelector("#dialog-category").textContent = project.category;
  document.querySelector("#dialog-title").textContent = project.title;
  document.querySelector("#dialog-description").textContent = project.description;
  document.querySelector("#dialog-challenge").textContent = project.challenge;
  document.querySelector("#dialog-solution").textContent = project.solution;
  document.querySelector("#dialog-result").textContent = project.result;

  const tagList = document.querySelector("#dialog-tags");
  tagList.replaceChildren(...project.tags.map((tag) => {
    const item = document.createElement("li");
    item.textContent = tag;
    return item;
  }));

  const actions = document.querySelector("#dialog-actions");
  const links = [
    project.liveUrl && { label: "Live demo", url: project.liveUrl },
    { label: "Source code", url: project.repoUrl }
  ].filter(Boolean);

  actions.replaceChildren(...links.map(({ label, url }) => {
    const link = document.createElement("a");
    link.className = "dialog-action";
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `${label} ↗`;
    return link;
  }));

  dialog.showModal();
  document.body.style.overflow = "hidden";
}

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => openProject(button.dataset.project));
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
document.querySelector(".dialog-close-bottom").addEventListener("click", () => dialog.close());

dialog.addEventListener("close", () => {
  document.body.style.overflow = "";
});

dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) dialog.close();
});

const typedText = document.querySelector(".typed-text");
const phrases = [
  "Build to solve real problems, evaluate rigorously, and ship cleanly.",
  "Data. Models. Shipping — from notebook experiments to working tools.",
  "Learning by building practical ML pipelines and AI workflows."
];

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typedText.textContent = phrases[0];
} else {
  let phraseIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typeNext() {
    const phrase = phrases[phraseIndex];
    characterIndex += deleting ? -1 : 1;
    typedText.textContent = phrase.slice(0, characterIndex);

    let delay = deleting ? 28 : 58;
    if (!deleting && characterIndex === phrase.length) {
      deleting = true;
      delay = 1500;
    } else if (deleting && characterIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 350;
    }

    window.setTimeout(typeNext, delay);
  }

  typeNext();
}

const terminalOutput = document.querySelector("#terminal-output");
const terminalForm = document.querySelector("#terminal-form");
const commandInput = document.querySelector("#command-input");
const terminalQuickActions = [...document.querySelectorAll(".terminal-quick-actions [data-command]")];
const commandHistory = [];

const themeTerminalOutput = document.querySelector("#theme-terminal-output");
const themeTerminalForm = document.querySelector("#theme-terminal-form");
const themeCommandInput = document.querySelector("#theme-command-input");
const themeHistory = [];

const fortunes = [
  "Build small. Learn fast. Ship honestly.",
  "The best debugging tool is a short walk and a fresh hypothesis.",
  "A useful side project beats a perfect plan that never starts.",
  "Read the error. Change one thing. Test again.",
  "Document the why, not just the what.",
  "Ship the smallest version that teaches you something.",
  "Curiosity is a feature. Keep it enabled."
];
let historyIndex = 0;
let themeHistoryIndex = 0;

function printLineTo(container, text, className = "") {
  const line = document.createElement("div");
  line.className = `output-line ${className}`.trim();
  line.textContent = text;
  container.appendChild(line);
  container.scrollTop = container.scrollHeight;
}

function printLine(text, className = "") {
  printLineTo(terminalOutput, text, className);
}

function printThemeLine(text, className = "") {
  printLineTo(themeTerminalOutput, text, className);
}

const heroTerminalCommands = [
  "help",
  "whoami",
  "skills",
  "projects",
  "satellite",
  "fraud",
  "scout",
  "codequest",
  "resume",
  "github",
  "contact",
  "fortune",
  "date",
  "themes",
  "clear"
];

const themeTerminalCommands = [
  ...themeOrder,
  "list",
  "next",
  "prev",
  "random",
  "help",
  "clear"
];

function printThemesList(targetPrinter = printThemeLine) {
  const active = getCurrentTheme();
  const rows = themeOrder.map((key) => {
    const marker = key === active ? "*" : " ";
    const padded = key.padEnd(10, " ");
    return `  ${marker} ${padded} -> ${themeDesigns[key].description}`;
  });
  targetPrinter(`available web designs (08):\n${rows.join("\n")}\n\nusage: <name> | next | prev | random | list | clear`);
}

function runThemeCommand(rawCommand) {
  const command = rawCommand.trim();
  if (!command) return;

  printThemeLine(`$ ${command}`, "output-command");
  themeHistory.push(command);
  themeHistoryIndex = themeHistory.length;

  const parts = command.toLowerCase().split(/\s+/);
  const arg = (parts[0] === "theme" || parts[0] === "design") ? (parts[1] || "list") : parts[0];

  if (arg === "help") {
    printThemeLine("theme switcher commands:\n  <name>   -> apply design (hermes, paper, matrix, sunset, brutalist, glass, win95, mono)\n  list     -> show all 8 web designs\n  next     -> next theme\n  prev     -> previous theme\n  random   -> random theme\n  clear    -> clear log");
    return;
  }

  if (arg === "list" || arg === "ls" || arg === "themes") {
    printThemesList(printThemeLine);
    return;
  }

  if (arg === "clear") {
    themeTerminalOutput.replaceChildren();
    return;
  }

  if (arg === "next") {
    const next = cycleTheme(1);
    printThemeLine(`[ theme switched -> ${next} | ${themeDesigns[next].description} ]`, "output-green");
    return;
  }

  if (arg === "prev") {
    const prev = cycleTheme(-1);
    printThemeLine(`[ theme switched -> ${prev} | ${themeDesigns[prev].description} ]`, "output-green");
    return;
  }

  if (arg === "random") {
    const current = getCurrentTheme();
    const candidates = themeOrder.filter((key) => key !== current);
    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    applyTheme(picked);
    printThemeLine(`[ random theme applied -> ${picked} | ${themeDesigns[picked].description} ]`, "output-green");
    return;
  }

  const resolved = resolveThemeName(arg);
  if (!resolved) {
    printThemeLine(`unknown theme: '${command}'\nThis terminal is dedicated to themes. Type 'list' or choose: ${themeOrder.join(", ")}.`, "output-error");
    return;
  }

  applyTheme(resolved);
  printThemeLine(`[ theme switched -> ${resolved} | ${themeDesigns[resolved].description} ]`, "output-green");
}

function runCommand(rawCommand) {
  const command = rawCommand.trim();
  if (!command) return;

  printLine(`$ ${command}`, "output-command");
  commandHistory.push(command);
  historyIndex = commandHistory.length;

  switch (command.toLowerCase()) {
    case "help":
      printLine("available commands:\n  whoami     -> about me\n  skills     -> core toolkit\n  projects   -> selected work (01-04)\n  satellite  -> open Satellite Anomaly Copilot case study\n  fraud      -> open Credit Card Fraud Detection case study\n  scout      -> open Scout Young Player case study\n  codequest  -> open CodeQuest case study\n  resume     -> resume & LinkedIn info\n  github     -> open GitHub profile\n  contact    -> how to reach me\n  fortune    -> random engineering note\n  date       -> current date\n  themes     -> jump to Theme Terminal\n  clear      -> clear terminal");
      break;
    case "themes":
    case "theme":
      document.querySelector("#terminal")?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      });
      printLine("[ jumping to ./themes terminal ]", "output-green");
      break;
    case "whoami":
      printLine("Achmad Rifaldi — Artificial Intelligence undergraduate\nUniversitas Cakrawala · AI · ML · Data Science\nBuilding machine learning models, LLM/agentic workflows, and data-driven software.");
      break;
    case "skills":
      printLine("AI / ML ....... [python] [scikit-learn] [lightgbm] [xgboost]\nDATA / SQL .... [pandas] [numpy] [sql] [matplotlib] [seaborn]\nAI TOOLING .... [llm] [rag] [ollama] [langchain]\nENGINEERING ... [python-oop] [unit-test] [javascript] [pwa]\nMLOPS ......... [docker] [git] [github-actions]");
      break;
    case "projects":
      printLine("01_satellite ......... satellite telemetry anomaly copilot (AI)\n02_fraud ............. credit card fraud detection ensemble (DATA)\n03_scout ............. FIFA 19 youth scouting CLI (DATA)\n04_codequest ......... local-first coding education PWA (WEB)");
      break;
    case "resume":
      printLine("Resume PDF is currently being updated.\nLinkedIn: https://www.linkedin.com/in/achmadrifaldii/\nEmail:    Achmadrifaldi313@gmail.com", "output-green");
      break;
    case "scout":
    case "codequest":
    case "satellite":
    case "fraud": {
      const key = command.toLowerCase();
      openProject(key);
      printLine(`[ opening ${projects[key].title} ]`, "output-green");
      break;
    }
    case "github":
      printLine("[ opening github.com/achmadrifaldi ]", "output-green");
      window.open("https://github.com/achmadrifaldi", "_blank", "noopener,noreferrer");
      break;
    case "contact":
      printLine("github:   https://github.com/achmadrifaldi\nlinkedin: https://www.linkedin.com/in/achmadrifaldii/\nemail:    Achmadrifaldi313@gmail.com\nstatus:   open_to_work (AI / ML / Data)");
      break;
    case "fortune":
      printLine(`[ fortune ${String(commandHistory.length).padStart(2, "0")} ]\n${fortunes[Math.floor(Math.random() * fortunes.length)]}`, "output-green");
      break;
    case "date":
      printLine(new Date().toLocaleString("en-US", { dateStyle: "full", timeStyle: "short" }));
      break;
    case "home":
      window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      printLine("[ returning to ./home ]", "output-green");
      break;
    case "clear":
      terminalOutput.replaceChildren();
      return;
    case "sudo":
      printLine("permission denied: root access is not required to be curious.", "output-error");
      break;
    default:
      printLine(`command not found: ${command}\nType 'help' to see available commands.`, "output-error");
  }
}

terminalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const command = commandInput.value;
  commandInput.value = "";
  runCommand(command);
});

terminalQuickActions.forEach((button) => {
  button.addEventListener("click", () => {
    runCommand(button.dataset.command);
    commandInput.value = "";
    commandInput.focus();
  });
});

themeTerminalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const command = themeCommandInput.value;
  themeCommandInput.value = "";
  runThemeCommand(command);
});

document.querySelectorAll(".terminal-theme-bar [data-theme-cmd]").forEach((button) => {
  button.addEventListener("click", () => {
    runThemeCommand(button.dataset.themeCmd);
    themeCommandInput.value = "";
    themeCommandInput.focus();
  });
});

themeChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    runThemeCommand(chip.dataset.themePick);
    themeCommandInput.value = "";
    themeCommandInput.focus();
  });
});

commandInput.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp") {
    event.preventDefault();
    if (historyIndex > 0) historyIndex -= 1;
    commandInput.value = commandHistory[historyIndex] || "";
  } else if (event.key === "ArrowDown") {
    event.preventDefault();
    if (historyIndex < commandHistory.length) historyIndex += 1;
    commandInput.value = commandHistory[historyIndex] || "";
  } else if (event.key === "Tab") {
    event.preventDefault();
    const lower = commandInput.value.trimStart().toLowerCase();
    if (!lower) return;
    const match = heroTerminalCommands.find((cmd) => cmd.startsWith(lower));
    if (match) commandInput.value = match;
  }
});

themeCommandInput.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp") {
    event.preventDefault();
    if (themeHistoryIndex > 0) themeHistoryIndex -= 1;
    themeCommandInput.value = themeHistory[themeHistoryIndex] || "";
  } else if (event.key === "ArrowDown") {
    event.preventDefault();
    if (themeHistoryIndex < themeHistory.length) themeHistoryIndex += 1;
    themeCommandInput.value = themeHistory[themeHistoryIndex] || "";
  } else if (event.key === "Tab") {
    event.preventDefault();
    const lower = themeCommandInput.value.trimStart().toLowerCase();
    if (!lower) return;
    const match = themeTerminalCommands.find((cmd) => cmd.startsWith(lower));
    if (match) themeCommandInput.value = match;
  }
});

document.addEventListener("keydown", (event) => {
  const target = event.target;
  const typing = target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target.isContentEditable;
  if (event.key === "/" && !typing && !dialog.open && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    const themeSection = document.querySelector("#terminal");
    const nearThemeSection = themeSection && themeSection.getBoundingClientRect().top < window.innerHeight * 0.65;
    const activeInput = nearThemeSection ? themeCommandInput : commandInput;
    activeInput.focus();
    activeInput.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
  }
});

const heroTerminal = document.querySelector(".hero-terminal");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!reducedMotion.matches && window.matchMedia("(pointer: fine)").matches && heroTerminal) {
  window.addEventListener("pointermove", (event) => {
    if (document.activeElement === commandInput) return;
    const x = (event.clientX / window.innerWidth - 0.5) * 6;
    const y = (event.clientY / window.innerHeight - 0.5) * 5;
    heroTerminal.style.transform = `translate(${x}px, ${y}px)`;
  }, { passive: true });

  document.querySelector(".hero").addEventListener("pointerleave", () => {
    heroTerminal.style.transform = "translate(0, 0)";
  });
}
