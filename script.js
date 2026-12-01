const projects = [
  {
    title: "Fieldnotes",
    summary: "A calmer way to collect places, moments, and the details worth keeping.",
    context: "Concept for a lightweight travel journal that brings scattered notes and saved places into one personal collection.",
    role: "Sample end-to-end product design concept. Replace this with your contribution and collaborators.",
    decisions: "Keep capture quick, make revisiting the collection feel rewarding, and use a visual map without making location the only way to browse.",
    outcome: "A sample capture-to-revisit flow. Add a real result or learning from your project here."
  },
  {
    title: "Common Ground",
    summary: "A friendly guide to small, local gatherings that bring neighbors together.",
    context: "Concept for helping people discover approachable activities nearby without the noise of a broad event marketplace.",
    role: "Sample service design and interface concept. Replace this with your contribution and collaborators.",
    decisions: "Lead with time and distance, keep the event details human, and make low-cost activities easy to spot.",
    outcome: "A sample discovery experience designed around local connection. Add a real result or learning from your project here."
  },
  {
    title: "Signal / Noise",
    summary: "A considered dashboard for turning a busy week into a more intentional one.",
    context: "Concept for a personal focus dashboard that summarizes activity without adding another stream of notifications.",
    role: "Sample interaction and front-end concept. Replace this with your contribution and collaborators.",
    decisions: "Show one useful weekly view, give context to the numbers, and keep comparisons gentle rather than competitive.",
    outcome: "A sample overview that makes patterns easier to notice. Add a real result or learning from your project here."
  }
];

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const dialog = document.querySelector("#case-study-dialog");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }
});

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projects[Number(button.dataset.project)];
    if (!project) return;

    dialog.querySelector("#dialog-title").textContent = project.title;
    dialog.querySelector(".dialog-summary").textContent = project.summary;
    for (const field of ["context", "role", "decisions", "outcome"]) {
      dialog.querySelector(`[data-field="${field}"]`).textContent = project[field];
    }
    dialog.showModal();
  });
});

dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

document.querySelector("#year").textContent = new Date().getFullYear();
