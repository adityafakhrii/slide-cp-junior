import { useEffect, useState, type ReactNode } from 'react';
import type { Page, SlideMeta } from '@open-slide/core';
import { useIsActivePage } from '@open-slide/core';
import {
  CleanCanvas,
  CoverSlide,
  StandardSlide,
  SlideHeading,
  Highlight,
  InlineHighlight,
  WhiteBox,
  BulletList,
  BikoCorner,
  CLEAN_DESIGN,
  CLEAN_TRANSITION,
  CPJ,
  abs,
} from '../../components/CleanSlideKit';

// ============================================================================
// Scoped Stage Keyframes
// ============================================================================
const EXTRA_STYLE_ID = 'osd-styles-p51-extra';
const EXTRA_CSS = `
@keyframes cpj51-hop {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-10px) scale(1.03); }
}
@keyframes cpj51-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.75); }
  50% { box-shadow: 0 0 0 12px rgba(251, 191, 36, 0); }
}
@keyframes cpj51-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-6px) rotate(-2deg); }
  75% { transform: translateX(6px) rotate(2deg); }
}
`;

function useExtraStyles() {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    let style = document.getElementById(EXTRA_STYLE_ID);
    if (!style) {
      style = document.createElement('style');
      style.id = EXTRA_STYLE_ID;
      document.head.appendChild(style);
    }
    if (style.textContent !== EXTRA_CSS) style.textContent = EXTRA_CSS;
  }, []);
}

/** Playful camera shutter / save chime via Web Audio API */
function playGallerySound(kind: 'win' | 'boing' | 'snap') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    if (kind === 'win') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08);
      osc.frequency.exponentialRampToValueAtTime(1046.5, ctx.currentTime + 0.24);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } else if (kind === 'boing') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.22, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.26);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1240, ctx.currentTime + 0.09);
      gain.gain.setValueAtTime(0.16, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.14);
    }
    setTimeout(() => {
      void ctx.close();
    }, 360);
  } catch {
    // Ignore audio blocks
  }
}

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const SCRATCH_BLUE = '#4D97FF';
const PINK = '#EC4899';

void CleanCanvas;
void SlideHeading;
void WhiteBox;
void BulletList;
void BikoCorner;
void abs;

// ============================================================================
// Clean Inline SVG Visuals
// ============================================================================
const FlagSvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <line x1="20" y1="12" x2="20" y2="68" stroke={CPJ.charcoal} strokeWidth={5} strokeLinecap="round" />
    <path d="M22 14 C38 8, 48 22, 64 16 V44 C48 50, 38 36, 22 42 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
  </svg>
);

const CheckSvg = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="14" fill={CPJ.teal} />
    <path d="M9.5 16.5 L14 21 L22.5 11.5" stroke={CPJ.white} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CrossSvg = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="14" fill={CPJ.coral} />
    <path d="M11 11 L21 21 M21 11 L11 21" stroke={CPJ.white} strokeWidth={3.5} strokeLinecap="round" />
  </svg>
);

