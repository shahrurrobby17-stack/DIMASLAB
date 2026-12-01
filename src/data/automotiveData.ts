export type SectionId = 'ikhtisar' | 'komponen' | 'indikator' | 'lokakarya' | 'panduan';

export interface PowertrainModeInfo {
  id: 'standar' | 'karburator' | 'cdi12v';
  label: string;
  shortLabel: string;
  summary: string;
  efficiencyRange: string;
  emissionNote: string;
  components: {
    id: string;
    name: string;
    role: string;
    detail: string;
    specs: string;
    symptom: string;
  }[];
}

export interface VehicleDynamicItem {
  id: string;
  title: string;
  summary: string;
  focusArea: string;
  inspectionTip: string;
}

export interface CarPartItem {
  id: string;
  system: 'penggerak' | 'sasis' | 'pengereman' | 'kelistrikan';
  name: string;
  code: string;
  description: string;
  interval: string;
  wearSign: string;
}

export interface WarningLightItem {
  id: string;
  name: string;
  code: string;
  severity: 'kritis' | 'peringatan' | 'informasi';
  severityLabel: string;
  meaning: string;
  commonCauses: string[];
  driverAction: string;
}

export interface WorkshopSpecialty {
  id: string;
  name: string;
  focus: string;
  description: string;
  services: string[];
  commonIssues: {
    id: string;
    label: string;
    probableCause: string;
    urgency: string;
  }[];
  estimatedCheckTime: string;
}

export interface ToolItem {
  id: string;
  name: string;
  category: 'darurat' | 'diagnostik' | 'mekanik';
  categoryLabel: string;
  essential: boolean;
  description: string;
  usageTip: string;
  spec: string;
}

export interface TireChecklistItem {
  id: string;
  label: string;
  note: string;
  optional?: boolean;
}

export interface RepairStep {
  stepNumber: number;
  title: string;
  instruction: string;
  safetyNote: string;
  image?: string;
  imageAlt?: string;
  diagramType: 'park' | 'remove' | 'lever' | 'patch' | 'mount' | 'tune';
}

export interface QuickGuideItem {
  id: string;
  title: string;
  duration: string;
  difficulty: string;
  summary: string;
  steps: string[];
  caution: string;
}

