/* ── INTRO OVERLAY ── */ document.addEventListener('DOMContentLoaded', function() {
 const overlay = document.getElementById('js-intro');
  const audio = document.getElementById('js-music');
  const musicBtn = document.getElementById('js-music-btn');
  
  if (overlay && audio) {
    audio.volume = 0.35;
    
    // Klik pada overlay untuk menutup
    overlay.addEventListener('click', function(e) {
      // Jika klik di dalam card (selain hint), abaikan agar tidak ketutup
      if (e.target.closest('.intro-card') && !e.target.closest('.intro-hint')) return;
      
      // Tutup dengan animasi
      overlay.classList.add('is-closing');
      
      // Putar musik
      audio.play()
        .then(() => {
          if (musicBtn) musicBtn.classList.remove('muted');
        })
        .catch(() => {});
      
      // Hapus overlay dari DOM setelah transisi selesai
      setTimeout(function() {
        overlay.style.display = 'none';
      }, 900);
    });
    
    // Tombol musik (toggle)
    if (musicBtn) {
      musicBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        if (audio.paused) {
          audio.play()
            .then(() => musicBtn.classList.remove('muted'))
            .catch(() => {});
        } else {
          audio.pause();
          musicBtn.classList.add('muted');
        }
      });
    }
  }

  // ==========================================
  // 2. HERO ANIMATIONS (dijalankan setelah DOM ready)
  // ==========================================
  if (document.querySelector('.hero')) {
    
    // --- 2a. Partikel di background ---
    const particlesContainer = document.getElementById('js-hero-particles');
    if (particlesContainer && typeof anime !== 'undefined') {
      for (let i = 0; i < 30; i++) {
        const p = document.createElement('span');
        const size = 2 + Math.random() * 4;
        const colors = ['#d4af37', '#f5e6c8', '#ffffff', '#b8860b'];
        p.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          background: ${colors[Math.floor(Math.random() * colors.length)]};
          border-radius: 50%;
          top: ${Math.random() * 100}%;
          left: ${Math.random() * 100}%;
          opacity: ${0.15 + Math.random() * 0.3};
          pointer-events: none;
          box-shadow: 0 0 8px rgba(184,134,11,0.15);
        `;
        particlesContainer.appendChild(p);
        
        anime({
          targets: p,
          translateX: function() { return anime.random(-50, 50); },
          translateY: function() { return anime.random(-50, 50); },
          opacity: [0.2, 0.5, 0.2],
          duration: function() { return anime.random(4000, 8000); },
          easing: 'easeInOutSine',
          direction: 'alternate',
          loop: true,
          delay: i * 150,
        });
      }
    }

    // --- 2b. Timeline text reveal ---
    if (typeof anime !== 'undefined') {
      const tl = anime.timeline({
        easing: 'easeOutCubic',
        duration: 1000,
      });

      const badge = document.getElementById('js-hero-badge');
      const titleLine1 = document.querySelector('.title-line:first-child');
      const titleLine2 = document.querySelector('.title-line:last-child');
      const rule = document.getElementById('js-hero-rule');
      const tagline = document.getElementById('js-hero-tagline');
      const dateGroup = document.querySelector('.hero-date-group');
      const scrollIndicator = document.getElementById('js-scroll-indicator');

      if (badge) {
        tl.add({
          targets: badge,
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 700,
        }, 200);
      }

      if (titleLine1) {
        tl.add({
          targets: titleLine1,
          opacity: [0, 1],
          translateY: [40, 0],
          duration: 900,
        }, 400);
      }

      if (titleLine2) {
        tl.add({
          targets: titleLine2,
          opacity: [0, 1],
          translateY: [40, 0],
          duration: 900,
        }, 600);
      }

      if (rule) {
        tl.add({
          targets: rule,
          width: ['0%', '60%'],
          opacity: [0, 1],
          duration: 800,
          easing: 'easeInOutQuad',
        }, 1000);
      }

      if (tagline) {
        tl.add({
          targets: tagline,
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 700,
        }, 1400);
      }

      if (dateGroup) {
        tl.add({
          targets: dateGroup,
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 700,
        }, 1600);
      }

      if (scrollIndicator) {
        tl.add({
          targets: scrollIndicator,
          opacity: [0, 1],
          duration: 500,
        }, 2000);
      }

      // --- 2c. Hover effect pada title (letter-spacing) ---
      document.querySelectorAll('.title-line').forEach(function(line) {
        line.addEventListener('mouseenter', function() {
          anime({
            targets: line,
            letterSpacing: ['0em', '0.06em'],
            duration: 400,
            easing: 'easeOutQuad',
          });
        });
        line.addEventListener('mouseleave', function() {
          anime({
            targets: line,
            letterSpacing: ['0.06em', '0em'],
            duration: 400,
            easing: 'easeInQuad',
          });
        });
      });

      // --- 2d. Parallax scroll ---
      const hero = document.querySelector('.hero');
      const title = document.querySelector('.hero-title');
      const taglineEl = document.getElementById('js-hero-tagline');
      const badgeEl = document.getElementById('js-hero-badge');

      window.addEventListener('scroll', function() {
        if (!hero) return;
        const scrollY = window.scrollY;
        const heroHeight = hero.offsetHeight;
        const progress = Math.min(scrollY / heroHeight, 1);
        
        if (title) {
          title.style.transform = 'translateY(' + (progress * -80) + 'px)';
          title.style.opacity = 1 - progress * 0.5;
        }
        if (taglineEl) {
          taglineEl.style.opacity = 1 - progress * 0.8;
        }
        if (badgeEl) {
          badgeEl.style.opacity = 1 - progress * 0.9;
        }
      });
    }
  }
})();