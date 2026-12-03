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

const langToggle = document.querySelector("#lang-toggle");
const langPills = [...document.querySelectorAll(".lang-pill[data-lang-code]")];
let currentLang = root.lang === "id" ? "id" : "en";
let activeFocusKey = "ai";

const i18n = {
  en: {
    docTitle: "Achmad Rifaldi — AI & Machine Learning Engineer",
    skip: "Skip to content",
    navAbout: "About",
    navWork: "Work",
    navSkills: "Skills",
    navContact: "Contact",
    navThemes: "Themes",
    heroTitle: "Data. <br>Models. <br><span>Shipping_</span>",
    heroBio: "I'm <strong>Achmad Rifaldi</strong> — an Artificial Intelligence undergraduate building machine learning models, LLM/agentic workflows, and data-driven applications.",
    heroQuote: "Build to solve real problems, evaluate rigorously, and ship cleanly.",
    ctaWork: "View selected work",
    ctaGithub: "Explore GitHub",
    heroTermWelcome: "Welcome to Rifaldi's portfolio shell. Type <span class=\"output-green\">help</span> or choose a quick command below.",
    termLabel: "Terminal command",
    heroPlaceholder: "type 'help', 'projects', 'whoami', 'lang id'...",
    workKicker: "SELECTED WORK / INDEX",
    workTitle: "Selected <br><span>builds_</span>",
    workSubtitle: "A curated collection of machine learning, AI tooling, and software engineering projects built to solve real-world problems.",
    filterAll: "All",
    cardSatellite: "AI copilot combining ML anomaly detection with LLM-based root-cause diagnostics to flag satellite telemetry faults and recommend operator actions.",
    cardFraud: "End-to-end credit card fraud detection pipeline using out-of-fold feature engineering and a LightGBM + XGBoost ensemble.",
    cardScout: "Python CLI tool enabling scouts to discover emerging football talent from the FIFA 19 dataset with search, filtering, custom sorting algorithms, and player comparison.",
    cardCodequest: "Free Indonesian coding education platform featuring 61 courses, 427 lessons, a local code editor, offline progress tracking, and full PWA support.",
    viewCaseStudy: "View case study",
    skillsKicker: "TOOLKIT / SKILLS",
    skillsTitle: "Skills &amp; <br><span>tools_</span>",
    skillsSubtitle: "Core technologies I use to build machine learning pipelines, AI tooling, and reliable software.",
    skill1: "Data preprocessing, feature engineering, and predictive modeling with Python and scikit-learn.",
    skill2: "Building responsive web interfaces, local-first storage, and offline-capable Progressive Web Apps.",
    skill3: "Developing LLM applications, RAG pipelines, and agentic workflows with Ollama, LangChain, and vector databases.",
    skill4: "Cleaning, analyzing, and visualizing structured datasets using pandas, NumPy, SQL, Matplotlib, and Seaborn.",
    skill5: "Writing modular Python code with object-oriented design, custom algorithms, data validation, and automated unit tests.",
    skill6: "Packaging models and automating reproducible workflows with Docker, Git, GitHub Actions, and cloud deployment.",
    contactKicker: "CONTACT / OPEN CHANNEL",
    contactTitle: "Let's build <br>something <br><span>useful_</span>",
    contactIntro: "Have an interesting problem, an internship or junior role, or a collaboration in mind? Reach out via GitHub, LinkedIn, or email.",
    contactGhLabel: "GitHub profile",
    contactBio: "Open to AI Engineering, Machine Learning, and Data Science internships, junior roles, and technical collaborations.",
    btnGithub: "Open GitHub",
    btnLinkedin: "Connect on LinkedIn",
    btnEmail: "Send email",
    contactNote: "GitHub and LinkedIn open in a new tab. Email opens your default mail client.",
    themeSubtitle: "Type a theme name (<code>pixel</code>, <code>glass</code>, <code>win95</code>, <code>mono</code>, etc.) or pick one below.",
    themeTermHeader: "Theme Engine v2.1 — 9 web designs loaded.",
    themeTermWelcome: "Type a theme name (<span class=\"output-green\">cli</span>, <span class=\"output-green\">pixel</span>, <span class=\"output-green\">glass</span>, <span class=\"output-green\">win95</span>, <span class=\"output-green\">mono</span>, <span class=\"output-green\">matrix</span>, <span class=\"output-green\">sunset</span>, <span class=\"output-green\">brutalist</span>, <span class=\"output-green\">paper</span>) or choose one below.",
    themePlaceholder: "type 'pixel', 'glass', 'win95', 'mono', 'random', or 'list'...",
    modalChallenge: "THE CHALLENGE",
    modalApproach: "THE APPROACH",
    modalOutcome: "OUTCOME",
    modalClose: "Close case study",
    liveDemo: "Live demo",
    sourceCode: "Source code",
    focus: {
      ai: "Building local-first AI tools, ML pipelines, and practical web applications.",
      ml: "Designing reproducible ML pipelines with rigorous cross-validation and feature engineering.",
      agents: "Developing LLM applications, RAG pipelines, and tool-using agentic workflows."
    },
    phrases: [
      "Build to solve real problems, evaluate rigorously, and ship cleanly.",
      "Data. Models. Shipping — from notebook experiments to working tools.",
      "Learning by building practical ML pipelines and AI workflows."
    ]
  },
  id: {
    docTitle: "Achmad Rifaldi — AI & Machine Learning Engineer",
    skip: "Lewati ke konten",
    navAbout: "Tentang",
    navWork: "Proyek",
    navSkills: "Keahlian",
    navContact: "Kontak",
    navThemes: "Tema",
    heroTitle: "Data. <br>Model. <br><span>Rilis_</span>",
    heroBio: "Saya <strong>Achmad Rifaldi</strong> — mahasiswa Artificial Intelligence yang membangun model machine learning, alur kerja LLM/agentic, dan aplikasi berbasis data.",
    heroQuote: "Membangun solusi nyata, mengevaluasi secara terukur, dan merilis dengan rapi.",
    ctaWork: "Lihat proyek pilihan",
    ctaGithub: "Jelajahi GitHub",
    heroTermWelcome: "Selamat datang di shell portofolio Rifaldi. Ketik <span class=\"output-green\">help</span> atau pilih perintah cepat di bawah.",
    termLabel: "Perintah terminal",
    heroPlaceholder: "ketik 'help', 'projects', 'whoami', 'lang en'...",
    workKicker: "PROYEK PILIHAN / INDEKS",
    workTitle: "Proyek <br><span>pilihan_</span>",
    workSubtitle: "Kumpulan proyek machine learning, AI tooling, dan software engineering yang dibangun untuk menyelesaikan masalah nyata.",
    filterAll: "Semua",
    cardSatellite: "Copilot AI yang menggabungkan deteksi anomali ML dan diagnosis akar masalah berbasis LLM untuk menandai gangguan telemetry satelit serta merekomendasikan tindakan operator.",
    cardFraud: "Pipeline deteksi penipuan kartu kredit end-to-end dengan feature engineering out-of-fold dan ensemble LightGBM + XGBoost.",
    cardScout: "CLI Python untuk membantu scout menemukan talenta sepak bola muda dari dataset FIFA 19 melalui pencarian, filter, algoritma sorting manual, dan komparasi pemain.",
    cardCodequest: "Platform belajar coding gratis berbahasa Indonesia dengan 61 kursus, 427 pelajaran, editor kode lokal, pelacakan progres offline, dan dukungan PWA penuh.",
    viewCaseStudy: "Lihat studi kasus",
    skillsKicker: "TOOLKIT / KEAHLIAN",
    skillsTitle: "Keahlian &amp; <br><span>tools_</span>",
    skillsSubtitle: "Teknologi inti yang saya gunakan untuk membangun pipeline machine learning, AI tooling, dan software yang andal.",
    skill1: "Preprocessing data, feature engineering, dan pemodelan prediktif dengan Python serta scikit-learn.",
    skill2: "Membangun antarmuka web responsif, penyimpanan lokal, dan Progressive Web Apps yang tetap berjalan saat offline.",
    skill3: "Mengembangkan aplikasi LLM, pipeline RAG, dan alur kerja agentic dengan Ollama, LangChain, serta vector database.",
    skill4: "Membersihkan, menganalisis, dan memvisualisasikan dataset terstruktur dengan pandas, NumPy, SQL, Matplotlib, dan Seaborn.",
    skill5: "Menulis kode Python modular dengan desain berorientasi objek (OOP), algoritma kustom, validasi data, dan unit test otomatis.",
    skill6: "Mengemas model dan mengotomatiskan alur kerja reproduksibel dengan Docker, Git, GitHub Actions, dan deployment cloud.",
    contactKicker: "KONTAK / KANAL TERBUKA",
    contactTitle: "Mari bangun <br>sesuatu yang <br><span>berguna_</span>",
    contactIntro: "Punya masalah menarik, peluang magang atau posisi junior, atau ide kolaborasi? Hubungi saya lewat GitHub, LinkedIn, atau email.",
    contactGhLabel: "Profil GitHub",
    contactBio: "Terbuka untuk magang, posisi junior, dan kolaborasi teknis di bidang AI Engineering, Machine Learning, dan Data Science.",
    btnGithub: "Buka GitHub",
    btnLinkedin: "Terhubung di LinkedIn",
    btnEmail: "Kirim email",
    contactNote: "GitHub dan LinkedIn dibuka di tab baru. Email membuka aplikasi email default kamu.",
    themeSubtitle: "Ketik nama tema (<code>pixel</code>, <code>glass</code>, <code>win95</code>, <code>mono</code>, dll.) atau pilih tema di bawah.",
    themeTermHeader: "Theme Engine v2.1 — 9 desain web siap digunakan.",
    themeTermWelcome: "Ketik nama tema (<span class=\"output-green\">cli</span>, <span class=\"output-green\">pixel</span>, <span class=\"output-green\">glass</span>, <span class=\"output-green\">win95</span>, <span class=\"output-green\">mono</span>, <span class=\"output-green\">matrix</span>, <span class=\"output-green\">sunset</span>, <span class=\"output-green\">brutalist</span>, <span class=\"output-green\">paper</span>) atau pilih di bawah.",
    themePlaceholder: "ketik 'pixel', 'glass', 'win95', 'mono', 'random', atau 'list'...",
    modalChallenge: "TANTANGAN",
    modalApproach: "PENDEKATAN",
    modalOutcome: "HASIL",
    modalClose: "Tutup studi kasus",
    liveDemo: "Demo langsung",
    sourceCode: "Kode sumber",
    focus: {
      ai: "Membangun AI tooling local-first, pipeline ML, dan aplikasi web yang praktis.",
      ml: "Merancang pipeline ML yang reproduksibel dengan cross-validation dan feature engineering yang terukur.",
      agents: "Mengembangkan aplikasi LLM, pipeline RAG, dan alur kerja agentic berbasis tools."
    },
    phrases: [
      "Membangun solusi nyata, mengevaluasi secara terukur, dan merilis dengan rapi.",
      "Data. Model. Rilis — dari eksperimen notebook hingga alat yang berguna.",
      "Belajar dengan membangun pipeline ML dan alur kerja AI yang praktis."
    ]
  }
};

