export interface EngineServiceInterval {
  km: string;
  label: string;
  tasks: string[];
  oilNote: string;
}

export interface EngineProcedureItem {
  id: string;
  code: string;
  title: string;
  spec: string;
  summary: string;
  steps: string[];
  caution: string;
}

export interface BodyCareZone {
  id: string;
  zone: string;
  material: string;
  summary: string;
  routine: string[];
  avoidNote: string;
}

export interface BodyChecklistItem {
  id: string;
  frequency: 'Mingguan' | 'Bulanan';
  label: string;
  detail: string;
}

export interface TouringChecklistItem {
  id: string;
  category: 'Mesin & Pengapian' | 'Roda, Rantai & Rem' | 'Kelistrikan & Bodi' | 'Toolkit & Cadangan';
  label: string;
  spec: string;
}

export interface TouringRidingRule {
  id: string;
  title: string;
  metric: string;
  description: string;
}

export const ENGINE_INTERVALS: EngineServiceInterval[] = [
  {
    km: '2.000 km',
    label: 'Servis Ringan (Tiap 2.000 km)',
    tasks: [
      'Ganti oli mesin 0,9 – 1,0 liter (SAE 20W-50 JASO MA)',
      'Bersihkan busi NGK D8EA & periksa warna elektroda (ideal cokelat bata)',
      'Periksa celah bebas tuas kopling (10 – 20 mm)',
      'Lumasi kabel gas dan kabel kopling agar tarikan ringan',
    ],
    oilNote: 'Mesin pendingin udara CB100 bekerja pada suhu tinggi; ganti oli rutin menjaga piston & noken as awet.',
  },
  {
    km: '4.000 km',
    label: 'Tune-Up Berkala (Tiap 4.000 km)',
    tasks: [
      'Setel ulang celah klep In & Ex ke 0,05 mm (kondisi mesin dingin)',
      'Bersihkan dan setel celah platina 0,30 – 0,40 mm (atau cek pulser CDI)',
      'Cuci mangkok & spuyer karburator Keihin 22 mm, setel sekrup udara',
      'Bersihkan filter udara busa dan saringan kran bensin tangki',
    ],
    oilNote: 'Setelan klep dan platina yang presisi membuat mesin mudah hidup sekali selah kick-starter.',
  },
  {
    km: '8.000 km',
    label: 'Inspeksi Menengah (Tiap 8.000 km)',
    tasks: [
      'Buka dan bersihkan saringan kasa oli di dalam bak kopling kanan',
      'Periksa ketegangan rantai keteng (cam chain) dan kondisi karet tensioner',
      'Periksa keausan 4 keping kampas kopling basah dan per kopling',
      'Ganti busi baru agar percikan api di RPM tinggi tetap stabil',
    ],
    oilNote: 'Saringan kasa oli yang tersumbat menghambat pelumasan ke noken as di kepala silinder.',
  },
  {
    km: '20.000 km',
    label: 'Peremajaan Mesin (Tiap 20.000 km)',
    tasks: [
      'Skir klep dan bersihkan kerak karbon di ruang bakar & kepala piston',
      'Ukur keausan dinding silinder 50,5 mm dan celah ring seher',
      'Ganti rantai keteng beserta karet lidah penegang (tensioner)',
      'Periksa kondisi bearing kruk as, paking blok, dan sil-sil oli mesin',
    ],
    oilNote: 'Perawatan top overhaul menjaga kompresi 9.0:1 dan mencegah asap knalpot putih.',
  },
];

