import { useState } from 'react';
import { Download, Smartphone, Share, MoreVertical, X, WifiOff } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

function InstallGuideModal({
  open,
  onClose,
  defaultOS,
}: {
  open: boolean;
  onClose: () => void;
  defaultOS: 'android' | 'ios';
}) {
  const [tab, setTab] = useState<'android' | 'ios'>(defaultOS);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 safe-pt safe-pb safe-px">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
      />
      <div className="relative z-10 w-full max-w-md bg-white text-[#14181F] rounded-2xl border border-[#E2E6EA] shadow-2xl overflow-hidden">
        <div className="bg-[#1B56B5] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Smartphone className="w-5 h-5 shrink-0" />
            <h2 className="font-display text-base font-semibold">
              Pasang Aplikasi di HP
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Tutup panduan pasang"
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-lg hover:bg-white/15 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#F1F5F9]">
            <button
              onClick={() => setTab('android')}
              className={`min-h-[44px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                tab === 'android'
                  ? 'bg-white text-[#1B56B5] shadow-sm'
                  : 'text-[#4A5568] hover:text-[#14181F]'
              }`}
            >
              Android (Chrome)
            </button>
            <button
              onClick={() => setTab('ios')}
              className={`min-h-[44px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                tab === 'ios'
                  ? 'bg-white text-[#1B56B5] shadow-sm'
                  : 'text-[#4A5568] hover:text-[#14181F]'
              }`}
            >
              iPhone / iPad (Safari)
            </button>
          </div>

          {tab === 'android' ? (
            <ol className="space-y-3 text-sm text-[#334155] leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="font-mono text-xs font-semibold text-[#1B56B5] mt-0.5 tabular-nums">
                  01.
                </span>
                <span>
                  Buka aplikasi ini lewat <strong>Google Chrome</strong> di HP Android (bukan browser dalam aplikasi).
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-mono text-xs font-semibold text-[#1B56B5] mt-0.5 tabular-nums">
                  02.
                </span>
                <span>
                  Ketuk ikon menu titik tiga{' '}
                  <MoreVertical className="inline w-4 h-4 text-[#1B56B5] align-text-bottom" />{' '}
                  di pojok kanan atas Chrome.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-mono text-xs font-semibold text-[#1B56B5] mt-0.5 tabular-nums">
                  03.
                </span>
                <span>
                  Pilih <strong>Instal aplikasi</strong> atau{' '}
                  <strong>Tambahkan ke layar utama</strong> lalu tekan{' '}
                  <strong>Instal</strong>.
                </span>
              </li>
            </ol>
          ) : (
            <ol className="space-y-3 text-sm text-[#334155] leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="font-mono text-xs font-semibold text-[#1B56B5] mt-0.5 tabular-nums">
                  01.
                </span>
                <span>
                  Pastikan halaman ini dibuka menggunakan browser{' '}
                  <strong>Safari</strong> di iPhone atau iPad.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-mono text-xs font-semibold text-[#1B56B5] mt-0.5 tabular-nums">
                  02.
                </span>
                <span>
                  Ketuk ikon <strong>Bagikan (Share)</strong>{' '}
                  <Share className="inline w-4 h-4 text-[#1B56B5] align-text-bottom" />{' '}
                  pada bilah bawah Safari.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-mono text-xs font-semibold text-[#1B56B5] mt-0.5 tabular-nums">
                  03.
                </span>
                <span>
                  Gulir ke bawah, pilih <strong>Tambah ke Layar Utama (Add to Home Screen)</strong>, lalu ketuk <strong>Tambah</strong>.
                </span>
              </li>
            </ol>
          )}

          <button
            onClick={onClose}
            className="w-full min-h-[44px] rounded-xl bg-[#1B56B5] text-white text-sm font-semibold hover:bg-[#154494] transition-colors cursor-pointer"
          >
            Mengerti
          </button>
        </div>
      </div>
    </div>
  );
}

export function PWAHeaderInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [guideOpen, setGuideOpen] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setGuideOpen(true);
    }
  };

  return (
    <>
      <button
        onClick={handleClick}
        aria-label="Pasang aplikasi di HP"
        className="min-h-[44px] px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
      >
        <Download className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline">Pasang App</span>
        <span className="sm:hidden">Pasang</span>
      </button>

      <InstallGuideModal
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        defaultOS={isIOS ? 'ios' : 'android'}
      />
    </>
  );
}

export function PWAHomeInstallBanner() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [dismissed, setDismissed] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);

  if (isInstalled || dismissed) {
    return null;
  }

  const handleAction = async () => {
    if (isInstallable) {
      await install();
    } else {
      setGuideOpen(true);
    }
  };

  return (
    <>
      <section
        aria-label="Unduh aplikasi ke layar utama HP"
        className="bg-white rounded-2xl border border-[#CBD5E1] p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <img
            src="/pwa-192x192.png"
            alt="Ikon Aplikasi Buku Panduan Honda CB100"
            className="w-12 h-12 rounded-xl border border-[#E2E6EA] shrink-0"
          />
          <div className="min-w-0 space-y-0.5">
            <h3 className="text-sm sm:text-base font-semibold text-[#14181F]">
              Unduh Aplikasi Buku Panduan CB100 ke HP
            </h3>
            <p className="text-xs text-[#525E6E] leading-relaxed">
              Simpan di layar utama HP agar tetap bisa dibuka cepat dan dibaca saat offline di perjalanan touring.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleAction}
            className="flex-1 sm:flex-initial min-h-[44px] px-4 py-2 rounded-xl bg-[#1B56B5] hover:bg-[#154494] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>{isInstallable ? 'Download & Pasang' : 'Cara Pasang di HP'}</span>
          </button>

          <button
            onClick={() => setDismissed(true)}
            aria-label="Sembunyikan banner pasang aplikasi"
            className="min-w-[44px] min-h-[44px] rounded-xl border border-[#E2E6EA] text-[#64748B] hover:bg-[#F5F7FA] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </section>

      <InstallGuideModal
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        defaultOS={isIOS ? 'ios' : 'android'}
      />
    </>
  );
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:right-auto z-50 safe-pb flex items-center gap-2 rounded-xl bg-[#B45309] px-3.5 py-2.5 text-xs font-medium text-white shadow-lg">
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>Mode Offline — Menampilkan data panduan CB100 yang tersimpan.</span>
    </div>
  );
}