const projects = {
  satellite: {
    category: "#1 DETECT · AI & TELEMETRY",
    title: "Satellite Anomaly Copilot",
    en: {
      description: "AI copilot combining ML anomaly detection with LLM-based root-cause diagnostics to flag satellite telemetry faults and recommend operator actions.",
      challenge: "Satellite telemetry streams generate continuous high-volume sensor data. Manually inspecting raw readings makes subtle anomalies easy to miss and slow to diagnose.",
      solution: "Combined NumPy telemetry simulation, rolling-window feature engineering in pandas, Isolation Forest anomaly detection, IBM Granite explanations via watsonx.ai, and an interactive Streamlit dashboard.",
      result: "Delivered an end-to-end prototype from raw telemetry ingestion to anomaly detection, root-cause explanation, and operator recommendations, evaluated with precision, recall, and F1 against simulated ground truth."
    },
    id: {
      description: "Copilot AI yang mendeteksi anomali pada telemetry satelit, menjelaskan penyebabnya dalam bahasa sederhana, dan merekomendasikan tindakan operator.",
      challenge: "Telemetry satelit terus-menerus menghasilkan data sensor dalam volume besar. Membaca angka mentah secara manual membuat anomali halus mudah terlewat dan lambat didiagnosis.",
      solution: "Menggabungkan simulasi telemetry NumPy, rolling-window feature engineering dengan pandas, Isolation Forest, penjelasan IBM Granite melalui watsonx.ai, dan dashboard Streamlit interaktif.",
      result: "Prototipe end-to-end dari data telemetry mentah hingga deteksi anomali, penjelasan akar masalah, dan rekomendasi operator; dievaluasi dengan precision, recall, dan F1 terhadap ground-truth simulasi."
    },
    tags: ["Python", "scikit-learn", "Streamlit", "LLM"],
    repoUrl: "https://github.com/AchmadRifaldie/satellite-anomaly-copilot"
  },
  fraud: {
    category: "#2 CLASSIFY · MACHINE LEARNING",
    title: "Credit Card Fraud Detection",
    en: {
      description: "End-to-end credit card fraud detection pipeline for Kaggle Playground Series s6e11 focused on extreme class imbalance, leakage prevention, and gradient-boosted ensembles.",
      challenge: "The dataset exhibits severe class imbalance (98.33% legitimate transactions vs. 1.67% fraud), requiring models that capture rare fraudulent patterns without leaking validation fold statistics.",
      solution: "Implemented out-of-fold target encoding, composite risk features, 10-fold cross-validation, and rank averaging across 10 LightGBM and 10 XGBoost models.",
      result: "Achieved a best recorded public leaderboard ROC-AUC of 0.94785 (rank #584) using a shallow-trees ensemble."
    },
    id: {
      description: "Pipeline deteksi penipuan kartu kredit end-to-end untuk Kaggle Playground Series s6e11 dengan fokus pada class imbalance ekstrem, pencegahan data leakage, dan ensemble model.",
      challenge: "Dataset memiliki ketimpangan kelas ekstrem (98,33% transaksi normal vs. 1,67% penipuan), sehingga model harus menangkap pola langka tanpa membocorkan statistik fold validasi.",
      solution: "Menerapkan target encoding out-of-fold, composite risk features, 10-fold cross-validation, serta rank averaging dari 10 model LightGBM dan 10 model XGBoost.",
      result: "Mencapai public leaderboard ROC-AUC terbaik yang tercatat sebesar 0.94785 (peringkat #584) pada iterasi shallow trees ensemble."
    },
    tags: ["Python", "LightGBM", "XGBoost", "Kaggle"],
    repoUrl: "https://github.com/AchmadRifaldie/kaggle-credit-card-fraud-s6e11"
  },
  scout: {
    category: "#3 CAMPUS · FOOTBALL DATA TOOL",
    title: "Scout Young Player",
    en: {
      description: "Python CLI tool enabling scouts to discover emerging football talent from the FIFA 19 dataset with search, combined filtering, custom sorting, and player comparison.",
      challenge: "The raw FIFA 19 dataset contains 18,207 players, whereas youth scouting workflows require fast discovery, filtering, and side-by-side comparison of high-potential under-21 prospects.",
      solution: "Curated the dataset to 1,988 players aged ≤21 with potential ≥75, added row validation during CSV ingestion, and built search, multi-criteria filtering, manual Selection Sort, and comparison slots using the Python standard library.",
      result: "Completed as a final exam project loading 1,983 valid players (safely skipping 5 malformed rows), verified by 19 automated unit tests and an end-to-end CLI scouting workflow."
    },
    id: {
      description: "CLI Python untuk membantu scout sepak bola menemukan pemain muda berbakat dari dataset FIFA 19 melalui pencarian nama, filter gabungan, sorting manual, dan komparasi pemain.",
      challenge: "Dataset FIFA 19 berisi 18.207 pemain, sementara alur scouting membutuhkan pencarian, penyaringan, dan komparasi cepat untuk prospek muda berpotensi tinggi di bawah 21 tahun.",
      solution: "Menyaring dataset menjadi 1.988 pemain berumur ≤21 dengan potential ≥75, menambahkan validasi baris saat loading CSV, lalu membangun pencarian, filter gabungan, Selection Sort manual, dan slot komparasi dengan standard library Python.",
      result: "Selesai sebagai proyek final exam dengan 1.983 pemain valid dimuat (5 baris rusak dilewati dengan aman), 19 unit test otomatis, dan alur scouting end-to-end di terminal."
    },
    tags: ["Python", "CSV", "OOP", "Unit Test"],
    repoUrl: "https://github.com/AchmadRifaldie/Scout-Young-Player"
  },
  codequest: {
    category: "#4 BUILD · WEB & EDUCATION",
    title: "CodeQuest",
    en: {
      description: "Free Indonesian coding education platform built around a Learn → Practice → Build workflow, featuring in-browser code editors and offline local-first progress tracking.",
      challenge: "Beginner coding resources are often fragmented, account-gated, or dependent on constant internet access. The goal was a self-paced learning environment that works reliably across desktop and mobile browsers.",
      solution: "Built 61 courses and 427 lessons with in-browser Python, JavaScript, SQLite, HTML, and CSS runtimes, local progress persistence, exercise validation, guided projects, and full offline PWA support.",
      result: "Shipped 61 courses, 427 lessons, 5 interactive code runtimes, and offline PWA capabilities in a zero-account, ad-free, backend-free web application."
    },
    id: {
      description: "Platform belajar coding gratis berbahasa Indonesia dengan alur Learn → Practice → Build, editor kode di browser, dan progres yang tersimpan lokal secara offline.",
      challenge: "Materi coding pemula sering tersebar, mewajibkan akun, atau bergantung pada koneksi internet. Tujuannya adalah lingkungan belajar mandiri yang andal di browser desktop maupun HP.",
      solution: "Membangun 61 kursus dan 427 pelajaran dengan runtime Python, JavaScript, SQLite, HTML, dan CSS di browser, penyimpanan progres lokal, validasi latihan, guided projects, serta dukungan PWA offline penuh.",
      result: "Merilis 61 kursus, 427 pelajaran, 5 editor runtime interaktif, dan dukungan PWA offline dalam satu aplikasi web tanpa akun, iklan, maupun backend."
    },
    tags: ["JavaScript", "PWA", "Local-first", "Education"],
    liveUrl: "https://achmadrifaldie.github.io/codequest/",
    repoUrl: "https://github.com/AchmadRifaldie/codequest"
  }
};