const FolderSvg = ({ size = 82 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M14 26 H40 L48 34 H86 V78 H14 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
    <rect x="18" y="40" width="64" height="34" rx="6" fill={CPJ.sunnyBright} stroke={CPJ.charcoal} strokeWidth={3} />
  </svg>
);

const MicSvg = ({ size = 82 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <rect x="36" y="16" width="28" height="44" rx="14" fill={CPJ.lavender} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <path d="M24 46 C24 64, 76 64, 76 46" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" fill="none" />
    <line x1="50" y1="62" x2="50" y2="82" stroke={CPJ.charcoal} strokeWidth={4.5} strokeLinecap="round" />
    <line x1="34" y1="82" x2="66" y2="82" stroke={CPJ.charcoal} strokeWidth={4.5} strokeLinecap="round" />
  </svg>
);

const LandscapeSvg = ({ size = 82 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <rect x="12" y="18" width="76" height="64" rx="14" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <circle cx="34" cy="36" r="9" fill={CPJ.sunnyBright} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M14 72 L38 46 L56 64 L68 50 L86 72 V78 H14 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
  </svg>
);

const MusicNoteSvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <circle cx="32" cy="72" r="12" fill={CPJ.lavender} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <circle cx="68" cy="64" r="12" fill={PINK} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <path d="M44 72 V24 L80 18 V64" stroke={CPJ.charcoal} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TrophySvg = ({ size = 68 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M28 24 H72 L66 56 C62 66, 38 66, 34 56 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinejoin="round" />
    <rect x="44" y="64" width="12" height="14" fill={CPJ.charcoal} />
    <rect x="32" y="76" width="36" height="10" rx="4" fill={SCRATCH_BLUE} stroke={CPJ.charcoal} strokeWidth={3} />
  </svg>
);

const RocketSvg = ({ size = 68 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M50 14 C68 30, 72 58, 50 78 C28 58, 32 30, 50 14 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <circle cx="50" cy="42" r="10" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={3} />
  </svg>
);

const StarSvg = ({ size = 68 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M50 10 L61 36 L89 39 L67 58 L74 86 L50 71 L26 86 L33 58 L11 39 L39 36 Z" fill={CPJ.sunnyBright} stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinejoin="round" />
  </svg>
);

const AppleSvg = ({ size = 68 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M52 20 C64 12, 76 18, 70 28 C64 34, 54 28, 52 20 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M50 32 C30 22, 16 38, 18 58 C20 80, 34 90, 44 86 C48 84, 52 84, 56 86 C66 90, 80 80, 82 58 C84 38, 70 22, 50 32 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={4} />
  </svg>
);

const StopSvg = ({ size = 105 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <polygon points="32,12 68,12 88,32 88,68 68,88 32,88 12,68 12,32" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={4.5} strokeLinejoin="round" />
  </svg>
);

const MutedSpeakerSvg = ({ size = 115 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M20 38 H36 L56 22 V78 L36 62 H20 Z" fill="#CBD5E1" stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
    <path d="M68 38 L86 58 M86 38 L68 58" stroke={CPJ.coral} strokeWidth={6} strokeLinecap="round" />
  </svg>
);

const ScratchCatSvg = ({ size = 115, clapping = false }: { size?: number; clapping?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
    <ellipse cx="70" cy="128" rx="34" ry="7" fill="rgba(30,30,44,0.14)" />
    <path d="M40 100 C20 96, 14 78, 25 69 C32 63, 38 71, 35 78 C33 83, 38 90, 46 90" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinecap="round" />
    <ellipse cx="56" cy="120" rx="11" ry="7" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="84" cy="120" rx="11" ry="7" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="70" cy="96" rx="25" ry="23" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="70" cy="98" rx="14" ry="14" fill={CPJ.white} />
    <path d={clapping ? 'M46 84 C32 72, 34 56, 44 56 C50 56, 52 68, 52 78' : 'M46 86 C35 90, 35 103, 45 103'} fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
    <path d={clapping ? 'M94 84 C108 72, 106 56, 96 56 C90 56, 88 68, 88 78' : 'M94 86 C105 90, 105 103, 95 103'} fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
    <path d="M36 52 L34 16 L60 35 Z" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
    <path d="M104 52 L106 16 L80 35 Z" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
    <ellipse cx="70" cy="56" rx="38" ry="29" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="70" cy="65" rx="25" ry="16" fill={CPJ.white} />
    <ellipse cx="56" cy="50" rx="7" ry="9" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <ellipse cx="84" cy="50" rx="7" ry="9" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <circle cx="58" cy="50" r="3.4" fill={CPJ.charcoal} />
    <circle cx="82" cy="50" r="3.4" fill={CPJ.charcoal} />
    <polygon points="66,58 74,58 70,63" fill={CPJ.charcoal} />
    <path d="M62 67 Q70 74 78 67" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
  </svg>
);

const FramedGalleryTile = ({
  title,
  visual,
  bg,
}: {
  title: string;
  visual: ReactNode;
  bg: string;
}) => (
  <div
    style={{
      flex: 1,
      height: 220,
      borderRadius: 22,
      background: CPJ.white,
      border: `3px solid ${CPJ.charcoal}`,
      boxShadow: CPJ.softShadow,
      padding: 14,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'center',
      textAlign: 'center',
    }}
  >
    <div style={{ width: '100%', height: 138, borderRadius: 16, background: bg, border: `2px solid ${CPJ.charcoal}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {visual}
    </div>
    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>{title}</span>
  </div>
);

// ============================================================================
// SLIDE 01 — Cover
// ============================================================================
const Slide01Cover: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();

  return (
    <CoverSlide
      title={
        <>
          Galeri Karya
          <br />
          <Highlight color={CPJ.sunnyBright}>Digitalku!</Highlight>
        </>
      }
      subtitle="Portofolio & Latihan Presentasi"
      previews={[
        {
          label: 'Simpan',
          borderColor: CPJ.sky,
          visual: <FolderSvg size={78} />,
        },
        {
          label: 'Galeri',
          borderColor: CPJ.teal,
          visual: <LandscapeSvg size={78} />,
        },
        {
          label: 'Bicara',
          borderColor: CPJ.sunny,
          visual: <MicSvg size={78} />,
        },
      ]}
      heroVisual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: 'linear-gradient(180deg, #EFF6FF 0%, #FEF9C3 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: 24,
          }}
        >
          <div style={{ display: 'flex', gap: 14, width: '100%' }}>
            <FramedGalleryTile title="Game" visual={<RocketSvg size={64} />} bg="#BAE6FD" />
            <FramedGalleryTile title="Musik" visual={<MusicNoteSvg size={64} />} bg="#EDE9FE" />
            <FramedGalleryTile title="Juara" visual={<TrophySvg size={64} />} bg="#FEF3C7" />
          </div>

          <div style={{ animation: live ? 'cpj51-hop 2.4s ease-in-out infinite' : undefined }}>
            <ScratchCatSvg size={215} clapping />
          </div>
        </div>
      }
      mascot="wave"
    />
  );
};

// ============================================================================
// SLIDE 02 — Misi Hari Ini
// ============================================================================
const Slide02Misi: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Apa <Highlight color={CPJ.skyLight}>Misi Kita</Highlight> Hari Ini?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          <div
            style={{
              borderRadius: 28,
              background: '#EFF6FF',
              border: `3px solid ${CPJ.skyLight}`,
              boxShadow: CPJ.softShadow,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.sky, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              1. Portofolio
            </span>
            <div style={{ display: 'flex', gap: 18 }}>
              <FolderSvg size={110} />
              <LandscapeSvg size={110} />
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Simpan &amp; Galeri Foto
            </span>
          </div>

          <div
            style={{
              borderRadius: 28,
              background: '#FEF9C3',
              border: `3px solid ${CPJ.sunnyLight}`,
              boxShadow: CPJ.softShadow,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.sunny, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              2. Presentasi
            </span>
            <MicSvg size={130} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Latihan Cerita Karya
            </span>
          </div>
        </div>
      }
      descTitle="Misi Hari Ini:"
      bullets={[
        <>Simpan proyek ke komputer</>,
        <>Susun <InlineHighlight color={CPJ.skyLight}>galeri portofolio</InlineHighlight></>,
        <>Latihan presentasi cilik</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 03 — Beri Nama & Simpan Proyek
// ============================================================================
const Slide03SimpanProyek: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();
  const [savedToast, setSavedToast] = useState(false);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Beri <Highlight color={CPJ.sunnyBright}>Nama Keren</Highlight> &amp; Simpan!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
          <div style={{ borderRadius: 24, border: `3px solid ${CPJ.charcoal}`, overflow: 'hidden', background: CPJ.white, flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ height: 68, background: SCRATCH_BLUE, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 16, color: CPJ.white }}>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>SCRATCH</span>
              <span style={{ padding: '6px 16px', borderRadius: 10, background: 'rgba(255,255,255,0.22)', border: `2px solid ${CPJ.sunny}`, fontWeight: 800, fontSize: 20 }}>
                File
              </span>
              <div style={{ flex: 1, padding: '8px 16px', borderRadius: 12, background: CPJ.white, color: CPJ.charcoal, border: `2.5px solid ${CPJ.sunny}`, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
                Game Tangkap Bintang - Biko
              </div>
            </div>

            <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 16, flex: 1, justifyContent: 'center' }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted, paddingLeft: 16 }}>New</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted, paddingLeft: 16 }}>Load from your computer</div>
              <button
                type="button"
                className="cpj-card-btn"
                onClick={() => {
                  playGallerySound('win');
                  setSavedToast(true);
                }}
                style={{
                  padding: '16px 24px',
                  borderRadius: 18,
                  background: CPJ.sunny,
                  border: `3px solid ${CPJ.charcoal}`,
                  animation: live ? 'cpj51-pulse 1.8s infinite' : undefined,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 26,
                  fontWeight: 700,
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  maxWidth: 460,
                }}
              >
                <FolderSvg size={38} />
                <span>Save to your computer</span>
              </button>
            </div>
          </div>

          {savedToast && (
            <div style={{ padding: '14px 26px', borderRadius: 18, background: '#ECFDF5', border: `3px solid ${CPJ.teal}`, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
              <CheckSvg size={32} />
              <span>File .sb3 tersimpan aman!</span>
            </div>
          )}
        </div>
      }
      descTitle="Simpan Proyek:"
      bullets={[
        <>Ketik <InlineHighlight>judul &amp; namamu</InlineHighlight></>,
        <>Klik menu File</>,
        <>Pilih Save to computer</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 04 — Portofolio Digital
// ============================================================================
const Slide04PortofolioDigital: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Apa Itu <Highlight color={CPJ.tealLight}>Portofolio Digital?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-around', alignItems: 'center' }}>
          <span style={{ padding: '10px 34px', borderRadius: 99, background: SCRATCH_BLUE, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>
            GALERI KARYAKU
          </span>

          <div style={{ width: '100%', display: 'flex', gap: 22 }}>
            <FramedGalleryTile title="Luar Angkasa" visual={<RocketSvg size={72} />} bg="#1E1B4B" />
            <FramedGalleryTile title="Panen Buah" visual={<AppleSvg size={72} />} bg="#DCFCE7" />
            <FramedGalleryTile title="Konser Musik" visual={<MusicNoteSvg size={72} />} bg="#FCE7F3" />
          </div>

          <ScratchCatSvg size={180} clapping />
        </div>
      }
      descTitle="Album Pameran:"
      bullets={[
        <>Album <InlineHighlight color={CPJ.tealLight}>foto karya</InlineHighlight></>,
        <>Ambil foto layar penuh</>,
        <>Tunjukkan ke keluarga</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 05 — 3 Langkah Bercerita dengan Percaya Diri
// ============================================================================
const Slide05JurusPresentasi: Page = () => {
  useExtraStyles();

  const steps = [
    { title: '1. Sapa & Kenalkan', desc: '"Halo! Namaku ..., ini karyaku!"', bg: '#EFF6FF', border: CPJ.sky },
    { title: '2. Tunjukkan Aksinya', desc: 'Klik Bendera Hijau & Layar Penuh!', bg: '#FEF9C3', border: CPJ.sunny },
    { title: '3. Cerita Bagian Seru', desc: '"Bagian favoritku adalah saat ...!"', bg: '#ECFDF5', border: CPJ.teal },
  ];

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          <Highlight color={CPJ.sunnyBright}>3 Langkah</Highlight> Presentasi Percaya Diri!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          {steps.map((step) => (
            <div
              key={step.title}
              style={{
                flex: 1,
                borderRadius: 24,
                background: step.bg,
                border: `3px solid ${step.border}`,
                boxShadow: CPJ.softShadow,
                padding: '20px 30px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
                {step.title}
              </div>
              <div style={{ fontSize: 25, fontWeight: 700, color: CPJ.muted, marginTop: 6 }}>
                {step.desc}
              </div>
            </div>
          ))}
        </div>
      }
      descTitle="Jurus Presentasi:"
      bullets={[
        <>1. Sapa &amp; kenalkan diri</>,
        <>2. Demo di <InlineHighlight>layar penuh</InlineHighlight></>,
        <>3. Ceritakan bagian seru</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Pilih Cara Menyimpan Proyek!
// ============================================================================
const Slide06AyoTebak: Page = () => {
  useExtraStyles();
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Menu Mana untuk <Highlight color={CPJ.pinkLight}>Menyimpan Proyek?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => {
              playGallerySound('win');
              setPicked('A');
            }}
            style={{
              borderRadius: 28,
              background: picked === 'A' ? '#ECFDF5' : '#F8FAFC',
              border: `4px solid ${picked === 'A' ? CPJ.teal : CPJ.charcoal}`,
              boxShadow: picked === 'A' ? `0 0 0 4px ${CPJ.teal}` : CPJ.softShadow,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ width: 64, height: 64, borderRadius: 20, background: CPJ.sunny, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              A
            </span>

            <FolderSvg size={115} />

            <span style={{ padding: '12px 22px', borderRadius: 18, background: '#EFF6FF', border: `3px solid ${SCRATCH_BLUE}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
              File -&gt; Save to your computer
            </span>

            <div style={{ minHeight: 46, display: 'flex', alignItems: 'center', gap: 10 }}>
              {picked === 'A' ? (
                <>
                  <CheckSvg size={32} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#047857' }}>
                    Benar! Tersimpan!
                  </span>
                </>
              ) : (
                <span style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>Klik untuk cek</span>
              )}
            </div>
          </button>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => {
              playGallerySound('boing');
              setPicked('B');
            }}
            style={{
              borderRadius: 28,
              background: picked === 'B' ? '#FEF2F2' : '#F8FAFC',
              border: `4px solid ${picked === 'B' ? CPJ.coral : CPJ.charcoal}`,
              boxShadow: picked === 'B' ? `0 0 0 4px ${CPJ.coral}` : CPJ.softShadow,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
              animation: picked === 'B' ? 'cpj51-shake 320ms ease' : undefined,
            }}
          >
            <span style={{ width: 64, height: 64, borderRadius: 20, background: CPJ.sky, color: CPJ.white, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              B
            </span>

            <StopSvg size={115} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
              Tombol Stop Merah
            </span>

            <div style={{ minHeight: 46, display: 'flex', alignItems: 'center', gap: 10 }}>
              {picked === 'B' ? (
                <>
                  <CrossSvg size={32} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#B91C1C' }}>
                    Hanya berhenti!
                  </span>
                </>
              ) : (
                <span style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>Klik untuk cek</span>
              )}
            </div>
          </button>
        </div>
      }
      descTitle={picked === 'A' ? 'Hebat!' : picked === 'B' ? 'Coba Lagi Ya!' : 'Ayo Tebak!'}
      bullets={
        picked === 'A'
          ? [
              <>Klik <InlineHighlight color={CPJ.skyLight}>File -&gt; Save</InlineHighlight></>,
              <>Proyek tersimpan aman</>,
            ]
          : picked === 'B'
            ? [
                <>Stop untuk berhenti</>,
                <>Cari menu <InlineHighlight color={CPJ.skyLight}>File -&gt; Save</InlineHighlight></>,
              ]
            : [
                <>Pilih kartu A atau B</>,
                <>Cari menu simpan</>,
              ]
      }
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Kartu Contekan Latihan Bicara
// ============================================================================
const Slide07KartuCerita: Page = () => {
  useExtraStyles();

  const cards = [
    { label: '1. Pembuka', quote: '"Halo teman-teman! Namaku Biko."', bg: '#EFF6FF', border: CPJ.sky },
    { label: '2. Nama Karya', quote: '"Ini proyek akhirku berjudul Luar Angkasa."', bg: '#FEF9C3', border: CPJ.sunny },
    { label: '3. Cara Main', quote: '"Tekan panah untuk main! Aku suka suaranya!"', bg: '#ECFDF5', border: CPJ.teal },
  ];

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Yuk Latihan Pakai <Highlight color={CPJ.lavenderLight}>Kartu Cerita!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          {cards.map((item) => (
            <div
              key={item.label}
              style={{
                flex: 1,
                borderRadius: 24,
                background: item.bg,
                border: `3px solid ${item.border}`,
                boxShadow: CPJ.softShadow,
                padding: '18px 28px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
                {item.label}
              </div>
              <div style={{ fontSize: 25, fontWeight: 800, color: CPJ.muted, marginTop: 6 }}>
                <em>{item.quote}</em>
              </div>
            </div>
          ))}
        </div>
      }
      descTitle="Latihan Bicara:"
      bullets={[
        <>Baca kartu 1 sampai 3</>,
        <>Latih bersama teman</>,
        <>Suara jelas &amp; ceria</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Pembicara Cilik (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsPresentasi: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Rahasia Presentasi <Highlight color={CPJ.tealLight}>Keren &amp; Berani!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          <div
            style={{
              borderRadius: 28,
              background: '#ECFDF5',
              border: `4px solid ${CPJ.tealLight}`,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 24px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
              <CheckSvg size={28} />
              <span>BOLEH</span>
            </div>

            <MicSvg size={130} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#047857' }}>
              Senyum &amp; suara jelas
            </span>
          </div>

          <div
            style={{
              borderRadius: 28,
              background: '#FEF2F2',
              border: `4px solid ${CPJ.coralLight}`,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 24px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
              <CrossSvg size={28} />
              <span>JANGAN</span>
            </div>

            <MutedSpeakerSvg size={130} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#B91C1C' }}>
              Suara pelan &amp; tutup wajah
            </span>
          </div>
        </div>
      }
      descTitle="Tips Presentasi:"
      bullets={[
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> senyum &amp; lantang</>,
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> foto saat beraksi</>,
        <><InlineHighlight color="#FECACA">JANGAN</InlineHighlight> bicara pelan</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 09 — Misi Praktik: Studio Portofolio & Latihan Presentasi
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  useExtraStyles();
  const [photosCount, setPhotosCount] = useState(1);
  const [stepIdx, setStepIdx] = useState(0);
  const speechSteps = [
    '"Halo! Namaku ..., ini proyek akhirku!"',
    'Klik Bendera Hijau & tunjukkan di Layar Penuh!',
    '"Bagian favoritku saat muncul suara & skor!"',
  ];

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight>Galeri &amp; Latihan Presentasi!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => {
                playGallerySound('snap');
                setPhotosCount((c) => Math.min(3, c + 1));
              }}
              style={{
                padding: '10px 22px',
                borderRadius: 16,
                background: CPJ.sunny,
                border: `3px solid ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 21,
                fontWeight: 700,
              }}
            >
              Ambil Foto Galeri ({photosCount}/3)
            </button>

            <div style={{ display: 'flex', gap: 10 }}>
              {[0, 1, 2].map((i) => (
                <button
                  key={i}
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => {
                    playGallerySound('win');
                    setStepIdx(i);
                  }}
                  style={{
                    padding: '10px 18px',
                    borderRadius: 16,
                    background: stepIdx === i ? CPJ.teal : CPJ.white,
                    color: stepIdx === i ? CPJ.white : CPJ.charcoal,
                    border: `2.5px solid ${CPJ.charcoal}`,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 19,
                    fontWeight: 700,
                  }}
                >
                  Kartu {i + 1}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 18 }}>
            <FramedGalleryTile title="Foto 1: Mulai" visual={<FlagSvg size={64} />} bg="#DBEAFE" />
            {photosCount >= 2 ? (
              <FramedGalleryTile title="Foto 2: Aksi" visual={<StarSvg size={64} />} bg="#FEF9C3" />
            ) : (
              <div style={{ flex: 1, height: 220, borderRadius: 22, border: `3px dashed #94A3B8`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: CPJ.muted, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                Klik Ambil Foto
              </div>
            )}
            {photosCount >= 3 ? (
              <FramedGalleryTile title="Foto 3: Tamat!" visual={<TrophySvg size={64} />} bg="#DCFCE7" />
            ) : (
              <div style={{ flex: 1, height: 220, borderRadius: 22, border: `3px dashed #94A3B8`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: CPJ.muted, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                Klik Ambil Foto
              </div>
            )}
          </div>

          <div style={{ padding: '18px 26px', borderRadius: 20, background: '#FEF9C3', border: `3px solid ${CPJ.charcoal}`, display: 'flex', alignItems: 'center', gap: 16 }}>
            <MicSvg size={44} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700 }}>
              Kartu {stepIdx + 1}: {speechSteps[stepIdx]}
            </span>
          </div>
        </div>
      }
      descTitle="3 Langkah Mudah:"
      bullets={[
        <>1. Simpan file karyamu</>,
        <>2. Ambil <InlineHighlight>foto galeri</InlineHighlight></>,
        <>3. Latih 3 kartu cerita</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 51
// ============================================================================
const Slide10Lencana: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight color={CPJ.sunnyBright}>Pembicara Cilik!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: 'linear-gradient(135deg, #FEF9C3 0%, #DBEAFE 52%, #DCFCE7 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-around',
            padding: 32,
            textAlign: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
            <svg width={240} height={240} viewBox="0 0 210 210">
              <path d="M72 128 L52 195 L82 180 L96 198 L106 135 Z" fill={SCRATCH_BLUE} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <path d="M138 128 L158 195 L128 180 L114 198 L104 135 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="105" cy="96" r="72" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
              <circle cx="105" cy="96" r="56" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={3.2} />
              <rect x="68" y="68" width="54" height="52" rx="8" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} />
              <polygon points="95,78 99,86 108,87 101,93 103,102 95,97 87,102 89,93 82,87 91,86" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2} />
              <circle cx="136" cy="82" r="14" fill={CPJ.lavender} stroke={CPJ.charcoal} strokeWidth={3.2} />
              <rect x="131" y="96" width="10" height="24" rx="4" fill={CPJ.charcoal} />
            </svg>

            <div style={{ animation: live ? 'cpj51-hop 2s ease-in-out infinite' : undefined }}>
              <ScratchCatSvg size={220} clapping />
            </div>
          </div>

          <div
            style={{
              padding: '16px 36px',
              borderRadius: 99,
              background: CPJ.sunny,
              border: `3px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 32,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Lencana Master Portofolio &amp; Presentasi Cilik
          </div>
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>Galeri foto sudah rapi</>,
        <>Berani bicara di depan</>,
        <>Siap Graduation Day!</>,
      ]}
      mascot="jump"
      mascotAlt="Biko melompat gembira"
    />
  );
};

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 51 — Galeri Karya Digitalku! 🖼️🎤
Hari ini anak-anak menyimpan proyek akhir dengan rapi, menyusun Galeri Portofolio digital, dan berlatih Presentasi Cilik menuju Demo Day!`,

  `Dua misi spesial hari ini:
1. Menyimpan proyek dan menyusun Galeri Portofolio foto karya.
2. Latihan Presentasi Cilik menceritakan karya dengan percaya diri!`,

  `Langkah 1 — Beri Nama Keren & Simpan Proyek dengan Aman:
Ketik judul proyek yang jelas (misalnya "Game Tangkap Bintang - Biko") lalu klik File -> Save to your computer!`,

  `Langkah 2 — Apa Itu Portofolio Digital?
Portofolio adalah album pameran berisi foto dan cerita karya terbaikmu! Kita ambil tangkapan layar (Screenshot) saat karya dimainkan di Layar Penuh!`,

  `Langkah 3 — 3 Langkah Bercerita dengan Percaya Diri:
1. Sapa & Kenalkan: "Halo! Namaku ..., ini karyaku ...!"
2. Tunjukkan Aksinya: Klik Bendera Hijau & Layar Penuh!
3. Cerita Bagian Seru: "Bagian favoritku adalah saat ...!"`,

  `Permainan Cepat! Ayo tebak bersama:
Menu mana di Scratch 3.0 untuk menyimpan proyek ke komputer — Pilihan A (File -> Save to your computer) atau Pilihan B (Tombol Stop merah)?`,

  `Kartu Contekan Latihan Presentasi Cilik:
Ajak anak-anak membaca 3 kartu cerita (Pembuka -> Nama Karya -> Cara Main & Favorit) secara berpasangan atau di depan cermin!`,

  `Tips Jagoan Pembicara Cilik:
BOLEH tersenyum dengan suara jelas & mengambil foto layar saat karakter beraksi seru.
JANGAN menutup wajah/berbicara terlalu pelan, atau lupa memberi nama file saat menyimpan proyek!`,

  `Misi Praktik Susun Galeri & Latihan Presentasi!
Klik "Ambil Foto Galeri" dan coba bacakan Kartu 1 sampai Kartu 3 di studio latihan bersama teman sebangku!`,

  `Hore! Kamu Kurator Galeri & Pembicara Cilik Hebat! 🎉🏅
Selamat meraih Lencana Master Portofolio & Presentasi Cilik menuju Pameran Wisuda di Pertemuan 52!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 51 — Galeri Karya Digitalku!',
  createdAt: '2026-11-16T16:44:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03SimpanProyek,
  Slide04PortofolioDigital,
  Slide05JurusPresentasi,
  Slide06AyoTebak,
  Slide07KartuCerita,
  Slide08TipsPresentasi,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