export const ENGINE_PROCEDURES: EngineProcedureItem[] = [
  {
    id: 'ganti-oli',
    code: 'MSN-01',
    title: 'Penggantian Oli Mesin & Pembersihan Saringan',
    spec: '0,9 – 1,0 Liter · SAE 20W-50 JASO MA',
    summary:
      'Oli mesin pada CB100 melumasi silinder, noken as SOHC, transmisi 5-speed, serta merendam kopling basah secara bersamaan.',
    steps: [
      'Panaskan mesin 2–3 menit lalu matikan, tegakkan CB100 dengan standar tengah.',
      'Buka baut tap pembuangan oli di bawah mesin (kunci ring 17 mm) dan tampung oli bekas hingga tuntas.',
      'Tutup kembali baut tap dengan ring aluminium yang baik (jangan terlalu kencang agar drat karter tidak selek).',
      'Tuang oli 4-tak berstandar JASO MA (0,9–1,0 liter), lalu cek batasnya lewat dipstick kanan tanpa memutar ulir.',
    ],
    caution: 'Dilarang memakai oli skutik (JASO MB) karena membuat kopling basah CB100 selip.',
  },
  {
    id: 'setel-klep',
    code: 'MSN-02',
    title: 'Penyetelan Celah Klep (Katup Masuk & Buang)',
    spec: 'In: 0,05 mm · Ex: 0,05 mm (Mesin Dingin)',
    summary:
      'Celah klep yang tepat mencegah suara berisik di kepala silinder sekaligus menjaga katup menutup rapat saat pembakaran.',
    steps: [
      'Pastikan mesin dingin total. Buka tutup lubang intip magnet kiri dan kedua tutup klep di kepala silinder.',
      'Putar magnet berlawanan arah jarum jam hingga tanda huruf "T" sejajar garis penunjuk pada langkah kompresi.',
      'Sisipkan bilah feeler gauge 0,05 mm di antara ujung baut pelatuk dan batang klep hingga terasa seret halus.',
      'Tahan baut penyetel dengan kunci kotak klep lalu kencangkan mur pengunci 9 mm.',
    ],
    caution: 'Pastikan kedua pelatuk terasa bebas digoyangkan saat posisi "T" (jika terkunci, putar magnet 1 putaran penuh lagi).',
  },
  {
    id: 'platina-busi',
    code: 'MSN-03',
    title: 'Perawatan Platina, Kondensor & Busi',
    spec: 'Celah Platina: 0,30 – 0,40 mm · Busi: 0,60 – 0,70 mm',
    summary:
      'Pada CB100 pengapian standar, kontak platina yang bersih dan kondensor sehat adalah syarat mutlak percikan api biru yang kuat.',
    steps: [
      'Buka penutup rumah platina di sisi kiri atas kepala silinder.',
      'Putar magnet sampai nok membuka kontak platina selebar-lebarnya, lalu ukur menggunakan feeler gauge 0,35 mm.',
      'Bersihkan permukaan kontak dari kerak karbon menggunakan amplas sangat halus atau kertas bersih.',
      'Periksa celah busi NGK D8EA (0,60–0,70 mm) dan pastikan api busi berwarna biru fokus.',
    ],
    caution: 'Jika muncul bunga api besar di kontak platina saat mesin hidup, segera ganti kondensor.',
  },
  {
    id: 'karbu-keihin',
    code: 'MSN-04',
    title: 'Pembersihan & Setelan Karburator Keihin',
    spec: 'Sekrup Udara: 1,5 – 2 Putaran Keluar',
    summary:
      'Karburator Keihin 22 mm mengatur rasio udara-bensin murni secara mekanis sehingga sangat responsif bila spuyer bersih.',
    steps: [
      'Tutup kran bensin (OFF), buka mangkok bawah karburator, lalu lepas pilot jet dan main jet.',
      'Semprot seluruh saluran spuyer dan lubang jarum pelampung dengan pembersih karburator serta udara bertekanan.',
      'Pasang kembali, buka kran (ON), hidupkan mesin hingga hangat, lalu tutup penuh sekrup udara secara lembut.',
      'Putar balik sekrup udara 1,5 – 2 putaran hingga tercapai putaran langsam tertinggi dan paling stabil.',
    ],
    caution: 'Jangan mengencangkan sekrup udara terlalu keras agar ujung jarum kuningan tidak tumpul.',
  },
];

