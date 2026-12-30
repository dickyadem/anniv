/* ?? CINEMA REEL LOGIC ?? */
(function () {
  const section = document.querySelector(".cinema-reel-section");
  const video = document.getElementById("js-cinema-video");
  const source = document.getElementById("js-cinema-source");
  const audioBtn = document.getElementById("js-cinema-audio-btn");
  const titleEl = document.getElementById("js-cinema-video-title");
  const subEl = document.getElementById("js-cinema-video-sub");
  const cards = [...document.querySelectorAll(".reel-thumb-card")];
  if (!section || !video || !source || !cards.length) return;

  let activeIndex = Math.max(0, cards.findIndex((card) => card.classList.contains("is-active")));
  let isInViewport = false;
  let loadToken = 0;
  let pendingMediaHandlers = null;

  function clearPendingMediaHandlers() {
    if (!pendingMediaHandlers) return;
    video.removeEventListener("loadeddata", pendingMediaHandlers);
    video.removeEventListener("error", pendingMediaHandlers);
    pendingMediaHandlers = null;
  }

  function syncCard(index) {
    activeIndex = (index + cards.length) % cards.length;
    cards.forEach((card, cardIndex) => {
      const active = cardIndex === activeIndex;
      card.classList.toggle("is-active", active);
      card.setAttribute("aria-pressed", String(active));
    });

    const card = cards[activeIndex];
    const title = card.dataset.title || "";
    const [firstWord, ...rest] = title.split(" ");
    titleEl.innerHTML = title ? `<em>${firstWord}</em>${rest.length ? ` ${rest.join(" ")}` : ""}` : "";
    subEl.textContent = card.dataset.sub || "";
  }

  function playSelectedVideo() {
    if (!isInViewport) return;
    const card = cards[activeIndex];
    const nextSrc = card.dataset.video;
    if (!nextSrc) return;

    if (source.getAttribute("src") === nextSrc && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      video.style.opacity = "1";
      video.play().catch(() => {});
      return;
    }

    const requestToken = ++loadToken;
    clearPendingMediaHandlers();
    video.pause();
    video.style.opacity = "0";

    // Release the previous media resource before assigning the next playlist item.
    source.removeAttribute("src");
    video.removeAttribute("src");
    video.load();

    const showAndPlay = (event) => {
      clearPendingMediaHandlers();
      if (requestToken !== loadToken) return;
      video.style.opacity = "1";
      if (event.type === "loadeddata" && isInViewport) video.play().catch(() => {});
    };
    pendingMediaHandlers = showAndPlay;
    video.addEventListener("loadeddata", showAndPlay);
    video.addEventListener("error", showAndPlay);
    source.setAttribute("src", nextSrc);
    video.preload = "metadata";
    video.load();
  }

  function selectVideo(index) {
    syncCard(index);
    playSelectedVideo();
  }

  cards.forEach((card, index) => {
    card.addEventListener("click", () => selectVideo(index));
    card.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      selectVideo(index);
    });
  });

  video.addEventListener("ended", () => selectVideo(activeIndex + 1));

  audioBtn.addEventListener("click", () => {
    video.muted = !video.muted;
    audioBtn.textContent = video.muted ? "\u{1F507}" : "\u{1F50A}";
    audioBtn.setAttribute("aria-pressed", String(!video.muted));
  });

  syncCard(activeIndex);
  audioBtn.setAttribute("aria-pressed", String(!video.muted));

  const cinemaObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      isInViewport = entry.isIntersecting && entry.intersectionRatio >= 0.35;
      if (isInViewport) playSelectedVideo();
      else video.pause();
    });
  }, { threshold: 0.35 });
  cinemaObserver.observe(section);
})();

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
