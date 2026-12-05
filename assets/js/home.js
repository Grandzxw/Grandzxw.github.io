const filters = document.querySelector(".publication-filters");
const filterButtons = [...filters.querySelectorAll("button[data-topic]")];
const publicationTopics = [...document.querySelectorAll("[data-publication-topic]")];
const publicationStatus = document.querySelector("[data-publication-status]");

filters.addEventListener("click", (event) => {
  const selected = event.target.closest("button[data-topic]");
  if (!selected || selected.getAttribute("aria-pressed") === "true") return;

  const topic = selected.dataset.topic;
  let visiblePapers = 0;

  for (const button of filterButtons) {
    button.setAttribute("aria-pressed", String(button === selected));
  }

  for (const group of publicationTopics) {
    const visible = topic === "all" || group.dataset.publicationTopic === topic;
    group.hidden = !visible;
    if (visible) visiblePapers += group.querySelectorAll(".paper").length;
  }

  publicationStatus.textContent = `${visiblePapers} publications shown: ${selected.textContent.trim()}.`;
});

filters.hidden = false;