export const BODY_CARE_ZONES: BodyCareZone[] = [
  {
    id: 'tangki-cat',
    zone: 'Tangki Teardrop & Tutup Samping (Dop Aki)',
    material: 'Pelat Baja Cat Mengkilap & Emblem Sayap',
    summary:
      'Tangki model tetes air khas CB100 (Gelatik / K2 / K3) menjadi daya tarik utama. Kelembaban di dalam dan goresan di luar harus dicegah rutin.',
    routine: [
      'Cuci menggunakan sampo motor pH netral dan spons mikrofiber lembut, hindari deterjen cuci piring yang memudarkan pernis cat.',
      'Keringkan dengan lap chamois bersih lalu lapisi cairan wax/sealant tipis setiap 2 minggu untuk melindungi cat dari sinar UV.',
      'Usahakan tangki selalu terisi bensin minimal setengah saat motor disimpan lama guna mencegah pengembunan dan karat di dinding dalam tangki.',
    ],
    avoidNote: 'Jangan menaruh barang keras atau tas bermagnet kotor langsung di atas tangki tanpa alas kain agar cat tidak baret.',
  },
  {
    id: 'krom-logam',
    zone: 'Bagian Krom (Knalpot, Spakbor, Stang & Velg 18")',
    material: 'Baja Berlapis Krom Klasik',
    summary:
      'Pesona klasik Honda CB100 terletak pada kilau spakbor depan-belakang, knalpot lurus, behel, dan velg jari-jari ring 18 yang rentan bintik karat bila terkena air hujan.',
    routine: [
      'Segera bilas dengan air bersih dan lap hingga kering total setiap kali motor kehujanan atau melewati genangan lumpur.',
      'Gunakan cairan poles logam halus (metal polish) dengan kain katun lembut untuk menghilangkan bercak oksidasi ringan di leher knalpot atau spakbor.',
      'Oleskan lapisan tipis pelindung anti-karat pada pangkal jari-jari velg dan baut-baut bodi yang terpapar air.',
    ],
    avoidNote: 'Dilarang menggosok lapisan krom menggunakan sabut kawat atau amplas kasar karena akan menggores dan mengelupas lapisan krom permanen.',
  },
  {
    id: 'jok-karet-rangka',
    zone: 'Jok Klasik, Karet Boot Garpu & Rangka Diamond',
    material: 'Kulit Sintetis, Karet Elastomer & Baja Cat Hitam',
    summary:
      'Kulit jok motif jahitan klasik, karet pelindung garpu depan (fork boot), karet pijakan kaki, dan rangka tubular membutuhkan kelembaban terkontrol agar tidak getas atau retak.',
    routine: [
      'Bersihkan kulit jok dengan lap lembab dan cairan kondisioner vinil agar tetap lentur dan tidak pecah-pecah terkena panas matahari.',
      'Periksa lipatan karet boot garpu depan dari kotoran pasir agar debu tidak menggores as sokbreker saat suspensi bekerja.',
      'Semprotkan cairan anti-karat dan gemuk tipis pada engsel jok, engsel standar tengah, dan bagian bawah spakbor kolong.',
    ],
    avoidNote: 'Hindari menyemprotkan semir silikon mengkilap berlebih pada permukaan jok agar pengendara tidak tergelincir saat mengerem.',
  },
];

export const BODY_CHECKLIST: BodyChecklistItem[] = [
  {
    id: 'body-wash',
    frequency: 'Mingguan',
    label: 'Cuci bersih sirip mesin, kolong spakbor & pelek jari-jari',
    detail: 'Menghilangkan lumpur basah yang memicu karat pada rangka dan tromol',
  },
  {
    id: 'body-chrome',
    frequency: 'Mingguan',
    label: 'Lap kering komponen krom sehabis hujan atau dicuci',
    detail: 'Spakbor besi, knalpot, stang, dan ring lampu bulat depan',
  },
  {
    id: 'body-tank',
    frequency: 'Bulanan',
    label: 'Cek kerapatan karet tutup tangki & poles wax cat tangki',
    detail: 'Mencegah air hujan rembes masuk ke tangki bensin dan menjaga kilau cat',
  },
  {
    id: 'body-bolts',
    frequency: 'Bulanan',
    label: 'Periksa kekencangan baut bodi, lampu sein, kaca spion & behel',
    detail: 'Getaran mesin 1-silinder dapat melonggarkan baut aksesori bodi secara perlahan',
  },
  {
    id: 'body-rubber',
    frequency: 'Bulanan',
    label: 'Cek kondisi karet boot sok depan, karet dop aki & kulit jok',
    detail: 'Pastikan karet dudukan tangki dan dop samping tidak getas atau hilang',
  },
  {
    id: 'body-frame',
    frequency: 'Bulanan',
    label: 'Lumasi engsel standar tengah, standar samping & kunci jok',
    detail: 'Mencegah standar macet dan menjaga pegas pengembali tetap responsif',
  },
];

