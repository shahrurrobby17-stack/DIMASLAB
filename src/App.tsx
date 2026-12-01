import { useMemo, useState } from 'react';
import {
  Menu,
  X,
  Search,
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Home,
  BookOpen,
} from 'lucide-react';
import {
  FLAT_TIRE_STEPS,
  GENERATED_IMAGES,
} from './data/automotiveData';
import {
  BODY_CARE_ZONES,
  BODY_CHECKLIST,
  ENGINE_INTERVALS,
  ENGINE_PROCEDURES,
  TOURING_CHECKLIST,
  TOURING_RIDING_RULES,
} from './data/cb100GuidesData';
import { AutomotiveImage } from './components/AutomotiveImage';
import { PowertrainSandbox } from './components/PowertrainSandbox';
import {
  BodyCareChapter,
  EngineCareChapter,
  TouringPrepChapter,
} from './components/CB100GuideChapters';
import {
  OfflineIndicator,
  PWAHeaderInstallButton,
  PWAHomeInstallBanner,
} from './components/PWAInstallUI';

type ChapterId =
  | 'beranda'
  | 'dasar'
  | 'perawatan-mesin'
  | 'perawatan-bodi'
  | 'persiapan-touring';

interface ChapterMeta {
  id: Exclude<ChapterId, 'beranda'>;
  title: string;
  subtitle: string;
}

const CHAPTERS: ChapterMeta[] = [
  {
    id: 'dasar',
    title: 'Dasar-dasar Honda CB100',
    subtitle: 'Mesin 99 cc SOHC 5-Speed, Karburator Keihin, Platina & CDI 12V',
  },
  {
    id: 'perawatan-mesin',
    title: 'Perawatan Mesin',
    subtitle: 'Jadwal Servis KM, Oli 20W-50, Klep 0,05 mm, Platina & Karburator',
  },
  {
    id: 'perawatan-bodi',
    title: 'Perawatan Bodi',
    subtitle: 'Tangki Teardrop, Komponen Krom, Jok Klasik & Rangka Anti-Karat',
  },
  {
    id: 'persiapan-touring',
    title: 'Persiapan Touring Jarak Jauh',
    subtitle: 'Checklist Pra-Touring, Kecepatan Jelajah & Ban Dalam Velg 18"',
  },
];

