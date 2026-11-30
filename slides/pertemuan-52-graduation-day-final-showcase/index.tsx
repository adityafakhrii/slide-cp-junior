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
const EXTRA_STYLE_ID = 'osd-styles-p52-extra';
const EXTRA_CSS = `
@keyframes cpj52-hop {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-10px) scale(1.04); }
}
@keyframes cpj52-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}
@keyframes cpj52-shake {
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

/** Triumphant graduation fanfare or gentle boing via Web Audio API */
function playGraduationSound(kind: 'fanfare' | 'boing' | 'clap') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    if (kind === 'fanfare') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.09);
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.18);
      osc.frequency.exponentialRampToValueAtTime(1046.5, ctx.currentTime + 0.32);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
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
      osc.frequency.setValueAtTime(740, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1100, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.16, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    }
    setTimeout(() => {
      void ctx.close();
    }, 520);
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
const FlagSvg = ({ size = 72 }: { size?: number }) => (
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

const ArrowRightSvg = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <path d="M6 18 H28 M20 10 L29 18 L20 26" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const GradCapSvg = ({ size = 82 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <polygon points="50,18 90,34 50,50 10,34" fill={CPJ.charcoal} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
    <path d="M26 42 V64 C26 72, 74 72, 74 64 V42" fill="#334155" stroke={CPJ.charcoal} strokeWidth={3} />
    <line x1="84" y1="36" x2="84" y2="66" stroke={CPJ.sunny} strokeWidth={4} strokeLinecap="round" />
    <circle cx="84" cy="68" r="5" fill={CPJ.sunny} />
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

const TrophySvg = ({ size = 86 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M28 24 H72 L66 56 C62 66, 38 66, 34 56 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinejoin="round" />
    <rect x="44" y="64" width="12" height="14" fill={CPJ.charcoal} />
    <rect x="32" y="76" width="36" height="10" rx="4" fill={SCRATCH_BLUE} stroke={CPJ.charcoal} strokeWidth={3} />
  </svg>
);

const StarSvg = ({ size = 76 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M50 10 L61 36 L89 39 L67 58 L74 86 L50 71 L26 86 L33 58 L11 39 L39 36 Z" fill={CPJ.sunnyBright} stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinejoin="round" />
  </svg>
);

const HeartSvg = ({ size = 72 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M50 84 C20 64, 14 44, 18 32 C22 18, 38 18, 50 30 C62 18, 78 18, 82 32 C86 44, 80 64, 50 84 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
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

const PuzzleSvg = ({ size = 76 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M22 26 H44 C44 18, 56 18, 56 26 H78 V48 C86 48, 86 60, 78 60 V80 H22 V60 C30 60, 30 48, 22 48 Z" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
  </svg>
);

const ScratchCatSvg = ({ size = 115, gradCap = false, waving = false }: { size?: number; gradCap?: boolean; waving?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 140 150" fill="none">
    <ellipse cx="70" cy="138" rx="34" ry="7" fill="rgba(30,30,44,0.14)" />
    <path d="M40 110 C20 106, 14 88, 25 79 C32 73, 38 81, 35 88 C33 93, 38 100, 46 100" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinecap="round" />
    <ellipse cx="56" cy="130" rx="11" ry="7" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="84" cy="130" rx="11" ry="7" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="70" cy="106" rx="25" ry="23" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="70" cy="108" rx="14" ry="14" fill={CPJ.white} />
    <path d="M46 96 C35 100, 35 113, 45 113" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
    <path d={waving ? 'M94 92 C112 82, 114 64, 105 60 C98 56, 92 68, 92 82' : 'M94 96 C105 100, 105 113, 95 113'} fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
    <path d="M36 62 L34 26 L60 45 Z" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
    <path d="M104 62 L106 26 L80 45 Z" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
    <ellipse cx="70" cy="66" rx="38" ry="29" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="70" cy="75" rx="25" ry="16" fill={CPJ.white} />
    <ellipse cx="56" cy="60" rx="7" ry="9" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <ellipse cx="84" cy="60" rx="7" ry="9" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <circle cx="58" cy="60" r="3.4" fill={CPJ.charcoal} />
    <circle cx="82" cy="60" r="3.4" fill={CPJ.charcoal} />
    <polygon points="66,68 74,68 70,73" fill={CPJ.charcoal} />
    <path d="M62 77 Q70 84 78 77" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
    {gradCap && (
      <g>
        <polygon points="70,8 106,22 70,36 34,22" fill={CPJ.charcoal} stroke={CPJ.white} strokeWidth={2} strokeLinejoin="round" />
        <rect x="52" y="28" width="36" height="12" rx="4" fill={CPJ.charcoal} />
        <line x1="100" y1="24" x2="104" y2="46" stroke={CPJ.sunny} strokeWidth={3.5} strokeLinecap="round" />
        <circle cx="104" cy="48" r="4.5" fill={CPJ.sunny} />
      </g>
    )}
  </svg>
);

const TicCatSvg = ({ size = 105, gradCap = false }: { size?: number; gradCap?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 130 140" fill="none">
    <ellipse cx="65" cy="128" rx="30" ry="6" fill="rgba(30,30,44,0.14)" />
    <ellipse cx="65" cy="96" rx="26" ry="24" fill="#38BDF8" stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="65" cy="98" rx="14" ry="13" fill={CPJ.white} />
    <path d="M36 52 L34 22 L56 38 Z" fill="#38BDF8" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinejoin="round" />
    <path d="M94 52 L96 22 L74 38 Z" fill="#38BDF8" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinejoin="round" />
    <circle cx="65" cy="60" r="31" fill="#38BDF8" stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="65" cy="68" rx="19" ry="13" fill={CPJ.white} />
    <circle cx="53" cy="54" r="5" fill={CPJ.charcoal} />
    <circle cx="77" cy="54" r="5" fill={CPJ.charcoal} />
    <path d="M58 70 Q65 76 72 70" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinecap="round" fill="none" />
    {gradCap && (
      <g>
        <polygon points="65,6 96,18 65,30 34,18" fill={CPJ.charcoal} stroke={CPJ.white} strokeWidth={2} strokeLinejoin="round" />
        <rect x="49" y="23" width="32" height="10" rx="3" fill={CPJ.charcoal} />
        <line x1="91" y1="20" x2="94" y2="40" stroke={CPJ.sunny} strokeWidth={3} strokeLinecap="round" />
      </g>
    )}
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
          Graduation Day &amp;
          <br />
          <Highlight color={CPJ.sunnyBright}>Final Showcase!</Highlight>
        </>
      }
      subtitle="Pameran Karya di Depan Orang Tua"
      previews={[
        {
          label: 'Demo',
          borderColor: CPJ.sky,
          visual: <MicSvg size={78} />,
        },
        {
          label: 'Wisuda',
          borderColor: CPJ.sunny,
          visual: <GradCapSvg size={82} />,
        },
        {
          label: 'Juara',
          borderColor: CPJ.teal,
          visual: <TrophySvg size={80} />,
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
            padding: 26,
          }}
        >
          <span style={{ padding: '10px 26px', borderRadius: 99, background: CPJ.sunny, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            Code Explorer Graduate!
          </span>

          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 22 }}>
            <div style={{ animation: live ? 'cpj52-hop 2.4s ease-in-out infinite' : undefined }}>
              <TicCatSvg size={180} gradCap />
            </div>
            <div style={{ animation: live ? 'cpj52-hop 2.2s ease-in-out infinite' : undefined }}>
              <ScratchCatSvg size={200} gradCap waving />
            </div>
          </div>
        </div>
      }
      mascot="wave"
    />
  );
};

// ============================================================================
// SLIDE 02 — Misi Spesial Hari Kelulusan
// ============================================================================
const Slide02Misi: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Apa Misi <Highlight color={CPJ.sunnyBright}>Graduation Day?</Highlight>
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
              1. Final Showcase
            </span>
            <MicSvg size={135} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Pamerkan Proyek Akhir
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
              2. Wisuda Cilik
            </span>
            <GradCapSvg size={140} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Rayakan Kelulusan
            </span>
          </div>
        </div>
      }
      descTitle="Misi Hari Ini:"
      bullets={[
        <>Pamerkan karya terbaik</>,
        <>Cerita di depan orang tua</>,
        <>Rayakan <InlineHighlight>hari kelulusan</InlineHighlight></>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 03 — Cek 3 Langkah Sebelum Naik Panggung
// ============================================================================
const Slide03CekSiapPanggung: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Cek <Highlight color={CPJ.sunnyBright}>3 Langkah</Highlight> Siap Panggung!
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: 'linear-gradient(180deg, #60A5FA 0%, #DCFCE7 100%)',
            border: `3px solid ${CPJ.charcoal}`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-around',
            padding: 32,
            textAlign: 'center',
          }}
        >
          <FlagSvg size={125} />
          <span style={{ padding: '12px 32px', borderRadius: 99, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
            Klik Bendera Hijau Saat Demo!
          </span>
          <ScratchCatSvg size={190} gradCap waving />
        </div>
      }
      descTitle="Sebelum Tampil:"
      bullets={[
        <>1. Buka file proyekmu</>,
        <>2. Klik <InlineHighlight color={CPJ.skyLight}>layar penuh</InlineHighlight></>,
        <>3. Tarik napas &amp; senyum</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 04 — Jurus Presentasi Bintang Panggung
// ============================================================================
const Slide04KartuPanduan: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Jurus <Highlight color={CPJ.sunnyBright}>Presentasi Bintang</Highlight> Panggung!
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: 'linear-gradient(180deg, #1E1B4B 0%, #312E81 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-around',
            alignItems: 'center',
            padding: 28,
          }}
        >
          <span style={{ padding: '10px 28px', borderRadius: 99, background: CPJ.sunny, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
            Panggung Bintang Kreator
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
            <ScratchCatSvg size={215} gradCap waving />
            <MicSvg size={120} />
          </div>

          <div style={{ display: 'flex', gap: 24 }}>
            <HeartSvg size={74} />
            <StarSvg size={74} />
          </div>
        </div>
      }
      descTitle="3 Jurus Bintang:"
      bullets={[
        <>1. Sapa dengan ramah</>,
        <>2. Demo karya <InlineHighlight color={CPJ.tealLight}>bendera hijau</InlineHighlight></>,
        <>3. Cerita bagian seru</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 05 — Kilas Balik Petualangan Coding Kita
// ============================================================================
const Slide05KilasBalik: Page = () => {
  useExtraStyles();

  const milestones = [
    { title: 'Logika', desc: 'Urutan & ScratchJr', bg: '#FEF2F2', border: CPJ.coral, icon: <PuzzleSvg size={78} /> },
    { title: 'Game', desc: 'Keyboard & Skor', bg: '#EFF6FF', border: CPJ.sky, icon: <GamepadSvg size={78} /> },
    { title: 'Karya', desc: 'Proyek Akhir', bg: '#ECFDF5', border: CPJ.teal, icon: <TrophySvg size={78} /> },
  ];

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Hebatnya <Highlight color={CPJ.sunnyBright}>52 Pertemuan</Highlight> Kalian!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 14 }}>
            {milestones.map((c, idx) => (
              <div key={c.title} style={{ flex: 1, height: '100%', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ flex: 1, height: '100%', borderRadius: 26, background: c.bg, border: `3px solid ${c.border}`, padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', textAlign: 'center' }}>
                  {c.icon}
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>{c.title}</span>
                  <span style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>{c.desc}</span>
                </div>
                {idx < 2 && <ArrowRightSvg size={28} />}
              </div>
            ))}
          </div>

          <div style={{ padding: '16px 28px', borderRadius: 24, background: '#FEF9C3', border: `3px solid ${CPJ.sunny}`, display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
            <TicCatSvg size={115} gradCap />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Lulus Code Explorer!
            </span>
            <ScratchCatSvg size={125} gradCap waving />
          </div>
        </div>
      }
      descTitle="Jejak Belajar:"
      bullets={[
        <>Belajar <InlineHighlight color={CPJ.coralLight}>logika &amp; urutan</InlineHighlight></>,
        <>Membuat <InlineHighlight color={CPJ.skyLight}>game &amp; animasi</InlineHighlight></>,
        <>Berkarya di Scratch 3.0</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Sikap Penonton yang Baik
// ============================================================================
const Slide06AyoTebak: Page = () => {
  useExtraStyles();
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Saat Teman <Highlight color={CPJ.pinkLight}>Presentasi</Highlight>, Kita Harus?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => {
              playGraduationSound('fanfare');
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

            <StarSvg size={115} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Dengarkan &amp; Tepuk Tangan
            </span>

            <div style={{ minHeight: 46, display: 'flex', alignItems: 'center', gap: 10 }}>
              {picked === 'A' ? (
                <>
                  <CheckSvg size={32} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#047857' }}>
                    Penonton Juara!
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
              playGraduationSound('boing');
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
              animation: picked === 'B' ? 'cpj52-shake 320ms ease' : undefined,
            }}
          >
            <span style={{ width: 64, height: 64, borderRadius: 20, background: CPJ.sky, color: CPJ.white, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              B
            </span>

            <CrossSvg size={110} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Mengobrol Sendiri
            </span>

            <div style={{ minHeight: 46, display: 'flex', alignItems: 'center', gap: 10 }}>
              {picked === 'B' ? (
                <>
                  <CrossSvg size={32} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#B91C1C' }}>
                    Simak teman dulu!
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
              <>Dengarkan dengan tertib</>,
              <>Beri <InlineHighlight color={CPJ.tealLight}>tepuk tangan</InlineHighlight></>,
            ]
          : picked === 'B'
            ? [
                <>Jangan mengobrol sendiri</>,
                <>Dengarkan teman tampil</>,
              ]
            : [
                <>Pilih kartu A atau B</>,
                <>Pilih sikap penonton juara</>,
              ]
      }
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Aturan Panggung Final Showcase (BOLEH vs JANGAN)
// ============================================================================
const Slide07AturanPanggung: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Panggung Pameran <Highlight color={CPJ.tealLight}>Hangat &amp; Seru!</Highlight>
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
              Suara jelas &amp; tepuk tangan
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

            <CrossSvg size={120} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#B91C1C' }}>
              Berlari di depan layar
            </span>
          </div>
        </div>
      }
      descTitle="Aturan Panggung:"
      bullets={[
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> suara jelas &amp; senyum</>,
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> beri tepuk tangan</>,
        <><InlineHighlight color="#FECACA">JANGAN</InlineHighlight> tutup wajah malu</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 08 — Waktunya Pameran: Final Showcase
// ============================================================================
const Slide08WaktunyaPameran: Page = () => {
  useExtraStyles();
  const [claps, setClaps] = useState(0);

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Ayo Tunjukkan <Highlight color={CPJ.sunnyBright}>Karya Terbaikmu!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: 'linear-gradient(180deg, #1E1B4B 0%, #312E81 66%, #4338CA 100%)',
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ padding: '10px 30px', borderRadius: 99, background: CPJ.sunny, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
            FINAL SHOWCASE CODE EXPLORER
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
            <ScratchCatSvg size={185} gradCap waving />
            <div style={{ padding: '22px 30px', borderRadius: 24, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              <TrophySvg size={80} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
                Tepuk Tangan: {claps}x
              </span>
            </div>
            <TicCatSvg size={165} gradCap />
          </div>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => {
              playGraduationSound('clap');
              setClaps((c) => c + 1);
            }}
            style={{
              padding: '14px 36px',
              borderRadius: 20,
              background: CPJ.sunny,
              border: `3px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            Beri Tepuk Tangan Meriah!
          </button>
        </div>
      }
      descTitle="Giliranmu Tampil:"
      bullets={[
        <>1. Maju dengan <InlineHighlight>senyum ceria</InlineHighlight></>,
        <>2. Demo di layar penuh</>,
        <>3. Ucapkan terima kasih</>,
      ]}
      mascot="jump"
    />
  );
};