const themeDesigns = {
  cli: {
    label: "CLI",
    icon: "◈",
    metaColor: "#0a0d24",
    description: "Dark navy + cobalt blueprint CLI editorial (default)"
  },
  paper: {
    label: "Paper",
    icon: "☼",
    metaColor: "#f0efe8",
    description: "Warm Swiss paper light editorial"
  },
  matrix: {
    label: "Matrix",
    icon: "⌘",
    metaColor: "#040a06",
    description: "CRT phosphor green hacker terminal + scanlines"
  },
  sunset: {
    label: "Sunset",
    icon: "✦",
    metaColor: "#13091f",
    description: "Synthwave neon magenta-amber + rounded UI"
  },
  brutalist: {
    label: "Brutalist",
    icon: "■",
    metaColor: "#f6f4eb",
    description: "Neo-brutalist acid print + bold black borders"
  },
  glass: {
    label: "Glass",
    icon: "◇",
    metaColor: "#0b1120",
    description: "Glassmorphism frosted panels + luminous aurora mesh"
  },
  win95: {
    label: "Win95",
    icon: "⊞",
    metaColor: "#008080",
    description: "Retro Windows 95 teal desktop + 3D beveled chrome"
  },
  mono: {
    label: "Mono",
    icon: "◐",
    metaColor: "#fafafa",
    description: "Minimalist monochrome black & white editorial"
  },
  pixel: {
    label: "Pixel",
    icon: "▣",
    metaColor: "#1a1c2c",
    description: "8-bit retro pixel art arcade + stepped RPG borders"
  }
};

