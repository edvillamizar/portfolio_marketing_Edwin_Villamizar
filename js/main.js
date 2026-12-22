const PROJECTS = [
  {
    id: 1,
    category: "real",
    type: "Proyecto real · Negocio local",
    title: "Entre Costuras",
    desc: "Web para negocio de arreglos de ropa en Granada con servicios, diseño responsive y contacto directo.",
    highlight: "Web para negocio real",
    tags: ["HTML5", "CSS3", "JavaScript"],
    live: "https://proyecto-entre-costuras.pages.dev/",
    code: "https://github.com/edvillamizar/proyecto_entre_costuras"
  },
  {
    id: 2,
    category: "ecommerce",
    type: "Demo · Tienda de ropa",
    title: "Mirador",
    desc: "Catálogo filtrable por categoría, carrito y pedido por WhatsApp en HTML, CSS y JS puro.",
    highlight: "Mobile first · WhatsApp",
    tags: ["HTML5", "CSS3", "JavaScript"],
    live: "https://demo-tienda-ropa.pages.dev/",
    code: "https://github.com/edvillamizar/demo-tienda-ropa"
  },
  {
    id: 3,
    category: "ecommerce",
    type: "Demo · Restauración",
    title: "958 Burgers",
    desc: "Carta filtrable, pedido por WhatsApp con total automático y estado Abierto/Cerrado.",
    highlight: "Lighthouse móvil: 94/93/100/100",
    tags: ["HTML5", "CSS3", "JavaScript"],
    live: "https://proyecto-restaurante.pages.dev/",
    code: "https://github.com/edvillamizar/proyecto_restaurante"
  },
  {
    id: 4,
    category: "reservas",
    type: "Demo · Barbería",
    title: "Cartuja Barber Club",
    desc: "Reservas en JS Vanilla por duración y barbero, más panel de gestión en React.",
    highlight: "Huecos dinámicos + Panel",
    tags: ["HTML5", "CSS3", "JavaScript", "React", "Vite"],
    live: "https://demo-barberia-dek.pages.dev/",
    panel: "https://demo-barberia-dek.pages.dev/panel/",
    code: "https://github.com/edvillamizar/demo_barberia"
  },
  {
    id: 5,
    category: "local",
    type: "Demo · Fitness",
    title: "Gym Project",
    desc: "Landing de gimnasio con servicios, horarios y CTAs orientados a captación.",
    highlight: "Enfoque captación local",
    tags: ["HTML5", "CSS3", "JavaScript"],
    live: "https://proyecto-gym.pages.dev/",
    code: "https://github.com/edvillamizar/proyecto_gym"
  },
  {
    id: 6,
    category: "local",
    type: "Demo · Oficios",
    title: "Fontanería Darro",
    desc: "Landing para fontanero en Granada con galería, mapa bajo demanda y WhatsApp.",
    highlight: "SEO local · Oficios",
    tags: ["HTML5", "CSS3", "JavaScript"],
    live: "https://demo-fontanero.pages.dev/",
    code: "https://github.com/edvillamizar/demo_fontanero"
  },
  {
    id: 7,
    category: "local",
    type: "Demo · Oficios",
    title: "Reformas Albayzín",
    desc: "Proceso en tres pasos, galería de obras y presupuesto rápido por WhatsApp.",
    highlight: "Conversión por WhatsApp",
    tags: ["HTML5", "CSS3", "JavaScript"],
    live: "https://demo-albanil.pages.dev/",
    code: "https://github.com/edvillamizar/demo_albanil"
  }
];

// Menú móvil
const menuBtn = document.getElementById("menu-toggle");
const mobileNav = document.getElementById("mobile-nav");
menuBtn.addEventListener("click", () => {
  const expanded = menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", String(!expanded));
  mobileNav.hidden = expanded;
});

mobileNav.addEventListener("click", (e) => {
  if (!e.target.closest("a")) return;
  mobileNav.hidden = true;
  menuBtn.setAttribute("aria-expanded", "false");
});

// Proyectos
const grid = document.getElementById("projects-grid");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderProjects(filter = "all") {
  const list = PROJECTS.filter((p) => [1, 2, 6].includes(p.id) && (filter === "all" || p.category === filter));
  grid.innerHTML = list.map((p) => `
    <article class="project-card">
      <span class="eyebrow">${p.type}</span>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="project-foot">
        <small>${p.highlight}</small>
        <button type="button" class="btn-case" data-open="${p.id}">Ver caso</button>
      </div>
    </article>
  `).join("");
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderProjects(btn.dataset.filter);
  });
});

// Modal
let lastFocus;
const backdrop = document.getElementById("modal-backdrop");
const closeBtn = document.getElementById("modal-close");

grid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-open]");
  if (!btn) return;
  const p = PROJECTS.find((x) => x.id === Number(btn.dataset.open));
  if (!p) return;

  document.getElementById("modal-type").textContent = p.type;
  document.getElementById("modal-title").textContent = p.title;
  document.getElementById("modal-desc").textContent = p.desc;
  document.getElementById("modal-highlight").textContent = p.highlight;
  document.getElementById("modal-tags").innerHTML = p.tags.map((t) => `<span>${t}</span>`).join("");

  const links = [`<a href="${p.live}" target="_blank" rel="noopener" class="link-primary">Ver en vivo ↗</a>`];
  if (p.panel) links.push(`<a href="${p.panel}" target="_blank" rel="noopener" class="link-emerald">Panel ↗</a>`);
  links.push(`<a href="${p.code}" target="_blank" rel="noopener" class="link-border">Código</a>`);
  document.getElementById("modal-links").innerHTML = links.join("");

  lastFocus = btn;
  backdrop.hidden = false;
  closeBtn.focus();
});

function closeModal() {
  backdrop.hidden = true;
  lastFocus?.focus();
}

closeBtn.addEventListener("click", closeModal);
backdrop.addEventListener("click", (e) => {
  if (e.target === backdrop) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !backdrop.hidden) closeModal();
});

renderProjects();