// ============================================================================
// SLIDE 09 — Momen Kebanggaan Keluarga
// ============================================================================
const Slide09MomenKeluarga: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Terima Kasih <Highlight color={CPJ.pinkLight}>Ayah, Bunda &amp; Sahabat!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            padding: 24,
            borderRadius: 28,
            background: CPJ.sunny,
            border: `4px solid ${CPJ.charcoal}`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ width: '100%', flex: 1, borderRadius: 20, border: `3px solid ${CPJ.charcoal}`, background: 'linear-gradient(180deg, #DBEAFE 0%, #FCE7F3 100%)', display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: 20 }}>
            <TicCatSvg size={185} gradCap />
            <HeartSvg size={115} />
            <ScratchCatSvg size={200} gradCap waving />
          </div>

          <span style={{ paddingTop: 16, fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Code Explorer Class • CODEPOLITAN Junior
          </span>
        </div>
      }
      descTitle="Foto Bersama:"
      bullets={[
        <>Terima kasih Ayah Bunda</>,
        <>Pegang <InlineHighlight>sertifikat kelulusan</InlineHighlight></>,
        <>Senyum lebar difoto!</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 10 — Wisuda Besar: Selamat Lulus Code Explorer!
// ============================================================================
const Slide10Wisuda: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Selamat! Kamu Resmi Lulus <Highlight color={CPJ.sunnyBright}>Code Explorer!</Highlight>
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
            padding: 28,
            textAlign: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            <div style={{ animation: live ? 'cpj52-hop 2s ease-in-out infinite' : undefined }}>
              <TicCatSvg size={175} gradCap />
            </div>

            <div style={{ animation: live ? 'cpj52-float 2.6s ease-in-out infinite' : undefined }}>
              <svg width={215} height={215} viewBox="0 0 210 210">
                <path d="M55 48 C26 48, 22 92, 55 98" fill="none" stroke={CPJ.charcoal} strokeWidth={8} strokeLinecap="round" />
                <path d="M155 48 C184 48, 188 92, 155 98" fill="none" stroke={CPJ.charcoal} strokeWidth={8} strokeLinecap="round" />
                <path d="M52 38 L158 38 L144 124 C138 144, 72 144, 66 124 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} strokeLinejoin="round" />
                <rect x="92" y="138" width="26" height="32" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={4.5} />
                <rect x="64" y="168" width="82" height="24" rx="8" fill={SCRATCH_BLUE} stroke={CPJ.charcoal} strokeWidth={4.5} />
                <polygon points="105,58 113,75 132,78 118,91 122,110 105,101 88,110 92,91 78,78 97,75" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} />
              </svg>
            </div>

            <div style={{ animation: live ? 'cpj52-hop 2s ease-in-out infinite' : undefined }}>
              <ScratchCatSvg size={195} gradCap waving />
            </div>
          </div>

          <div
            style={{
              padding: '16px 36px',
              borderRadius: 99,
              background: CPJ.sunny,
              border: `3px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 30,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Sertifikat &amp; Medali Kelulusan CODEPOLITAN Junior
          </div>
        </div>
      }
      descTitle="Selamat Lulus!"
      bullets={[
        <>Tuntaskan 52 pertemuan</>,
        <>Teruslah berkarya <InlineHighlight color={CPJ.skyLight}>coding</InlineHighlight></>,
        <>Sampai jumpa lagi!</>,
      ]}
      mascot="jump"
      mascotAlt="Biko melompat gembira merayakan kelulusan"
    />
  );
};

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 52 — Graduation Day & Final Showcase! 🎓🏆🎉
Hari kelulusan spesial Level 1 Code Explorer! Anak-anak akan memamerkan Proyek Akhir di depan Orang Tua dan teman-teman!`,

  `Dua misi besar Graduation Day hari ini:
1. Memamerkan Proyek Akhir di depan Ayah, Bunda, & teman-teman.
2. Merayakan kelulusan Coder Cilik hebat Level 1 Code Explorer!`,

  `Cek 3 Langkah Sebelum Naik Panggung:
1. Buka File Proyek Akhirmu di Scratch 3.0.
2. Klik tombol Layar Penuh di sudut kanan atas Panggung.
3. Tarik napas dalam, tersenyum, dan siap bercerita!`,

  `Kartu Panduan Presentasi Bintang Panggung:
- Sapa Ramah: "Halo Ayah, Bunda, & teman-teman! Namaku ..."
- Demo Karya: Klik Bendera Hijau & tunjukkan cara mainnya!
- Cerita Seru: Sebutkan Judul Karya & bagian paling seru!`,

  `Kilas Balik Hebatnya Perjalanan Belajar Code Explorer (Pertemuan 1–52):
1. Logika & Urutan (ScratchJr)
2. Game & Animasi (Kontrol keyboard, sensor, skor)
3. Karya Impian (Ide, storyboard, & proyek akhir sendiri)!`,

  `Permainan Cepat! Bagaimana sikap penonton yang baik?
Saat teman presentasi di depan — Pilihan A (Dengarkan & Tepuk Tangan) atau Pilihan B (Mengobrol Sendiri)?`,

  `Aturan Panggung Final Showcase:
BOLEH bicara dengan suara jelas sambil tersenyum & beri tepuk tangan hangat untuk teman.
JANGAN menutup wajah karena malu atau berlari-lari di depan layar saat teman sedang demo!`,

  `Waktunya Final Showcase — Giliranmu Bersinar di Panggung!
Panggil anak-anak satu per satu untuk tampil percaya diri memamerkan karya di Layar Penuh sambil kita beri tepuk tangan meriah!`,

  `Momen Kebanggaan — Terima Kasih Ayah, Bunda & Sahabat! 💖📸
Terima kasih kepada orang tua yang mendampingi dari pertemuan 1 sampai lulus. Waktunya foto bersama memegang Sertifikat Kelulusan!`,

  `Selamat! Kamu Resmi Lulus Code Explorer Hebat! 🎓🏆🎉
Teruslah berkarya, berimajinasi, dan menciptakan hal ajaib dengan Coding bersama CODEPOLITAN Junior!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 52 — Graduation Day & Final Showcase!',
  createdAt: '2026-11-16T16:48:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03CekSiapPanggung,
  Slide04KartuPanduan,
  Slide05KilasBalik,
  Slide06AyoTebak,
  Slide07AturanPanggung,
  Slide08WaktunyaPameran,
  Slide09MomenKeluarga,
  Slide10Wisuda,
] satisfies Page[];
