const root = document.documentElement;
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const progressBar = document.querySelector(".scroll-progress");
const themeToggle = document.querySelector(".theme-toggle");
const dialog = document.querySelector("#project-dialog");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const projectCards = [...document.querySelectorAll(".project-card")];
const systemTabs = [...document.querySelectorAll(".system-tab")];
const focusStatus = document.querySelector("#focus-status");

const projects = {
  codequest: {
    category: "#1 BUILD · WEB & EDUCATION",
    title: "CodeQuest",
    description: "Platform belajar coding gratis berbahasa Indonesia dengan alur Learn → Practice → Build, editor yang berjalan di perangkat, dan progres yang tersimpan lokal.",
    challenge: "Materi coding sering tersebar, mengharuskan akun, atau bergantung pada koneksi. Tujuannya adalah membuat pengalaman belajar mandiri yang tetap berjalan dari browser dan HP.",
    solution: "Membangun 61 kursus dan 427 pelajaran dengan editor Python, JavaScript, SQLite, HTML, dan CSS; menambahkan progres lokal, validasi latihan, guided projects, serta PWA yang dapat dipakai offline.",
    result: "61 kursus, 427 pelajaran, 5 editor runtime, dan dukungan PWA offline dalam satu aplikasi tanpa akun, iklan, atau backend.",
    tags: ["JavaScript", "PWA", "Local-first", "Education"],
    liveUrl: "https://fuckinsomnia.github.io/codequest/",
    repoUrl: "https://github.com/Fuckinsomnia/codequest"
  },
  satellite: {
    category: "#2 DETECT · AI & TELEMETRY",
    title: "Satellite Anomaly Copilot",
    description: "Copilot yang mendeteksi anomali pada telemetry satelit, menjelaskan temuan dalam bahasa sederhana, dan merekomendasikan tindakan operator.",
    challenge: "Telemetry satelit terus-menerus menghasilkan data dalam volume besar. Membaca angka mentah secara manual membuat anomali mudah terlewat dan diagnosis membutuhkan keahlian khusus.",
    solution: "Menggabungkan simulasi telemetry NumPy, rolling-window feature engineering dengan pandas, Isolation Forest, penjelasan IBM Granite melalui watsonx.ai, dan dashboard Streamlit.",
    result: "Prototipe end-to-end dari data mentah hingga deteksi, penjelasan, dan rekomendasi; precision, recall, dan F1 diukur terhadap ground-truth simulasi.",
    tags: ["Python", "scikit-learn", "Streamlit", "LLM"],
    repoUrl: "https://github.com/Fuckinsomnia/satellite-anomaly-copilot"
  },
  fraud: {
    category: "#3 CLASSIFY · MACHINE LEARNING",
    title: "Credit Card Fraud Detection",
    description: "Solusi machine learning untuk kompetisi Kaggle Playground Series s6e11 dengan fokus pada class imbalance, pencegahan data leakage, dan ensemble model.",
    challenge: "Dataset memiliki ketimpangan kelas ekstrem: 98,33% transaksi normal dan hanya 1,67% penipuan. Model perlu membedakan kasus langka tanpa membocorkan informasi ke fold validasi.",
    solution: "Menerapkan target encoding out-of-fold, composite risk features, 10-fold cross-validation, serta rank averaging dari 10 LightGBM dan 10 XGBoost.",
    result: "Public leaderboard ROC-AUC terbaik yang tercatat di README: 0.94785, dengan peringkat #584 pada iterasi shallow trees ensemble.",
    tags: ["Python", "LightGBM", "XGBoost", "Kaggle"],
    repoUrl: "https://github.com/Fuckinsomnia/kaggle-credit-card-fraud-s6e11"
  }
};

const focusMessages = {
  ai: "Exploring local-first AI apps, agents, and RAG workflows.",
  web: "Building clear, useful web experiences that work offline.",
  data: "Learning machine learning through measurable experiments."
};

function updateThemeButton() {
  const light = root.dataset.theme === "light";
  themeToggle.querySelector(".theme-label").textContent = light ? "Dark" : "Light";
  themeToggle.querySelector(".theme-icon").textContent = light ? "☾" : "☼";
  themeToggle.setAttribute("aria-pressed", String(light));
  document.querySelector('meta[name="theme-color"]').content = light ? "#f0efe8" : "#0a0d24";
}

themeToggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  try {
    localStorage.setItem("portfolio-hybrid-theme", root.dataset.theme);
  } catch {}
  updateThemeButton();
});

updateThemeButton();

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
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
  "Membangun AI tooling yang praktis.",
  "Belajar dengan kode, data, dan eksperimen.",
  "Learn. Build. Ship. Repeat."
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
const commandHistory = [];
let historyIndex = 0;

function printLine(text, className = "") {
  const line = document.createElement("div");
  line.className = `output-line ${className}`.trim();
  line.textContent = text;
  terminalOutput.appendChild(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

function runCommand(rawCommand) {
  const command = rawCommand.trim();
  if (!command) return;

  printLine(`$ ${command}`, "output-command");
  commandHistory.push(command);
  historyIndex = commandHistory.length;

  switch (command.toLowerCase()) {
    case "help":
      printLine("available commands:\n  whoami     -> about me\n  skills     -> my toolkit\n  projects   -> selected work\n  codequest  -> open CodeQuest case study\n  satellite  -> open satellite copilot case study\n  fraud      -> open fraud detection case study\n  github     -> open GitHub profile\n  contact    -> how to reach me\n  date       -> current date\n  hermes     -> pure Hermes version\n  ascii      -> pure ASCII version\n  classic    -> original classic version\n  home       -> back to top\n  clear      -> clear terminal");
      break;
    case "whoami":
      printLine("Achmad Rifaldi — AI student & self-taught builder\nArtificial Intelligence @ Universitas Cakrawala\nLearning by building. Focused on AI tooling, automation, and useful software.");
      break;
    case "skills":
      printLine("AI / ML ..... [python] [scikit-learn]\nWEB ......... [javascript] [pwa]\nAI TOOLING .. [llm] [rag] [ollama]\nWORKFLOW .... [git] [github] [vscode]");
      break;
    case "projects":
      printLine("01_codequest ......... local-first coding education\n02_satellite ......... telemetry anomaly copilot\n03_fraud ............. credit card fraud detection");
      break;
    case "codequest":
    case "satellite":
    case "fraud": {
      const key = command.toLowerCase();
      openProject(key);
      printLine(`[ opening ${projects[key].title} ]`, "output-green");
      break;
    }
    case "github":
      printLine("[ opening github.com/Fuckinsomnia ]", "output-green");
      window.open("https://github.com/Fuckinsomnia", "_blank", "noopener,noreferrer");
      break;
    case "contact":
      printLine("github: https://github.com/Fuckinsomnia\nstatus: open_to_collaborate");
      break;
    case "date":
      printLine(new Date().toLocaleString("id-ID", { dateStyle: "full", timeStyle: "short" }));
      break;
    case "hermes":
    case "ascii":
    case "classic":
      printLine(`[ redirecting to ${command}_version ]`, "output-green");
      window.location.href = `${command}/`;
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

commandInput.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp") {
    event.preventDefault();
    if (historyIndex > 0) historyIndex -= 1;
    commandInput.value = commandHistory[historyIndex] || "";
  } else if (event.key === "ArrowDown") {
    event.preventDefault();
    if (historyIndex < commandHistory.length) historyIndex += 1;
    commandInput.value = commandHistory[historyIndex] || "";
  }
});

document.addEventListener("keydown", (event) => {
  const target = event.target;
  const typing = target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target.isContentEditable;
  if (event.key === "/" && !typing && !dialog.open && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    commandInput.focus();
    commandInput.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
  }
});

const heroTerminal = document.querySelector(".hero-terminal");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!reducedMotion.matches && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("pointermove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 8;
    const y = (event.clientY / window.innerHeight - 0.5) * 7;
    heroTerminal.style.transform = `translate(${x}px, ${y}px)`;
  }, { passive: true });

  document.querySelector(".hero").addEventListener("pointerleave", () => {
    heroTerminal.style.transform = "translate(0, 0)";
  });
}

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