export const TOURING_CHECKLIST: TouringChecklistItem[] = [
  {
    id: 'tour-oli',
    category: 'Mesin & Pengapian',
    label: 'Ganti oli mesin baru (SAE 20W-50 JASO MA) sebelum berangkat',
    spec: '0,9 – 1,0 Liter',
  },
  {
    id: 'tour-klep-platina',
    category: 'Mesin & Pengapian',
    label: 'Setel klep & platina (atau cek soket pulser/CDI 12V) serta bersihkan karburator',
    spec: 'Klep 0,05 mm · Platina 0,35 mm',
  },
  {
    id: 'tour-busi',
    category: 'Mesin & Pengapian',
    label: 'Pasang busi sehat & siapkan minimal 1 busi cadangan di tas perkakas',
    spec: 'NGK D8EA (Celah 0,65 mm)',
  },
  {
    id: 'tour-ban',
    category: 'Roda, Rantai & Rem',
    label: 'Cek ketebalan tapak ban, kelurusan jari-jari 18" & tekanan angin dingin',
    spec: 'Depan 28 PSI · Belakang 32 PSI',
  },
  {
    id: 'tour-rantai',
    category: 'Roda, Rantai & Rem',
    label: 'Setel jarak bebas rantai 428, cek karet tromol & bawa pelumas rantai mini',
    spec: 'Speling 20 – 30 mm',
  },
  {
    id: 'tour-rem',
    category: 'Roda, Rantai & Rem',
    label: 'Setel mur kupu-kupu rem tromol depan-belakang & cek kabel rem depan',
    spec: 'Speling tuas/pedal 20 – 30 mm',
  },
  {
    id: 'tour-lampu',
    category: 'Kelistrikan & Bodi',
    label: 'Uji nyala lampu utama jauh/dekat, lampu rem belakang, sein & klakson',
    spec: 'Sekring cadangan siap',
  },
  {
    id: 'tour-baut',
    category: 'Kelistrikan & Bodi',
    label: 'Kencangkan ulang baut mesin, knalpot, spion, lampu bulat & rak barang',
    spec: 'Anti-kendur getaran',
  },
  {
    id: 'tour-ban-dalam',
    category: 'Toolkit & Cadangan',
    label: 'Bawa 1 ban dalam cadangan ring 18", sepasang sendok ban & pompa portabel',
    spec: 'Ukuran 2.50 / 2.75 - 18',
  },
  {
    id: 'tour-kabel',
    category: 'Toolkit & Cadangan',
    label: 'Siapkan kabel gas, kabel kopling, tali rantai sambungan (clip 428) & feeler gauge',
    spec: 'Kunci busi 18 mm & pas-ring 10–19',
  },
];

export const TOURING_RIDING_RULES: TouringRidingRule[] = [
  {
    id: 'speed-cruise',
    title: 'Kecepatan Jelajah Ideal CB100',
    metric: '65 – 80 km/jam',
    description:
      'Menjaga putaran mesin di rentang jelajah nyaman (5.500–7.000 RPM gigi 5) mencegah panas berlebih pada mesin 99 cc pendingin udara dan menghemat bahan bakar.',
  },
  {
    id: 'rest-interval',
    title: 'Interval Istirahat Mesin & Pengendara',
    metric: 'Tiap 90 – 120 Menit',
    description:
      'Berhentilah 15–20 menit setiap 1,5–2 jam perjalanan untuk memberi waktu sirip silinder mendingin alami, mengecek rembesan oli, serta menjaga fokus berkendara.',
  },
  {
    id: 'fuel-reserve',
    title: 'Manajemen Tangki & Kran Bensin (RES)',
    metric: 'Isi Ulang di 200 km',
    description:
      'Dengan kapasitas tangki ~10 liter, isi ulang BBM sebelum jarum/sisa memaksa pindah ke posisi kran RES agar kotoran dasar tangki tidak ikut tersedot ke spuyer.',
  },
];
