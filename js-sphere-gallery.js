/* ── 3D FIBONACCI SPHERE & CONSTELLATION GALLERY ── */
(function () {
  const images = [
    "foto/web/2T1xIQkCohwxUxR1S82bEDHq6MqrY5ADSJ5mkrYS.webp",
    "foto/web/9hcDutPqGNa4rDq9NjQDuVT4A5hkuiricJTKKiDZ.webp",
    "foto/web/Agustus05(1).webp",
    "foto/web/Agustus05(2).webp",
    "foto/web/Agustus05(4).webp",
    "foto/web/Agustus20(1).webp",
    "foto/web/Agustus20(2).webp",
    "foto/web/M4kb9GPRo9TUvbwmQYFB7P7tGUTq8leVCGnT4tfZ.webp",
    "foto/web/Nwn54zcfX3jQN3wNOdumfKrKUrzTSB8nvynhq9Om.webp",
    "foto/web/cxAmbPenkHNL723iTEjxYBHyN4hbxExRtIDl6Cs7.webp",
    "foto/web/eVgD6yqtDAs3YECb0t8BgBGmBwrl0QYEoYVAtXvD.webp",
    "foto/web/ziQRskNnSz0IXHlqQUrR7GTVLfXJ1iy3B9xWYVV9.webp"
  ];

  const textContent = [
    {
      title: "Pelukan & Tawa",
      desc: "Setiap foto menyimpan senyum tulus yang tak pernah usai."
    },
    {
      title: "Kehangatan Kebersamaan",
      desc: "Momen manis yang tercipta tanpa perlu kata-kata, hanya rasa nyaman."
    },
    {
      title: "Langkah Berdua",
      desc: "Menyusuri setiap cerita dan momen yang selalu membuat rindu."
    },
    {
      title: "Kenangan Abadi",
      desc: "Setiap kenangan terukir indah dan akan terus disimpan selamanya."
    }
  ];

  function initSphereGallery() {
    const sphere = document.getElementById("sphere");
    if (!sphere) return;

    const galleryItems = [...images, ...images].slice(0, 22);
    const radius = window.innerWidth < 768 ? 250 : 440;

    // 1. Generate Fibonacci Sphere 3D Layout
    galleryItems.forEach((src, i) => {
      const card = document.createElement("div");
      card.classList.add("clay-card");
      card.setAttribute("data-gallery", "");
      card.setAttribute("data-caption", "Kenangan Indah " + (i + 1));

      const img = document.createElement("img");
      img.src = src;
      img.alt = "Momen " + (i + 1);
      img.loading = "lazy";
      card.appendChild(img);

      const phi = Math.acos(1 - (2 * (i + 0.5)) / galleryItems.length);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);

      const rotY = Math.atan2(x, z) * (180 / Math.PI);
      const rotX = Math.asin(-y / radius) * (180 / Math.PI);

      card.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotY}deg) rotateX(${rotX}deg)`;
      sphere.appendChild(card);
    });

    // 2. Animate Sphere on Scroll
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);

      gsap.to(sphere, {
        rotateY: 360 * 1,
        rotateX: 25,
        ease: "none",
        scrollTrigger: {
          trigger: ".gallery-container",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.8,
          onUpdate: (self) => updateActiveCard(self.progress)
        }
      });

      const titleEl = document.getElementById("dynamic-title");
      const descEl = document.getElementById("dynamic-desc");
      const allCards = document.querySelectorAll(".clay-card");

      function updateActiveCard(progress) {
        const textIndex = Math.floor(progress * textContent.length) % textContent.length;

        if (titleEl && titleEl.innerText !== textContent[textIndex].title) {
          gsap.to([titleEl, descEl], {
            opacity: 0,
            duration: 0.2,
            onComplete: () => {
              if (titleEl) titleEl.innerText = textContent[textIndex].title;
              if (descEl) descEl.innerText = textContent[textIndex].desc;
              gsap.to([titleEl, descEl], { opacity: 1, duration: 0.2 });
            }
          });
        }

        const focusIndex = Math.floor(progress * galleryItems.length);
        allCards.forEach((card, idx) => {
          if (Math.abs(idx - focusIndex) < 2) {
            card.classList.add("active-card");
          } else {
            card.classList.remove("active-card");
          }
        });
      }

      // 3. Constellation Cards in Journey Section
      const constellation = document.getElementById("constellation");
      if (constellation) {
        const scatterPositions = [
          { top: "10%", left: "12%" },
          { top: "20%", left: "78%" },
          { top: "60%", left: "8%" },
          { top: "72%", left: "82%" },
          { top: "82%", left: "28%" },
          { top: "15%", left: "48%" }
        ];

        scatterPositions.forEach((pos, i) => {
          const card = document.createElement("div");
          card.classList.add("clay-card", "constellation-card");
          card.style.top = pos.top;
          card.style.left = pos.left;

          const rot = (Math.random() - 0.5) * 36;
          card.style.transform = `rotate(${rot}deg) scale(0.85)`;

          const img = document.createElement("img");
          img.src = images[i % images.length];
          card.appendChild(img);

          constellation.appendChild(card);
        });

        gsap.to(".constellation-card", {
          y: -90,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".journey-section",
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSphereGallery);
  } else {
    initSphereGallery();
  }
})();
