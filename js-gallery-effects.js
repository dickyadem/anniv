/* ── CLICK STICKER + PHOTO POP (gallery photos) ── */ (function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  function popPhoto(item) {
    const dir = Math.random() > 0.5 ? 1 : -1;
    gsap
      .timeline()
      .to(item, {
        scale: 1.045,
        rotate: dir * (1.2 + Math.random()),
        duration: 0.18,
        ease: "power2.out",
      })
      .to(item, {
        scale: 1,
        rotate: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.5)",
      });
  }
  const stickerIcons = [
    '<svg viewBox="0 0 24 24"><path d="M12 2 L13.8 9.2 L21 12 L13.8 14.8 L12 22 L10.2 14.8 L3 12 L10.2 9.2 Z"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M9 18V5l10-2v13"/><circle cx="7" cy="18" r="2.2" fill="currentColor" stroke="none"/><circle cx="17" cy="16" r="2.2" fill="currentColor" stroke="none"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M3 12 L21 3 L14 21 L11 13 L3 12 Z"/></svg>',
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="2.6"/><circle cx="12" cy="17" r="2.6"/><circle cx="7" cy="12" r="2.6"/><circle cx="17" cy="12" r="2.6"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',
  ];
  function spawnSticker(x, y) {
    const el = document.createElement("div");
    el.className = "click-sticker";
    el.innerHTML =
      stickerIcons[Math.floor(Math.random() * stickerIcons.length)];
    el.style.left = x + "px";
    el.style.top = y + "px";
    document.body.appendChild(el);
    gsap.fromTo(
      el,
      { opacity: 0, scale: 0.4, y: 0 },
      {
        opacity: 1,
        scale: 1,
        y: -46,
        duration: 0.55,
        ease: "power2.out",
        onComplete: () => {
          gsap.to(el, {
            opacity: 0,
            y: -70,
            duration: 0.5,
            ease: "power1.in",
            onComplete: () => el.remove(),
          });
        },
      },
    );
  }
  document.querySelectorAll("[data-gallery]").forEach((item) => {
    item.addEventListener("click", (e) => {
      spawnSticker(e.clientX, e.clientY);
      popPhoto(item);
    });
  });
})();