const themeOrder = Object.keys(themeDesigns);
const themeAliases = {
  dark: "cli",
  default: "cli",
  hermes: "cli",
  cobalt: "cli",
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
  bw: "mono",
  "8bit": "pixel",
  arcade: "pixel",
  rpg: "pixel",
  pixelart: "pixel"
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
  return resolveThemeName(root.dataset.theme) || "cli";
}

function applyTheme(themeKey, persist = true) {
  const resolved = resolveThemeName(themeKey) || "cli";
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
    activeFocusKey = tab.dataset.focus;
    systemTabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    focusStatus.innerHTML = `<span class="status-dot" aria-hidden="true"></span> ${i18n[currentLang].focus[activeFocusKey]}`;
  });
});

function openProject(projectKey) {
  const project = projects[projectKey];
  if (!project) return;
  const copy = project[currentLang] || project.en;
  const dict = i18n[currentLang];

  document.querySelector("#dialog-category").textContent = project.category;
  document.querySelector("#dialog-title").textContent = project.title;
  document.querySelector("#dialog-description").textContent = copy.description;
  document.querySelector("#dialog-challenge").textContent = copy.challenge;
  document.querySelector("#dialog-solution").textContent = copy.solution;
  document.querySelector("#dialog-result").textContent = copy.result;

  const tagList = document.querySelector("#dialog-tags");
  tagList.replaceChildren(...project.tags.map((tag) => {
    const item = document.createElement("li");
    item.textContent = tag;
    return item;
  }));

  const actions = document.querySelector("#dialog-actions");
  const links = [
    project.liveUrl && { label: dict.liveDemo, url: project.liveUrl },
    { label: dict.sourceCode, url: project.repoUrl }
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
let phrases = i18n[currentLang].phrases;
let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;
let typingTimerId = 0;

function resetTyping() {
  window.clearTimeout(typingTimerId);
  phrases = i18n[currentLang].phrases;
  phraseIndex = 0;
  characterIndex = 0;
  deleting = false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typedText.textContent = phrases[0];
    return;
  }
  typeNext();
}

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

  typingTimerId = window.setTimeout(typeNext, delay);
}

