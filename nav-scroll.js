const sectionLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
const sections = sectionLinks
  .map((link) => ({
    link,
    section: document.getElementById(link.getAttribute("href").slice(1))
  }))
  .filter(({ section }) => section);

if (sections.length > 0) {
  let updatePending = false;

  const updateActiveLink = () => {
    updatePending = false;
    const activeLine = window.scrollY + Math.min(window.innerHeight * 0.35, 260);
    const activeSection = sections.reduce((current, candidate) => {
      const sectionTop = candidate.section.getBoundingClientRect().top + window.scrollY;
      return sectionTop <= activeLine ? candidate : current;
    }, null);

    sections.forEach(({ link, section }) => {
      if (activeSection && section === activeSection.section) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const scheduleUpdate = () => {
    if (updatePending) return;
    updatePending = true;
    window.requestAnimationFrame(updateActiveLink);
  };

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  updateActiveLink();
}