export default function App() {
  const [activeChapter, setActiveChapter] = useState<ChapterId>('beranda');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navigateTo = (id: ChapterId) => {
    setActiveChapter(id);
    setDrawerOpen(false);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentChapterMeta = CHAPTERS.find((c) => c.id === activeChapter);
  const currentChapterIdx = CHAPTERS.findIndex((c) => c.id === activeChapter);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return CHAPTERS.map((c) => ({
        title: c.title,
        subtitle: c.subtitle,
        target: c.id as ChapterId,
      }));
    }

    const hits: { title: string; subtitle: string; target: ChapterId }[] = [];

    CHAPTERS.forEach((c) => {
      if (
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q)
      ) {
        hits.push({ title: c.title, subtitle: c.subtitle, target: c.id });
      }
    });

    ENGINE_PROCEDURES.forEach((proc) => {
      if (
        proc.title.toLowerCase().includes(q) ||
        proc.summary.toLowerCase().includes(q) ||
        proc.spec.toLowerCase().includes(q)
      ) {
        hits.push({
          title: proc.title,
          subtitle: `Perawatan Mesin · ${proc.spec}`,
          target: 'perawatan-mesin',
        });
      }
    });

    ENGINE_INTERVALS.forEach((inv) => {
      if (
        inv.label.toLowerCase().includes(q) ||
        inv.tasks.some((t) => t.toLowerCase().includes(q))
      ) {
        hits.push({
          title: inv.label,
          subtitle: `Jadwal Servis CB100 · ${inv.km}`,
          target: 'perawatan-mesin',
        });
      }
    });

    BODY_CARE_ZONES.forEach((zone) => {
      if (
        zone.zone.toLowerCase().includes(q) ||
        zone.summary.toLowerCase().includes(q) ||
        zone.routine.some((r) => r.toLowerCase().includes(q))
      ) {
        hits.push({
          title: zone.zone,
          subtitle: `Perawatan Bodi · ${zone.material}`,
          target: 'perawatan-bodi',
        });
      }
    });

    BODY_CHECKLIST.forEach((item) => {
      if (
        item.label.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q)
      ) {
        hits.push({
          title: item.label,
          subtitle: `Checklist Bodi · ${item.frequency}`,
          target: 'perawatan-bodi',
        });
      }
    });

    TOURING_CHECKLIST.forEach((item) => {
      if (
        item.label.toLowerCase().includes(q) ||
        item.spec.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      ) {
        hits.push({
          title: item.label,
          subtitle: `Persiapan Touring · ${item.category}`,
          target: 'persiapan-touring',
        });
      }
    });

    TOURING_RIDING_RULES.forEach((rule) => {
      if (
        rule.title.toLowerCase().includes(q) ||
        rule.description.toLowerCase().includes(q)
      ) {
        hits.push({
          title: rule.title,
          subtitle: `Strategi Touring · ${rule.metric}`,
          target: 'persiapan-touring',
        });
      }
    });

    FLAT_TIRE_STEPS.forEach((s) => {
      if (
        s.title.toLowerCase().includes(q) ||
        s.instruction.toLowerCase().includes(q)
      ) {
        hits.push({
          title: `Langkah ${s.stepNumber}: ${s.title}`,
          subtitle: 'Darurat Touring · Ban Dalam Velg 18"',
          target: 'persiapan-touring',
        });
      }
    });

    return hits.slice(0, 10);
  }, [searchQuery]);

  const moduleCards: {
    id: Exclude<ChapterId, 'beranda' | 'dasar'>;
    label: string;
    imageSrc: string;
    imageAlt: string;
  }[] = [
    {
      id: 'perawatan-mesin',
      label: 'Perawatan Mesin',
      imageSrc: GENERATED_IMAGES.engineCarePhoto,
      imageAlt: 'Foto blok mesin silinder tegak berpendingin udara, karburator, dan leher knalpot pada motor seri CB',
    },
    {
      id: 'perawatan-bodi',
      label: 'Perawatan Bodi',
      imageSrc: GENERATED_IMAGES.bodyCarePhoto,
      imageAlt: 'Honda CB100 klasik kuning-putih dengan tangki teardrop, dop aki CB100, spakbor krom, dan velg jari-jari',
    },
    {
      id: 'persiapan-touring',
      label: 'Persiapan Touring Jarak Jauh',
      imageSrc: GENERATED_IMAGES.touringPrepPhoto,
      imageAlt: 'Barisan motor klasik komunitas touring bersama dalam persiapan perjalanan jarak jauh Honda CB',
    },
  ];

  return (
    <div className="min-h-dvh bg-[#F5F7FA] text-[#14181F] flex flex-col safe-pb">
      {/* Cobalt Blue App Header */}
      <header className="sticky top-0 z-40 bg-[#1B56B5] text-white shadow-sm safe-pt safe-px">
        <div className="max-w-6xl mx-auto h-14 px-3 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            {activeChapter === 'beranda' ? (
              <button
                onClick={() => setDrawerOpen(true)}
                aria-label="Buka menu daftar bab"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-white/15 transition-colors cursor-pointer shrink-0"
              >
                <Menu className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={() => navigateTo('beranda')}
                aria-label="Kembali ke beranda"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-white/15 transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}

            <h1 className="font-display text-base sm:text-lg font-semibold tracking-tight truncate">
              {activeChapter === 'beranda'
                ? 'Buku Panduan Honda CB100'
                : currentChapterMeta?.title}
            </h1>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <PWAHeaderInstallButton />
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Cari topik buku panduan Honda CB100"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-white/15 transition-colors cursor-pointer shrink-0"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
          />
          <aside className="relative z-10 w-80 max-w-[85vw] bg-white h-full shadow-xl flex flex-col">
            <div className="bg-[#1B56B5] text-white safe-pt">
              <div className="px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <BookOpen className="w-5 h-5 shrink-0" />
                  <span className="font-display text-base font-semibold">
                    Panduan Honda CB100
                  </span>
                </div>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Tutup menu"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-white/15 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <nav className="flex-1 overflow-y-auto p-3 space-y-1 safe-pb">
              <button
                onClick={() => navigateTo('beranda')}
                className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-left text-sm font-medium flex items-center gap-3 cursor-pointer transition-colors ${
                  activeChapter === 'beranda'
                    ? 'bg-[#EFF6FF] text-[#1B56B5]'
                    : 'text-[#334155] hover:bg-[#F5F7FA]'
                }`}
              >
                <Home className="w-4 h-4 shrink-0" />
                <span>Beranda Utama</span>
              </button>

              <div className="my-2 border-t border-[#E2E6EA]" />

              {CHAPTERS.map((chap, idx) => {
                const isActive = activeChapter === chap.id;
                return (
                  <button
                    key={chap.id}
                    onClick={() => navigateTo(chap.id)}
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-left transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                      isActive
                        ? 'bg-[#EFF6FF] text-[#1B56B5]'
                        : 'text-[#334155] hover:bg-[#F5F7FA]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xs font-mono tabular-nums text-[#64748B]">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-medium truncate">{chap.title}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center safe-pt safe-px safe-pb">
          <div
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
          />
          <div className="relative z-10 w-full max-w-xl m-4 sm:mt-16 bg-white rounded-2xl shadow-2xl border border-[#E2E6EA] overflow-hidden">
            <div className="p-3 border-b border-[#E2E6EA] flex items-center gap-2">
              <Search className="w-5 h-5 text-[#64748B] ml-2 shrink-0" />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari materi CB100: oli, klep, platina, tangki, krom, touring..."
                className="flex-1 py-2 px-1 text-sm text-[#14181F] placeholder:text-[#94A3B8] focus:outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Tutup pencarian"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F5F7FA] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-[#F1F5F9]">
              {searchResults.length === 0 ? (
                <p className="p-6 text-center text-sm text-[#64748B]">
                  Tidak ada materi CB100 yang cocok dengan &ldquo;{searchQuery}&rdquo;.
                </p>
              ) : (
                searchResults.map((hit, idx) => (
                  <button
                    key={`${hit.target}-${idx}`}
                    onClick={() => navigateTo(hit.target)}
                    className="w-full min-h-[52px] px-5 py-3 text-left hover:bg-[#F5F7FA] transition-colors flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#14181F] truncate">
                        {hit.title}
                      </p>
                      <p className="text-xs text-[#64748B] truncate">{hit.subtitle}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1">
        {activeChapter === 'beranda' ? (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
            <section
              aria-label="Modul Utama Dasar-dasar Honda CB100"
              className="bg-white rounded-2xl border-2 border-dashed border-[#CBD5E1] p-4 sm:p-6 shadow-sm space-y-4"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-7">
                  <AutomotiveImage
                    src={GENERATED_IMAGES.heroCutaway}
                    alt="Ilustrasi teknis potongan sepeda motor klasik Honda CB100 dengan tangki teardrop, mesin 99cc SOHC, twin shock, dan velg jari-jari 18 inci"
                    className="rounded-xl border border-[#E2E6EA] h-52 sm:h-64 lg:h-72"
                    imgClassName="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-xs font-mono text-[#1B56B5] font-medium">
                      Honda CB100 · 99 cc SOHC 5-Speed Klasik
                    </p>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#14181F]">
                      Referensi Teknik, Mesin &amp; Perawatan Honda CB100
                    </h2>
                    <p className="text-sm text-[#4A5568] leading-relaxed">
                      Pelajari mesin 99 cc berpendingin udara, penyetelan karburator Keihin dan platina 6V (hingga upgrade CDI 12V), perawatan mesin berkala, perawatan bodi klasik, serta persiapan touring jarak jauh.
                    </p>
                  </div>

                  <button
                    onClick={() => navigateTo('dasar')}
                    className="w-full min-h-[56px] p-2.5 pr-4 rounded-xl bg-[#1E78E8] hover:bg-[#1764C7] active:scale-[0.99] text-white shadow-sm transition-all flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={GENERATED_IMAGES.heroCutaway}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-11 h-10 rounded-lg object-cover bg-white shrink-0 border border-white/30"
                      />
                      <span className="text-sm sm:text-base font-semibold truncate">
                        Dasar-dasar Honda CB100
                      </span>
                    </div>
                    <ChevronRight className="w-5 h-5 shrink-0" />
                  </button>
                </div>
              </div>
            </section>

            <section aria-label="Menu Kategori Panduan Honda CB100">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                {moduleCards.map((card) => (
                  <button
                    key={card.id}
                    onClick={() => navigateTo(card.id)}
                    className="bg-white rounded-2xl border border-[#E2E6EA] p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-[#1E78E8] active:scale-[0.99] transition-all flex flex-col items-center justify-between gap-3 min-h-[164px] sm:min-h-[188px] cursor-pointer text-center"
                  >
                    <div className="w-full flex-1 flex items-center justify-center">
                      <img
                        src={card.imageSrc}
                        alt={card.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-36 sm:w-40 h-24 object-cover rounded-xl border border-[#EAECEF]"
                      />
                    </div>

                    <span className="text-sm sm:text-base font-semibold text-[#1E293B] leading-snug">
                      {card.label}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <PWAHomeInstallBanner />
          </div>
        ) : (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E6EA]">
              <button
                onClick={() => navigateTo('beranda')}
                className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-[#DCE1E7] text-xs font-semibold text-[#14181F] hover:border-[#1B56B5] hover:text-[#1B56B5] transition-colors cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>Daftar Menu Utama</span>
              </button>

              <span className="text-xs font-mono tabular-nums text-[#525E6E]">
                Bab 0{currentChapterIdx + 1} / 0{CHAPTERS.length}
              </span>
            </div>

            {activeChapter === 'dasar' && <PowertrainSandbox />}
            {activeChapter === 'perawatan-mesin' && <EngineCareChapter />}
            {activeChapter === 'perawatan-bodi' && <BodyCareChapter />}
            {activeChapter === 'persiapan-touring' && <TouringPrepChapter />}

            <div className="pt-6 border-t border-[#E2E6EA] flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  const prevIdx =
                    currentChapterIdx > 0 ? currentChapterIdx - 1 : CHAPTERS.length - 1;
                  navigateTo(CHAPTERS[prevIdx].id);
                }}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#DCE1E7] text-xs font-semibold text-[#14181F] hover:bg-[#F5F7FA] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Bab Sebelumnya</span>
              </button>

              <button
                onClick={() => navigateTo('beranda')}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#DCE1E7] text-xs font-semibold text-[#1B56B5] hover:bg-[#EFF6FF] cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Beranda</span>
              </button>

              <button
                onClick={() => {
                  const nextIdx =
                    currentChapterIdx < CHAPTERS.length - 1 ? currentChapterIdx + 1 : 0;
                  navigateTo(CHAPTERS[nextIdx].id);
                }}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-[#1B56B5] text-white text-xs font-semibold hover:bg-[#154494] cursor-pointer"
              >
                <span>Bab Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </main>

      <OfflineIndicator />
    </div>
  );
}
