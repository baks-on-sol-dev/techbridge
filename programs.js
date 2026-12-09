const filterButtons = document.querySelectorAll(".program-filter");
const programCards = document.querySelectorAll(".program-detail-card");
const filterStatus = document.querySelector("#filter-status");

const programNames = {
  all: "both TechBridge programs",
  analytics: "Data Analytics",
  web: "Web Development"
};

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    if (!programNames[filter]) return;

    filterButtons.forEach((filterButton) => {
      const selected = filterButton === button;
      filterButton.classList.toggle("is-active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });

    programCards.forEach((card) => {
      const visible = filter === "all" || card.dataset.program === filter;
      card.hidden = !visible;
      if (visible) {
        card.style.animation = "none";
        void card.offsetWidth;
        card.style.animation = "";
      }
    });

    filterStatus.textContent = filter === "all"
      ? "Showing both TechBridge programs."
      : `Showing the ${programNames[filter]} program.`;
  });
});
