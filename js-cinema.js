/* ── CINEMA REEL LOGIC ── */
(function () {
  const video = document.getElementById("js-cinema-video");
  const source = document.getElementById("js-cinema-source");
  const audioBtn = document.getElementById("js-cinema-audio-btn");
  const titleEl = document.getElementById("js-cinema-video-title");
  const subEl = document.getElementById("js-cinema-video-sub");
  const cards = document.querySelectorAll(".reel-thumb-card");
  if (!video || !cards.length) return;

  /* Ganti video saat kartu dipilih */
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      cards.forEach((c) => c.classList.remove("is-active"));
      card.classList.add("is-active");
      const videoSrc = card.getAttribute("data-video");
      const videoTitle = card.getAttribute("data-title");
      const videoSub = card.getAttribute("data-sub");

      if (videoTitle) {
        const parts = videoTitle.split(" ");
        const firstWord = parts[0] || "";
        const rest = parts.slice(1).join(" ");
        titleEl.innerHTML = `<em>${firstWord}</em>${rest ? " " + rest : ""}`;
      } else {
        titleEl.textContent = "";
      }
      subEl.textContent = videoSub || "";
      source.src = videoSrc;
      video.load();
      video.play().catch(() => {});
    });
  });

  /* Tombol audio */
  audioBtn.addEventListener("click", () => {
    video.muted = !video.muted;
    audioBtn.textContent = video.muted ? "🔇" : "🔊";
  });

  /* Autoplay saat section masuk viewport */
  const cinemaObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.3 }
  );
  cinemaObserver.observe(document.getElementById("js-cinema-stage"));

// =============================================
// CAROUSEL SPLIT SECTION - DOTS DINAMIS
// =============================================
(function initCarousel() {
  const track = document.getElementById('js-carousel-track');
  if (!track) return;

  const slides = track.querySelectorAll('.split-carousel-slide');
  const totalSlides = slides.length;
  if (totalSlides === 0) return;

  // --- 1. Buat Dots Secara Otomatis ---
  const dotsContainer = document.getElementById('js-carousel-dots');
  if (!dotsContainer) return;
  dotsContainer.innerHTML = ''; // Bersihkan dulu

  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dotsContainer.appendChild(dot);
  }

  // Ambil semua dot yang baru dibuat
  const dots = dotsContainer.querySelectorAll('span');

  // --- 2. Variabel & Fungsi Kontrol ---
  let currentIndex = 0;
  let interval;

  function goToSlide(index) {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;
    currentIndex = index;

    // Geser track
    // track.style.transform = `translateX(-${currentIndex * 100}%)`;
  const { animate } = window.Motion; // Ambil fungsi animate dari Motion

  animate(track, {
    x: `-${currentIndex * 100}%` // Geser track
  }, {
    type: "spring",      // <--- Gunakan animasi spring!
    stiffness: 300,      // Kekakuan (semakin tinggi, semakin kencang)
    damping: 30,         // Peredam (semakin tinggi, semakin cepat berhenti)
    mass: 1              // Massa (semakin tinggi, semakin terasa 'berat')
  });
    // Update class 'active' pada dots
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  function startAutoPlay() {
    if (interval) clearInterval(interval);
    interval = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 4000); // Ganti setiap 4 detik
  }

  // --- 3. Event Listener (Pakai Delegasi) ---
  dotsContainer.addEventListener('click', function (e) {
    const dot = e.target.closest('span');
    if (!dot) return;

    // Cari tahu index dot yang diklik
    const index = Array.from(dots).indexOf(dot);
    if (index === -1) return;

    clearInterval(interval); // Stop autoplay sementara
    goToSlide(index);
    startAutoPlay(); // Jalankan ulang autoplay
  });

  // --- 4. Hover (Berhenti saat kursor di atas) ---
  const container = document.querySelector('.split-photo');
  container.addEventListener('mouseenter', () => clearInterval(interval));
  container.addEventListener('mouseleave', startAutoPlay);

  // --- 5. Mulai Autoplay ---
  startAutoPlay();
})();
})();