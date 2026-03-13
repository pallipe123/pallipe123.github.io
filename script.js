const revealTargets = document.querySelectorAll(
  ".section, .hero-card, .skill-card, .project-card, .stats-card, .contact-card, .footer"
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
    rootMargin: "0px 0px -40px 0px",
  }
);

revealTargets.forEach((target) => {
  target.classList.add("reveal");
  revealObserver.observe(target);
});

const typingElement = document.getElementById("typing-text");
const typingText = "AI • IoT • Full Stack Developer";

if (typingElement) {
  let index = 0;

  const typeNext = () => {
    typingElement.textContent = typingText.slice(0, index);
    index += 1;

    if (index <= typingText.length) {
      setTimeout(typeNext, 75);
    }
  };

  setTimeout(typeNext, 300);
}
