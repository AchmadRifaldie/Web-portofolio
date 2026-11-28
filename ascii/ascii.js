const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const progressBar = document.querySelector(".scroll-progress");
const toast = document.querySelector("#toast");
const dialog = document.querySelector("#project-dialog");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const projectCards = [...document.querySelectorAll(".project-card")];
const projectCount = document.querySelector("#project-count");

const projects = {
  edu: {
    category: "// AI · EDUCATION",
    title: "EduAI Study Companion",
    description: "Asisten belajar interaktif yang membantu mahasiswa memahami konsep melalui pertanyaan, penjelasan bertahap, dan latihan yang menyesuaikan ritme belajar.",
    challenge: "Materi yang padat sering terasa seperti jawaban instan tanpa pemahaman mendalam. Tujuannya adalah membuat pengalaman belajar yang terasa seperti didampingi tutor yang sabar.",
    solution: "Menggabungkan pemahaman konteks, pertanyaan pemandu, dan antarmuka percakapan yang sederhana. Setiap penjelasan dipecah menjadi langkah kecil agar pengguna dapat mengikuti dan mencoba sendiri.",
    tags: ["[python]", "[llm]", "[fastapi]", "[prompt_design]"]
  },
  campus: {
    category: "// WEB · EXPERIENCE",
    title: "Campus Explorer",
    description: "Peta kampus digital yang memudahkan mahasiswa baru menemukan gedung, fasilitas, dan tempat favorit di sekitar kampus.",
    challenge: "Informasi lokasi kampus biasanya tersebar dan tidak selalu mudah dipahami. Pengguna membutuhkan cara cepat untuk menjawab pertanyaan sederhana: di mana tempat itu?",
    solution: "Menyusun peta interaktif dengan pencarian, kategori fasilitas, penanda lokasi, dan tampilan yang tetap nyaman digunakan di ponsel.",
    tags: ["[javascript]", "[leaflet]", "[ui/ux]", "[responsive]"]
  },
  math: {
    category: "// DATA · VISUALIZATION",
    title: "Linear Algebra Lab",
    description: "Eksperimen visual untuk menjelaskan vektor, basis, dan transformasi linear melalui objek yang dapat digerakkan langsung di layar.",
    challenge: "Konsep aljabar linear sering kali terlalu abstrak ketika hanya disampaikan melalui rumus dan gambar statis.",
    solution: "Menerjemahkan operasi matematis menjadi representasi visual interaktif, sehingga perubahan pada vektor dan matriks dapat langsung diamati hasilnya.",
    tags: ["[numpy]", "[canvas]", "[python]", "[visualization]"]
  }
};

let toastTimer;

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = `[ OK ] ${message}`;
  toast.classList.add("show");
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  menuToggle.textContent = open ? "[x]" : "[ = ]";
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

  let current = "beranda";
  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (!href.startsWith("#")) return;
    const section = document.querySelector(href);
    if (section && section.getBoundingClientRect().top <= 150) current = section.id;
  });

  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = "kontak";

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
    let visibleCount = 0;

    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    projectCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
      if (!card.hidden) visibleCount += 1;
    });

    projectCount.textContent = `${visibleCount} item${visibleCount === 1 ? "" : "s"}`;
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

  const tagList = document.querySelector("#dialog-tags");
  tagList.replaceChildren(...project.tags.map((tag) => {
    const item = document.createElement("li");
    item.textContent = tag;
    return item;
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

async function copyEmail(email) {
  try {
    await navigator.clipboard.writeText(email);
    showToast("email copied to clipboard");
  } catch {
    const temporary = document.createElement("textarea");
    temporary.value = email;
    temporary.setAttribute("readonly", "");
    temporary.style.position = "fixed";
    temporary.style.opacity = "0";
    document.body.appendChild(temporary);
    temporary.select();
    const copied = document.execCommand("copy");
    temporary.remove();
    showToast(copied ? "email copied to clipboard" : `copy manually: ${email}`);
  }
}

document.querySelector("[data-copy-email]").addEventListener("click", (event) => {
  copyEmail(event.currentTarget.dataset.copyEmail);
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get("name")).trim();
  const email = String(data.get("email")).trim();
  const message = String(data.get("message")).trim();
  const subject = encodeURIComponent(`Portfolio collaboration — ${name}`);
  const body = encodeURIComponent(`Hello Nama Anda,\n\n${message}\n\nRegards,\n${name}\n${email}`);
  window.location.href = `mailto:hello@namanda.com?subject=${subject}&body=${body}`;
});

const typedText = document.querySelector(".typed-text");
const phrases = [
  "Membangun ide menjadi produk digital.",
  "Belajar dari data, menciptakan dengan kode.",
  "Stay curious. Keep building."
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
      printLine("available commands:\n  whoami    -> about me\n  skills    -> my toolkit\n  projects  -> selected work\n  contact   -> how to reach me\n  ls        -> list sections\n  date      -> current date\n  classic   -> open the classic version\n  home      -> back to top\n  clear     -> clear terminal");
      break;
    case "whoami":
      printLine("Nama Anda — AI & Computer Science\nBuilding useful things at the intersection of code, data, and design.");
      break;
    case "skills":
      printLine("AI / ML ..... [python] [tensorflow]\nWEB ......... [javascript] [react]\nBACKEND ..... [fastapi] [sql]\nTOOLS ....... [git] [figma]");
      break;
    case "projects":
      printLine("01_eduai .......... AI study companion\n02_campus ......... interactive campus map\n03_math_lab ........ linear algebra visualizer\n\nScroll to ./projects or type a project name for details.");
      break;
    case "eduai":
    case "campus":
    case "math":
    case "math_lab": {
      const key = command.toLowerCase().startsWith("campus") ? "campus" : command.toLowerCase().startsWith("math") ? "math" : "edu";
      openProject(key);
      printLine(`[ opening ${projects[key].title} ]`, "output-green");
      break;
    }
    case "contact":
      printLine("email: hello@namanda.com\nstatus: open_to_collaborate\nScroll to ./contact or use the message form.");
      break;
    case "ls":
      printLine("home/  projects/  about/  contact/  terminal/  classic/");
      break;
    case "date":
      printLine(new Date().toLocaleString("id-ID", { dateStyle: "full", timeStyle: "short" }));
      break;
    case "classic":
      printLine("[ redirecting to classic_version ]", "output-green");
      window.location.href = "../classic/";
      break;
    case "home":
      window.scrollTo({ top: 0, behavior: "smooth" });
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
  if (event.key === "/" && !typing && !dialog.open) {
    event.preventDefault();
    commandInput.focus();
  }
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
