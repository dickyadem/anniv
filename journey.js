/* ============================================================
   JOURNEY / MOTORAN BERDUA — EKSTRAKSI JAVASCRIPT
   Sumber: dating_with_lover_motoran_berdua_10_destinasi.html
   ============================================================ */

/* =====================================================================
 * 1. ROUTES_DATA
 * 10 rute motoran berdua mulai dari Jl. Citra Villa Wanasari, Cibitung
 * [-6.2505, 107.0910] dengan koordinat monotonik mengikuti koridor jalan.
 * ===================================================================== */
const START_COORD = [-6.2505, 107.0910];

const ROUTES_DATA = [
  {
    id: 'summarecon-bekasi',
    shortName: 'Summarecon Bekasi',
    fullTitle: 'SUMMARECON MALL BEKASI',
    startLabel: 'START: Citra Villa',
    finishLabel: 'DATE: Summarecon Bekasi',
    icon: '💖',
    distance: '13.8 KM',
    duration: '~35 mnt',
    tip: 'Spot klasik malam minggu: jalan santai di Downtown Walk sambil makan malam dan ngopi berdua.',
    color: '#f43f5e',
    tags: ['Night Ride', 'Downtown Walk', 'Dinner & Kopi'],
    waypoints: [
      { name: 'Jl. Citra Villa Wanasari', note: 'Jemput dulu, pastikan helm klik', coords: START_COORD },
      { name: 'Jl. Bosih Raya', note: 'Angin malam mulai terasa sejuk', coords: [-6.2555, 107.0865] },
      { name: 'Jl. Imam Bonjol Cibitung', note: 'Masuk jalur utama Cibitung', coords: [-6.2610, 107.0825] },
      { name: 'Jl. Sultan Hasanuddin Tambun', note: 'Meluncur santai bareng lampu kota', coords: [-6.2605, 107.0640] },
      { name: 'Jl. Diponegoro Tambun', note: 'Ngobrol random sepanjang jalan', coords: [-6.2592, 107.0440] },
      { name: 'Simpang Bulak Kapal', note: 'Masuk wilayah Kota Bekasi', coords: [-6.2565, 107.0225] },
      { name: 'Jl. Ir. H. Juanda Bekasi Timur', note: 'Suasana malam makin hidup', coords: [-6.2485, 107.0135] },
      { name: 'Jl. Ahmad Yani / Stasiun Bekasi', note: 'Sebentar lagi naik flyover', coords: [-6.2385, 107.0015] },
      { name: 'Flyover KH Noer Ali', note: 'Lampu kota cantik dari atas flyover', coords: [-6.2310, 106.9998] },
      { name: 'Summarecon Mall Bekasi', note: 'Sampai! Waktunya dinner & ngopi berdua', coords: [-6.2261, 107.0012] },
    ],
  },
  {
    id: 'alun-alun-bekasi',
    shortName: 'Alun-Alun Bekasi',
    fullTitle: 'ALUN-ALUN M. HASIBUAN BEKASI',
    startLabel: 'START: Citra Villa',
    finishLabel: 'DATE: Alun-Alun Bekasi',
    icon: '🍢',
    distance: '12.5 KM',
    duration: '~32 mnt',
    tip: 'Cocok buat jajan malam santai, cari minuman hangat, dan duduk ngobrol di area terbuka.',
    color: '#fb7185',
    tags: ['Jajan Malam', 'Street Food', 'Santai'],
    waypoints: [
      { name: 'Jl. Citra Villa Wanasari', note: 'Berangkat cari jajan malam berdua', coords: START_COORD },
      { name: 'Jl. Bosih Raya', note: 'Keluar komplek dengan santai', coords: [-6.2562, 107.0858] },
      { name: 'Jl. Teuku Umar Cibitung', note: 'Lampu jalan mulai ramai', coords: [-6.2612, 107.0785] },
      { name: 'Pasar Tambun', note: 'Pelan-pelan lewat area pasar', coords: [-6.2608, 107.0620] },
      { name: 'Jl. Diponegoro Tambun', note: 'Diskusi mau jajan apa nanti', coords: [-6.2594, 107.0410] },
      { name: 'Simpang Bulak Kapal', note: 'Belok ke arah pusat kota', coords: [-6.2565, 107.0225] },
      { name: 'Jl. Ir. H. Juanda Bekasi', note: 'Aroma street food mulai tercium', coords: [-6.2488, 107.0130] },
      { name: 'Jl. M. Hasibuan Bekasi', note: 'Cari parkir motor yang aman', coords: [-6.2442, 107.0038] },
      { name: 'Alun-Alun M. Hasibuan Bekasi', note: 'Sampai! Waktunya jajan & duduk santai', coords: [-6.2415, 106.9990] },
    ],
  },
  {
    id: 'ki-demang-bogor',
    shortName: 'Ki Demang Bogor',
    fullTitle: 'KI DEMANG COFFEE & RESTO (GUNUNG BATU)',
    startLabel: 'START: Citra Villa',
    finishLabel: 'DATE: Ki Demang Bogor',
    icon: '??',
    distance: '48.5 KM',
    duration: '~1 jam 40 mnt',
    tip: 'Touring pagi/sore via Jonggol?Sukamakmur. Pastikan kondisi rem & mesin prima karena jalur menanjak di kaki Gunung Batu.',
    color: '#10b981',
    tags: ['Mountain Ride', 'Gunung Batu', 'View Alam'],
    waypoints: [
      { name: 'Jl. Citra Villa Wanasari', note: 'Start touring ke arah Bogor Timur', coords: START_COORD },
      { name: 'Jl. Raya Setu ? Cibitung', note: 'Gas santai keluar kawasan Cibitung', coords: [-6.2980, 107.0720] },
      { name: 'Setu (Perbatasan Bekasi ? Bogor)', note: 'Masuk jalur penghubung ke Cileungsi', coords: [-6.3520, 107.0510] },
      { name: 'Cileungsi ? Narogong', note: 'Lanjut belok ke arah Jonggol', coords: [-6.4025, 106.9950] },
      { name: 'Jl. Raya Jonggol', note: 'Udara mulai terasa lebih sejuk', coords: [-6.4620, 107.0280] },
      { name: 'Pasar Jonggol ? Dayeuh', note: 'Belok selatan menuju Sukamakmur', coords: [-6.5120, 107.0490] },
      { name: 'Jalur Tanjakan Sukamakmur', note: 'Mulai nanjak, pegangan yang erat', coords: [-6.5640, 107.0485] },
      { name: 'Kaki Gunung Batu Jonggol', note: 'Tebing Gunung Batu sudah di depan mata', coords: [-6.6038, 107.0519] },
      { name: 'Ki Demang Coffee & Resto', note: 'Sampai! Ngopi adem sambil lihat Gunung Batu', coords: [-6.6057, 107.0501] },
    ],
  },
  {
    id: 'mall-galaxy',
    shortName: 'Mall Galaxy',
    fullTitle: 'MALL GALAXY (GRAND GALAXY PARK)',
    startLabel: 'START: Citra Villa',
    finishLabel: 'DATE: Mall Galaxy',
    icon: '✨',
    distance: '16.5 KM',
    duration: '~42 mnt',
    tip: 'Lewat Kalimalang terus masuk boulevard Galaxy yang penuh cafe & tempat makan cozy.',
    color: '#fb923c',
    tags: ['Cafe Hopping', 'Boulevard', 'Malam Minggu'],
    waypoints: [
      { name: 'Jl. Citra Villa Wanasari', note: 'Gas santai menuju Galaxy', coords: START_COORD },
      { name: 'Jl. Imam Bonjol Cibitung', note: 'Masuk jalur utama ke barat', coords: [-6.2610, 107.0815] },
      { name: 'Tambun', note: 'Meluncur santai di bawah lampu jalan', coords: [-6.2602, 107.0600] },
      { name: 'Simpang Bulak Kapal', note: 'Ambil arah Kalimalang', coords: [-6.2565, 107.0225] },
      { name: 'Jl. Joyomartono', note: 'Angin malam makin terasa segar', coords: [-6.2528, 107.0110] },
      { name: 'Kalimalang (Jl. KH Noer Ali)', note: 'Jalur favorit buat night ride', coords: [-6.2498, 106.9960] },
      { name: 'Caman / Simpang Galaxy', note: 'Belok selatan masuk area Galaxy', coords: [-6.2562, 106.9810] },
      { name: 'Jl. Pulo Ribung', note: 'Deretan lampu cafe mulai kelihatan', coords: [-6.2645, 106.9765] },
      { name: 'Grand Galaxy Boulevard', note: 'Suasana hidup, cocok foto bareng', coords: [-6.2712, 106.9752] },
      { name: 'Grand Galaxy Park', note: 'Sampai! Waktunya pilih cafe favorit', coords: [-6.2756, 106.9746] },
    ],
  },
  {
    id: 'bekasi-cyber-park',
    shortName: 'Bekasi Cyber Park',
    fullTitle: 'BEKASI CYBER PARK (BCP)',
    startLabel: 'START: Citra Villa',
    finishLabel: 'DATE: BCP Bekasi',
    icon: '🛍️',
    distance: '13.2 KM',
    duration: '~33 mnt',
    tip: 'Akses mudah dekat simpang Bekasi Barat, pas buat cari makan malam & jalan santai indoor.',
    color: '#f472b6',
    tags: ['Indoor Date', 'Kuliner', 'Akses Cepat'],
    waypoints: [
      { name: 'Jl. Citra Villa Wanasari', note: 'Berangkat santai ke arah barat', coords: START_COORD },
      { name: 'Jl. Imam Bonjol Cibitung', note: 'Cek kaca spion, melaju stabil', coords: [-6.2608, 107.0810] },
      { name: 'Jl. Sultan Hasanuddin Tambun', note: 'Angin sore menuju malam', coords: [-6.2604, 107.0615] },
      { name: 'Jl. Diponegoro', note: 'Ngobrol seru sambil jalan lurus', coords: [-6.2588, 107.0390] },
      { name: 'Simpang Bulak Kapal', note: 'Masuk area Kota Bekasi', coords: [-6.2565, 107.0225] },
      { name: 'Jl. Ir. H. Juanda', note: 'Jalur kota mulai ramai', coords: [-6.2485, 107.0110] },
      { name: 'Jl. M. Hasibuan', note: 'Mendekati simpang Bekasi Barat', coords: [-6.2468, 106.9990] },
      { name: 'Simpang Tol Bekasi Barat', note: 'Ambil arah Jl. KH Noer Ali', coords: [-6.2478, 106.9942] },
      { name: 'Bekasi Cyber Park (BCP)', note: 'Sampai! Parkir rapi lalu masuk bareng', coords: [-6.2483, 106.9912] },
    ],
  },
  {
    id: 'living-world-bekasi', shortName: 'Living World Bekasi',
    fullTitle: 'LIVING WORLD BEKASI (GRAND WISATA)', startLabel: 'START: Citra Villa',
    finishLabel: 'DATE: Living World', icon: '??', distance: '9.2 KM', duration: '~23 mnt',
    tip: 'Rute dekat & nyaman dari Cibitung, area outdoor mall-nya adem buat jalan berdua.',
    color: '#34d399', tags: ['Rute Dekat', 'Mall Baru', 'Outdoor Cozy'],
    waypoints: [
      { name: 'Jl. Citra Villa Wanasari', note: 'Date santai jarak dekat hari ini', coords: START_COORD },
      { name: 'Jl. Bosih / Stasiun Cibitung', note: 'Lewat area ramai Stasiun Cibitung', coords: [-6.2585, 107.0835] },
      { name: 'Flyover Grand Wisata', note: 'Masuk kawasan Grand Wisata', coords: [-6.2725, 107.0545] },
      { name: 'Living World Grand Wisata', note: 'Sampai! Waktunya jalan & kulineran', coords: [-6.2815, 107.0432] },
    ],
  },
  {
    id: 'aeon-deltamas',
    shortName: 'AEON Deltamas',
    fullTitle: 'AEON MALL DELTAMAS CIKARANG',
    startLabel: 'START: Citra Villa',
    finishLabel: 'DATE: AEON Deltamas',
    icon: '🍣',
    distance: '21.5 KM',
    duration: '~48 mnt',
    tip: 'Touring santai ke Cikarang Pusat! Paling seru berburu sushi & dessert sore menjelang malam.',
    color: '#f97316',
    tags: ['Long Ride', 'Sushi Date', 'Deltamas'],
    waypoints: [
      { name: 'Jl. Citra Villa Wanasari', note: 'Touring santai ke Deltamas!', coords: START_COORD },
      { name: 'Jl. Teuku Umar Cibitung', note: 'Gas pelan arah timur', coords: [-6.2615, 107.1010] },
      { name: 'Jl. Fatahillah Cikarang Barat', note: 'Jalur utama mulai terbuka', coords: [-6.2685, 107.1155] },
      { name: 'Kawasan MM2100', note: 'Jalan lebar, angin kencang dikit', coords: [-6.2920, 107.1185] },
      { name: 'Jl. Inspeksi Kalimalang', note: 'Menyusuri sisi jalur air ke timur', coords: [-6.3110, 107.1360] },
      { name: 'Sukamahi / Cikarang Pusat', note: 'Langit luas, suasana tenang', coords: [-6.3320, 107.1550] },
      { name: 'Boulevard Kota Deltamas', note: 'Kawasan hijau super rapi', coords: [-6.3485, 107.1710] },
      { name: 'Simpang AEON Deltamas', note: 'Mall megah mulai terlihat', coords: [-6.3578, 107.1795] },
      { name: 'AEON Mall Deltamas', note: 'Sampai! Waktunya sushi date', coords: [-6.3642, 107.1856] },
    ],
  },
  {
    id: 'blok-m',
    shortName: 'Blok M',
    fullTitle: 'BLOK M (M BLOC & LITTLE TOKYO)',
    startLabel: 'START: Citra Villa',
    finishLabel: 'DATE: Blok M',
    icon: '🌃',
    distance: '35.5 KM',
    duration: '~75 mnt',
    tip: 'Epic night ride ke Jakarta Selatan! Jalan kaki di M Bloc Space lalu kulineran di Little Tokyo.',
    color: '#c084fc',
    tags: ['Epic Ride', 'Jaksel', 'Little Tokyo'],
    waypoints: [
      { name: 'Jl. Citra Villa Wanasari', note: 'Perjalanan spesial menuju Jaksel', coords: START_COORD },
      { name: 'Tambun', note: 'Lampu kota Bekasi menemani', coords: [-6.2602, 107.0600] },
      { name: 'Jl. Ir. H. Juanda Bekasi', note: 'Masuk pusat Kota Bekasi', coords: [-6.2485, 107.0120] },
      { name: 'Kalimalang (Jl. KH Noer Ali)', note: 'Jalur legendaris ke Jakarta', coords: [-6.2488, 106.9720] },
      { name: 'Lampiri', note: 'Masuk perbatasan Jakarta Timur', coords: [-6.2482, 106.9350] },
      { name: 'Duren Sawit', note: 'Semangat, masih setengah jalan', coords: [-6.2465, 106.9010] },
      { name: 'Cawang (MT Haryono)', note: 'Gedung-gedung Jakarta mulai tinggi', coords: [-6.2452, 106.8680] },
      { name: 'Pancoran', note: 'Spot ikonik lampu malam Jakarta', coords: [-6.2438, 106.8430] },
      { name: 'Jl. Kapten Tendean / Gatot Subroto', note: 'Hampir masuk area Senopati', coords: [-6.2405, 106.8240] },
      { name: 'Senopati / Trunojoyo', note: 'Vibe Jaksel makin terasa', coords: [-6.2385, 106.8095] },
      { name: 'Blok M (M Bloc & Little Tokyo)', note: 'Sampai! Epic night date dimulai', coords: [-6.2442, 106.8000] },
    ],
  },
  {
    id: 'pakuwon-mall-bekasi',
    shortName: 'Pakuwon Mall',
    fullTitle: 'PAKUWON MALL BEKASI',
    startLabel: 'START: Citra Villa',
    finishLabel: 'DATE: Pakuwon Mall',
    icon: '🏙️',
    distance: '13.6 KM',
    duration: '~35 mnt',
    tip: 'Destinasi hits area Pekayon—enak buat dinner romantis dan foto bareng di area rooftop/atrium.',
    color: '#e879f9',
    tags: ['Hits', 'Dinner', 'Pekayon'],
    waypoints: [
      { name: 'Jl. Citra Villa Wanasari', note: 'Siap meluncur ke Pekayon', coords: START_COORD },
      { name: 'Jl. Imam Bonjol Cibitung', note: 'Keluar Cibitung arah barat', coords: [-6.2608, 107.0815] },
      { name: 'Tambun', note: 'Jalan santai menikmati angin malam', coords: [-6.2600, 107.0595] },
      { name: 'Simpang Bulak Kapal', note: 'Masuk Bekasi Timur', coords: [-6.2565, 107.0225] },
      { name: 'Jl. Cut Meutia', note: 'Lurus terus ke arah Pekayon', coords: [-6.2552, 107.0085] },
      { name: 'Simpang Pekayon', note: 'Area pusat kuliner mulai ramai', coords: [-6.2544, 106.9985] },
      { name: 'Jl. Raya Pekayon', note: 'Sebentar lagi sampai tujuan', coords: [-6.2539, 106.9942] },
      { name: 'Pakuwon Mall Bekasi', note: 'Sampai! Waktunya eksplor mall bareng', coords: [-6.2535, 106.9906] },
    ],
  },
  {
    id: 'living-plaza-jababeka',
    shortName: 'Living Plaza Jababeka',
    fullTitle: 'LIVING PLAZA JABABEKA',
    startLabel: 'START: Citra Villa',
    finishLabel: 'DATE: Jababeka',
    icon: '☕',
    distance: '12.8 KM',
    duration: '~30 mnt',
    tip: 'Rute ke arah timur yang cenderung lancar di malam hari, cocok buat ngopi & makan tenang.',
    color: '#f59e0b',
    tags: ['Arah Timur', 'Lancar', 'Ngopi Malam'],
    waypoints: [
      { name: 'Jl. Citra Villa Wanasari', note: 'Hari ini kita gass ke arah timur', coords: START_COORD },
      { name: 'Jl. Bosih / Imam Bonjol Timur', note: 'Jalur santai arah Cikarang', coords: [-6.2575, 107.1050] },
      { name: 'Cikarang Barat', note: 'Suasana malam mulai terasa tenang', coords: [-6.2630, 107.1220] },
      { name: 'Jl. RE Martadinata', note: 'Lampu kota Cikarang menyambut', coords: [-6.2665, 107.1360] },
      { name: 'Jl. Kapten Sumantri', note: 'Belok ke selatan arah Jababeka', coords: [-6.2725, 107.1455] },
      { name: 'Pasir Gombong', note: 'Udara malam makin adem', coords: [-6.2785, 107.1525] },
      { name: 'Jl. Ki Hajar Dewantara', note: 'Masuk kawasan Kota Jababeka', coords: [-6.2838, 107.1600] },
      { name: 'Jl. Niaga Raya Jababeka', note: 'Jalan lebar & rapi', coords: [-6.2868, 107.1642] },
      { name: 'Living Plaza Jababeka', note: 'Sampai! Waktunya ngopi hangat berdua', coords: [-6.2892, 107.1678] },
    ],
  },
];

