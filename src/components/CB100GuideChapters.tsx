import { useState } from 'react';
import {
  Check,
  AlertTriangle,
  Wrench,
  Sparkles,
  Compass,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  FLAT_TIRE_STEPS,
  GENERATED_IMAGES,
  type RepairStep,
} from '../data/automotiveData';
import {
  BODY_CARE_ZONES,
  BODY_CHECKLIST,
  ENGINE_INTERVALS,
  ENGINE_PROCEDURES,
  TOURING_CHECKLIST,
  TOURING_RIDING_RULES,
} from '../data/cb100GuidesData';
import { AutomotiveImage } from './AutomotiveImage';

/* ============================================================================
 * 1. PERAWATAN MESIN HONDA CB100
 * ========================================================================== */
export function EngineCareChapter() {
  const [selectedIntervalIdx, setSelectedIntervalIdx] = useState(0);
  const [selectedProcId, setSelectedProcId] = useState(ENGINE_PROCEDURES[0].id);

  const activeInterval = ENGINE_INTERVALS[selectedIntervalIdx] ?? ENGINE_INTERVALS[0];
  const activeProc =
    ENGINE_PROCEDURES.find((p) => p.id === selectedProcId) ?? ENGINE_PROCEDURES[0];

  return (
    <div className="space-y-10">
      {/* Header + Engine Cutaway Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 bg-white rounded-xl border border-[#E2E6EA] p-6 md:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-mono text-[#1B56B5] font-medium">
              01. Perawatan Mesin · Honda CB100 99 cc SOHC
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#14181F] text-balance">
              Panduan Perawatan Mesin, Klep, Platina &amp; Karburator CB100
            </h2>
            <p className="text-sm md:text-base text-[#4A5568] leading-relaxed">
              Mesin 4-tak silinder tunggal berpendingin udara milik CB100 sangat bandel selama pelumasan oli 1 liter, celah klep 0,05 mm, celah platina 0,35 mm, dan kebersihan karburator Keihin dijaga sesuai interval jarak tempuh.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#EAECEF] text-xs">
            <div>
              <span className="text-[#525E6E] block">Volume Oli</span>
              <span className="font-mono font-semibold text-[#14181F] tabular-nums">
                0,9 – 1,0 L
              </span>
            </div>
            <div>
              <span className="text-[#525E6E] block">Celah Klep</span>
              <span className="font-mono font-semibold text-[#14181F] tabular-nums">
                0,05 mm
              </span>
            </div>
            <div>
              <span className="text-[#525E6E] block">Celah Platina</span>
              <span className="font-mono font-semibold text-[#14181F] tabular-nums">
                0,30 – 0,40 mm
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <AutomotiveImage
            src={GENERATED_IMAGES.engineCarePhoto}
            alt="Tampilan samping mesin silinder tegak berpendingin sirip udara, karburator, bak kopling, dan leher knalpot krom"
            caption="Area utama perawatan mesin: kepala silinder bersirip, karburator, bak kopling kanan, dan sambungan leher knalpot."
            className="h-full rounded-xl border border-[#E2E6EA] flex flex-col justify-between"
            imgClassName="w-full h-60 lg:h-full object-cover"
          />
        </div>
      </div>

      {/* Interactive Mileage Interval Schedule */}
      <div className="bg-white rounded-xl border border-[#E2E6EA] p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#EAECEF] pb-4">
          <div>
            <h3 className="text-lg font-semibold text-[#14181F]">
              Jadwal Servis Berkala Berdasarkan Kilometer
            </h3>
            <p className="text-xs text-[#525E6E]">
              Pilih jarak tempuh untuk melihat daftar pemeriksaan mesin CB100 yang harus dilakukan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {ENGINE_INTERVALS.map((item, idx) => (
              <button
                key={item.km}
                onClick={() => setSelectedIntervalIdx(idx)}
                className={`px-3.5 py-2 text-xs font-mono font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedIntervalIdx === idx
                    ? 'bg-[#1B56B5] text-white'
                    : 'bg-[#F6F7F8] text-[#4A5568] border border-[#E2E6EA] hover:text-[#14181F]'
                }`}
              >
                {item.km}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-3">
            <h4 className="text-base font-semibold text-[#14181F]">{activeInterval.label}</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeInterval.tasks.map((task, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-lg bg-[#F6F7F8] border border-[#EAECEF] flex items-start gap-3 text-sm text-[#1E293B]"
                >
                  <span className="font-mono text-xs font-semibold text-[#1B56B5] mt-0.5 tabular-nums">
                    0{i + 1}.
                  </span>
                  <span>{task}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 p-4 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1B56B5]">
              <Wrench className="w-4 h-4 shrink-0" />
              <span>Catatan Teknis</span>
            </div>
            <p className="text-xs text-[#1E293B] leading-relaxed">{activeInterval.oilNote}</p>
          </div>
        </div>
      </div>

      {/* Step-by-Step Engine Procedures */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-4 bg-white rounded-xl border border-[#E2E6EA] p-4 flex flex-col gap-1.5">
          <p className="px-2 py-1.5 text-xs font-mono text-[#525E6E]">
            Prosedur Teknis Mesin CB100
          </p>
          {ENGINE_PROCEDURES.map((proc) => {
            const isActive = proc.id === activeProc.id;
            return (
              <button
                key={proc.id}
                onClick={() => setSelectedProcId(proc.id)}
                className={`px-3.5 py-3 rounded-lg text-left transition-colors flex items-start gap-3 cursor-pointer ${
                  isActive
                    ? 'bg-[#1B56B5] text-white'
                    : 'text-[#334155] hover:bg-[#F6F7F8]'
                }`}
              >
                <span
                  className={`text-xs font-mono tabular-nums mt-0.5 ${
                    isActive ? 'text-[#BFDBFE]' : 'text-[#64748B]'
                  }`}
                >
                  {proc.code}
                </span>
                <span className="text-xs font-medium leading-snug">{proc.title}</span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 bg-white rounded-xl border border-[#E2E6EA] p-6 flex flex-col justify-between gap-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div className="md:col-span-7 space-y-4">
              <div className="space-y-1 border-b border-[#EAECEF] pb-3">
                <p className="text-xs font-mono text-[#1B56B5] font-medium">
                  {activeProc.code} · {activeProc.spec}
                </p>
                <h3 className="text-xl font-semibold text-[#14181F]">{activeProc.title}</h3>
                <p className="text-sm text-[#4A5568]">{activeProc.summary}</p>
              </div>

              <ol className="space-y-2.5">
                {activeProc.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#2D3748] leading-relaxed">
                    <span className="font-mono text-xs font-semibold text-[#1B56B5] mt-1 tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="p-3.5 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] flex items-start gap-2.5 text-xs text-[#78350F]">
                <AlertTriangle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                <span>{activeProc.caution}</span>
              </div>
            </div>

            <div className="md:col-span-5">
              <AutomotiveImage
                src={GENERATED_IMAGES.carbTune}
                alt="Penyetelan sekrup udara karburator Keihin dan alat ukur feeler gauge pada mesin Honda CB100"
                caption="Penyetelan karburator Keihin dan feeler gauge pada mesin silinder bersirip CB100."
                className="h-full min-h-[240px] rounded-xl border border-[#E2E6EA] flex flex-col justify-between"
                imgClassName="w-full h-56 md:h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. PERAWATAN BODI HONDA CB100
 * ========================================================================== */
export function BodyCareChapter() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({
    'body-wash': true,
    'body-chrome': true,
  });

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const checkedCount = BODY_CHECKLIST.filter((item) => checkedItems[item.id]).length;

  return (
    <div className="space-y-10">
      {/* Header + Classic CB100 Visual */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 bg-white rounded-xl border border-[#E2E6EA] p-6 md:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-mono text-[#1B56B5] font-medium">
              02. Perawatan Bodi · Tangki Teardrop, Krom &amp; Rangka CB100
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#14181F] text-balance">
              Menjaga Kilau Cat Klasik, Komponen Krom, dan Rangka Anti-Karat
            </h2>
            <p className="text-sm md:text-base text-[#4A5568] leading-relaxed">
              Daya tarik Honda CB100 ada pada bodi logam aslinya: tangki model tetes air, spakbor besi krom, knalpot lurus, velg jari-jari 18 inci, dan jok klasik. Perawatan bodi yang tepat mencegah korosi dan menjaga nilai klasik motor tetap prima.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#EAECEF] text-xs">
            <div>
              <span className="text-[#525E6E] block">Fokus Utama</span>
              <span className="font-semibold text-[#14181F]">
                Cat Tangki, Lapisan Krom &amp; Karet Elastomer
              </span>
            </div>
            <div>
              <span className="text-[#525E6E] block">Musuh Utama Bodi</span>
              <span className="font-semibold text-[#14181F]">
                Air Hujan Menggenang &amp; Sabut Penggosok Kasar
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <AutomotiveImage
            src={GENERATED_IMAGES.bodyCarePhoto}
            alt="Honda CB100 klasik warna kuning-putih dengan tangki teardrop, dop samping CB100, spakbor krom, knalpot lurus, dan velg jari-jari 18 inci"
            caption="Perawatan rutin tangki teardrop, dop aki, spakbor krom, dan komponen rangka menjaga tampilan klasik CB100 bebas karat."
            className="h-full rounded-xl border border-[#E2E6EA] flex flex-col justify-between"
            imgClassName="w-full h-60 lg:h-full object-cover"
          />
        </div>
      </div>

      {/* 3 Body Care Zone Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {BODY_CARE_ZONES.map((zone, idx) => (
          <article
            key={zone.id}
            className="bg-white rounded-xl border border-[#E2E6EA] p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#525E6E]">
                <span className="font-mono text-[#1B56B5] font-medium">0{idx + 1}</span>
                <span>{zone.material}</span>
              </div>
              <h3 className="text-lg font-semibold text-[#14181F]">{zone.zone}</h3>
              <p className="text-sm text-[#4A5568] leading-relaxed">{zone.summary}</p>

              <ul className="space-y-2 pt-2 border-t border-[#EAECEF]">
                {zone.routine.map((step, i) => (
                  <li key={i} className="text-xs text-[#2D3748] leading-relaxed flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#1B56B5] shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] text-xs text-[#78350F] leading-relaxed">
              <strong className="text-[#92400E]">Hindari:</strong> {zone.avoidNote}
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Body Care Checklist */}
      <div className="bg-white rounded-xl border border-[#E2E6EA] p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EAECEF] pb-4">
          <div>
            <h3 className="text-lg font-semibold text-[#14181F]">
              Daftar Periksa Perawatan Bodi CB100
            </h3>
            <p className="text-xs text-[#525E6E]">
              Tandai pekerjaan perawatan bodi mingguan dan bulanan yang sudah selesai Anda lakukan.
            </p>
          </div>
          <span className="text-xs font-mono tabular-nums text-[#14181F] font-medium">
            {checkedCount} / {BODY_CHECKLIST.length} selesai
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {BODY_CHECKLIST.map((item) => {
            const checked = !!checkedItems[item.id];
            return (
              <button
                key={item.id}
                onClick={() => toggleItem(item.id)}
                className={`p-4 rounded-xl border text-left transition-colors flex items-start gap-3 cursor-pointer ${
                  checked
                    ? 'bg-[#F0FDF4] border-[#86EFAC]'
                    : 'bg-[#F6F7F8] border-[#E2E6EA] hover:border-[#CBD5E1]'
                }`}
              >
                <span
                  className={`w-4 h-4 mt-0.5 rounded flex items-center justify-center shrink-0 border ${
                    checked
                      ? 'bg-[#0D8A5E] border-[#0D8A5E] text-white'
                      : 'bg-white border-[#CBD5E1]'
                  }`}
                >
                  {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                </span>
                <div className="space-y-0.5">
                  <p className="text-[11px] font-mono text-[#525E6E]">{item.frequency}</p>
                  <p className="text-sm font-semibold text-[#14181F]">{item.label}</p>
                  <p className="text-xs text-[#4A5568]">{item.detail}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. PERSIAPAN TOURING JARAK JAUH HONDA CB100
 * ========================================================================== */
function TouringTubeSchematic({ type }: { type: RepairStep['diagramType'] }) {
  return (
    <div className="w-full h-full min-h-[240px] bg-[#14181F] text-white rounded-xl border border-[#262C36] p-6 flex flex-col justify-between dark-blueprint-grid">
      <div className="flex items-center justify-between text-xs text-[#94A3B8]">
        <span>Skema Darurat Jalan CB100</span>
        <span className="font-mono uppercase">{type}</span>
      </div>
      <div className="flex-1 flex items-center justify-center py-4">
        {type === 'park' && (
          <svg viewBox="0 0 360 160" className="w-full max-w-sm h-auto" fill="none">
            <line x1="20" y1="130" x2="340" y2="130" stroke="#475569" strokeWidth="2" />
            <circle cx="105" cy="102" r="24" fill="#0F172A" stroke="#CBD5E1" strokeWidth="3.5" />
            <circle cx="255" cy="102" r="24" fill="#0F172A" stroke="#CBD5E1" strokeWidth="3.5" />
            <path d="M105 102 L145 64 L215 64 L255 102" stroke="#94A3B8" strokeWidth="3" strokeLinejoin="round" />
            <path d="M180 98 L172 130 M180 98 L188 130" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            <text x="180" y="150" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              Standar Tengah Stabil · Kran Bensin OFF
            </text>
          </svg>
        )}
        {type === 'remove' && (
          <svg viewBox="0 0 360 160" className="w-full max-w-sm h-auto" fill="none">
            <circle cx="180" cy="76" r="44" fill="#0F172A" stroke="#CBD5E1" strokeWidth="4" />
            <circle cx="180" cy="76" r="18" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
            <path d="M105 76 H162 M198 76 H255" stroke="#F59E0B" strokeWidth="3" strokeDasharray="5 4" />
            <circle cx="180" cy="76" r="5" fill="#F97316" />
            <text x="180" y="146" textAnchor="middle" fill="#FBBF24" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              Lepas Mur As 19 mm &amp; Batang Rem Tromol
            </text>
          </svg>
        )}
        {type === 'patch' && (
          <svg viewBox="0 0 360 160" className="w-full max-w-sm h-auto" fill="none">
            <ellipse cx="180" cy="78" rx="74" ry="40" fill="#1E293B" stroke="#94A3B8" strokeWidth="3" />
            <ellipse cx="180" cy="78" rx="44" ry="20" fill="#0F172A" stroke="#475569" strokeWidth="2" />
            <rect x="205" y="48" width="26" height="18" rx="3" fill="#F97316" stroke="#FDBA74" strokeWidth="2" />
            <text x="180" y="146" textAnchor="middle" fill="#FDBA74" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              Amplas, Lem &amp; Tekan Tambalan Ban Dalam
            </text>
          </svg>
        )}
        {type === 'mount' && (
          <svg viewBox="0 0 360 160" className="w-full max-w-sm h-auto" fill="none">
            <circle cx="120" cy="80" r="32" fill="#0F172A" stroke="#CBD5E1" strokeWidth="3" />
            <circle cx="240" cy="80" r="22" fill="#0F172A" stroke="#CBD5E1" strokeWidth="3" />
            <line x1="120" y1="50" x2="240" y2="60" stroke="#60A5FA" strokeWidth="2.5" />
            <path d="M120 110 Q180 120 240 100" stroke="#60A5FA" strokeWidth="2.5" fill="none" />
            <text x="180" y="148" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              Setel Rantai 428 (20–30 mm) &amp; Kelurusan Roda
            </text>
          </svg>
        )}
      </div>
    </div>
  );
}

export function TouringPrepChapter() {
  const [categoryFilter, setCategoryFilter] = useState<'Semua' | string>('Semua');
  const [checkedTouring, setCheckedTouring] = useState<Record<string, boolean>>({
    'tour-oli': true,
    'tour-ban': true,
    'tour-busi': true,
  });
  const [stepIdx, setStepIdx] = useState(0);

  const toggleTouringItem = (id: string) => {
    setCheckedTouring((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalChecked = TOURING_CHECKLIST.filter((i) => checkedTouring[i.id]).length;
  const categories = [
    'Semua',
    'Mesin & Pengapian',
    'Roda, Rantai & Rem',
    'Kelistrikan & Bodi',
    'Toolkit & Cadangan',
  ];

  const visibleChecklist = TOURING_CHECKLIST.filter(
    (item) => categoryFilter === 'Semua' || item.category === categoryFilter
  );

  const activeTireStep = FLAT_TIRE_STEPS[stepIdx] ?? FLAT_TIRE_STEPS[0];

  return (
    <div className="space-y-10">
      {/* Header & Riding Rules */}
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 bg-white rounded-xl border border-[#E2E6EA] p-6 md:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-xs font-mono text-[#1B56B5] font-medium">
                03. Persiapan Touring Jarak Jauh · Honda CB100
              </p>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#14181F] text-balance">
                Inspeksi Pra-Touring, Suku Cadang Darurat &amp; Strategi Perjalanan
              </h2>
              <p className="text-sm md:text-base text-[#4A5568] leading-relaxed">
                Perjalanan jauh bersama komunitas maupun solo dengan motor klasik 99 cc pendingin udara membutuhkan kesiapan mesin, ban dalam velg 18&quot;, kelistrikan, serta ritme berkendara yang terukur.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#EAECEF] text-xs">
              <div>
                <span className="text-[#525E6E] block">Kecepatan Jelajah</span>
                <span className="font-mono font-semibold text-[#14181F] tabular-nums">
                  65 – 80 km/jam
                </span>
              </div>
              <div>
                <span className="text-[#525E6E] block">Interval Istirahat</span>
                <span className="font-mono font-semibold text-[#14181F] tabular-nums">
                  Tiap 90 – 120 Menit
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <AutomotiveImage
              src={GENERATED_IMAGES.touringPrepPhoto}
              alt="Deretan motor klasik Honda CB dan motor tua komunitas saat berkumpul persiapan touring jarak jauh"
              caption="Kesiapan unit klasik dan solidaritas rombongan menjaga perjalanan touring jarak jauh tetap aman dan nyaman."
              className="h-full rounded-xl border border-[#E2E6EA] flex flex-col justify-between"
              imgClassName="w-full h-60 lg:h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TOURING_RIDING_RULES.map((rule) => (
            <div
              key={rule.id}
              className="bg-white rounded-xl border border-[#E2E6EA] p-5 space-y-2"
            >
              <div className="flex items-center justify-between text-xs text-[#1B56B5] font-mono font-semibold">
                <span>{rule.metric}</span>
                <Compass className="w-4 h-4" />
              </div>
              <h3 className="text-base font-semibold text-[#14181F]">{rule.title}</h3>
              <p className="text-xs text-[#4A5568] leading-relaxed">{rule.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Pra-Touring Checklist */}
      <div className="bg-white rounded-xl border border-[#E2E6EA] p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#EAECEF] pb-4">
          <div>
            <h3 className="text-lg font-semibold text-[#14181F]">
              Checklist Kesiapan Touring CB100
            </h3>
            <p className="text-xs text-[#525E6E] tabular-nums">
              Terverifikasi {totalChecked} dari {TOURING_CHECKLIST.length} poin pemeriksaan
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  categoryFilter === cat
                    ? 'bg-[#1B56B5] text-white'
                    : 'bg-[#F6F7F8] text-[#4A5568] border border-[#E2E6EA] hover:text-[#14181F]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {visibleChecklist.map((item) => {
            const checked = !!checkedTouring[item.id];
            return (
              <button
                key={item.id}
                onClick={() => toggleTouringItem(item.id)}
                className={`p-4 rounded-xl border text-left transition-colors flex items-start gap-3 cursor-pointer ${
                  checked
                    ? 'bg-[#F0FDF4] border-[#86EFAC]'
                    : 'bg-[#F6F7F8] border-[#E2E6EA] hover:border-[#CBD5E1]'
                }`}
              >
                <span
                  className={`w-4 h-4 mt-0.5 rounded flex items-center justify-center shrink-0 border ${
                    checked
                      ? 'bg-[#0D8A5E] border-[#0D8A5E] text-white'
                      : 'bg-white border-[#CBD5E1]'
                  }`}
                >
                  {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                </span>
                <div className="space-y-1 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#525E6E]">
                    <span>{item.category}</span>
                    <span className="text-[#14181F] font-medium">{item.spec}</span>
                  </div>
                  <p className="text-sm font-medium text-[#14181F] leading-snug">
                    {item.label}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Emergency Roadside Tube Tire Guide for Touring */}
      <div className="space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-mono text-[#525E6E]">
            Prosedur Darurat Selama Touring
          </p>
          <h3 className="text-xl font-semibold text-[#14181F]">
            Langkah Menambal / Mengganti Ban Dalam Velg Jari-Jari 18&quot; di Jalan
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-4 bg-white rounded-xl border border-[#E2E6EA] p-4 flex flex-col gap-1.5">
            {FLAT_TIRE_STEPS.map((step, idx) => {
              const active = idx === stepIdx;
              return (
                <button
                  key={step.stepNumber}
                  onClick={() => setStepIdx(idx)}
                  className={`px-3.5 py-3 rounded-lg text-left transition-colors flex items-start gap-3 cursor-pointer ${
                    active ? 'bg-[#1B56B5] text-white' : 'text-[#334155] hover:bg-[#F6F7F8]'
                  }`}
                >
                  <span
                    className={`text-xs font-mono tabular-nums mt-0.5 ${
                      active ? 'text-[#BFDBFE]' : 'text-[#64748B]'
                    }`}
                  >
                    0{step.stepNumber}
                  </span>
                  <span className="text-xs font-medium leading-snug">{step.title}</span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 bg-white rounded-xl border border-[#E2E6EA] p-6 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              <div className="md:col-span-6 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <p className="text-xs font-mono text-[#1B56B5] font-medium tabular-nums">
                    Langkah {activeTireStep.stepNumber} dari {FLAT_TIRE_STEPS.length}
                  </p>
                  <h4 className="text-xl font-semibold text-[#14181F]">
                    {activeTireStep.title}
                  </h4>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    {activeTireStep.instruction}
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] flex items-start gap-2 text-xs text-[#78350F]">
                  <AlertTriangle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                  <span>{activeTireStep.safetyNote}</span>
                </div>
              </div>

              <div className="md:col-span-6">
                {activeTireStep.image ? (
                  <AutomotiveImage
                    src={activeTireStep.image}
                    alt={activeTireStep.imageAlt ?? activeTireStep.title}
                    className="h-full min-h-[240px] rounded-xl border border-[#E2E6EA]"
                    imgClassName="w-full h-full object-cover"
                  />
                ) : (
                  <TouringTubeSchematic type={activeTireStep.diagramType} />
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-[#EAECEF] flex items-center justify-between">
              <button
                onClick={() => setStepIdx((p) => Math.max(0, p - 1))}
                disabled={stepIdx === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg border border-[#E2E6EA] text-[#14181F] hover:bg-[#F6F7F8] disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>
              <span className="text-xs font-mono tabular-nums text-[#525E6E]">
                {stepIdx + 1} / {FLAT_TIRE_STEPS.length}
              </span>
              <button
                onClick={() =>
                  setStepIdx((p) => Math.min(FLAT_TIRE_STEPS.length - 1, p + 1))
                }
                disabled={stepIdx === FLAT_TIRE_STEPS.length - 1}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-[#1B56B5] text-white hover:bg-[#154494] disabled:opacity-40 cursor-pointer"
              >
                <span>Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
