import { useEffect, useState } from 'react';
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
const EXTRA_STYLE_ID = 'osd-styles-p48-extra';
const EXTRA_CSS = `
@keyframes cpj48-hop {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-10px) scale(1.03); }
}
@keyframes cpj48-shake {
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

/** Playful sound feedback via Web Audio API */
function playArchitectSound(kind: 'win' | 'boing' | 'click') {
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
      osc.frequency.setValueAtTime(640, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.18);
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

const StarSvg = ({ size = 76 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M50 10 L61 36 L89 39 L67 58 L74 86 L50 71 L26 86 L33 58 L11 39 L39 36 Z" fill={CPJ.sunnyBright} stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinejoin="round" />
  </svg>
);

const RocketSvg = ({ size = 86 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M50 14 C68 30, 72 58, 50 78 C28 58, 32 30, 50 14 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <circle cx="50" cy="42" r="10" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M34 58 L20 72 L34 70 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
    <path d="M66 58 L80 72 L66 70 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
  </svg>
);

const TrophySvg = ({ size = 86 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M28 24 H72 L66 56 C62 66, 38 66, 34 56 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinejoin="round" />
    <rect x="44" y="64" width="12" height="14" fill={CPJ.charcoal} />
    <rect x="32" y="76" width="36" height="10" rx="4" fill={SCRATCH_BLUE} stroke={CPJ.charcoal} strokeWidth={3} />
  </svg>
);

const LandscapeSvg = ({ size = 76 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <rect x="12" y="18" width="76" height="64" rx="14" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <circle cx="34" cy="36" r="9" fill={CPJ.sunnyBright} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M14 72 L38 46 L56 64 L68 50 L86 72 V78 H14 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
  </svg>
);

const GamepadSvg = ({ size = 76 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <rect x="14" y="30" width="72" height="42" rx="20" fill={CPJ.tealLight} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <path d="M32 43 V59 M24 51 H40" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" />
    <circle cx="64" cy="46" r="5" fill={CPJ.coral} />
    <circle cx="74" cy="56" r="5" fill={CPJ.sunny} />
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

const ArrowRightSvg = ({ size = 30 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <path d="M6 18 H28 M20 10 L29 18 L20 26" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ScratchCatSvg = ({ size = 115, waving = false }: { size?: number; waving?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
    <ellipse cx="70" cy="128" rx="34" ry="7" fill="rgba(30,30,44,0.14)" />
    <path d="M40 100 C20 96, 14 78, 25 69 C32 63, 38 71, 35 78 C33 83, 38 90, 46 90" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinecap="round" />
    <ellipse cx="56" cy="120" rx="11" ry="7" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="84" cy="120" rx="11" ry="7" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="70" cy="96" rx="25" ry="23" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="70" cy="98" rx="14" ry="14" fill={CPJ.white} />
    <path d="M46 86 C35 90, 35 103, 45 103" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
    <path d={waving ? 'M94 82 C112 72, 114 54, 105 50 C98 46, 92 58, 92 72' : 'M94 86 C105 90, 105 103, 95 103'} fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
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

const Blueprint3PanelSvg = ({ width = 260 }: { width?: number }) => (
  <svg width={width} height={Math.round(width * 0.45)} viewBox="0 0 280 126" fill="none">
    <rect x="6" y="8" width="268" height="110" rx="18" fill="#1D4ED8" stroke={CPJ.charcoal} strokeWidth={4} />
    <rect x="20" y="24" width="70" height="78" rx="10" fill="#EFF6FF" stroke={CPJ.white} strokeWidth={2.5} />
    <rect x="105" y="24" width="70" height="78" rx="10" fill="#FEF9C3" stroke={CPJ.white} strokeWidth={2.5} />
    <rect x="190" y="24" width="70" height="78" rx="10" fill="#ECFDF5" stroke={CPJ.white} strokeWidth={2.5} />
    <text x="55" y="70" textAnchor="middle" fill={CPJ.charcoal} fontFamily="Fredoka, sans-serif" fontSize="26" fontWeight="700">1</text>
    <text x="140" y="70" textAnchor="middle" fill={CPJ.charcoal} fontFamily="Fredoka, sans-serif" fontSize="26" fontWeight="700">2</text>
    <text x="225" y="70" textAnchor="middle" fill={CPJ.charcoal} fontFamily="Fredoka, sans-serif" fontSize="26" fontWeight="700">3</text>
  </svg>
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
          Arsitek Game &amp;
          <br />
          <Highlight color={CPJ.sunnyBright}>Cerita Cilik!</Highlight>
        </>
      }
      subtitle="Merancang Storyboard & Aset Karya"
      previews={[
        {
          label: 'Peta',
          borderColor: CPJ.sky,
          visual: <Blueprint3PanelSvg width={132} />,
        },
        {
          label: 'Latar',
          borderColor: CPJ.teal,
          visual: <LandscapeSvg size={78} />,
        },
        {
          label: 'Tokoh',
          borderColor: CPJ.sunny,
          visual: <ScratchCatSvg size={86} waving />,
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
            justifyContent: 'space-around',
            alignItems: 'center',
            padding: 28,
          }}
        >
          <Blueprint3PanelSvg width={440} />
          <div style={{ animation: live ? 'cpj48-hop 2.4s ease-in-out infinite' : undefined }}>
            <ScratchCatSvg size={220} waving />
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
          Apa <Highlight color={CPJ.skyLight}>Misi Arsitek</Highlight> Hari Ini?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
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
              1. Storyboard
            </span>
            <Blueprint3PanelSvg width={340} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Gambar Peta Cerita
            </span>
          </div>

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
              2. Aset Lengkap
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <LandscapeSvg size={115} />
              <ScratchCatSvg size={135} waving />
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Siapkan Sprite &amp; Latar
            </span>
          </div>
        </div>
      }
      descTitle="Misi Hari Ini:"
      bullets={[
        <>Gambar <InlineHighlight>peta cerita</InlineHighlight></>,
        <>Siapkan semua latar</>,
        <>Siapkan semua tokoh</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 03 — Apa Itu Storyboard?
// ============================================================================
const Slide03KamusStoryboard: Page = () => {
  useExtraStyles();

  const panels = [
    { num: 'Kotak 1', label: 'Mulai', bg: '#EFF6FF', border: CPJ.sky, icon: <FlagSvg size={82} /> },
    { num: 'Kotak 2', label: 'Aksi Seru', bg: '#FEF9C3', border: CPJ.sunny, icon: <StarSvg size={82} /> },
    { num: 'Kotak 3', label: 'Tamat', bg: '#ECFDF5', border: CPJ.teal, icon: <TrophySvg size={82} /> },
  ];

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Apa Itu <Highlight color={CPJ.sunnyBright}>Storyboard?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: 18 }}>
          {panels.map((box, idx) => (
            <div key={box.num} style={{ flex: 1, height: '78%', display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  flex: 1,
                  height: '100%',
                  borderRadius: 26,
                  background: box.bg,
                  border: `3.5px solid ${box.border}`,
                  boxShadow: CPJ.softShadow,
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  textAlign: 'center',
                }}
              >
                <span style={{ padding: '6px 18px', borderRadius: 99, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                  {box.num}
                </span>
                {box.icon}
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
                  {box.label}
                </span>
              </div>
              {idx < 2 && <ArrowRightSvg size={32} />}
            </div>
          ))}
        </div>
      }
      descTitle="Kamus Arsitek:"
      bullets={[
        <>Gambar <InlineHighlight>urutan cerita</InlineHighlight></>,
        <>Seperti komik 3 kotak</>,
        <>Awal, aksi, lalu tamat</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 04 — Contoh Storyboard #1: Cerita Petualangan
// ============================================================================
const Slide04ContohCerita: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Peta Cerita <Highlight color={CPJ.skyLight}>Petualangan!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ flex: 1, height: '84%', borderRadius: 26, background: '#EFF6FF', border: `3px solid ${CPJ.sky}`, padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', textAlign: 'center' }}>
            <span style={{ padding: '6px 18px', borderRadius: 99, background: CPJ.sky, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
              1. Awal
            </span>
            <div style={{ width: '100%', height: 220, borderRadius: 18, background: 'linear-gradient(180deg, #BAE6FD 0%, #FDE68A 100%)', border: `2.5px solid ${CPJ.charcoal}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <ScratchCatSvg size={135} waving />
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700 }}>Kucing di Pantai</span>
          </div>

          <ArrowRightSvg size={30} />

          <div style={{ flex: 1, height: '84%', borderRadius: 26, background: '#FEF9C3', border: `3px solid ${CPJ.sunny}`, padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', textAlign: 'center' }}>
            <span style={{ padding: '6px 18px', borderRadius: 99, background: CPJ.sunny, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
              2. Tengah
            </span>
            <div style={{ width: '100%', height: 220, borderRadius: 18, background: 'linear-gradient(180deg, #1E1B4B 0%, #312E81 100%)', border: `2.5px solid ${CPJ.charcoal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
              <RocketSvg size={100} />
              <StarSvg size={75} />
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700 }}>Ke Luar Angkasa</span>
          </div>

          <ArrowRightSvg size={30} />

          <div style={{ flex: 1, height: '84%', borderRadius: 26, background: '#ECFDF5', border: `3px solid ${CPJ.teal}`, padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', textAlign: 'center' }}>
            <span style={{ padding: '6px 18px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
              3. Akhir
            </span>
            <div style={{ width: '100%', height: 220, borderRadius: 18, background: 'linear-gradient(135deg, #FEF9C3 0%, #DCFCE7 100%)', border: `2.5px solid ${CPJ.charcoal}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <TrophySvg size={95} />
              <span style={{ padding: '4px 16px', borderRadius: 99, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                Tamat!
              </span>
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700 }}>Menari Gembira</span>
          </div>
        </div>
      }
      descTitle="Contoh Cerita:"
      bullets={[
        <>1. Mulai di <InlineHighlight color={CPJ.skyLight}>pantai</InlineHighlight></>,
        <>2. Pindah ke angkasa</>,
        <>3. Tamat gembira</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 05 — Contoh Storyboard #2: Game Seru
// ============================================================================
const Slide05ContohGame: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Peta Aturan <Highlight color={CPJ.tealLight}>Game Seru!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ flex: 1, height: '84%', borderRadius: 26, background: '#EFF6FF', border: `3px solid ${CPJ.sky}`, padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', textAlign: 'center' }}>
            <span style={{ padding: '6px 18px', borderRadius: 99, background: CPJ.sky, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
              1. Mulai
            </span>
            <FlagSvg size={82} />
            <span style={{ padding: '8px 20px', borderRadius: 14, background: '#FF8C1A', color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
              Skor = 0
            </span>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700 }}>Klik Bendera Hijau</span>
          </div>

          <ArrowRightSvg size={30} />

          <div style={{ flex: 1, height: '84%', borderRadius: 26, background: '#FEF9C3', border: `3px solid ${CPJ.sunny}`, padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', textAlign: 'center' }}>
            <span style={{ padding: '6px 18px', borderRadius: 99, background: CPJ.sunny, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
              2. Main
            </span>
            <GamepadSvg size={98} />
            <StarSvg size={84} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700 }}>Tangkap Bintang</span>
          </div>

          <ArrowRightSvg size={30} />

          <div style={{ flex: 1, height: '84%', borderRadius: 26, background: '#ECFDF5', border: `3px solid ${CPJ.teal}`, padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', textAlign: 'center' }}>
            <span style={{ padding: '6px 18px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
              3. Menang
            </span>
            <TrophySvg size={105} />
            <span style={{ padding: '6px 16px', borderRadius: 99, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
              Skor = 5
            </span>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700 }}>Menang Hore!</span>
          </div>
        </div>
      }
      descTitle="Contoh Game:"
      bullets={[
        <>1. Mulai <InlineHighlight color={CPJ.orangeLight}>Skor = 0</InlineHighlight></>,
        <>2. Tangkap bintang</>,
        <>3. Skor 5 menang</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Urutan Storyboard yang Rapi
// ============================================================================
const Slide06AyoTebak: Page = () => {
  useExtraStyles();
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Mana Urutan <Highlight color={CPJ.pinkLight}>Storyboard</Highlight> yang Benar?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => {
              playArchitectSound('win');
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
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>
              A. Berurutan Rapi
            </span>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
              {['1. Awal Mulai', '2. Aksi Seru', '3. Menang / Tamat'].map((step) => (
                <div key={step} style={{ padding: '14px 18px', borderRadius: 16, background: '#EFF6FF', border: `2.5px solid ${CPJ.sky}`, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
                  {step}
                </div>
              ))}
            </div>

            <div style={{ minHeight: 46, display: 'flex', alignItems: 'center', gap: 10 }}>
              {picked === 'A' ? (
                <>
                  <CheckSvg size={32} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#047857' }}>
                    Benar! Rapi!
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
              playArchitectSound('boing');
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
              animation: picked === 'B' ? 'cpj48-shake 320ms ease' : undefined,
            }}
          >
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>
              B. Terbalik
            </span>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
              {['1. Tamat!', '2. Belum Mulai', '3. Lupa Latar'].map((step) => (
                <div key={step} style={{ padding: '14px 18px', borderRadius: 16, background: '#FEF2F2', border: `2.5px solid ${CPJ.coral}`, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
                  {step}
                </div>
              ))}
            </div>

            <div style={{ minHeight: 46, display: 'flex', alignItems: 'center', gap: 10 }}>
              {picked === 'B' ? (
                <>
                  <CrossSvg size={32} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#B91C1C' }}>
                    Langsung tamat!
                  </span>
                </>
              ) : (
                <span style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>Klik untuk cek</span>
              )}
            </div>
          </button>
        </div>
      }
      descTitle={picked === 'A' ? 'Tepat Sekali!' : picked === 'B' ? 'Coba Lagi Ya!' : 'Ayo Tebak!'}
      bullets={
        picked === 'A'
          ? [
              <>Mulai dari <InlineHighlight color={CPJ.tealLight}>awal</InlineHighlight></>,
              <>Aksi lalu tamat</>,
            ]
          : picked === 'B'
            ? [
                <>Jangan tamat duluan</>,
                <>Pilih urutan <InlineHighlight color={CPJ.skyLight}>1, 2, 3</InlineHighlight></>,
              ]
            : [
                <>Pilih kartu A atau B</>,
                <>Cari urutan cerita rapi</>,
              ]
      }
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Siapkan Semua Aset di Scratch 3.0
// ============================================================================
const Slide07SiapkanAset: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Kumpulkan <Highlight color={CPJ.skyLight}>Sprite &amp; Backdrop!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div
            style={{
              flex: 1,
              borderRadius: 26,
              border: `3px solid ${CPJ.charcoal}`,
              background: 'linear-gradient(180deg, #1E1B4B 0%, #312E81 100%)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-around',
              padding: 24,
            }}
          >
            <span style={{ position: 'absolute', left: 20, top: 16, padding: '6px 16px', borderRadius: 99, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
              Panggung Titik Awal
            </span>
            <ScratchCatSvg size={185} waving />
            <StarSvg size={125} />
          </div>

          <div style={{ display: 'flex', gap: 20 }}>
            <div style={{ flex: 2, padding: 20, borderRadius: 22, background: '#F8FAFC', border: `3px solid ${CPJ.skyLight}`, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>Sprites (2–3 Tokoh)</span>
              <div style={{ display: 'flex', gap: 12 }}>
                <span style={{ padding: '10px 18px', borderRadius: 14, background: '#EFF6FF', border: `2.5px solid ${SCRATCH_BLUE}`, fontWeight: 800, fontSize: 20 }}>
                  Kucing (Size: 80)
                </span>
                <span style={{ padding: '10px 18px', borderRadius: 14, background: '#FEF9C3', border: `2.5px solid ${CPJ.sunny}`, fontWeight: 800, fontSize: 20 }}>
                  Bintang (Size: 60)
                </span>
              </div>
            </div>

            <div style={{ flex: 1, padding: 20, borderRadius: 22, background: '#ECFDF5', border: `3px solid ${CPJ.teal}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <LandscapeSvg size={56} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>Backdrops: 2</span>
            </div>
          </div>
        </div>
      }
      descTitle="Siapkan Aset:"
      bullets={[
        <>1. Pilih <InlineHighlight color={CPJ.skyLight}>2 backdrop</InlineHighlight></>,
        <>2. Pilih 2-3 sprite</>,
        <>3. Atur <InlineHighlight color={CPJ.tealLight}>Size</InlineHighlight> &amp; posisi</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Arsitek Cilik (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsArsitek: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Rahasia Karya <Highlight color={CPJ.tealLight}>Rapi &amp; Siap Dikode!</Highlight>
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

            <Blueprint3PanelSvg width={310} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#047857' }}>
              Gambar 3 kotak Storyboard dulu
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

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <ScratchCatSvg size={135} />
              <div style={{ marginLeft: -40 }}><ScratchCatSvg size={135} /></div>
              <div style={{ marginLeft: -40 }}><ScratchCatSvg size={135} /></div>
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#B91C1C' }}>
              Langsung ngoding tanpa rencana
            </span>
          </div>
        </div>
      }
      descTitle="Tips Arsitek:"
      bullets={[
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> gambar 3 kotak</>,
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> atur size awal</>,
        <><InlineHighlight color="#FECACA">JANGAN</InlineHighlight> lupa backdrop 2</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 09 — Misi Praktik: Studio Aset & Storyboard
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  useExtraStyles();
  const [scene, setScene] = useState<'awal' | 'menang'>('awal');
  const [catSize, setCatSize] = useState<60 | 85 | 110>(85);

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight>Arsitek Proyek Akhir!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '0.88fr 1.12fr', gap: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 10 }}>
            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, marginBottom: 12 }}>
                Cek 2 Backdrop:
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                {(['awal', 'menang'] as const).map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    className="cpj-card-btn"
                    onClick={() => {
                      playArchitectSound('click');
                      setScene(sc);
                    }}
                    style={{
                      flex: 1,
                      padding: '14px 10px',
                      borderRadius: 16,
                      border: `3px solid ${CPJ.charcoal}`,
                      background: scene === sc ? CPJ.sunny : CPJ.white,
                      fontFamily: 'var(--osd-font-display)',
                      fontSize: 21,
                      fontWeight: 700,
                    }}
                  >
                    {sc === 'awal' ? 'Awal' : 'Akhir'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, marginBottom: 12 }}>
                Atur Size Sprite:
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                {([60, 85, 110] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    className="cpj-card-btn"
                    onClick={() => {
                      playArchitectSound('click');
                      setCatSize(sz);
                    }}
                    style={{
                      flex: 1,
                      padding: '14px 8px',
                      borderRadius: 16,
                      border: `3px solid ${CPJ.charcoal}`,
                      background: catSize === sz ? CPJ.teal : CPJ.white,
                      color: catSize === sz ? CPJ.white : CPJ.charcoal,
                      fontFamily: 'var(--osd-font-display)',
                      fontSize: 21,
                      fontWeight: 700,
                    }}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ padding: '16px 20px', borderRadius: 20, background: '#FEF9C3', border: `2.5px solid ${CPJ.sunny}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
              Aset rapi siap dikode!
            </div>
          </div>

          <div
            style={{
              borderRadius: 26,
              border: `3px solid ${CPJ.charcoal}`,
              background:
                scene === 'awal'
                  ? 'linear-gradient(180deg, #BAE6FD 0%, #DCFCE7 100%)'
                  : 'linear-gradient(135deg, #FEF9C3 0%, #DDD6FE 100%)',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-around',
              padding: 20,
            }}
          >
            <span style={{ position: 'absolute', left: 18, top: 18, padding: '6px 16px', borderRadius: 99, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
              {scene === 'awal' ? 'Adegan 1: Awal' : 'Adegan 3: Menang!'}
            </span>

            <div style={{ transition: 'transform 200ms ease', transform: `scale(${catSize / 85})` }}>
              <ScratchCatSvg size={165} waving={scene === 'menang'} />
            </div>

            {scene === 'awal' ? <StarSvg size={105} /> : <TrophySvg size={120} />}
          </div>
        </div>
      }
      descTitle="3 Langkah Mudah:"
      bullets={[
        <>1. Gambar <InlineHighlight>storyboard</InlineHighlight></>,
        <>2. Masukkan latar &amp; sprite</>,
        <>3. Atur size posisi awal</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 48
// ============================================================================
const Slide10Lencana: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu Arsitek <Highlight color={CPJ.sunnyBright}>Cerita Cilik!</Highlight>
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
              <rect x="68" y="66" width="74" height="54" rx="10" fill={SCRATCH_BLUE} stroke={CPJ.charcoal} strokeWidth={3.5} />
              <rect x="78" y="76" width="16" height="34" rx="4" fill={CPJ.white} />
              <rect x="97" y="76" width="16" height="34" rx="4" fill="#FEF08A" />
              <rect x="116" y="76" width="16" height="34" rx="4" fill="#A7F3D0" />
            </svg>

            <div style={{ animation: live ? 'cpj48-hop 2s ease-in-out infinite' : undefined }}>
              <ScratchCatSvg size={220} waving />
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
            Lencana Master Arsitek Storyboard &amp; Aset
          </div>
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>Jago buat <InlineHighlight color={CPJ.skyLight}>storyboard</InlineHighlight></>,
        <>Aset sudah lengkap</>,
        <>Siap coding sprint 1!</>,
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
  `Selamat datang di Pertemuan 48 — Arsitek Game & Cerita Cilik! 🗺️📐
Hari ini anak-anak menjadi arsitek cilik dengan merancang Storyboard 3 kotak dan menyiapkan seluruh Sprite & Backdrop Proyek Akhir!`,

  `Dua misi spesial hari ini:
1. Menggambar Peta Cerita (Storyboard) 3 kotak: Awal - Aksi - Akhir.
2. Menyiapkan semua Sprite & Backdrop Proyek Akhir di Scratch 3.0!`,

  `Kamus Arsitek Cilik — Apa Itu "Storyboard"?
Storyboard adalah gambar rencana urutan kejadian dari awal sampai akhir — seperti komik 3 kotak sebelum kita mulai merangkai kode!`,

  `Contoh Storyboard #1 — Cerita Petualangan:
1. Awal: Kucing di Pantai berkata "Ayo terbang!"
2. Tengah: Latar pindah ke Luar Angkasa & bertemu Bintang
3. Akhir: Menari gembira & muncul ucapan "Tamat!"`,

  `Contoh Storyboard #2 — Game Seru:
1. Mulai: Klik Bendera Hijau, Skor = 0
2. Main: Gerak pakai Panah Keyboard & tangkap Bintang
3. Menang: Skor jadi 5 -> Bunyi hore & Menang!`,

  `Permainan Cepat! Ayo tebak bersama:
Mana urutan Storyboard yang benar — Pilihan A (1. Awal Mulai -> 2. Aksi Seru -> 3. Menang/Tamat) atau Pilihan B (Terbalik)?`,

  `Langkah 2 — Kumpulkan Aset di Scratch 3.0:
1. Backdrop: masukkan pemandangan Awal & Akhir/Menang
2. Sprite: pilih tokoh utama, hadiah / rintangan, atau alat musik
3. Size & Posisi: atur ukuran dan taruh di titik awal!`,

  `Tips Arsitek Cilik:
BOLEH gambar 3 kotak Storyboard dulu & atur Size/posisi awal setiap Sprite.
JANGAN langsung menumpuk blok tanpa tahu alur, atau lupa menambah Backdrop ke-2 untuk layar menang!`,

  `Misi Praktik Buat Storyboard & Siapkan Aset Proyek Akhir!
Gunakan Studio Aset interaktif di slide untuk mengecek Backdrop Awal vs Backdrop Akhir serta mengatur Size Sprite sebelum menerapkannya di Scratch 3.0!`,

  `Hore! Kamu Arsitek Game & Cerita Cilik Hebat! 🎉🏅
Selamat meraih Lencana Master Arsitek Storyboard & Aset di Pertemuan 48!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 48 — Arsitek Game & Cerita Cilik!',
  createdAt: '2026-11-16T16:28:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03KamusStoryboard,
  Slide04ContohCerita,
  Slide05ContohGame,
  Slide06AyoTebak,
  Slide07SiapkanAset,
  Slide08TipsArsitek,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