const GeoUtils = {
  toRad(deg) {
    return (deg * Math.PI) / 180;
  },

  haversineDistance(a, b) {
    const R = 6371000;
    const dLat = this.toRad(b[0] - a[0]);
    const dLng = this.toRad(b[1] - a[1]);
    const lat1 = this.toRad(a[0]);
    const lat2 = this.toRad(b[0]);

    const h =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);

    return 2 * R * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  },

  buildPolylineMetrics(coords) {
    const cumulative = [0];
    let total = 0;
    for (let i = 1; i < coords.length; i++) {
      total += this.haversineDistance(coords[i - 1], coords[i]);
      cumulative.push(total);
    }
    return { coords, cumulative, total: Math.max(1, total) };
  },

  buildWaypointProgressStops(waypoints, polyMetrics) {
    let searchStartIdx = 0;
    return waypoints.map((wp, idx) => {
      if (idx === 0) return { ...wp, progress: 0 };
      if (idx === waypoints.length - 1) return { ...wp, progress: 1 };

      let bestIdx = searchStartIdx;
      let bestDist = Infinity;
      for (let i = searchStartIdx; i < polyMetrics.coords.length; i++) {
        const d = this.haversineDistance(wp.coords, polyMetrics.coords[i]);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      searchStartIdx = bestIdx;
      return {
        ...wp,
        progress: polyMetrics.cumulative[bestIdx] / polyMetrics.total,
      };
    });
  },

  interpolate(polyMetrics, waypointStops, progress) {
    const clamped = Math.max(0, Math.min(1, progress));
    const { coords, cumulative, total } = polyMetrics;
    const targetDist = clamped * total;

    let segIdx = 0;
    while (segIdx < cumulative.length - 2 && cumulative[segIdx + 1] < targetDist) {
      segIdx++;
    }

    const startPt = coords[segIdx];
    const endPt = coords[segIdx + 1];
    const segLen = Math.max(0.0001, cumulative[segIdx + 1] - cumulative[segIdx]);
    const localT = Math.max(0, Math.min(1, (targetDist - cumulative[segIdx]) / segLen));

    const pos = [
      startPt[0] + (endPt[0] - startPt[0]) * localT,
      startPt[1] + (endPt[1] - startPt[1]) * localT,
    ];

    const trailCoords = coords.slice(0, segIdx + 1);
    trailCoords.push(pos);

    let activeStop = waypointStops[0];
    let activeIndex = 0;
    for (let i = 0; i < waypointStops.length; i++) {
      if (clamped >= waypointStops[i].progress - 0.008) {
        activeStop = waypointStops[i];
        activeIndex = i;
      }
    }

    const facingLeft = endPt[1] < startPt[1];

    return {
      position: pos,
      trailCoords,
      activeStop,
      activeIndex,
      facingLeft,
    };
  },
};

