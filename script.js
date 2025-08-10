document.addEventListener("DOMContentLoaded", () => {
  const roles = [
    "Data Science Explorer",
    "Web Developer",
    "AI/ML Enthusiast"
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpan = document.querySelector(".highlight");

  function type() {
    const currentRole = roles[roleIndex];
    typingSpan.textContent = currentRole.substring(0, charIndex);

    if (!isDeleting && charIndex < currentRole.length) {
      charIndex++;
      setTimeout(type, 150);
    } else if (isDeleting && charIndex > 0) {
      charIndex--;
      setTimeout(type, 100);
    } else {
      isDeleting = !isDeleting;
      if (!isDeleting) {
        roleIndex = (roleIndex + 1) % roles.length;
      }
      setTimeout(type, 1000);
    }
  }

  type();

  // Smooth fade-in on scroll
  const fadeElements = document.querySelectorAll(".fade-in");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationDelay = "0.2s";
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.2 });

  fadeElements.forEach(el => observer.observe(el));
});
document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  
  if (document.body.classList.contains("light-mode")) {
    document.documentElement.style.setProperty("--bg-color", "white");
    document.documentElement.style.setProperty("--text-color", "black");
  } else {
    document.documentElement.style.setProperty("--bg-color", "black");
    document.documentElement.style.setProperty("--text-color", "white");
  }
});

