/* ── DAYS COUNTER ── */
(function () {
  const start = new Date('2026-01-29T00:00:00');
  const el = document.getElementById('js-counter');
  if (el) {
    function update() {
      el.textContent = Math.floor((Date.now() - start) / 86400000).toLocaleString('id-ID');
    }
    update();
  }
})();

/* ── SYNCHRONIZED FLOATING LYRICS PLAYER (Official LRC Timestamps) ── */
(function () {
  const lyrics = [
    { time: 0, text: " ", next: "Sepi menerpa" },
    { time: 25.59, text: "Sepi menerpa", next: "Selimuti kabut jiwa" },
    { time: 29.92, text: "Selimuti kabut jiwa", next: "Menjelma dirimu" },
    { time: 36.66, text: "Menjelma dirimu", next: "Dalam untaian kata rindu" },
    { time: 41.90, text: "Dalam untaian kata rindu", next: "Semoga jarak yang terbentang ini" },
    { time: 49.99, text: "Semoga jarak yang terbentang ini", next: "Segera mereda" },
    { time: 57.01, text: "Segera mereda", next: "Merubah rindu yang meradang ini" },
    { time: 61.81, text: "Merubah rindu yang meradang ini", next: "Jadi kabar bahagia" },
    { time: 68.92, text: "Jadi kabar bahagia", next: "Di kala hujan turun deras" },

    { time: 74.51, text: "Di kala hujan turun deras", next: "Kala rindunya merasuk jiwa" },
    { time: 80.40, text: "Kala rindunya merasuk jiwa", next: "Tenangkan dirimu, aku bersamamu" },
    { time: 87.42, text: "Tenangkan dirimu, aku bersamamu", next: "Walau tak kupeluk tubuhmu" },
    { time: 92.95, text: "Walau tak kupeluk tubuhmu", next: "Ataupun saat gelap tiba" },
    { time: 98.21, text: "Ataupun saat gelap tiba", next: "Mungkin hanya lentera intuisimu" },
    { time: 104.13, text: "Mungkin hanya lentera intuisimu", next: "Yang 'kan membawaku" },
    { time: 110.76, text: "Yang 'kan membawaku", next: "Membasuh perih di hatimu" },
    { time: 114.14, text: "Membasuh perih di hatimu", next: "Jangan pergi dulu, oh, sayang" },

    { time: 124.08, text: "Jangan pergi dulu, oh, sayang", next: "Tetap bersamaku" },
    { time: 130.37, text: "Tetap bersamaku", next: "Ku tahu semua takkan mudah" },
    { time: 134.87, text: "Ku tahu semua takkan mudah", next: "Ku tahu semua takkan mudah" },
    { time: 137.81, text: "Ku tahu semua takkan mudah", next: "Jalannya pun akan panjang" },
    { time: 140.76, text: "Jalannya pun akan panjang", next: "Jalannya pun akan panjang" },
    { time: 143.73, text: "Jalannya pun akan panjang", next: "Namun, percayalah" },
    { time: 146.60, text: "Namun, percayalah", next: "Kita akan lewati berdua" },
    { time: 149.70, text: "Kita akan lewati berdua", next: "Di kala hujan turun deras" },

    { time: 154.54, text: "Di kala hujan turun deras", next: "Pekatnya badai mungkin terasa" },
    { time: 160.42, text: "Pekatnya badai mungkin terasa", next: "Tenangkan dirimu, aku bersamamu" },
    { time: 167.46, text: "Tenangkan dirimu, aku bersamamu", next: "Walau tak kupeluk tubuhmu" },
    { time: 172.90, text: "Walau tak kupeluk tubuhmu (Peluk aku)", next: "Ataupun saat gelap tiba" },
    { time: 178.23, text: "Ataupun saat gelap tiba", next: "Mungkin hanya lentera intuisimu" },
    { time: 184.14, text: "Mungkin hanya lentera intuisimu", next: "Yang 'kan membawaku" },
    { time: 190.76, text: "Yang 'kan membawaku", next: "Membasuh perih di hatimu" },
    { time: 194.12, text: "Membasuh perih di hatimu", next: "✨" },
    { time: 199.66, text: " ", next: "" }
  ];

  const audio = document.getElementById('js-music');
  const floatCurrentEl = document.getElementById('js-float-lyric-current');
  const floatNextEl = document.getElementById('js-float-lyric-next');

  if (!audio) return;

  let currentIndex = -1;

  function updateLyrics() {
    const curTime = audio.currentTime;
    let foundIndex = 0;

    for (let i = lyrics.length - 1; i >= 0; i--) {
      if (curTime >= lyrics[i].time) {
        foundIndex = i;
        break;
      }
    }

    if (foundIndex !== currentIndex) {
      currentIndex = foundIndex;
      const item = lyrics[currentIndex];

      if (floatCurrentEl) {
        floatCurrentEl.style.opacity = '0';
        floatCurrentEl.style.transform = 'translateY(4px)';
        setTimeout(function () {
          floatCurrentEl.textContent = item.text;
          floatCurrentEl.style.opacity = '1';
          floatCurrentEl.style.transform = 'translateY(0)';
        }, 180);
      }

      if (floatNextEl) {
        floatNextEl.style.opacity = '0';
        setTimeout(function () {
          floatNextEl.textContent = item.next ? item.next : '';
          floatNextEl.style.opacity = '0.55';
        }, 180);
      }
    }
  }

  audio.addEventListener('timeupdate', updateLyrics);
})();