/* =====================================================================
 * 3. MapController
 * Mengelola Leaflet map (OSM tiles + filter midnight dark), OSRM
 * road-snapping opsional (cached per-rute), dan partikel hati.
 * ===================================================================== */
class MapController {
  constructor(mapId, particlesLayerId, onManualPan) {
    this.map = L.map(mapId, {
      zoomControl: false,
      attributionControl: true,
    }).setView([-6.2505, 107.04], 12);

    this.particlesLayer = document.getElementById(particlesLayerId);
    this.osrmCache = new Map();

    // Esri World Dark Gray Base + Reference (100% gratis, tanpa API key, aman di iframe & file://)
    const esriDarkBaseLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: '&copy; Esri',
        maxZoom: 16,
        maxNativeZoom: 16,
      }
    );

    const esriDarkRefLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: '&copy; Esri',
        maxZoom: 16,
        maxNativeZoom: 16,
        pane: 'overlayPane',
        zIndex: 450,
      }
    );

    // Fallback otomatis ke Esri World Street Map hanya jika tile utama gagal dimuat
    let tileErrorCount = 0;
    let usingFallbackTiles = false;
    esriDarkBaseLayer.on('tileerror', () => {
      tileErrorCount += 1;
      if (!usingFallbackTiles && tileErrorCount >= 4) {
        usingFallbackTiles = true;
        this.map.removeLayer(esriDarkBaseLayer);
        this.map.removeLayer(esriDarkRefLayer);
        L.tileLayer(
          'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
          {
            attribution: '&copy; Esri',
            maxZoom: 16,
            maxNativeZoom: 16,
          }
        ).addTo(this.map);
      }
    });

    esriDarkBaseLayer.addTo(this.map);
    esriDarkRefLayer.addTo(this.map);

    this.routeLayerGroup = L.layerGroup().addTo(this.map);
    this.overviewLayerGroup = L.layerGroup().addTo(this.map);

    this.baseLine = null;
    this.trailGlowLine = null;
    this.trailLine = null;
    this.riderMarker = null;
    this.lastFacingLeft = null;

    this.map.on('dragstart', () => {
      if (typeof onManualPan === 'function') onManualPan();
    });
  }

  async fetchOsrmGeometry(route) {
    if (this.osrmCache.has(route.id)) {
      return this.osrmCache.get(route.id);
    }

    const coordStr = route.waypoints.map((wp) => `${wp.coords[1]},${wp.coords[0]}`).join(';');
    const url = `https://router.project-osrm.org/route/v1/driving/${coordStr}?overview=full&geometries=geojson`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);

    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) return null;
      const data = await res.json();
      const line = data?.routes?.[0]?.geometry?.coordinates;
      if (!Array.isArray(line) || line.length < 2) return null;

      const latLngs = line.map(([lng, lat]) => [lat, lng]);
      this.osrmCache.set(route.id, latLngs);
      return latLngs;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  createPillIcon(label, type) {
    const isStart = type === 'start';
    const pillClass = isStart ? 'route-pill route-pill-start' : 'route-pill route-pill-finish';
    const dotColor = isStart ? '#10b981' : '#f43f5e';
    const prefix = isStart ? '● ' : '♥ ';

    return L.divIcon({
      className: '',
      html: `
        <div style="position:relative;width:0;height:0;">
          <span class="route-dot" style="background:${dotColor};"></span>
          <div class="${pillClass}">${prefix}${label}</div>
        </div>
      `,
      iconSize: [0, 0],
      iconAnchor: [0, 0],
    });
  }

  createCoupleScooterIcon(facingLeft = true) {
    const scaleX = facingLeft ? -1 : 1;
    return L.divIcon({
      className: '',
      html: `
        <div class="rider-marker-wrap">
          <div class="rider-pulse-ring"></div>
          <div class="rider-svg-holder" style="transform: scaleX(${scaleX});">
            <svg width="48" height="48" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <!-- Roda motor -->
              <circle cx="16" cy="46" r="8.2" fill="#13101a" stroke="#fb7185" stroke-width="2.6" />
              <circle cx="16" cy="46" r="2.2" fill="#fbbf24" />
              <circle cx="48" cy="46" r="8.2" fill="#13101a" stroke="#fb7185" stroke-width="2.6" />
              <circle cx="48" cy="46" r="2.2" fill="#fbbf24" />
              <!-- Bodi motor matic / PCX -->
              <path d="M12 41 C14 33, 24 32, 31 35 L42 35 L47 26 L51 28 L49 42 H16" fill="#272033" stroke="#f8fafc" stroke-width="1.8" stroke-linejoin="round" />
              <path d="M48 27 H54" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" />
              <!-- Penumpang (pacar) di belakang -->
              <circle cx="23.5" cy="18.5" r="4.8" fill="#fb7185" stroke="#fff" stroke-width="1.3" />
              <path d="M21 23.5 C19 27, 20 33, 24.5 34.5 L29 33" stroke="#fda4af" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
              <!-- Pengendara di depan -->
              <circle cx="34.5" cy="16.5" r="5" fill="#f8fafc" stroke="#fbbf24" stroke-width="1.4" />
              <path d="M32 22 L39 27 L44 26.5" stroke="#fbbf24" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M31.5 22.5 L29 34" stroke="#e2e8f0" stroke-width="4.6" stroke-linecap="round" />
              <!-- Syal/hoodie rose berkibar halus -->
              <path d="M19.5 24 Q14 25 11 22.5" stroke="#fb7185" stroke-width="2.2" stroke-linecap="round" />
            </svg>
          </div>
        </div>
      `,
      iconSize: [58, 58],
      iconAnchor: [29, 36],
    });
  }

  clearAll() {
    this.routeLayerGroup.clearLayers();
    this.overviewLayerGroup.clearLayers();
    this.baseLine = null;
    this.trailGlowLine = null;
    this.trailLine = null;
    this.riderMarker = null;
  }

  renderSingleRoute(route, coords) {
    this.clearAll();
    const startCoord = coords[0];
    const finishCoord = coords[coords.length - 1];

    this.baseLine = L.polyline(coords, {
      color: '#fecdd3',
      weight: 3.5,
      opacity: 0.34,
      dashArray: '6, 8',
    }).addTo(this.routeLayerGroup);

    this.trailGlowLine = L.polyline([startCoord], {
      color: route.color || '#f43f5e',
      weight: 10,
      opacity: 0.28,
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(this.routeLayerGroup);

    this.trailLine = L.polyline([startCoord], {
      color: route.color || '#fb7185',
      weight: 4.5,
      opacity: 0.98,
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(this.routeLayerGroup);

    L.marker(startCoord, {
      icon: this.createPillIcon(route.startLabel, 'start'),
      interactive: false,
    }).addTo(this.routeLayerGroup);

    L.marker(finishCoord, {
      icon: this.createPillIcon(route.finishLabel, 'finish'),
      interactive: false,
    }).addTo(this.routeLayerGroup);

    this.riderMarker = L.marker(startCoord, {
      icon: this.createCoupleScooterIcon(true),
      zIndexOffset: 1000,
    }).addTo(this.routeLayerGroup);

    this.map.fitBounds(this.baseLine.getBounds(), {
      paddingTopLeft: [46, 94],
      paddingBottomRight: [46, 86],
      maxZoom: 14,
    });
  }

  updateRouteGeometry(coords) {
    if (!this.baseLine) return;
    this.baseLine.setLatLngs(coords);
  }

  renderAllRoutes(routes) {
    this.clearAll();
    const allPts = [];

    routes.forEach((route) => {
      const coords = this.osrmCache.get(route.id) || route.waypoints.map((w) => w.coords);
      allPts.push(...coords);

      L.polyline(coords, {
        color: route.color,
        weight: 4,
        opacity: 0.88,
      })
        .bindTooltip(`<b>${route.shortName}</b> &bull; ${route.distance} (${route.duration})`, {
          sticky: true,
          direction: 'top',
          className: 'dark-tooltip',
        })
        .addTo(this.overviewLayerGroup);

      L.circleMarker(coords[coords.length - 1], {
        radius: 5.5,
        fillColor: route.color,
        color: '#fff',
        weight: 1.5,
        fillOpacity: 0.95,
      })
        .bindTooltip(`${route.icon} ${route.shortName}`, {
          direction: 'top',
          className: 'dark-tooltip',
        })
        .addTo(this.overviewLayerGroup);
    });

    L.marker(START_COORD, {
      icon: this.createPillIcon('START: Citra Villa', 'start'),
      interactive: false,
    }).addTo(this.overviewLayerGroup);

    if (allPts.length) {
      this.map.fitBounds(L.latLngBounds(allPts), {
        paddingTopLeft: [34, 46],
        paddingBottomRight: [34, 54],
      });
    }
  }

  updateRiderFrame(frame, shouldFollow) {
    if (!this.riderMarker || !this.trailLine || !this.trailGlowLine) return;

    this.riderMarker.setLatLng(frame.position);
    this.trailLine.setLatLngs(frame.trailCoords);
    this.trailGlowLine.setLatLngs(frame.trailCoords);

    if (this.lastFacingLeft !== frame.facingLeft) {
      this.riderMarker.setIcon(this.createCoupleScooterIcon(frame.facingLeft));
      this.lastFacingLeft = frame.facingLeft;
    }

    if (shouldFollow) {
      this.map.panTo(frame.position, { animate: true, duration: 0.25, noMoveStart: true });
    }
  }

  spawnHeartParticle(latLng, burst = false) {
    if (!this.particlesLayer || !latLng) return;
    const point = this.map.latLngToContainerPoint(latLng);
    const count = burst ? 12 : 1;

    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'heart-particle';
      el.textContent = Math.random() > 0.25 ? '♥' : '♡';

      const spreadX = burst ? (Math.random() - 0.5) * 90 : (Math.random() - 0.5) * 26;
      const riseY = burst ? 48 + Math.random() * 68 : 34 + Math.random() * 28;
      const rot = (Math.random() - 0.5) * 40;
      const dur = burst ? 1.1 + Math.random() * 0.7 : 1.25 + Math.random() * 0.4;

      el.style.left = `${point.x}px`;
      el.style.top = `${point.y - 16}px`;
      el.style.setProperty('--dx', `${spreadX.toFixed(1)}px`);
      el.style.setProperty('--dy', `${riseY.toFixed(1)}px`);
      el.style.setProperty('--rot', `${rot.toFixed(1)}deg`);
      el.style.setProperty('--dur', `${dur.toFixed(2)}s`);
      el.style.fontSize = `${burst ? 12 + Math.random() * 9 : 11 + Math.random() * 4}px`;

      this.particlesLayer.appendChild(el);
      setTimeout(() => el.remove(), dur * 1000 + 80);
    }
  }

  zoomIn() {
    this.map.zoomIn();
  }

  zoomOut() {
    this.map.zoomOut();
  }
}

/* =====================================================================
 * 4. PlaybackEngine
 * Mengatur loop animasi requestAnimationFrame, kecepatan, scrub bar,
 * serta interval partikel hati saat motor sedang berjalan.
 * ===================================================================== */
class PlaybackEngine {
  constructor({ onFrame, onStatusChange }) {
    this.onFrame = onFrame;
    this.onStatusChange = onStatusChange;

    this.isPlaying = false;
    this.speed = 1;
    this.progress = 0;
    this.baseDurationMs = 22000;
    this.rafId = null;
    this.lastTs = null;
    this.heartCooldown = 0;
    this.polyMetrics = null;
    this.waypointStops = [];
  }

  setRouteGeometry(coords, waypoints) {
    this.polyMetrics = GeoUtils.buildPolylineMetrics(coords);
    this.waypointStops = GeoUtils.buildWaypointProgressStops(waypoints, this.polyMetrics);
  }

  getCurrentFrame() {
    return GeoUtils.interpolate(this.polyMetrics, this.waypointStops, this.progress);
  }

  emitFrame(emitHeart = false) {
    const frame = this.getCurrentFrame();
    this.onFrame(frame, this.progress, emitHeart);
  }

  play() {
    if (this.isPlaying) return;
    if (this.progress >= 1) this.progress = 0;

    this.isPlaying = true;
    this.lastTs = performance.now();
    this.onStatusChange('ON THE WAY', true);

    const tick = (now) => {
      if (!this.isPlaying) return;
      const dt = now - this.lastTs;
      this.lastTs = now;

      this.progress += (dt * this.speed) / this.baseDurationMs;
      this.heartCooldown += dt;

      let spawnHeart = false;
      if (this.heartCooldown > 520 / Math.max(1, this.speed * 0.65)) {
        this.heartCooldown = 0;
        spawnHeart = true;
      }

      if (this.progress >= 1) {
        this.progress = 1;
        this.isPlaying = false;
        this.emitFrame(true);
        this.onStatusChange('SAMPAI ♥', false);
        return;
      }

      this.emitFrame(spawnHeart);
      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  pause(statusOverride) {
    this.isPlaying = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    const label = statusOverride || (this.progress >= 1 ? 'SAMPAI ♥' : this.progress === 0 ? 'SIAP BERANGKAT' : 'DIJEDA');
    this.onStatusChange(label, false);
  }

  toggle() {
    if (this.isPlaying) this.pause();
    else this.play();
  }

  reset() {
    this.progress = 0;
    this.pause('SIAP BERANGKAT');
    this.emitFrame(false);
  }

  jumpTo(progress) {
    this.progress = Math.max(0, Math.min(1, progress));
    this.emitFrame(false);
    if (!this.isPlaying) {
      this.onStatusChange(this.progress >= 1 ? 'SAMPAI ♥' : this.progress === 0 ? 'SIAP BERANGKAT' : 'ON THE WAY', false);
    }
  }

  setSpeed(speed) {
    this.speed = speed;
  }
}

/* =====================================================================
 * 5. UIController
 * Penghubung antarmuka DOM, filter 10 rute, tombol Snap ke Jalan,
 * scrubber, checkpoint list, heart burst, dan sinkronisasi Map+Engine.
 * ===================================================================== */
class UIController {
  constructor() {
    this.activeRoute = ROUTES_DATA[0];
    this.isOverviewMode = false;
    this.followCamera = true;
    this.snapToRoad = true;
    this.checkpointsOpen = false;
    this.lastCheckpointIdx = -1;

    this.cacheDom();
    this.syncSnapRoadButton();
    this.mapController = new MapController('map', 'heart-particles-layer', () => this.disableFollowCamera());
    this.engine = new PlaybackEngine({
      onFrame: (frame, progress, shouldHeart) => this.handleFrame(frame, progress, shouldHeart),
      onStatusChange: (label, playing) => this.handleStatusChange(label, playing),
    });

    this.renderRouteTabs();
    this.bindEvents();
    this.selectRoute(ROUTES_DATA[0].id, false);
  }

  cacheDom() {
    this.tabsContainer = document.getElementById('route-tabs-container');
    this.btnAllRoutes = document.getElementById('btn-all-routes');
    this.btnSnapRoad = document.getElementById('btn-snap-road');
    this.snapDot = document.getElementById('snap-dot');
    this.snapLabel = document.getElementById('snap-label');

    this.progressOverlay = document.getElementById('progress-overlay');
    this.playbackControls = document.getElementById('playback-controls');
    this.currentWaypointEl = document.getElementById('current-waypoint');
    this.currentNoteEl = document.getElementById('current-note');
    this.progressPercentEl = document.getElementById('progress-percent');
    this.progressTrack = document.getElementById('progress-track');
    this.progressFill = document.getElementById('progress-fill');

    this.btnPlayPause = document.getElementById('btn-play-pause');
    this.iconPlayPause = document.getElementById('icon-play-pause');
    this.btnReset = document.getElementById('btn-reset');
    this.btnFollow = document.getElementById('btn-follow');
    this.btnHeartBurst = document.getElementById('btn-heart-burst');
    this.speedBtns = document.querySelectorAll('.speed-btn');

    this.btnZoomIn = document.getElementById('btn-zoom-in');
    this.btnZoomOut = document.getElementById('btn-zoom-out');

    this.infoStatus = document.getElementById('info-status');
    this.infoDuration = document.getElementById('info-duration');
    this.infoDistance = document.getElementById('info-distance');
    this.infoTitle = document.getElementById('info-title');
    this.infoTip = document.getElementById('info-tip');
    this.infoTags = document.getElementById('info-tags');

    this.btnToggleCheckpoints = document.getElementById('btn-toggle-checkpoints');
    this.checkpointsHeading = document.getElementById('checkpoints-heading');
    this.checkpointsChevron = document.getElementById('checkpoints-chevron');
    this.checkpointsPanel = document.getElementById('checkpoints-panel');
  }

  renderRouteTabs() {
    this.tabsContainer.innerHTML = ROUTES_DATA.map(
      (r) => `
        <button
          type="button"
          data-route-id="${r.id}"
          role="tab"
          class="route-tab-btn inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/10 bg-[#1c1726] px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-roseSoft/40 hover:text-white active:scale-95"
        >
          <span aria-hidden="true">${r.icon}</span>
          <span>${r.shortName}</span>
        </button>
      `
    ).join('');
  }

  bindEvents() {
    this.btnAllRoutes.addEventListener('click', () => this.showOverviewMode());
    this.btnSnapRoad.addEventListener('click', () => this.toggleSnapToRoad());

    this.tabsContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.route-tab-btn');
      if (!btn) return;
      this.selectRoute(btn.dataset.routeId, true);
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    });

    this.btnPlayPause.addEventListener('click', () => this.engine.toggle());
    this.btnReset.addEventListener('click', () => this.engine.reset());
    this.btnFollow.addEventListener('click', () => this.toggleFollowCamera());

    this.btnHeartBurst.addEventListener('click', () => {
      if (this.isOverviewMode) return;
      const frame = this.engine.getCurrentFrame();
      this.mapController.spawnHeartParticle(frame.position, true);
    });

    this.speedBtns.forEach((btn) => {
      btn.addEventListener('click', () => this.setSpeed(Number(btn.dataset.speed)));
    });

    this.btnZoomIn.addEventListener('click', () => this.mapController.zoomIn());
    this.btnZoomOut.addEventListener('click', () => this.mapController.zoomOut());

    // Interactive click + touch drag scrubbing pada progress bar
    let scrubbing = false;
    const scrub = (clientX) => {
      if (this.isOverviewMode) return;
      const rect = this.progressTrack.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      this.engine.jumpTo(ratio);
    };

    this.progressTrack.addEventListener('pointerdown', (e) => {
      scrubbing = true;
      this.progressTrack.setPointerCapture(e.pointerId);
      scrub(e.clientX);
    });
    this.progressTrack.addEventListener('pointermove', (e) => {
      if (scrubbing) scrub(e.clientX);
    });
    this.progressTrack.addEventListener('pointerup', () => {
      scrubbing = false;
    });

    // Toggle collapsible daftar checkpoint
    this.btnToggleCheckpoints.addEventListener('click', () => {
      this.checkpointsOpen = !this.checkpointsOpen;
      this.checkpointsPanel.classList.toggle('hidden', !this.checkpointsOpen);
      this.btnToggleCheckpoints.setAttribute('aria-expanded', String(this.checkpointsOpen));
      this.checkpointsChevron.style.transform = this.checkpointsOpen ? 'rotate(180deg)' : 'rotate(0deg)';
    });

    // Klik checkpoint langsung melompatkan motor ke lokasi tersebut
    this.checkpointsPanel.addEventListener('click', (e) => {
      const item = e.target.closest('[data-cp-index]');
      if (!item || this.isOverviewMode) return;
      const idx = Number(item.dataset.cpIndex);
      const stop = this.engine.waypointStops[idx];
      if (stop) {
        this.engine.jumpTo(stop.progress);
        this.mapController.spawnHeartParticle(stop.coords, false);
      }
    });
  }

  syncSnapRoadButton(label = null) {
    const activeClass =
      'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-emerald-400/50 bg-emerald-500/15 px-2.5 py-1 text-[10.5px] font-semibold text-emerald-200 transition active:scale-95';
    const inactiveClass =
      'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[10.5px] font-semibold text-slate-300 transition hover:border-roseSoft/40 hover:text-white active:scale-95';

    this.btnSnapRoad.setAttribute('aria-pressed', String(this.snapToRoad));
    this.btnSnapRoad.className = this.snapToRoad ? activeClass : inactiveClass;
    this.btnSnapRoad.title = this.snapToRoad ? 'Snap ke jalan aktif via OSRM' : 'Aktifkan geometri jalan via OSRM';
    this.snapDot.className = this.snapToRoad
      ? 'h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]'
      : 'h-1.5 w-1.5 rounded-full bg-slate-500';
    this.snapLabel.textContent = label || (this.snapToRoad ? 'Snap ke Jalan: Aktif' : 'Snap ke Jalan');
  }

  toggleSnapToRoad() {
    this.snapToRoad = !this.snapToRoad;
    this.syncSnapRoadButton();

    if (this.snapToRoad) {
      if (!this.isOverviewMode) this.applyOsrmSnap(this.activeRoute);
      return;
    }

    if (!this.isOverviewMode) {
      const rawCoords = this.activeRoute.waypoints.map((w) => w.coords);
      this.engine.setRouteGeometry(rawCoords, this.activeRoute.waypoints);
      this.mapController.updateRouteGeometry(rawCoords);
      this.engine.emitFrame(false);
    }
  }

  applyOsrmSnap(route) {
    if (!this.snapToRoad || this.isOverviewMode || this.activeRoute.id !== route.id) return;

    this.syncSnapRoadButton('Memuat...');
    this.mapController.fetchOsrmGeometry(route).then((snappedCoords) => {
      if (this.isOverviewMode || this.activeRoute.id !== route.id) return;
      this.syncSnapRoadButton();
      if (!snappedCoords || !this.snapToRoad) return;

      this.engine.setRouteGeometry(snappedCoords, route.waypoints);
      this.mapController.updateRouteGeometry(snappedCoords);
      this.engine.emitFrame(false);
    });
  }

  selectRoute(routeId, autoPlay = false) {
    const route = ROUTES_DATA.find((r) => r.id === routeId);
    if (!route) return;

    this.engine.pause('SIAP BERANGKAT');
    this.isOverviewMode = false;
    this.snapToRoad = true;
    this.syncSnapRoadButton();
    this.activeRoute = route;
    this.lastCheckpointIdx = -1;

    this.progressOverlay.classList.remove('opacity-0', 'pointer-events-none');
    this.playbackControls.classList.remove('opacity-0', 'pointer-events-none');

    this.updateTabStyles(route.id);
    this.updateJourneyInfo(route);

    const initialCoords = route.waypoints.map((w) => w.coords);
    this.engine.setRouteGeometry(initialCoords, route.waypoints);
    this.engine.progress = 0;

    this.mapController.lastFacingLeft = null;
    this.mapController.renderSingleRoute(route, initialCoords);
    this.renderCheckpointsList(route.waypoints);
    this.engine.emitFrame(false);

    if (autoPlay) this.engine.play();
    if (this.snapToRoad) this.applyOsrmSnap(route);
  }

  showOverviewMode() {
    this.engine.pause('OVERVIEW');
    this.isOverviewMode = true;
    this.updateTabStyles('all');
    this.btnAllRoutes.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });

    this.progressOverlay.classList.add('opacity-0', 'pointer-events-none');
    this.playbackControls.classList.add('opacity-0', 'pointer-events-none');
    this.mapController.renderAllRoutes(ROUTES_DATA);

    this.infoStatus.textContent = '10 RUTE AKTIF';
    this.infoStatus.className =
      'inline-flex items-center rounded-md border border-roseSoft/40 bg-roseAccent/20 px-2 py-0.5 text-[10px] font-bold tracking-wider text-rose-200 uppercase';
    this.infoDuration.textContent = 'Bekasi • Cikarang • Jaksel';
    this.infoDistance.textContent = '10 Destinasi';
    this.infoTitle.textContent = 'JELAJAH SEMUA RUTE MOTORAN BERDUA';
    this.infoTip.textContent = 'Semua 10 rute memancar dari Jl. Citra Villa Wanasari, Cibitung. Klik salah satu tab rute di atas untuk memulai simulasi.';
    this.infoTags.innerHTML = ['Bekasi Kota', 'Grand Wisata', 'Jababeka', 'Deltamas', 'Blok M']
      .map(
        (t) =>
          `<span class="rounded-full border border-roseSoft/20 bg-roseAccent/10 px-2.5 py-0.5 text-[10px] font-medium text-rose-200">${t}</span>`
      )
      .join('');
  }

  updateTabStyles(activeId) {
    const isAll = activeId === 'all';
    this.btnAllRoutes.className = isAll
      ? 'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-roseSoft bg-gradient-to-r from-roseAccent to-roseSoft px-3 py-1.5 text-xs font-bold text-white shadow-[0_0_16px_rgba(244,63,94,0.4)] transition active:scale-95'
      : 'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-roseSoft/20 bg-[#1c1726] px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-roseSoft/40 hover:bg-[#261f33] active:scale-95';

    document.querySelectorAll('.route-tab-btn').forEach((btn) => {
      const active = btn.dataset.routeId === activeId;
      btn.className = active
        ? 'route-tab-btn inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-roseSoft bg-gradient-to-r from-roseAccent to-roseSoft px-3 py-1.5 text-xs font-bold text-white shadow-[0_0_16px_rgba(244,63,94,0.4)] transition active:scale-95'
        : 'route-tab-btn inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/10 bg-[#1c1726] px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-roseSoft/40 hover:text-white active:scale-95';
    });
  }

  updateJourneyInfo(route) {
    this.infoDuration.textContent = route.duration;
    this.infoDistance.textContent = route.distance;
    this.infoTitle.textContent = route.fullTitle;
    this.infoTip.textContent = route.tip;
    this.infoTags.innerHTML = route.tags
      .map(
        (tag) =>
          `<span class="rounded-full border border-roseSoft/20 bg-roseAccent/10 px-2.5 py-0.5 text-[10px] font-semibold text-rose-200">${tag}</span>`
      )
      .join('');
  }

  renderCheckpointsList(waypoints) {
    this.checkpointsHeading.textContent = `Daftar Titik Singgah (${waypoints.length} Titik)`;
    this.checkpointsPanel.innerHTML = waypoints
      .map(
        (wp, idx) => `
          <button
            type="button"
            data-cp-index="${idx}"
            class="cp-item flex w-full items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.03] px-2.5 py-2 text-left transition hover:border-roseSoft/35 hover:bg-roseAccent/10"
          >
            <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-[10px] font-bold text-rose-200">
              ${idx + 1}
            </span>
            <span class="min-w-0">
              <span class="block truncate text-xs font-semibold text-white">${wp.name}</span>
              <span class="block truncate text-[10px] italic text-amberGold/80">"${wp.note}"</span>
            </span>
          </button>
        `
      )
      .join('');
  }

  handleFrame(frame, progress, shouldHeart) {
    this.mapController.updateRiderFrame(frame, this.followCamera && !this.isOverviewMode);

    if (shouldHeart) {
      this.mapController.spawnHeartParticle(frame.position, false);
    }

    const pct = Math.round(progress * 100);
    this.progressPercentEl.textContent = `${pct}%`;
    this.progressFill.style.width = `${pct}%`;
    this.progressTrack.setAttribute('aria-valuenow', String(pct));
    this.currentWaypointEl.textContent = frame.activeStop.name;
    this.currentNoteEl.textContent = `"${frame.activeStop.note}"`;

    if (this.lastCheckpointIdx !== frame.activeIndex) {
      this.lastCheckpointIdx = frame.activeIndex;
      document.querySelectorAll('.cp-item').forEach((el) => {
        const active = Number(el.dataset.cpIndex) === frame.activeIndex;
        el.className = active
          ? 'cp-item flex w-full items-start gap-2.5 rounded-xl border border-roseSoft/50 bg-roseAccent/15 px-2.5 py-2 text-left transition'
          : 'cp-item flex w-full items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.03] px-2.5 py-2 text-left transition hover:border-roseSoft/35 hover:bg-roseAccent/10';
      });
    }
  }

  handleStatusChange(label, isPlaying) {
    this.iconPlayPause.innerHTML = isPlaying
      ? '<rect x="6" y="5" width="4" height="14" rx="1.2" /><rect x="14" y="5" width="4" height="14" rx="1.2" />'
      : '<path d="M8 5.5v13l11-6.5-11-6.5z" />';

    this.infoStatus.textContent = label;
    if (label === 'ON THE WAY') {
      this.infoStatus.className =
        'inline-flex items-center rounded-md border border-roseSoft/50 bg-roseAccent/20 px-2 py-0.5 text-[10px] font-bold tracking-wider text-rose-200 uppercase';
    } else if (label.startsWith('SAMPAI')) {
      this.infoStatus.className =
        'inline-flex items-center rounded-md border border-emerald-400/50 bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold tracking-wider text-emerald-200 uppercase';
    } else {
      this.infoStatus.className =
        'inline-flex items-center rounded-md border border-amberGold/40 bg-amberGold/15 px-2 py-0.5 text-[10px] font-bold tracking-wider text-amberGold uppercase';
    }
  }

  setSpeed(speed) {
    this.engine.setSpeed(speed);
    this.speedBtns.forEach((btn) => {
      const active = Number(btn.dataset.speed) === speed;
      btn.className = active
        ? 'speed-btn rounded-lg bg-roseAccent px-2.5 py-1.5 text-[11px] font-bold text-white transition'
        : 'speed-btn rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-slate-300 transition hover:text-white';
    });
  }

  toggleFollowCamera() {
    this.followCamera = !this.followCamera;
    this.syncFollowUI();
    if (this.followCamera && !this.isOverviewMode) this.engine.emitFrame(false);
  }

  disableFollowCamera() {
    if (!this.followCamera) return;
    this.followCamera = false;
    this.syncFollowUI();
  }

  syncFollowUI() {
    this.btnFollow.setAttribute('aria-pressed', String(this.followCamera));
    this.btnFollow.className = this.followCamera
      ? 'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-roseSoft/50 bg-roseAccent/25 text-rose-200 transition hover:bg-roseAccent/35 active:scale-95'
      : 'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:bg-white/15 active:scale-95';
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new UIController();
});