export interface QuizQuestion {
  id: number;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const GENERATED_IMAGES = {
  heroCutaway: '/src/assets/images/hero_cb100_cutaway_1796130601124.jpg',
  drivetrainAssembly: '/src/assets/images/diagram_cb100_engine_1796130601892.jpg',
  engineCarePhoto: '/assets/aistudio/images_080b3a90.jpe',
  bodyCarePhoto: '/assets/aistudio/images__1__c930db2f.jpe',
  touringPrepPhoto:
    '/assets/aistudio/sejumlah-motor-klasik-milik-anggota-komunitas-berkumpul-dalam-kegiatan-bersama-untuk-mempererat-persaudaraan-dan-menjaga-eksistensi-kendaraan-lawas-9TTj5_515aca5d.webp',
  workshopTransmission: '/src/assets/images/workshop_cb100_bay_1796130601931.jpg',
  flatTireRepair: '/src/assets/images/guide_cb100_tube_tire_1796130602801.jpg',
  carbTune: '/src/assets/images/guide_cb100_carb_tune_1796130602844.jpg',
} as const;

export const POWERTRAIN_MODES: PowertrainModeInfo[] = [
  {
    id: 'standar',
    label: 'Standar CB100 (99 cc SOHC 5-Speed)',
    shortLabel: 'Mekanik Standar',
    summary:
      'Honda CB100 menggunakan mesin 1-silinder 99 cc (50,5 × 49,5 mm) berpendingin udara dengan noken as tunggal (SOHC) yang digerakkan rantai keteng. Tenaga disalurkan melalui kopling basah multi-pelat, transmisi 5-percepatan (1–N–2–3–4–5), dan rantai 428 ke roda 18 inci.',
    efficiencyRange: '11,5 PS @ 10.500 RPM · Kompresi 9.0:1',
    emissionNote: 'Pendinginan sirip udara · Kapasitas oli mesin 0,9 – 1,0 liter',
    components: [
      {
        id: 'source',
        name: 'Silinder 99 cc SOHC & Rantai Keteng',
        role: 'Sumber Tenaga 4-Tak',
        detail:
          'Blok silinder bersirip aluminium-besi menampung piston 50,5 mm. Putaran kruk as menggerakkan rantai keteng untuk membuka katup isap dan buang via pelatuk (rocker arm).',
        specs: 'Celah klep In/Ex: 0,05 mm (kondisi mesin dingin)',
        symptom: 'Suara kemericik di kepala silinder akibat rantai keteng kendur atau celah klep renggang.',
      },
      {
        id: 'coupling',
        name: 'Kopling Basah Multi-Pelat Manual',
        role: 'Penghubung & Pemutus Torsi',
        detail:
          'Rumah kopling terendam oli mesin dengan 4 keping kampas kopling dan pelat gesek baja yang dikendalikan kabel kopling dari tuas stang kiri.',
        specs: 'Jarak main bebas tuas kopling: 10 – 20 mm',
        symptom: 'Motor selip saat selah kick-starter atau putaran tinggi tapi laju tidak bertambah.',
      },
      {
        id: 'transmission',
        name: 'Transmisi Sekuensial 5-Percepatan',
        role: 'Pengatur Rasio Gigi (1-N-2-3-4-5)',
        detail:
          'Susunan gigi rasio 5-speed dengan drum pemindah dan garpu selektor. Memberikan akselerasi gesit dari gigi 1 hingga jelajah nyaman di gigi 5.',
        specs: 'Pola gigi: 1 ke bawah, N di tengah, 2–3–4–5 ke atas',
        symptom: 'Sulit masuk Netral saat berhenti atau gigi 2–3 melompat saat beban menanjak.',
      },
      {
        id: 'driveshaft',
        name: 'Gir Depan (14T) & Rantai Tipe 428',
        role: 'Penyalur Tenaga ke Lengan Ayun',
        detail:
          'Gir depan bermata 14 memutar rantai roller 428 sepanjang lengan ayun (swingarm) baja menuju roda belakang.',
        specs: 'Jarak main bebas rantai: 20 – 30 mm',
        symptom: 'Suara berisik berdetak di tutup gir depan atau rantai meloncat saat akselerasi.',
      },
      {
        id: 'differential',
        name: 'Gir Belakang (40T) & Roda 18 Inci',
        role: 'Penyalur Torsi Akhir ke Aspal',
        detail:
          'Gir belakang 40 mata terpasang pada nap gir dengan 4 karet damper tromol (cushion rubber) untuk meredam hentakan ke velg jari-jari 18 inci.',
        specs: 'Rasio akhir standar 14/40 (2,86 : 1)',
        symptom: 'Hentakan kasar saat melepas kopling akibat karet tromol sudah aus atau oblak.',
      },
    ],
  },
  {
    id: 'karburator',
    label: 'Jalur Bahan Bakar & Pengapian Platina',
    shortLabel: 'Karburator & Platina',
    summary:
      'Keunikan klasik CB100 terletak pada sistem pengabutan karburator Keihin 22 mm dengan kran bensin manual (ON/OFF/RES) serta sistem pengapian mekanis Platina (Contact Breaker) yang digerakkan ujung noken as.',
    efficiencyRange: 'Konsumsi irit ~35–42 km/liter · Pengapian 6V',
    emissionNote: 'Tanpa ECU/sensor elektronik — mudah diperbaiki secara mekanis di mana saja',
    components: [
      {
        id: 'source',
        name: 'Tangki Teardrop & Kran Bensin (RES)',
        role: 'Suplai Bahan Bakar Gravitasi',
        detail:
          'Tangki berkapasitas ~10 liter mengalirkan bensin secara gravitasi melalui saringan kran tiga posisi: ON (utama), OFF (tutup), dan RES (cadangan ~1,5 liter).',
        specs: 'Saringan kasa dalam kran mencegah karat masuk spuyer',
        symptom: 'Bensin telat turun di RPM tinggi akibat tutup tangki mampet atau kran kotor.',
      },
      {
        id: 'coupling',
        name: 'Karburator Skep Keihin 22 mm',
        role: 'Pencampur Udara & Bensin',
        detail:
          'Skep silinder terhubung langsung ke kabel gas. Pilot jet mengatur langsam, sedangkan jarum skep dan main jet menyuplai bensin di putaran menengah hingga puncak.',
        specs: 'Setelan sekrup udara standar: 1,5 – 2 putaran keluar',
        symptom: 'Karburator banjir menetes dari selang pembuangan karena jarum pelampung kotor.',
      },
      {
        id: 'transmission',
        name: 'Platina (Contact Breaker) & Kondensor',
        role: 'Pemutus Arus Pengapian Mekanis',
        detail:
          'Kontak platina membuka-tutup mengikuti nok di ujung camshaft untuk memicu induksi tegangan tinggi di koil, dibantu kondensor agar kontak tidak cepat hangus.',
        specs: 'Celah platina ideal: 0,30 – 0,40 mm',
        symptom: 'Mesin brebet/nembak saat panas atau tidak ada percikan api busi sama sekali.',
      },
      {
        id: 'driveshaft',
        name: 'Koil Pengapian 6V & Kabel Busi',
        role: 'Penaik Tegangan Percikan Api',
        detail:
          'Mengubah arus tegangan rendah 6V (atau 12V) menjadi ribuan volt melalui lilitan primer dan sekunder menuju cop busi.',
        specs: 'Tegangan percikan 12.000 – 18.000 Volt',
        symptom: 'Api busi berwarna merah lemah atau mesin mendadak mati saat hujan karena cop bocor.',
      },
      {
        id: 'differential',
        name: 'Busi Drat Panjang & Pembakaran',
        role: 'Pemantik Ledakan Silinder',
        detail:
          'Busi standar (NGK D8EA / sejenis) memercikkan api di puncak kompresi. Warna elektroda cokelat bata menandakan setelan karburator dan platina sudah sempurna.',
        specs: 'Celah elektroda busi: 0,60 – 0,70 mm',
        symptom: 'Busi hitam pekat basah (campuran terlalu boros) atau putih pucat (terlalu kering).',
      },
    ],
  },
  {
    id: 'cdi12v',
    label: 'Upgrade Harian (Pengapian CDI & 12V)',
    shortLabel: 'Modifikasi CDI 12V',
    summary:
      'Banyak pemilik Honda CB100 meningkatkan keandalan harian dengan mengonversi pengapian platina menjadi CDI (Capacitor Discharge Ignition) dan kelistrikan 6V menjadi 12V agar lampu lebih terang dan bebas penyetelan platina.',
    efficiencyRange: 'Lampu 12V 35W stabil · Bebas aus kontak platina',
    emissionNote: 'Populer di kalangan komunitas CB Indonesia untuk touring jarak jauh',
    components: [
      {
        id: 'source',
        name: 'Spul Pengapian & Pulser Magnet',
        role: 'Pembangkit Sinyal & Tegangan',
        detail:
          'Mengganti sistem platina dengan magnet dan pulser (tipe AC-CDI atau DC-CDI) untuk menentukan waktu pengapian secara akurat tanpa gesekan mekanis.',
        specs: 'Jarak celah pulser ke tonjolan magnet ~0,4 – 0,6 mm',
        symptom: 'Pengapian hilang total bila lilitan spul pengapian putus.',
      },
      {
        id: 'coupling',
        name: 'Unit CDI (AC / DC) & Koil 12V',
        role: 'Pengatur Timing Pengapian Elektronik',
        detail:
          'Menyimpan muatan listrik dalam kapasitor lalu melepaskannya seketika ke koil saat pulser memberi sinyal, menghasilkan api biru besar dan stabil di RPM tinggi.',
        specs: 'Kurva pengapian maju (advance) elektronik',
        symptom: 'Mesin mati mendadak ketika CDI panas atau soket kabel massa kendor.',
      },
      {
        id: 'transmission',
        name: 'Kiprok 12V Fullwave / Halfwave',
        role: 'Penyearah & Penstabil Tegangan',
        detail:
          'Menggantikan selenium rectifier 6V bawaan CB100 dengan kiprok 12V modern agar pengisian aki lebih cepat dan lampu utama tidak putus di RPM tinggi.',
        specs: 'Output pengisian stabil 13,8V – 14,4V DC',
        symptom: 'Aki cepat tekor atau bohlam lampu utama langsung putus saat digas.',
      },
      {
        id: 'driveshaft',
        name: 'Aki Kering 12V (3,5 – 5 Ah)',
        role: 'Penampung Arus Kelistrikan',
        detail:
          'Menyuplai arus stabil untuk lampu sein, klakson, lampu rem, dan DC-CDI meskipun mesin dalam kondisi langsam atau mati.',
        specs: 'Tegangan sehat 12,4V – 12,7V (mesin mati)',
        symptom: 'Klakson lemah dan sein tidak berkedip teratur saat mesin idle.',
      },
      {
        id: 'differential',
        name: 'Transmisi 5-Speed & Roda 18 Inci',
        role: 'Karakter Mekanis Tetap Klasik',
        detail:
          'Meski pengapian dan kelistrikan telah dimodernisasi, karakter torsi 99 cc SOHC 5-percepatan dan pengendalian klasik CB100 tetap terjaga.',
        specs: 'Kecepatan jelajah aman 70 – 85 km/jam',
        symptom: 'Perlu cek berkala kekencangan rantai 428 dan kampas rem tromol.',
      },
    ],
  },
];

export const VEHICLE_DYNAMICS: VehicleDynamicItem[] = [
  {
    id: 'suspensi',
    title: 'Garpu Teleskopik & Twin Shock Belakang',
    summary:
      'CB100 memakai garpu depan teleskopik berpelindung karet boot klasik dan sepasang shockbreaker ganda (twin shock) di belakang untuk meredam jalanan bergelombang.',
    focusArea: 'Sil oli garpu depan, volume oli sok (sekitar 115–130 ml per tabung), dan bushing twin shock.',
    inspectionTip: 'Jika shock depan terasa jedug saat mengerem atau as basah oli, segera ganti sil sok dan isi ulang oli sok.',
  },
  {
    id: 'ban-traksi',
    title: 'Velg Jari-Jari 18 Inci & Ban Dalam',
    summary:
      'Ciri khas klasik CB100 adalah velg jari-jari ring 18 inci dengan ban model tube-type (ban dalam). Ukuran ban standar ramping membuat motor lincah dan ringan.',
    focusArea: 'Ban depan 2.50-18, ban belakang 2.75-18 (atau 3.00-18), dan ketegangan jari-jari velg.',
    inspectionTip: 'Ketuk jari-jari velg dengan obeng saat servis; suara nyaring berarti kencang, suara sember menandakan jari-jari kendur.',
  },
  {
    id: 'pengereman',
    title: 'Rem Tromol Mekanis Depan & Belakang',
    summary:
      'Seri asli CB100 K0–K3 mengandalkan rem tromol (drum brake) mekanis depan-belakang yang digerakkan kabel baja di depan dan batang tarik besi di belakang.',
    focusArea: 'Ketebalan sepatu/kampas rem tromol, kebersihan debu dalam rumah tromol, dan kabel rem depan.',
    inspectionTip: 'Bersihkan debu asbes/kampas di dalam tromol dengan kuas kering tiap 5.000 km dan lumasi poros paha rem.',
  },
  {
    id: 'kemudi',
    title: 'Rangka Diamond Tubular & Komstir Pelor',
    summary:
      'Rangka baja tubular tipe diamond menggantung mesin dari atas, dipadukan komstir stang model pelor (ball bearing) untuk manuver ringan di jalan sempit.',
    focusArea: 'Pelumas gemuk pada mangkok komstir, kelurusan stang pipa tinggi, dan baut pengikat mesin.',
    inspectionTip: 'Angkat roda depan saat standar tengah lalu goyangkan garpu ke depan-belakang untuk mengecek speling komstir.',
  },
];

export const CAR_PARTS: CarPartItem[] = [
  {
    id: 'piston-cb100',
    system: 'penggerak',
    name: 'Piston 50,5 mm, Ring Seher & Blok Silinder',
    code: 'CB-ENG01',
    description:
      'Jantung mesin 99 cc CB100 dengan sirip pendingin udara lebar. Tersedia ukuran standar hingga oversize (OS 25, 50, 75, 100) untuk perbaikan korter.',
    interval: 'Cek kompresi & kerak karbon tiap 25.000 km',
    wearSign: 'Asap putih keluar dari knalpot krom, oli mesin cepat habis, dan kompresi kick-starter terasa ringan.',
  },
  {
    id: 'noken-keteng',
    system: 'penggerak',
    name: 'Noken As (SOHC), Pelatuk Klep & Rantai Keteng',
    code: 'CB-ENG02',
    description:
      'Mengatur buka-tutup dua katup di kepala silinder. Pada CB100 standar, ujung kiri noken as juga berfungsi memutar bubungan kontak platina.',
    interval: 'Setel celah klep 0,05 mm tiap 4.000 km · Ganti keteng tiap 25.000 km',
    wearSign: 'Bunyi tik-tik-tik keras atau gemericik di kepala silinder meskipun sudah ganti oli.',
  },
  {
    id: 'karburator-keihin',
    system: 'penggerak',
    name: 'Karburator Keihin 22 mm, Skep & Spuyer',
    code: 'CB-FUL03',
    description:
      'Karburator mekanis tipe skep dengan pilot jet, main jet, pelampung, dan choke manual. Mengatur campuran udara-bensin tanpa komponen komputer.',
    interval: 'Bersihkan mangkok & spuyer tiap 6.000 – 8.000 km',
    wearSign: 'Bensin menetes dari selang bawah (banjir), susah langsam, atau tarikan ngempos saat digas spontan.',
  },
  {
    id: 'kopling-5speed',
    system: 'penggerak',
    name: 'Kampas Kopling Basah & Girbox 5-Speed',
    code: 'CB-TRN04',
    description:
      'Terdiri dari 4 keping kampas kopling basah dan transmisi 5-percepatan (1–N–2–3–4–5) yang terkenal halus dan awet.',
    interval: 'Ganti kampas kopling tiap 25.000 – 35.000 km',
    wearSign: 'Selah kick-starter terasa ngelos/licin dan perpindahan gigi terasa keras.',
  },
  {
    id: 'rantai-428',
    system: 'penggerak',
    name: 'Gir Set (14T / 40T) & Rantai Tipe 428',
    code: 'CB-DRV05',
    description:
      'Meneruskan tenaga dari mesin ke roda belakang 18 inci. Dilengkapi karet tromol belakang untuk meredam hentakan perpindahan gigi.',
    interval: 'Lumasi tiap 500 km · Ganti set gir-rantai tiap 20.000 km',
    wearSign: 'Rantai kendur-kencang saat roda diputar dan ujung gigi gir mulai runcing.',
  },
  {
    id: 'rangka-komstir',
    system: 'sasis',
    name: 'Rangka Diamond Steel, Komstir & Lengan Ayun',
    code: 'CB-CHS01',
    description:
      'Rangka pipa baja klasik lengkap dengan dudukan tangki karet dan as lengan ayun (swingarm) yang menjaga kelurusan sumbu roda.',
    interval: 'Lumasi ulang pelor komstir & bushing swingarm tiap 15.000 km',
    wearSign: 'Stang terasa berat/mengunci di tengah atau bagian belakang terasa goyang di tikungan.',
  },
  {
    id: 'sok-cb100',
    system: 'sasis',
    name: 'Garpu Teleskopik Depan & Twin Shock Belakang',
    code: 'CB-CHS02',
    description:
      'Suspensi depan dengan karet pelindung debu (fork boot) serta sepasang shockbreaker belakang yang dapat disetel tingkat kekerasannya.',
    interval: 'Ganti oli sok depan tiap 15.000 – 20.000 km',
    wearSign: 'As sok depan basah oleh rembesan oli atau suspensi belakang mentok saat berboncengan.',
  },
  {
    id: 'tromol-cb100',
    system: 'pengereman',
    name: 'Kampas Rem Tromol, Paha Rem & Kabel Rem',
    code: 'CB-BRK01',
    description:
      'Rumah tromol aluminium berpendingin sirip dengan dua sepatu rem pegas pengembali. Digerakkan kabel baja (depan) dan tuas besi (belakang).',
    interval: 'Bersihkan & setel mur kupu-kupu tiap 4.000 km',
    wearSign: 'Tuas/pedal rem harus ditekan dalam, indikator panah paha rem melewati batas, atau bunyi decit.',
  },
  {
    id: 'platina-kondensor',
    system: 'kelistrikan',
    name: 'Platina, Kondensor, Spul & Koil Pengapian',
    code: 'CB-ELC01',
    description:
      'Sistem pengapian klasik 6V (atau hasil ubahan CDI 12V). Kebersihan permukaan kontak platina sangat menentukan kestabilan api busi.',
    interval: 'Cek & bersihkan kontak platina (celah 0,35 mm) tiap 4.000 km',
    wearSign: 'Timbul percikan bunga api besar di platina (tanda kondensor rusak) dan mesin mati saat panas.',
  },
  {
    id: 'aki-rectifier',
    system: 'kelistrikan',
    name: 'Aki 6V / 12V & Kiprok (Selenium Rectifier)',
    code: 'CB-ELC02',
    description:
      'Menyediakan arus DC untuk klakson, lampu sein, lampu rem, dan lampu netral. Pada CB100 asli masih menggunakan sistem 6 Volt.',
    interval: 'Cek air aki basah tiap bulan · Periksa soket kiprok tiap servis',
    wearSign: 'Lampu sein tidak mau berkedip, klakson hanya bunyi lirih saat digas, atau bohlam sering putus.',
  },
];

export const WARNING_LIGHTS: WarningLightItem[] = [
  {
    id: 'oil-pressure',
    name: 'Gejala Oli Mesin Kurang / Mesin Terlalu Panas',
    code: 'CB-OIL01',
    severity: 'kritis',
    severityLabel: 'KRITIS · CEK OLI & SIRIP',
    meaning:
      'CB100 mengandalkan pendinginan udara dan sirkulasi oli mesin 1 liter. Jika oli habis atau pompa oli tersumbat, suara mesin berubah kasar dan piston berisiko macet (seize).',
    commonCauses: [
      'Oli mesin bocor dari paking bak kopling, sil perseneling, atau baut tap bawah',
      'Ring piston aus sehingga oli ikut terbakar bersama bensin',
      'Jarang mengganti oli (terlambat > 2.500 km)',
    ],
    driverAction:
      'Matikan mesin segera jika terdengar suara metal kasar atau bau gosong menyengat. Tunggu mesin dingin, periksa stik pengukur oli, dan tambah/ganti oli SAE 20W-50 JASO MA.',
  },
  {
    id: 'coolant-temp',
    name: 'Overheat Pendingin Udara (Klep & Karburator Kering)',
    code: 'CB-TMP02',
    severity: 'kritis',
    severityLabel: 'KRITIS · ISTIRAHATKAN MESIN',
    meaning:
      'Mesin berpendingin udara dapat mengalami panas berlebih saat macet total atau setelan bahan bakar terlalu irit (kering), ditandai tenaga mengempos dan ngelitik.',
    commonCauses: [
      'Setelan main jet atau sekrup udara karburator terlalu kering',
      'Sirip pendingin blok silinder tertutup lumpur tebal',
      'Pengapian platina terlalu maju (terlalu awal)',
    ],
    driverAction:
      'Menepi di tempat teduh, matikan mesin selama 15–20 menit agar sirip silinder mendingin alami (jangan disiram air dingin), lalu periksa warna busi dan celah platina.',
  },
  {
    id: 'platina-ignition',
    name: 'Pengapian Platina Lemah / Busi Mati',
    code: 'CB-IGN03',
    severity: 'kritis',
    severityLabel: 'KRITIS · CEK PENGAPIAN',
    meaning:
      'Percikan api busi tiba-tiba hilang atau mesin nembak-nembak dan mati mendadak saat mesin panas.',
    commonCauses: [
      'Permukaan kontak platina kotor, berkerak, atau celahnya menutup (< 0,25 mm)',
      'Kondensor mati sehingga arus bocor dan membakar kontak platina',
      'Kabel busi/cop busi lembab kemasukan air hujan',
    ],
    driverAction:
      'Buka tutup nok kiri atas silinder, bersihkan kontak platina dengan amplas halus atau kartu bersih, setel celah 0,35 mm, dan periksa busi D8EA.',
  },
  {
    id: 'battery-charge',
    name: 'Aki 6V / Kiprok Tidak Mengisi',
    code: 'CB-CHG04',
    severity: 'peringatan',
    severityLabel: 'PERINGATAN · CEK PENGISIAN',
    meaning:
      'Lampu sein tidak berkedip, klakson melemah, dan lampu netral redup menandakan aki tekor atau kiprok/selenium rectifier gagal mengisi daya.',
    commonCauses: [
      'Air aki basah 6V kering atau sel aki sudah tua',
      'Selenium rectifier (kiprok asli) rusak atau sekring tabung kaca di samping aki putus',
      'Kabel massa (hijau) ke rangka berkarat',
    ],
    driverAction:
      'Periksa sekring tabung di kotak aki samping kanan, isi ulang air aki bila kurang, atau cek output spul dan kiprok menggunakan multimeter.',
  },
  {
    id: 'carb-flood',
    name: 'Karburator Banjir / Bensin Menetes',
    code: 'CB-FUL05',
    severity: 'peringatan',
    severityLabel: 'PERINGATAN · TUTUP KRAN',
    meaning:
      'Bensin terus mengalir keluar dari selang pembuangan bawah mangkok karburator dan menyebabkan mesin susah hidup (kebanjiran).',
    commonCauses: [
      'Kotoran atau karat tangki mengganjal jarum pelampung (float needle)',
      'Pelampung karburator bocor atau lidah pelampung bengkok',
      'Kran bensin dibiarkan posisi ON semalaman saat jarum aus',
    ],
    driverAction:
      'Putar kran bensin ke posisi OFF, ketuk pelan mangkok karburator dengan gagang obeng, atau buka mangkok untuk membersihkan dudukan jarum pelampung.',
  },
  {
    id: 'drum-brake',
    name: 'Rem Tromol Mengempos / Kurang Pakem',
    code: 'CB-BRK06',
    severity: 'peringatan',
    severityLabel: 'PERINGATAN · SETEL REM',
    meaning:
      'Jarak main tuas rem depan atau pedal rem belakang terlalu dalam akibat keausan kampas tromol atau kabel/batang rem melar.',
    commonCauses: [
      'Mur penyetel kupu-kupu di paha rem belum dirapatkan',
      'Kampas rem tromol habis atau permukaan terlapisi rembesan gemuk/oli',
      'Kabel rem depan mulai berserabut di dalam selongsong',
    ],
    driverAction:
      'Putar mur penyetel di paha rem tromol searah jarum jam hingga jarak main bebas tuas/pedal ideal (20–30 mm), dan ganti kampas jika indikator panah sudah mentok.',
  },
  {
    id: 'chain-slack',
    name: 'Rantai Roda Kendur atau Kering',
    code: 'CB-CHN07',
    severity: 'peringatan',
    severityLabel: 'PERINGATAN · SETEL RANTAI',
    meaning:
      'Terdengar suara berisik dan terasa sentakan saat membuka/menutup gas akibat rantai terlalu kendur.',
    commonCauses: [
      'Rantai tipe 428 melar setelah pemakaian jauh',
      'Baut penyetel as roda belakang bergeser atau kurang pelumasan',
    ],
    driverAction:
      'Tegakkan CB100 pada standar tengah, setel jarak bebas rantai menjadi 20–30 mm secara seimbang kiri-kanan, lalu semprot pelumas rantai.',
  },
  {
    id: 'neutral-lamp',
    name: 'Lampu Indikator Netral (Hijau)',
    code: 'CB-NTR08',
    severity: 'informasi',
    severityLabel: 'INFORMASI · POSISI NETRAL',
    meaning:
      'Lampu hijau pada rumah spedometer menyala ketika transmisi 5-percepatan berada di posisi Netral (N) di antara gigi 1 dan 2.',
    commonCauses: [
      'Transmisi berada di posisi Netral dan kontak pada posisi ON',
      'Jika tidak menyala saat Netral: bohlam spedometer putus atau kabel switch netral di dekat gir depan lepas',
    ],
    driverAction:
      'Pastikan lampu hijau menyala sebelum menyelah kick-starter agar motor tidak melompat ke depan.',
  },
  {
    id: 'high-beam',
    name: 'Lampu Indikator Lampu Jauh (Biru)',
    code: 'CB-HBM09',
    severity: 'informasi',
    severityLabel: 'INFORMASI · LAMPU JAUH',
    meaning:
      'Lampu pilot biru di spedometer menandakan reflektor lampu bulat depan berada pada mode jarak jauh (High Beam).',
    commonCauses: [
      'Saklar dim di stang kiri berada pada posisi HI',
    ],
    driverAction:
      'Turunkan ke posisi LO saat berkendara di jalan ramai atau berpapasan dengan kendaraan dari arah berlawanan.',
  },
  {
    id: 'turn-signal',
    name: 'Indikator Lampu Sein (Oranye)',
    code: 'CB-TRN10',
    severity: 'informasi',
    severityLabel: 'INFORMASI · SEIN AKTIF',
    meaning:
      'Lampu oranye berkedip mengikuti nyala sein kiri atau kanan yang dikendalikan oleh flasher 6V/12V.',
    commonCauses: [
      'Saklar sein di stang kiri masih bergeser ke kiri atau kanan',
      'Jika menyala diam tidak berkedip: salah satu bohlam sein putus atau flasher lemah',
    ],
    driverAction:
      'Kembalikan saklar sein ke posisi tengah setelah selesai berbelok dan periksa kedua bohlam bila kedipan berhenti.',
  },
];

export const WORKSHOPS: WorkshopSpecialty[] = [
  {
    id: 'lokakarya-mesin-cb',
    name: 'Lokakarya Mesin & Pengapian CB100',
    focus: '99 cc SOHC, Platina/CDI, Klep & Karburator Keihin',
    description:
      'Bengkel spesialis motor klasik menangani penyetelan celah klep (0,05 mm), servis dan skir klep, penggantian rantai keteng, perbaikan korter silinder 50,5 mm, hingga penyetelan pengapian platina dan karburator Keihin agar mesin CB100 halus dan mudah menyala sekali selah.',
    services: [
      'Tune-up karburator Keihin & penyetelan skrup udara/langsam',
      'Setel celah platina (0,35 mm), ganti kondensor, atau konversi CDI',
      'Setel celah klep (0,05 mm) & penggantian rantai keteng + tensioner',
      'Korter blok silinder, ganti piston/ring seher, & skir klep',
    ],
    commonIssues: [
      {
        id: 'cb-susah-hidup',
        label: 'Susah hidup atau brebet saat mesin mulai panas',
        probableCause: 'Kondensor pengapian melemah, celah platina menutup, atau koil panas bocor.',
        urgency: 'Perlu pengecekan segera agar tidak mogok di perjalanan jauh.',
      },
      {
        id: 'cb-keteng-berisik',
        label: 'Suara kemericik kasar di kepala silinder (khas keteng kendur)',
        probableCause: 'Rantai keteng (cam chain) sudah mulur atau karet lidah tensioner aus.',
        urgency: 'Sedang-Tinggi — keteng terlalu kendur dapat melompat dan menggeser timing klep.',
      },
      {
        id: 'cb-karbu-banjir',
        label: 'Bensin menetes terus dari selang pembuangan karburator',
        probableCause: 'Kotoran tangki mengganjal jarum pelampung atau pelampung karburator bocor.',
        urgency: 'Tinggi — pemborosan bahan bakar dan berisiko memicu bahaya kebakaran.',
      },
      {
        id: 'cb-asap-putih',
        label: 'Knalpot mengeluarkan asap putih dan oli cepat berkurang',
        probableCause: 'Ring piston aus, dinding silinder baret, atau sil klep sudah keras.',
        urgency: 'Perlu turun mesin ringan (top overhaul) dan korter/ganti sil klep.',
      },
    ],
    estimatedCheckTime: '30 – 60 menit tune-up karburator & platina',
  },
  {
    id: 'lokakarya-transmisi-cb',
    name: 'Lokakarya Transmisi 5-Speed & Kopling CB100',
    focus: 'Kopling Basah, Girbox 5-Percepatan & Rantai 428',
    description:
      'Menangani masalah perpindahan gigi 5-speed Honda CB100, penggantian 4 keping kampas kopling basah, perbaikan per/as persneling, penggantian karet tromol belakang, serta pemasangan gir set dan rantai 428.',
    services: [
      'Ganti 4 keping kampas kopling basah & per kopling',
      'Perbaikan as persneling, bintang pemindah gigi, & switch netral',
      'Ganti gir set (14T/40T) & rantai 428 serta karet damper tromol',
      'Penggantian sil as gir depan, sil selah kick-starter, & sil kopling',
    ],
    commonIssues: [
      {
        id: 'cb-kopling-selip',
        label: 'Selah kick-starter ngelos atau tarikan atas selip',
        probableCause: 'Kampas kopling sudah tipis, per kopling lemah, atau kabel kopling terlalu tegang tanpa speling.',
        urgency: 'Tinggi — tenaga mesin terbuang dan mesin cepat panas.',
      },
      {
        id: 'cb-sulit-netral',
        label: 'Gigi keras masuk atau sangat sulit mencari posisi Netral',
        probableCause: 'Setelan kabel kopling terlalu kendur, oli mesin terlalu encer/kotor, atau mangkok kopling bergerigi.',
        urgency: 'Sedang — periksa setelan kopling dan ganti oli SAE 20W-50.',
      },
    ],
    estimatedCheckTime: '45 – 90 menit inspeksi bak kopling & gir',
  },
  {
    id: 'lokakarya-kaki-restorasi',
    name: 'Lokakarya Kaki-Kaki, Velg 18" & Restorasi CB100',
    focus: 'Velg Jari-Jari 18", Rem Tromol, Suspensi & Kelistrikan',
    description:
      'Spesialis penyetelan kelurusan velg jari-jari 18 inci, servis rem tromol depan-belakang, ganti oli dan sil sokbreker teleskopik depan, penggantian komstir, hingga perapihan kabel bodi 6V/12V.',
    services: [
      'Stel jari-jari velg 18 inci (balancing & kelurusan pelek)',
      'Ganti sil sok depan, isi oli sok, & servis karet boot garpu',
      'Ganti kampas rem tromol, kabel rem, & ganti komstir stang',
      'Perapihan kabel bodi klasik 6V atau konversi kelistrikan 12V',
    ],
    commonIssues: [
      {
        id: 'cb-velg-oleng',
        label: 'Roda terasa goyang/oleng atau terdengar bunyi jari-jari kendur',
        probableCause: 'Beberapa jari-jari velg kendur/putus atau laher (bearing) roda sudah kocak.',
        urgency: 'Tinggi — memengaruhi stabilitas motor saat menikung dan mengerem.',
      },
      {
        id: 'cb-rem-lemah',
        label: 'Rem tromol tidak menggigit atau stang bergetar saat direm',
        probableCause: 'Kampas tromol aus, rumah tromol aus tidak rata, atau komstir stang longgar.',
        urgency: 'Kritis — segera servis rem tromol dan periksa kekencangan komstir.',
      },
    ],
    estimatedCheckTime: '45 – 75 menit stel velg & servis tromol',
  },
];

export const TOOLS_CATALOG: ToolItem[] = [
  {
    id: 'feeler-gauge',
    name: 'Feeler Gauge (Pengukur Celah Klep & Platina)',
    category: 'diagnostik',
    categoryLabel: 'Alat Ukur Presisi',
    essential: true,
    description:
      'Bilah baja tipis berbagai ukuran milimeter untuk menyetel celah klep CB100 (0,05 mm) dan celah kontak platina (0,30–0,40 mm) secara akurat.',
    usageTip: 'Pastikan piston berada tepat di Titik Mati Atas (TMA) langkah kompresi sebelum mengukur celah klep 0,05 mm.',
    spec: 'Rentang bilah 0,04 – 1,00 mm',
  },
  {
    id: 'sendok-ban',
    name: 'Cungkil Ban (Sendok Ban) & Kit Tambal Ban Dalam',
    category: 'darurat',
    categoryLabel: 'Darurat Jalan',
    essential: true,
    description:
      'Sepasang tuas baja berlapis halus, lem karet, tambalan dingin (patch), serta pompa tangan untuk menambal atau mengganti ban dalam velg jari-jari 18 inci.',
    usageTip: 'Masukkan sendok ban secukupnya agar tidak menjepit dan membocorkan ban dalam baru saat memasang ban luar.',
    spec: 'Untuk ban tube-type 2.50-18 & 2.75/3.00-18',
  },
  {
    id: 'kunci-busi-18',
    name: 'Kunci Busi 18 mm & Kunci Pas-Ring (8–22 mm)',
    category: 'darurat',
    categoryLabel: 'Darurat Jalan',
    essential: true,
    description:
      'Honda CB100 menggunakan busi ukuran kunci 18 mm (seperti NGK D8EA) dan baut as roda belakang ukuran 17/19 mm.',
    usageTip: 'Simpan kunci busi 18 mm dan obeng min/plus di tas perkakas jok CB100 untuk darurat penyetelan karburator atau cek api.',
    spec: 'Kunci Busi 18 mm · Pas-Ring 10, 12, 14, 17, 19 mm',
  },
  {
    id: 'kunci-jari',
    name: 'Kunci Jari-Jari Velg (Spoke Wrench)',
    category: 'mekanik',
    categoryLabel: 'Alat Mekanik',
    essential: false,
    description:
      'Kunci kecil khusus untuk memutar nipel jari-jari velg 18 inci agar tegangan jari-jari merata dan roda tidak oleng.',
    usageTip: 'Putar seperempat putaran secara bertahap agar pelek tidak tertarik miring ke satu sisi.',
    spec: 'Ukuran nipel standar velg 18 inci',
  },
  {
    id: 'obeng-karbu',
    name: 'Obeng Setel Angin Karburator & Kunci Klep',
    category: 'mekanik',
    categoryLabel: 'Alat Mekanik',
    essential: true,
    description:
      'Obeng pipih pendek untuk menjangkau sekrup udara (air screw) Keihin di ruang sempit bawah tangki serta kunci ring 9/10 mm + tahanan kotak klep.',
    usageTip: 'Putar sekrup udara searah jarum jam hingga mentok pelan (jangan dipaksa), lalu buka 1,5 – 2 putaran.',
    spec: 'Obeng pendek (stubby) & kunci setel klep 9 mm',
  },
  {
    id: 'tracker-magnet',
    name: 'Tracker Magnet & Kunci Mahkota Kopling',
    category: 'mekanik',
    categoryLabel: 'Alat Mekanik',
    essential: false,
    description:
      'Alat penarik rotor magnet kiri dan kunci sok mahkota khusus untuk membuka mur pengunci rumah kopling CB100 tanpa memukul dengan pahat.',
    usageTip: 'Hindari mengetok ujung kruk as atau rumah kopling dengan palu karena dapat membuat as bengkok.',
    spec: 'Drat tracker magnet standar Honda klasik',
  },
  {
    id: 'multimeter',
    name: 'Multimeter Digital / Lampu Tes 6V–12V',
    category: 'diagnostik',
    categoryLabel: 'Alat Diagnostik',
    essential: false,
    description:
      'Mendeteksi saat platina mulai membuka (timing pengapian pada tanda huruf "F" di magnet) serta memeriksa tegangan pengisian aki 6V atau 12V.',
    usageTip: 'Hubungkan lampu tes ke kabel platina dan massa untuk mencari titik tepat tanda "F" saat menyetel pengapian.',
    spec: 'DC Voltage 0–200V & Uji Kontinuitas',
  },
  {
    id: 'senter-sarung',
    name: 'Senter LED, Busi Cadangan & Sarung Tangan',
    category: 'darurat',
    categoryLabel: 'Darurat Jalan',
    essential: false,
    description:
      'Perlengkapan wajib touring motor klasik: senter kerja, satu busi cadangan (D8EA), dan sarung tangan tahan panas sirip silinder.',
    usageTip: 'Sirip silinder mesin CB100 sangat panas setelah perjalanan jauh; selalu pakai sarung tangan sebelum melepas busi.',
    spec: 'Busi drat panjang 18 mm & sarung tangan kerja',
  },
];

export const FLAT_TIRE_CHECKLIST: TireChecklistItem[] = [
  { id: 'centerstand', label: 'Standar tengah CB100 di permukaan rata & keras', note: 'Menahan roda belakang terangkat aman saat baut as dibuka' },
  { id: 'wrenches', label: 'Kunci pas-ring 17/19 mm & tang (lepas pengunci rem)', note: 'Untuk membuka mur as roda belakang dan mur kupu-kupu rem tromol' },
  { id: 'levers', label: 'Sepasang sendok ban (cungkil ban baja)', note: 'Untuk membuka satu sisi ban luar dari bibir velg 18 inci' },
  { id: 'patchkit', label: 'Ban dalam cadangan (2.50/2.75-18) atau kit tambal lem', note: 'CB100 menggunakan velg jari-jari dengan ban dalam (tube type)' },
  { id: 'pump', label: 'Pompa angin tangan atau portabel', note: 'Mengisi tekanan ban ~28 PSI (depan) dan ~30–32 PSI (belakang)' },
  { id: 'gloves', label: 'Sarung tangan kerja & kain lap (opsional)', note: 'Melindungi tangan dari panas knalpot krom dan oli rantai', optional: true },
];

export const FLAT_TIRE_STEPS: RepairStep[] = [
  {
    stepNumber: 1,
    title: 'Tegakkan CB100 pada Standar Tengah',
    instruction:
      'Menepi ke permukaan datar dan aman, matikan mesin serta putar kran bensin ke posisi OFF. Tegakkan Honda CB100 menggunakan standar tengah agar roda yang bocor bebas berputar dan stabil.',
    safetyNote: 'Hati-hati terhadap leher dan silencer knalpot krom yang masih sangat panas setelah berkendara.',
    diagramType: 'park',
  },
  {
    stepNumber: 2,
    title: 'Lepaskan Batang Rem Tromol & Mur As Roda',
    instruction:
      'Untuk roda belakang, kendurkan mur kupu-kupu batang tarik rem tromol serta lepas peniti pengunci (jika membuka tromol penuh). Kendurkan mur as roda ukuran 19 mm, tarik as roda keluar, lalu geser rantai dari gir belakang dan lepaskan roda.',
    safetyNote: 'Catat posisi ring dan bos-bos (spacer) as roda kiri dan kanan agar tidak tertukar saat pemasangan kembali.',
    diagramType: 'remove',
  },
  {
    stepNumber: 3,
    title: 'Cungkil Ban Luar dari Velg Jari-Jari 18 Inci',
    instruction:
      'Kempeskan sisa udara dengan menekan jarum pentil dan lepas mur pengikat pentil di velg. Tekan dinding ban ke bagian tengah lekukan velg (drop center), lalu gunakan dua sendok ban secara bertahap untuk mengeluarkan satu sisi bibir ban luar.',
    safetyNote: 'Jangan mencongkel terlalu dalam agar ujung sendok ban tidak menusuk atau menjepit ban dalam.',
    image: GENERATED_IMAGES.flatTireRepair,
    imageAlt: 'Ilustrasi membuka ban luar velg jari-jari 18 inci pada Honda CB100 menggunakan dua sendok ban',
    diagramType: 'lever',
  },
  {
    stepNumber: 4,
    title: 'Periksa Bagian Dalam Ban Luar & Tambal/Ganti Ban Dalam',
    instruction:
      'Tarik ban dalam keluar mulai dari seberang pentil. Raba bagian dalam ban luar dengan hati-hati untuk mencabut paku atau kawat tajam yang masih menancap. Jika lubang kecil, amplas bagian bocor pada ban dalam, oleskan lem karet, tunggu setengah kering, lalu tekan patch tambalan dengan kuat (atau pasang ban dalam baru ukuran 2.50/2.75-18).',
    safetyNote: 'Pastikan tidak ada paku tersisa di ban luar; satu duri kecil saja akan membocorkan ban dalam baru.',
    diagramType: 'patch',
  },
  {
    stepNumber: 5,
    title: 'Pasang Kembali Roda, Rem Tromol & Setel Rantai',
    instruction:
      'Masukkan kembali ban dalam dengan sedikit angin agar tidak terlipat, tutup bibir ban luar menggunakan sendok ban, lalu pompa hingga ~30 PSI. Pasang roda kembali ke lengan ayun, kaitkan rantai 428 ke gir, pasang as roda dan batang rem tromol, serta setel kekencangan rantai (jarak main 20–30 mm) dan mur kupu-kupu rem.',
    safetyNote: 'Pastikan tanda garis penyetel rantai di ujung lengan ayun kiri dan kanan sejajar sebelum mengencangkan mur as roda.',
    diagramType: 'mount',
  },
  {
    stepNumber: 6,
    title: 'Cek Setelan Karburator & Uji Rem Sebelum Jalan',
    instruction:
      'Putar kran bensin kembali ke posisi ON, nyalakan mesin dengan kick-starter, dan uji rem tromol depan-belakang sambil mendorong motor perlahan. Sekaligus pastikan putaran langsam karburator Keihin stabil sebelum kembali melaju.',
    safetyNote: 'Selalu periksa ulang kekencangan tutup pentil dan mur pengikat pentil agar pentil tidak miring saat pengereman.',
    image: GENERATED_IMAGES.carbTune,
    imageAlt: 'Ilustrasi pemeriksaan setelan sekrup udara karburator Keihin pada mesin silinder bersirip Honda CB100',
    diagramType: 'tune',
  },
];

export const QUICK_GUIDES: QuickGuideItem[] = [
  {
    id: 'setel-klep-platina',
    title: 'Cara Setel Celah Klep & Platina Honda CB100',
    duration: '20 Menit',
    difficulty: 'Menengah',
    summary: 'Penyetelan celah klep (0,05 mm) dan platina (0,35 mm) menjaga mesin 99 cc SOHC bertenaga dan mudah hidup sekali selah.',
    steps: [
      'Pastikan mesin dalam kondisi dingin. Buka tutup lubang intip magnet di bak kiri dan dua tutup penyetel klep di kepala silinder.',
      'Putar magnet berlawanan arah jarum jam hingga tanda garis huruf "T" sejajar dengan tanda penunjuk di bak mesin pada langkah kompresi (kedua pelatuk klep terasa bebas digoyangkan).',
      'Sisipkan bilah feeler gauge 0,05 mm di antara ujung baut penyetel pelatuk dan batang klep (In & Ex), putar baut hingga tarikan feeler terasa seret halus, lalu tahan dan kencangkan mur penguncinya.',
      'Untuk platina: buka tutup kotak platina di sisi kiri atas kepala silinder, putar magnet hingga kontak platina terbuka maksimal, lalu setel celah dengan feeler gauge 0,30–0,40 mm.',
      'Pastikan pembukaan platina terjadi tepat saat tanda huruf "F" (Fire) sejajar tanda penunjuk menggunakan lampu tes.',
    ],
    caution: 'Jangan menyetel celah klep saat mesin masih panas karena pemuaian logam akan membuat setelan terlalu rapat setelah dingin.',
  },
  {
    id: 'servis-karbu-oli',
    title: 'Servis Karburator Keihin & Cek Oli Mesin CB100',
    duration: '15 Menit',
    difficulty: 'Dasar',
    summary: 'Karburator bersih dan volume oli 1 liter yang terjaga adalah kunci keawetan mesin klasik CB100.',
    steps: [
      'Tutup kran bensin (OFF), lepas mangkok bawah karburator, lalu semprot lubang pilot jet, main jet, dan dudukan jarum pelampung menggunakan cairan pembersih karburator.',
      'Pasang kembali mangkok, buka kran (ON), nyalakan mesin hingga hangat, lalu putar sekrup udara (air screw) searah jarum jam hingga mentok pelan dan putar balik 1,5 – 2 putaran mencari putaran mesin tertinggi yang halus.',
      'Untuk cek oli: tegakkan CB100 di standar tengah, tunggu 5 menit setelah mesin mati, lepas tutup dipstick kanan bawah, bersihkan, lalu tempelkan tanpa diputar ulirnya.',
      'Pastikan oli berada di antara garis batas bawah dan atas (kapasitas total ~0,9–1,0 liter SAE 20W-50 JASO MA).',
    ],
    caution: 'Jangan memaksa memutar sekrup udara karburator terlalu keras saat menutup karena ujung jarum kuningan mudah tumpul atau patah.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Spesifikasi Mesin CB100',
    question: 'Berapakah kapasitas ruang bakar dan konfigurasi kepala silinder mesin standar Honda CB100?',
    options: [
      '125 cc 2-Tak pendingin cairan',
      '99 cc 4-Tak silinder tunggal SOHC pendingin udara',
      '150 cc 4-Tak DOHC 4-katup injeksi',
      '110 cc CVT otomatis',
    ],
    correctIndex: 1,
    explanation:
      'Honda CB100 memiliki mesin 99 cc (bore 50,5 mm × stroke 49,5 mm) 4-tak silinder tunggal berpendingin sirip udara dengan noken as tunggal (SOHC) 2-katup.',
  },
  {
    id: 2,
    topic: 'Setelan Klep CB100',
    question: 'Berapa ukuran celah klep (In dan Ex) standar pada Honda CB100 saat mesin dalam kondisi dingin?',
    options: [
      '0,05 mm',
      '0,25 mm',
      '0,50 mm',
      '1,00 mm',
    ],
    correctIndex: 0,
    explanation:
      'Spesifikasi standar celah klep masuk (In) dan buang (Ex) pada mesin CB100 adalah 0,05 mm diukur pada Titik Mati Atas (TMA) langkah kompresi.',
  },
  {
    id: 3,
    topic: 'Pengapian Platina',
    question: 'Pada sistem pengapian platina Honda CB100, komponen apakah yang berfungsi mencegah timbulnya percikan api besar yang cepat membakar permukaan kontak platina?',
    options: [
      'Karburator Keihin',
      'Kondensor (Kapasitor)',
      'Rantai Keteng',
      'Paha Rem Tromol',
    ],
    correctIndex: 1,
    explanation:
      'Kondensor menyerap lonjakan arus balik saat platina membuka sehingga tidak terjadi bunga api berlebih di kontak platina dan percikan di koil tetap kuat.',
  },
  {
    id: 4,
    topic: 'Transmisi CB100',
    question: 'Bagaimana pola perpindahan gigi pada transmisi standar Honda CB100?',
    options: [
      '4-percepatan rotari (N–1–2–3–4–N)',
      '5-percepatan sekuensial (1 ke bawah, N di tengah, 2–3–4–5 ke atas)',
      'Otomatis CVT menggunakan V-Belt',
      '6-percepatan tanpa kopling',
    ],
    correctIndex: 1,
    explanation:
      'Honda CB100 dibekali girbox 5-percepatan sekuensial dengan pola klasik 1–N–2–3–4–5 yang dioperasikan tuas kaki kiri bersama kopling manual.',
  },
  {
    id: 5,
    topic: 'Roda & Ban CB100',
    question: 'Berapa ukuran diameter velg jari-jari standar Honda CB100 dan jenis ban yang digunakan pada konfigurasi orisinalnya?',
    options: [
      'Ring 14 inci Tubeless',
      'Ring 17 inci Palang (Cast Wheel)',
      'Ring 18 inci Jari-jari dengan Ban Dalam (Tube Type)',
      'Ring 21 inci depan dan 18 inci belakang',
    ],
    correctIndex: 2,
    explanation:
      'Honda CB100 klasik menggunakan velg jari-jari ring 18 inci depan-belakang dengan ban tipe tube-type (ban dalam), ukuran standar 2.50-18 depan dan 2.75-18 belakang.',
  },
  {
    id: 6,
    topic: 'Celah Platina',
    question: 'Berapa ukuran celah pembukaan maksimal kontak platina yang ideal pada Honda CB100?',
    options: [
      '0,02 – 0,04 mm',
      '0,30 – 0,40 mm',
      '0,90 – 1,20 mm',
      '2,00 mm',
    ],
    correctIndex: 1,
    explanation:
      'Celah platina ideal berada di kisaran 0,30–0,40 mm. Jika terlalu rapat atau menutup, pengapian melemah dan mesin brebet atau mogok.',
  },
  {
    id: 7,
    topic: 'Kelistrikan Klasik',
    question: 'Berapa tegangan sistem kelistrikan standar bawaan pabrik Honda CB100 generasi klasik (K0–K5)?',
    options: [
      '6 Volt',
      '12 Volt Injeksi',
      '24 Volt',
      '48 Volt Lithium',
    ],
    correctIndex: 0,
    explanation:
      'CB100 bawaan pabrik menggunakan sistem kelistrikan 6 Volt dengan selenium rectifier, meskipun banyak pemilik memodifikasinya ke 12 Volt + CDI untuk penggunaan harian.',
  },
  {
    id: 8,
    topic: 'Karburator & Kran Bensin',
    question: 'Apa fungsi posisi "RES" pada kran tangki bensin Honda CB100?',
    options: [
      'Mengunci stang secara otomatis',
      'Mengalirkan sisa bahan bakar cadangan di dasar tangki saat bensin utama habis',
      'Menambah tenaga mesin untuk balapan',
      'Menguras oli mesin secara otomatis',
    ],
    correctIndex: 1,
    explanation:
      'Posisi RES (Reserve) membuka pipa hisap lebih pendek di dasar tangki untuk memanfaatkan sisa bensin cadangan sekitar 1,5 liter menuju SPBU terdekat.',
  },
  {
    id: 9,
    topic: 'Tambal Ban Jari-Jari',
    question: 'Mengapa saat mencongkel ban luar velg 18 inci dengan sendok ban perlu hati-hati dan tidak memasukkan sendok ban terlalu dalam?',
    options: [
      'Karena sensor TPMS di dalam velg bisa pecah',
      'Agar ujung sendok ban tidak menjepit atau merobek ban dalam',
      'Karena ban luar CB100 terbuat dari plastik',
      'Agar rantai tidak putus saat mencongkel',
    ],
    correctIndex: 1,
    explanation:
      'Pada ban tube-type, mencongkel terlalu dalam berisiko menjepit karet ban dalam di antara bibir velg dan sendok ban sehingga ban kembali bocor.',
  },
  {
    id: 10,
    topic: 'Pelumasan CB100',
    question: 'Oli mesin spesifikasi apa yang tepat digunakan untuk Honda CB100 yang berkopling basah?',
    options: [
      'Oli JASO MB khusus skutik berkopling kering',
      'Oli mesin 4-tak berstandar JASO MA / MA2 (misal SAE 20W-50) sekitar 0,9 – 1,0 liter',
      'Oli gardan kekentalan SAE 140',
      'Minyak rem DOT 4',
    ],
    correctIndex: 1,
    explanation:
      'Kopling basah CB100 terendam oli mesin sehingga wajib memakai oli berstandar JASO MA/MA2 agar kampas kopling tidak selip, dengan kekentalan cocok mesin berpendingin udara.',
  },
];
