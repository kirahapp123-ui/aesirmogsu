const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Toggle the mobile navigation.
menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuBtn.textContent = isOpen ? "✕" : "☰";
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

// Close the mobile navigation after choosing a section.
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuBtn.textContent = "☰";
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// Reveal sections and cards as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  ".section, .final-section, .value-card, .owner-card, .recruit-card"
).forEach((element) => {
  element.classList.add("reveal");
  revealObserver.observe(element);
});

// Keep the footer year current.
const copyright = document.querySelector(".copyright");
if (copyright) {
  copyright.textContent = `© ${new Date().getFullYear()} AESIR. ALL RIGHTS RESERVED.`;
}
