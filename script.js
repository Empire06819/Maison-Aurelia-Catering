const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function revealWithoutMotion() {
  document.querySelectorAll("[data-animate]").forEach((element) => {
    element.style.opacity = "1";
    element.style.transform = "none";
    element.style.clipPath = "none";
  });
}

function initAnimations() {
  if (prefersReducedMotion || !window.gsap) {
    revealWithoutMotion();
    return;
  }

  const { gsap } = window;
  gsap.registerPlugin(window.ScrollTrigger);

  gsap.set('[data-animate="fade-up"]', { y: 34, opacity: 0 });
  gsap.set('[data-animate="fade-down"]', { y: -18, opacity: 0 });
  gsap.set('[data-animate="image-reveal"]', {
    opacity: 1,
    clipPath: "inset(12% 0 12% 0)",
    scale: 1.04,
  });

  gsap.to('[data-animate="fade-down"]', {
    y: 0,
    opacity: 1,
    duration: 0.8,
    ease: "power3.out",
  });

  document.querySelectorAll('[data-animate="fade-up"]').forEach((element) => {
    gsap.to(element, {
      y: 0,
      opacity: 1,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 86%",
        once: true,
      },
    });
  });

  document.querySelectorAll('[data-animate="image-reveal"]').forEach((element) => {
    gsap.to(element, {
      clipPath: "inset(0% 0 0% 0)",
      scale: 1,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 84%",
        once: true,
      },
    });
  });
}

window.addEventListener("load", initAnimations);