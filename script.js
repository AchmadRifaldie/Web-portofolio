const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const progressBar = document.querySelector(".scroll-progress");
const toast = document.querySelector("#toast");
const dialog = document.querySelector("#project-dialog");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const projectCards = [...document.querySelectorAll(".project-card")];

const projects = {
  edu: {
    category: "AI · Pendidikan",
    title: "EduAI Study Companion",
    description: "Asisten belajar interaktif yang membantu mahasiswa memahami konsep melalui pertanyaan, penjelasan bertahap, dan latihan yang menyesuaikan ritme belajar.",
    challenge: "Materi yang padat sering terasa seperti jawaban instan tanpa pemahaman mendalam. Tujuannya adalah membuat pengalaman belajar yang terasa seperti didampingi tutor yang sabar.",
    solution: "Menggabungkan pemahaman konteks, pertanyaan pemandu, dan antarmuka percakapan yang sederhana. Setiap penjelasan dipecah menjadi langkah kecil agar pengguna dapat mengikuti dan mencoba sendiri.",
    tags: ["Python", "LLM", "FastAPI", "Prompt Design"]
  },
  campus: {
    category: "Web · Pengalaman Pengguna",
    title: "Campus Explorer",
    description: "Peta kampus digital yang memudahkan mahasiswa baru menemukan gedung, fasilitas, dan tempat favorit di sekitar kampus.",
    challenge: "Informasi lokasi kampus biasanya tersebar dan tidak selalu mudah dipahami. Pengguna membutuhkan cara cepat untuk menjawab pertanyaan sederhana: di mana tempat itu?",
    solution: "Menyusun peta interaktif dengan pencarian, kategori fasilitas, penanda lokasi, dan tampilan yang tetap nyaman digunakan di ponsel.",
    tags: ["JavaScript", "Leaflet", "UI/UX", "Responsive Design"]
  },
  math: {
    category: "Data · Visualisasi",
    title: "Linear Algebra Lab",
    description: "Eksperimen visual untuk menjelaskan vektor, basis, dan transformasi linear melalui objek yang dapat digerakkan langsung di layar.",
    challenge: "Konsep aljabar linear sering kali terlalu abstrak ketika hanya disampaikan melalui rumus dan gambar statis.",
    solution: "Menerjemahkan operasi matematis menjadi representasi visual interaktif, sehingga perubahan pada vektor dan matriks dapat langsung diamati hasilnya.",
    tags: ["NumPy", "Canvas", "Python", "Data Visualization"]
  }
};

let toastTimer;

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  siteNav.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
}

menuToggle.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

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
    const section = document.querySelector(link.getAttribute("href"));
    if (section && section.getBoundingClientRect().top <= 160) current = section.id;
  });

  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
    current = navLinks.at(-1).getAttribute("href").slice(1);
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
}, { threshold: 0.12, rootMargin: "0px 0px -30px" });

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
    showToast("Alamat email berhasil disalin.");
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
    showToast(copied ? "Alamat email berhasil disalin." : "Salin manual: " + email);
  }
}

document.querySelector("[data-copy-email]").addEventListener("click", (event) => {
  copyEmail(event.currentTarget.dataset.copyEmail);
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const name = String(data.get("name")).trim();
  const email = String(data.get("email")).trim();
  const message = String(data.get("message")).trim();
  const subject = encodeURIComponent(`Kolaborasi portfolio — ${name}`);
  const body = encodeURIComponent(`Halo Nama Anda,\n\n${message}\n\nSalam,\n${name}\n${email}`);
  window.location.href = `mailto:hello@namanda.com?subject=${subject}&body=${body}`;
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
