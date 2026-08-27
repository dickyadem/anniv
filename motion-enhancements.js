import { animate, inView, scroll } from "https://cdn.jsdelivr.net/npm/motion@latest/+esm";

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  // Respect reduced-motion users; GSAP still handles the base state.
  // Motion layer stays off.
  console.debug("Motion enhancements skipped Ø¨Ø³Ø¨Ø¨ reduced motion preference");
} else {
  const fadeInUp = {
    opacity: [0, 1],
    transform: ["translateY(24px)", "translateY(0px)"],
  };
  
  inView("#js-hero-title", ({ target }) => {
    animate(target, fadeInUp, { duration: 0.9, easing: "ease-out" });
  });

  inView(["#js-split-text", "#js-gallery-title", "#js-polaroid-title"], ({ target }) => {
    animate(target, fadeInUp, { duration: 0.8, easing: "ease-out" });
  });

  inView(["#js-quote", "#js-video-heading", "#js-closing-title"], ({ target }) => {
    animate(target, fadeInUp, { duration: 0.85, easing: "ease-out" });
  });

  inView(".g-item", ({ target }) => {
    animate(
      target,
      { opacity: [0, 1], transform: ["scale(0.96) translateY(18px)", "scale(1) translateY(0)"] },
      { duration: 0.7, delay: 0.04, easing: "ease-out" }
    );
  });

  inView(".polaroid-card", ({ target }) => {
    animate(
      target,
      { opacity: [0, 1], transform: ["rotate(-1deg) scale(0.94)", "rotate(0deg) scale(1)"] },
      { duration: 0.75, easing: "ease-out" }
    );
  });

  inView(["#js-hero-date", "#js-gallery-sub", "#js-polaroid-sub", "#js-closing-date"], ({ target }) => {
    animate(
      target,
      { opacity: [0, 1], transform: ["translateY(10px)", "translateY(0px)"] },
      { duration: 0.7, easing: "ease-out" }
    );
  });

  const polaroidContainer = document.getElementById("js-polaroid-container");
  const polaroidTrack = document.querySelector(".polaroid-track");
  const polaroidHint = document.getElementById("js-polaroid-sub");

  if (polaroidContainer && polaroidHint) {
    scroll((progress) => {
      const lift = 10 * (1 - progress);
      const fade = 1 - Math.min(progress * 1.4, 0.65);
      polaroidHint.style.transform = `translateY(${lift}px)`;
      polaroidHint.style.opacity = String(fade);
    }, {
      target: polaroidContainer,
      offset: ["start start", "end end"],
    });
  }

  if (polaroidContainer && polaroidTrack) {
    scroll((progress) => {
      const drift = (progress - 0.5) * 420;
      const scale = 1 + Math.min(progress, 1) * 0.02;
      polaroidTrack.style.transform = `translateX(${drift}px) scale(${scale})`;
    }, {
      target: polaroidContainer,
      offset: ["start start", "end end"],
    });
  }
}

