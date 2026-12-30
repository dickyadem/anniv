/* ── 3D CAROUSEL GALLERY & CLICK STICKER ── */
(function () {
  // Expanding cards for the Galeri Kenangan section.
  const options = document.querySelectorAll(".options .option");
  options.forEach((option) => {
    const activate = () => {
      options.forEach((item) => {
        const active = item === option;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      option.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    };

    option.addEventListener("mouseenter", activate);
    option.addEventListener("click", activate);
    option.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      activate();
    });
  });

  // 1. STICKER EFFECT
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const stickerIcons = [
      '<svg viewBox="0 0 24 24"><path d="M12 2 L13.8 9.2 L21 12 L13.8 14.8 L12 22 L10.2 14.8 L3 12 L10.2 9.2 Z"/></svg>',
      '<svg viewBox="0 0 24 24"><path d="M9 18V5l10-2v13"/><circle cx="7" cy="18" r="2.2" fill="currentColor" stroke="none"/><circle cx="17" cy="16" r="2.2" fill="currentColor" stroke="none"/></svg>',
      '<svg viewBox="0 0 24 24"><path d="M3 12 L21 3 L14 21 L11 13 L3 12 Z"/></svg>',
      '<svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="2.6"/><circle cx="12" cy="17" r="2.6"/><circle cx="7" cy="12" r="2.6"/><circle cx="17" cy="12" r="2.6"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',
    ];
    function spawnSticker(x, y) {
      const el = document.createElement("div");
      el.className = "click-sticker";
      el.innerHTML = stickerIcons[Math.floor(Math.random() * stickerIcons.length)];
      el.style.left = x + "px";
      el.style.top = y + "px";
      document.body.appendChild(el);
      if (typeof gsap !== 'undefined') {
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
          }
        );
      } else {
        setTimeout(() => el.remove(), 1000);
      }
    }
    document.querySelectorAll("[data-gallery]").forEach((item) => {
      item.addEventListener("click", (e) => {
        spawnSticker(e.clientX, e.clientY);
      });
    });
  }

  // 2. 3D SPINNING CAROUSEL
  var radius = window.innerWidth < 600 ? 250 : 300;
  var autoRotate = true;
  var rotateSpeed = -60;
  var imgWidth = 120;
  var imgHeight = 165;

  function init3DCarousel() {
    var obox = document.getElementById('drag-container');
    var ospin = document.getElementById('spin-container');
    if (!obox || !ospin) return;

    var aImg = ospin.getElementsByTagName('img');
    var aVid = ospin.getElementsByTagName('video');
    var aEle = [...aImg, ...aVid];

    ospin.style.width = imgWidth + "px";
    ospin.style.height = imgHeight + "px";

    var ground = document.getElementById('ground');
    if (ground) {
      ground.style.width = radius * 3 + "px";
      ground.style.height = radius * 3 + "px";
    }

    function init(delayTime) {
      for (var i = 0; i < aEle.length; i++) {
        aEle[i].style.transform = "rotateY(" + (i * (360 / aEle.length)) + "deg) translateZ(" + radius + "px)";
        aEle[i].style.transition = "transform 1s";
        aEle[i].style.transitionDelay = delayTime || (aEle.length - i) / 4 + "s";
      }
    }

    function applyTransform(obj) {
      if (tY > 180) tY = 180;
      if (tY < 0) tY = 0;
      obj.style.transform = "rotateX(" + (-tY) + "deg) rotateY(" + (tX) + "deg)";
    }

    function playSpin(yes) {
      ospin.style.animationPlayState = (yes ? 'running' : 'paused');
    }

    var desX = 0, desY = 0, tX = 0, tY = 10;

    if (autoRotate) {
      var animationName = (rotateSpeed > 0 ? 'spin' : 'spinRevert');
      ospin.style.animation = `${animationName} ${Math.abs(rotateSpeed)}s infinite linear`;
    }

    var isDragging = false;
    var startX = 0, startY = 0;

    obox.addEventListener('pointerdown', function (e) {
      clearInterval(obox.timer);
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;

      function onPointerMove(e) {
        if (!isDragging) return;
        var nX = e.clientX, nY = e.clientY;
        desX = nX - startX;
        desY = nY - startY;
        tX += desX * 0.1;
        tY += desY * 0.1;
        applyTransform(obox);
        startX = nX;
        startY = nY;
      }

      function onPointerUp() {
        isDragging = false;
        document.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('pointerup', onPointerUp);
        obox.timer = setInterval(function () {
          desX *= 0.95;
          desY *= 0.95;
          tX += desX * 0.1;
          tY += desY * 0.1;
          applyTransform(obox);
          playSpin(false);
          if (Math.abs(desX) < 0.5 && Math.abs(desY) < 0.5) {
            clearInterval(obox.timer);
            playSpin(true);
          }
        }, 17);
      }

      document.addEventListener('pointermove', onPointerMove);
      document.addEventListener('pointerup', onPointerUp);
    });

    obox.addEventListener('wheel', function (e) {
      var d = e.deltaY / 20 || -e.detail;
      radius += d;
      init(1);
    }, { passive: true });

    setTimeout(function () { init(); }, 100);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init3DCarousel);
  } else {
    init3DCarousel();
  }
})();