function applyLanguage(lang, persist = true) {
  const next = lang === "id" ? "id" : "en";
  currentLang = next;
  root.lang = next;

  if (persist) {
    try {
      localStorage.setItem("portfolio-hybrid-lang", next);
    } catch {}
  }

  const dict = i18n[next];
  document.title = dict.docTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  if (focusStatus && dict.focus[activeFocusKey]) {
    focusStatus.innerHTML = `<span class="status-dot" aria-hidden="true"></span> ${dict.focus[activeFocusKey]}`;
  }

  if (typeof commandInput !== "undefined" && commandInput) commandInput.placeholder = dict.heroPlaceholder;
  if (typeof themeCommandInput !== "undefined" && themeCommandInput) themeCommandInput.placeholder = dict.themePlaceholder;

  langPills.forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.langCode === next);
  });

  if (langToggle) {
    langToggle.setAttribute("aria-label", next === "id" ? "Bahasa aktif: Indonesia. Klik untuk ganti ke Inggris." : "Active language: English. Click to switch to Indonesian.");
  }

  resetTyping();
}

if (langToggle) {
  langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "id" : "en");
  });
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
  "lang",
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
  const header = currentLang === "id" ? "desain web tersedia (09):" : "available web designs (09):";
  const usage = currentLang === "id" ? "cara pakai: <nama> | next | prev | random | list | clear" : "usage: <name> | next | prev | random | list | clear";
  targetPrinter(`${header}\n${rows.join("\n")}\n\n${usage}`);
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
    printThemeLine(currentLang === "id"
      ? "perintah terminal tema:\n  <nama>   -> terapkan desain (cli, paper, matrix, sunset, brutalist, glass, win95, mono, pixel)\n  list     -> lihat semua 9 desain web\n  next     -> tema berikutnya\n  prev     -> tema sebelumnya\n  random   -> tema acak\n  clear    -> bersihkan log"
      : "theme switcher commands:\n  <name>   -> apply design (cli, paper, matrix, sunset, brutalist, glass, win95, mono, pixel)\n  list     -> show all 9 web designs\n  next     -> next theme\n  prev     -> previous theme\n  random   -> random theme\n  clear    -> clear log");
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
    printThemeLine(currentLang === "id"
      ? `tema tidak dikenal: '${command}'\nTerminal ini khusus ganti tema. Ketik 'list' atau pilih: ${themeOrder.join(", ")}.`
      : `unknown theme: '${command}'\nThis terminal is dedicated to themes. Type 'list' or choose: ${themeOrder.join(", ")}.`, "output-error");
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

  const lower = command.toLowerCase();
  const [cmd, arg] = lower.split(/\s+/);

  if (cmd === "lang" || cmd === "language") {
    const target = arg === "id" || arg === "en" ? arg : (currentLang === "en" ? "id" : "en");
    applyLanguage(target);
    printLine(target === "id" ? "[ bahasa diubah -> Bahasa Indonesia (ID) ]" : "[ language switched -> English (EN) ]", "output-green");
    return;
  }

  switch (lower) {
    case "help":
      printLine(currentLang === "id"
        ? "perintah tersedia:\n  whoami     -> tentang saya\n  skills     -> keahlian inti\n  projects   -> proyek pilihan (01-04)\n  satellite  -> buka studi kasus Satellite Anomaly Copilot\n  fraud      -> buka studi kasus Credit Card Fraud Detection\n  scout      -> buka studi kasus Scout Young Player\n  codequest  -> buka studi kasus CodeQuest\n  resume     -> info CV & LinkedIn\n  lang en|id -> ganti bahasa (Inggris / Indonesia)\n  github     -> buka profil GitHub\n  contact    -> cara menghubungi saya\n  fortune    -> catatan engineering acak\n  date       -> tanggal saat ini\n  themes     -> lompat ke Theme Terminal\n  clear      -> bersihkan terminal"
        : "available commands:\n  whoami     -> about me\n  skills     -> core toolkit\n  projects   -> selected work (01-04)\n  satellite  -> open Satellite Anomaly Copilot case study\n  fraud      -> open Credit Card Fraud Detection case study\n  scout      -> open Scout Young Player case study\n  codequest  -> open CodeQuest case study\n  resume     -> resume & LinkedIn info\n  lang en|id -> switch language (English / Indonesian)\n  github     -> open GitHub profile\n  contact    -> how to reach me\n  fortune    -> random engineering note\n  date       -> current date\n  themes     -> jump to Theme Terminal\n  clear      -> clear terminal");
      break;
    case "themes":
    case "theme":
      document.querySelector("#terminal")?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      });
      printLine("[ jumping to ./themes terminal ]", "output-green");
      break;
    case "whoami":
      printLine(currentLang === "id"
        ? "Achmad Rifaldi — Mahasiswa Artificial Intelligence\nUniversitas Cakrawala · AI · ML · Data Science\nMembangun model machine learning, alur kerja LLM/agentic, dan software berbasis data."
        : "Achmad Rifaldi — Artificial Intelligence undergraduate\nUniversitas Cakrawala · AI · ML · Data Science\nBuilding machine learning models, LLM/agentic workflows, and data-driven software.");
      break;
    case "skills":
      printLine("AI / ML ....... [python] [scikit-learn] [lightgbm] [xgboost]\nDATA / SQL .... [pandas] [numpy] [sql] [matplotlib] [seaborn]\nAI TOOLING .... [llm] [rag] [ollama] [langchain]\nENGINEERING ... [python-oop] [unit-test] [javascript] [pwa]\nMLOPS ......... [docker] [git] [github-actions]");
      break;
    case "projects":
      printLine(currentLang === "id"
        ? "01_satellite ......... copilot deteksi anomali telemetry satelit (AI)\n02_fraud ............. ensemble deteksi penipuan kartu kredit (DATA)\n03_scout ............. CLI scouting pemain muda FIFA 19 (DATA)\n04_codequest ......... platform belajar coding PWA local-first (WEB)"
        : "01_satellite ......... satellite telemetry anomaly copilot (AI)\n02_fraud ............. credit card fraud detection ensemble (DATA)\n03_scout ............. FIFA 19 youth scouting CLI (DATA)\n04_codequest ......... local-first coding education PWA (WEB)");
      break;
    case "resume":
      printLine(currentLang === "id"
        ? "File PDF CV sedang dalam pembaruan.\nLinkedIn: https://www.linkedin.com/in/achmadrifaldii/\nEmail:    Achmadrifaldi313@gmail.com"
        : "Resume PDF is currently being updated.\nLinkedIn: https://www.linkedin.com/in/achmadrifaldii/\nEmail:    Achmadrifaldi313@gmail.com", "output-green");
      break;
    case "scout":
    case "codequest":
    case "satellite":
    case "fraud": {
      const key = lower;
      openProject(key);
      printLine(`[ opening ${projects[key].title} ]`, "output-green");
      break;
    }
    case "github":
      printLine("[ opening github.com/AchmadRifaldie ]", "output-green");
      window.open("https://github.com/AchmadRifaldie", "_blank", "noopener,noreferrer");
      break;
    case "contact":
      printLine("github:   https://github.com/AchmadRifaldie\nlinkedin: https://www.linkedin.com/in/achmadrifaldii/\nemail:    Achmadrifaldi313@gmail.com\nstatus:   open_to_work (AI / ML / Data)");
      break;
    case "fortune":
      printLine(`[ fortune ${String(commandHistory.length).padStart(2, "0")} ]\n${fortunes[Math.floor(Math.random() * fortunes.length)]}`, "output-green");
      break;
    case "date":
      printLine(new Date().toLocaleString(currentLang === "id" ? "id-ID" : "en-US", { dateStyle: "full", timeStyle: "short" }));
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

applyLanguage(currentLang, false);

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
