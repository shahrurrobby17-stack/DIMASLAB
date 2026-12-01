import { useState } from 'react';
import { Play, Pause, RotateCcw, ArrowRight } from 'lucide-react';
import { POWERTRAIN_MODES, VEHICLE_DYNAMICS } from '../data/automotiveData';

export function PowertrainSandbox() {
  const [modeId, setModeId] = useState<'standar' | 'karburator' | 'cdi12v'>('standar');
  const [selectedCompIdx, setSelectedCompIdx] = useState<number>(0);
  const [rpm, setRpm] = useState<number>(4500);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [activeDynamicId, setActiveDynamicId] = useState<string>(VEHICLE_DYNAMICS[0].id);

  const currentMode = POWERTRAIN_MODES.find((m) => m.id === modeId) ?? POWERTRAIN_MODES[0];
  const activeComponent = currentMode.components[selectedCompIdx] ?? currentMode.components[0];

  // Live derived Honda CB100 telemetry (99cc SOHC 5-speed)
  const wheelRpm = Math.round((rpm / 10500) * 860);
  const estimatedSpeedKmh = Math.round(wheelRpm * 0.112);
  const torqueOutputNm =
    modeId === 'cdi12v'
      ? (6.5 + Math.sin((rpm / 10500) * Math.PI) * 3.1).toFixed(1)
      : (6.1 + Math.sin((rpm / 10500) * Math.PI) * 2.9).toFixed(1);

  const flowDurationSec = Math.max(0.32, 1.8 - (rpm / 10500) * 1.45).toFixed(2);

  const nodePositions =
    modeId === 'karburator'
      ? [
          { x: 52, y: 112, w: 120, h: 76, label: '01. Tangki' },
          { x: 204, y: 112, w: 116, h: 76, label: '02. Keihin 22' },
          { x: 352, y: 112, w: 116, h: 76, label: '03. Platina' },
          { x: 500, y: 112, w: 116, h: 76, label: '04. Koil 6V' },
          { x: 648, y: 112, w: 120, h: 76, label: '05. Busi' },
        ]
      : [
          { x: 52, y: 112, w: 120, h: 76, label: '01. 99cc SOHC' },
          { x: 204, y: 112, w: 116, h: 76, label: '02. Kopling/CDI' },
          { x: 352, y: 112, w: 116, h: 76, label: '03. 5-Speed' },
          { x: 500, y: 112, w: 116, h: 76, label: '04. Rantai 428' },
          { x: 648, y: 112, w: 120, h: 76, label: '05. Roda 18"' },
        ];

  const handleReset = () => {
    setModeId('standar');
    setSelectedCompIdx(0);
    setRpm(4500);
    setIsPlaying(true);
  };

  return (
    <div className="space-y-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#E2E6EA] pb-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-mono text-[#525E6E] tracking-wide">
            01. Rekayasa Mesin Honda CB100 · Simulasi Aliran Tenaga &amp; Pengapian
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#14181F] text-balance">
            Cara Kerja Mesin 99 cc SOHC 5-Speed Honda CB100
          </h2>
          <p className="text-sm md:text-base text-[#4A5568] leading-relaxed">
            {currentMode.summary}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Pilih konfigurasi sistem CB100"
          className="inline-flex items-center p-1 bg-[#EAECEF] rounded-lg border border-[#DCE1E7] self-start lg:self-end shrink-0"
        >
          {POWERTRAIN_MODES.map((mode) => {
            const active = mode.id === modeId;
            return (
              <button
                key={mode.id}
                role="tab"
                aria-selected={active}
                onClick={() => setModeId(mode.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#14181F] shadow-sm'
                    : 'text-[#525E6E] hover:text-[#14181F]'
                }`}
              >
                {mode.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 xl:col-span-8 bg-[#14181F] text-white rounded-xl border border-[#262C36] overflow-hidden flex flex-col justify-between">
          <div className="px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs text-[#A3B1C2]">
              <span className="font-medium text-white">{currentMode.label}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{currentMode.efficiencyRange}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/15 text-xs font-medium text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Jeda Aliran' : 'Putar Aliran'}</span>
              </button>
              <button
                onClick={handleReset}
                aria-label="Reset simulasi"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/10 text-xs font-medium text-[#CBD5E1] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className="relative p-4 md:p-6 dark-blueprint-grid flex-1 flex items-center justify-center">
            <svg
              viewBox="0 0 820 300"
              className="w-full h-auto max-h-[320px]"
              role="img"
              aria-label="Diagram interaktif aliran mekanis Honda CB100"
            >
              {nodePositions.slice(0, -1).map((pos, idx) => {
                const next = nodePositions[idx + 1];
                const x1 = pos.x + pos.w;
                const x2 = next.x;
                const y = pos.y + pos.h / 2;
                const isLit = selectedCompIdx === idx || selectedCompIdx === idx + 1;
                return (
                  <g key={`link-${idx}`}>
                    <line
                      x1={x1}
                      y1={y}
                      x2={x2}
                      y2={y}
                      stroke="#2D3748"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <line
                      x1={x1}
                      y1={y}
                      x2={x2}
                      y2={y}
                      stroke={modeId === 'cdi12v' ? '#38BDF8' : isLit ? '#F97316' : '#3B82F6'}
                      strokeWidth="3"
                      strokeDasharray="6 6"
                      style={
                        isPlaying
                          ? {
                              animation: `flowPulse ${flowDurationSec}s linear infinite`,
                            }
                          : undefined
                      }
                    />
                    <polygon
                      points={`${x2 - 6},${y - 4} ${x2},${y} ${x2 - 6},${y + 4}`}
                      fill={modeId === 'cdi12v' ? '#38BDF8' : '#3B82F6'}
                    />
                  </g>
                );
              })}

              {modeId === 'karburator' && (
                <g>
                  <path
                    d="M 112 188 L 112 232 L 708 232 L 708 188"
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    style={
                      isPlaying
                        ? { animation: `flowPulse ${flowDurationSec}s linear infinite` }
                        : undefined
                    }
                  />
                  <text
                    x="410"
                    y="252"
                    textAnchor="middle"
                    fill="#FBBF24"
                    fontSize="11"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    Aliran Gravitasi Bensin + Pengapian Platina 0,35 mm → Busi D8EA
                  </text>
                </g>
              )}

              {currentMode.components.map((comp, idx) => {
                const pos = nodePositions[idx];
                const isSelected = idx === selectedCompIdx;
                const shortName =
                  comp.name.length > 18 ? `${comp.name.slice(0, 16)}…` : comp.name;
                return (
                  <g
                    key={comp.id}
                    onClick={() => setSelectedCompIdx(idx)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Pilih komponen ${comp.name}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedCompIdx(idx);
                      }
                    }}
                  >
                    <rect
                      x={pos.x}
                      y={pos.y}
                      width={pos.w}
                      height={pos.h}
                      rx="8"
                      fill={isSelected ? '#1E293B' : '#181E27'}
                      stroke={isSelected ? '#1E78E8' : '#334155'}
                      strokeWidth={isSelected ? '2.5' : '1.5'}
                    />
                    <text
                      x={pos.x + 12}
                      y={pos.y + 24}
                      fill={isSelected ? '#60A5FA' : '#94A3B8'}
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {pos.label}
                    </text>
                    <text
                      x={pos.x + 12}
                      y={pos.y + 46}
                      fill="#FFFFFF"
                      fontSize="12"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {shortName}
                    </text>
                    <text
                      x={pos.x + 12}
                      y={pos.y + 63}
                      fill="#64748B"
                      fontSize="10"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      Klik untuk detail
                    </text>
                  </g>
                );
              })}

              <text
                x="52"
                y="46"
                fill="#CBD5E1"
                fontSize="12"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                Klik salah satu komponen CB100 di bawah untuk memeriksa spesifikasi dan gejalanya
              </text>
              <text
                x="52"
                y="68"
                fill="#94A3B8"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                {currentMode.emissionNote}
              </text>
            </svg>
          </div>

          <div className="px-6 py-5 bg-[#0E1116] border-t border-white/10 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="rpm-slider" className="font-medium text-[#E2E8F0]">
                    Putaran Mesin CB100 (Tachometer RPM)
                  </label>
                  <span className="font-mono tabular-nums text-[#60A5FA] font-semibold">
                    {rpm.toLocaleString('id-ID')} RPM
                  </span>
                </div>
                <input
                  id="rpm-slider"
                  type="range"
                  min={1200}
                  max={10500}
                  step={100}
                  value={rpm}
                  onChange={(e) => setRpm(Number(e.target.value))}
                  className="w-full accent-[#1E78E8] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono tabular-nums text-[#64748B]">
                  <span>1.200 RPM (Langsam)</span>
                  <span>4.500 RPM (Santai)</span>
                  <span>7.500 RPM (Jelajah)</span>
                  <span>10.500 RPM (Puncak)</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-3 border-t border-white/10">
              <div>
                <p className="text-xs text-[#94A3B8]">Torsi CB100 (99 cc)</p>
                <p className="text-lg font-mono tabular-nums font-semibold text-white">
                  {torqueOutputNm} Nm
                </p>
              </div>
              <div>
                <p className="text-xs text-[#94A3B8]">Putaran Roda 18&quot;</p>
                <p className="text-lg font-mono tabular-nums font-semibold text-white">
                  {wheelRpm.toLocaleString('id-ID')} RPM
                </p>
              </div>
              <div>
                <p className="text-xs text-[#94A3B8]">Kecepatan Gigi 5</p>
                <p className="text-lg font-mono tabular-nums font-semibold text-white">
                  {estimatedSpeedKmh} km/jam
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 xl:col-span-4 bg-white rounded-xl border border-[#E2E6EA] p-6 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="space-y-1.5 border-b border-[#EAECEF] pb-4">
              <p className="text-xs font-mono text-[#1B56B5] font-medium">
                Komponen 0{selectedCompIdx + 1} · {activeComponent.role}
              </p>
              <h3 className="text-xl font-semibold text-[#14181F]">
                {activeComponent.name}
              </h3>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-semibold text-[#525E6E] mb-1.5">
                  Fungsi Mekanis
                </h4>
                <p className="text-sm text-[#2D3748] leading-relaxed">
                  {activeComponent.detail}
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-[#F6F7F8] border border-[#E2E6EA] space-y-1">
                <span className="text-xs font-medium text-[#525E6E] block">
                  Spesifikasi Standar CB100
                </span>
                <span className="text-sm font-mono tabular-nums font-medium text-[#14181F] block">
                  {activeComponent.specs}
                </span>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#525E6E] mb-1.5">
                  Gejala Umum
                </h4>
                <p className="text-sm text-[#4A5568] leading-relaxed">
                  {activeComponent.symptom}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#EAECEF] flex items-center justify-between gap-2">
            <button
              onClick={() =>
                setSelectedCompIdx((prev) =>
                  prev > 0 ? prev - 1 : currentMode.components.length - 1
                )
              }
              className="px-3.5 py-2 text-xs font-medium text-[#14181F] bg-[#F6F7F8] hover:bg-[#EAECEF] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Sebelumnya
            </button>
            <span className="text-xs font-mono tabular-nums text-[#525E6E]">
              {selectedCompIdx + 1} / {currentMode.components.length}
            </span>
            <button
              onClick={() =>
                setSelectedCompIdx((prev) =>
                  prev < currentMode.components.length - 1 ? prev + 1 : 0
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1B56B5] hover:bg-[#154494] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Berikutnya</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="pt-4 space-y-6">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-mono text-[#525E6E]">
            02. Dinamika Rangka &amp; Kaki-Kaki Honda CB100
          </p>
          <h3 className="text-xl md:text-2xl font-semibold text-[#14181F]">
            Karakter Suspensi Teleskopik, Velg 18&quot; &amp; Rem Tromol Klasik
          </h3>
          <p className="text-sm text-[#4A5568]">
            Menjaga kestabilan dan kenyamanan berkendara motor klasik melalui perawatan garpu teleskopik, twin shock, jari-jari velg, dan rem tromol.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {VEHICLE_DYNAMICS.map((item, idx) => {
            const isActive = activeDynamicId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveDynamicId(item.id)}
                className={`text-left p-5 rounded-xl border transition-all duration-150 flex flex-col justify-between gap-4 cursor-pointer ${
                  isActive
                    ? 'bg-white border-[#1B56B5] shadow-sm'
                    : 'bg-white/70 border-[#E2E6EA] hover:bg-white hover:border-[#CBD5E1]'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-[#525E6E]">
                    <span>0{idx + 1}</span>
                    {isActive && <span className="text-[#1B56B5] font-medium">Dipilih</span>}
                  </div>
                  <h4 className="text-base font-semibold text-[#14181F]">{item.title}</h4>
                  <p className="text-sm text-[#4A5568] leading-relaxed">{item.summary}</p>
                </div>
                <div className="pt-3 border-t border-[#EAECEF] space-y-1">
                  <p className="text-xs font-medium text-[#14181F]">Fokus Komponen</p>
                  <p className="text-xs text-[#525E6E] leading-relaxed">{item.focusArea}</p>
                </div>
              </button>
            );
          })}
        </div>

        {(() => {
          const selected = VEHICLE_DYNAMICS.find((d) => d.id === activeDynamicId) ?? VEHICLE_DYNAMICS[0];
          return (
            <div className="p-5 rounded-xl bg-white border border-[#E2E6EA] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#1B56B5]">
                  Catatan Inspeksi CB100 · {selected.title}
                </p>
                <p className="text-sm text-[#14181F]">{selected.inspectionTip}</p>
              </div>
              <span className="text-xs font-mono text-[#525E6E] whitespace-nowrap shrink-0">
                Spesifikasi Honda CB100
              </span>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
