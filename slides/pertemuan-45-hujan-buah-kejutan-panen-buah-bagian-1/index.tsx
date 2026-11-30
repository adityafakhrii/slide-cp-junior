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
const EXTRA_STYLE_ID = 'osd-styles-p45-extra';
const EXTRA_CSS = `
@keyframes cpj45-fall {
  0% { transform: translateY(-16px); opacity: 0.3; }
  15% { opacity: 1; }
  85% { opacity: 1; }
  100% { transform: translateY(210px); opacity: 0.25; }
}
@keyframes cpj45-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}
@keyframes cpj45-hop {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-10px) scale(1.03); }
}
@keyframes cpj45-shake {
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

/** Playful fruit drop & pop chime via Web Audio API */
function playFruitSound(kind: 'pop' | 'boing' | 'win') {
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
      osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.22);
      gain.gain.setValueAtTime(0.22, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.27);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(640, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(920, ctx.currentTime + 0.14);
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
const SCRATCH_EVENT = '#FFBF00';
const SCRATCH_CTRL = '#FFAB19';
const SCRATCH_OP = '#59C059';

void CleanCanvas;
void SlideHeading;
void WhiteBox;
void BulletList;
void BikoCorner;
void abs;

// ============================================================================
// Clean Inline SVG & Scratch 3.0 Visuals
// ============================================================================
const FlagSvg = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <line x1="6" y1="4" x2="6" y2="24" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinecap="round" />
    <path d="M7 5 C13 3, 17 8, 23 6 L23 16 C17 18, 13 13, 7 15 Z" fill="#10B981" stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinejoin="round" />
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

const ArrowVerticalSvg = ({ size = 48, direction = 'down' }: { size?: number; direction?: 'up' | 'down' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" style={{ transform: direction === 'up' ? 'rotate(180deg)' : undefined }}>
    <path d="M24 8 V38 M13 28 L24 39 L35 28" stroke={CPJ.charcoal} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const RedAppleSvg = ({ size = 86 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M50 22 C50 12, 58 8, 63 11" stroke="#78350F" strokeWidth={5} strokeLinecap="round" />
    <path d="M52 20 C64 12, 76 18, 70 28 C64 34, 54 28, 52 20 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
    <path
      d="M50 32 C30 22, 16 38, 18 58 C20 80, 34 90, 44 86 C48 84, 52 84, 56 86 C66 90, 80 80, 82 58 C84 38, 70 22, 50 32 Z"
      fill={CPJ.coral}
      stroke={CPJ.charcoal}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <ellipse cx="34" cy="46" rx="6" ry="11" transform="rotate(-18 34 46)" fill={CPJ.white} fillOpacity={0.45} />
    <circle cx="42" cy="56" r="3.4" fill={CPJ.charcoal} />
    <circle cx="58" cy="56" r="3.4" fill={CPJ.charcoal} />
    <path d="M44 65 Q50 71 56 65" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinecap="round" fill="none" />
  </svg>
);

const YellowBananaSvg = ({ size = 86 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path
      d="M24 68 C42 82, 74 74, 82 34 C84 25, 76 20, 70 24 C66 48, 44 58, 22 52 C15 50, 16 62, 24 68 Z"
      fill={CPJ.sunny}
      stroke={CPJ.charcoal}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <rect x="74" y="18" width="9" height="8" rx="3" fill="#78350F" stroke={CPJ.charcoal} strokeWidth={2.5} />
  </svg>
);

const HarvestBasketSvg = ({ width = 165 }: { width?: number }) => (
  <svg width={width} height={Math.round(width * 0.52)} viewBox="0 0 180 94" fill="none">
    <path d="M22 30 L158 30 L142 84 C140 88, 40 88, 38 84 Z" fill="#D97706" stroke={CPJ.charcoal} strokeWidth={4.5} strokeLinejoin="round" />
    <rect x="14" y="20" width="152" height="18" rx="9" fill="#F59E0B" stroke={CPJ.charcoal} strokeWidth={4} />
    <line x1="48" y1="38" x2="54" y2="82" stroke={CPJ.charcoal} strokeWidth={3} opacity={0.4} />
    <line x1="90" y1="38" x2="90" y2="82" stroke={CPJ.charcoal} strokeWidth={3} opacity={0.4} />
    <line x1="132" y1="38" x2="126" y2="82" stroke={CPJ.charcoal} strokeWidth={3} opacity={0.4} />
  </svg>
);

const SurpriseDiceSvg = ({ size = 72 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <rect x="10" y="10" width="60" height="60" rx="14" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4} />
    <circle cx="26" cy="26" r="5" fill={CPJ.coral} />
    <circle cx="54" cy="26" r="5" fill={CPJ.coral} />
    <circle cx="40" cy="40" r="6" fill={SCRATCH_BLUE} />
    <circle cx="26" cy="54" r="5" fill={CPJ.coral} />
    <circle cx="54" cy="54" r="5" fill={CPJ.coral} />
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

const Scratch3HatFlagBlock = ({ scale = 1 }: { scale?: number }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(8 * scale),
      height: Math.round(48 * scale),
      padding: `0 ${Math.round(18 * scale)}px`,
      borderRadius: `${Math.round(28 * scale)}px ${Math.round(28 * scale)}px ${Math.round(10 * scale)}px ${Math.round(10 * scale)}px`,
      background: SCRATCH_EVENT,
      border: `2.5px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(18 * scale),
      fontWeight: 700,
      color: CPJ.charcoal,
    }}
  >
    <span>when</span>
    <FlagSvg size={Math.round(22 * scale)} />
    <span>clicked</span>
  </div>
);

const Scratch3MotionBlock = ({ scale = 1, children }: { scale?: number; children: ReactNode }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(8 * scale),
      height: Math.round(46 * scale),
      padding: `0 ${Math.round(16 * scale)}px`,
      borderRadius: Math.round(12 * scale),
      background: SCRATCH_BLUE,
      border: `2.5px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(18 * scale),
      fontWeight: 700,
      color: CPJ.white,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </div>
);

const WhiteOval = ({ val }: { val: string | number }) => (
  <span style={{ padding: '2px 10px', borderRadius: 99, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, color: CPJ.charcoal }}>
    {val}
  </span>
);

const BlueDrop = ({ label }: { label: string }) => (
  <span style={{ padding: '2px 11px', borderRadius: 99, background: '#3373CC', border: `2px solid ${CPJ.white}`, color: CPJ.white }}>
    {label}
  </span>
);

const Scratch3OpLessThanBlock = ({ leftLabel = 'y position', rightVal = '-170', scale = 1 }: { leftLabel?: string; rightVal?: string; scale?: number }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(7 * scale),
      height: Math.round(42 * scale),
      padding: `0 ${Math.round(18 * scale)}px`,
      background: SCRATCH_OP,
      color: CPJ.white,
      clipPath: 'polygon(13px 0%, calc(100% - 13px) 0%, 100% 50%, calc(100% - 13px) 100%, 13px 100%, 0% 50%)',
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(17 * scale),
      fontWeight: 700,
      whiteSpace: 'nowrap',
    }}
  >
    <span style={{ padding: '2px 9px', borderRadius: 99, background: SCRATCH_BLUE, border: `1.5px solid ${CPJ.white}` }}>{leftLabel}</span>
    <span>&lt;</span>
    <span style={{ padding: '2px 9px', borderRadius: 99, background: CPJ.white, color: CPJ.charcoal, border: `1.5px solid ${CPJ.charcoal}` }}>{rightVal}</span>
  </div>
);

const Scratch3IfThenCBlock = ({ condition, scale = 1, children }: { condition: ReactNode; scale?: number; children?: ReactNode }) => {
  const s = scale;
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: Math.round(10 * s), minHeight: Math.round(50 * s), padding: `${Math.round(6 * s)}px ${Math.round(16 * s)}px`, borderRadius: `${Math.round(14 * s)}px ${Math.round(14 * s)}px ${Math.round(14 * s)}px 4px`, background: SCRATCH_CTRL, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: Math.round(19 * s), fontWeight: 700, color: CPJ.charcoal }}>
        <span>if</span>
        {condition}
        <span>then</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'stretch' }}>
        <div style={{ width: Math.round(24 * s), background: SCRATCH_CTRL, borderLeft: `2.5px solid ${CPJ.charcoal}`, borderRight: `2px solid ${CPJ.charcoal}` }} />
        <div style={{ padding: `${Math.round(6 * s)}px 0 ${Math.round(6 * s)}px ${Math.round(8 * s)}px`, display: 'flex', flexDirection: 'column', gap: Math.round(5 * s) }}>{children}</div>
      </div>
      <div style={{ width: Math.round(165 * s), height: Math.round(24 * s), borderRadius: `4px ${Math.round(12 * s)}px ${Math.round(12 * s)}px ${Math.round(12 * s)}px`, background: SCRATCH_CTRL, border: `2.5px solid ${CPJ.charcoal}` }} />
    </div>
  );
};

const Scratch3ForeverCBlock = ({ children, scale = 1 }: { children: ReactNode; scale?: number }) => {
  const s = scale;
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: Math.round(8 * s), height: Math.round(46 * s), padding: `0 ${Math.round(22 * s)}px`, borderRadius: `${Math.round(14 * s)}px ${Math.round(14 * s)}px ${Math.round(14 * s)}px 4px`, background: SCRATCH_CTRL, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: Math.round(19 * s), fontWeight: 700, color: CPJ.charcoal }}>
        <span>forever</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'stretch' }}>
        <div style={{ width: Math.round(24 * s), background: SCRATCH_CTRL, borderLeft: `2.5px solid ${CPJ.charcoal}`, borderRight: `2px solid ${CPJ.charcoal}` }} />
        <div style={{ padding: `${Math.round(8 * s)}px 0 ${Math.round(8 * s)}px ${Math.round(8 * s)}px`, display: 'flex', flexDirection: 'column', gap: Math.round(6 * s) }}>{children}</div>
      </div>
      <div style={{ width: Math.round(215 * s), height: Math.round(26 * s), borderRadius: `4px ${Math.round(14 * s)}px ${Math.round(14 * s)}px ${Math.round(14 * s)}px`, background: SCRATCH_CTRL, border: `2.5px solid ${CPJ.charcoal}` }} />
    </div>
  );
};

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
          Hujan Buah
          <br />
          <Highlight color={CPJ.sunnyBright}>Kejutan!</Highlight>
        </>
      }
      subtitle="Panen Buah 1: Buah Jatuh dari Atas"
      previews={[
        {
          label: 'Acak',
          borderColor: CPJ.sky,
          visual: <SurpriseDiceSvg size={80} />,
        },
        {
          label: 'Apel',
          borderColor: CPJ.coral,
          visual: <RedAppleSvg size={82} />,
        },
        {
          label: 'Keranjang',
          borderColor: CPJ.sunny,
          visual: <HarvestBasketSvg width={128} />,
        },
      ]}
      heroVisual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: 'linear-gradient(180deg, #BAE6FD 0%, #DCFCE7 68%, #86EFAC 100%)',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 28,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-around', width: '100%' }}>
            <div style={{ animation: live ? 'cpj45-fall 2.6s linear infinite' : undefined }}>
              <RedAppleSvg size={105} />
            </div>
            <div style={{ animation: live ? 'cpj45-fall 3.1s linear infinite' : undefined }}>
              <YellowBananaSvg size={105} />
            </div>
            <div style={{ animation: live ? 'cpj45-float 2.4s ease-in-out infinite' : undefined }}>
              <RedAppleSvg size={95} />
            </div>
          </div>

          <HarvestBasketSvg width={250} />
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
          Apa <Highlight color={CPJ.skyLight}>Misi Panen Buah</Highlight> Hari Ini?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          <div
            style={{
              borderRadius: 28,
              background: '#FEF2F2',
              border: `3px solid ${CPJ.coralLight}`,
              boxShadow: CPJ.softShadow,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              1. Posisi Acak
            </span>
            <SurpriseDiceSvg size={120} />
            <Scratch3MotionBlock scale={0.95}>
              <span>go to</span>
              <BlueDrop label="random position" />
            </Scratch3MotionBlock>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Muncul di Tempat Acak
            </span>
          </div>

          <div
            style={{
              borderRadius: 28,
              background: '#ECFDF5',
              border: `3px solid ${CPJ.tealLight}`,
              boxShadow: CPJ.softShadow,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              2. Jatuh Terus
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <RedAppleSvg size={115} />
              <ArrowVerticalSvg size={54} direction="down" />
              <YellowBananaSvg size={110} />
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Meluncur dari Atas Layar
            </span>
          </div>
        </div>
      }
      descTitle="Misi Hari Ini:"
      bullets={[
        <>Kenali <InlineHighlight color={CPJ.skyLight}>random position</InlineHighlight></>,
        <>Taruh buah di atas layar</>,
        <>Buat buah <InlineHighlight color={CPJ.tealLight}>jatuh terus</InlineHighlight></>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 03 — Blok Biru #1: Posisi Acak
// ============================================================================
const Slide03BlokAcak: Page = () => {
  useExtraStyles();
  const SPOTS = [
    { left: 22, top: 24 },
    { left: 74, top: 28 },
    { left: 46, top: 68 },
    { left: 78, top: 72 },
    { left: 26, top: 64 },
  ];
  const [spotIdx, setSpotIdx] = useState(0);

  const jumpRandom = () => {
    playFruitSound('pop');
    setSpotIdx((i) => (i + 1) % SPOTS.length);
  };

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Blok Biru <Highlight color={CPJ.skyLight}>Posisi Acak!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', gap: 22 }}>
          <button
            type="button"
            className="cpj-card-btn"
            onClick={jumpRandom}
            aria-label="Klik panggung untuk lompat acak"
            style={{
              width: '100%',
              flex: 1,
              borderRadius: 28,
              border: `3px solid ${CPJ.sky}`,
              background: 'linear-gradient(180deg, #E0F2FE 0%, #DCFCE7 100%)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: `${SPOTS[spotIdx].left}%`,
                top: `${SPOTS[spotIdx].top}%`,
                transform: 'translate(-50%, -50%)',
                transition: 'left 200ms ease, top 200ms ease',
              }}
            >
              <RedAppleSvg size={130} />
            </div>
            <div style={{ position: 'absolute', right: 24, bottom: 20 }}>
              <SurpriseDiceSvg size={76} />
            </div>
          </button>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={jumpRandom}
            style={{ background: 'transparent', border: 'none', padding: 0 }}
          >
            <Scratch3MotionBlock scale={1.36}>
              <span>go to</span>
              <BlueDrop label="random position" />
            </Scratch3MotionBlock>
          </button>
        </div>
      }
      descTitle="Posisi Acak"
      bullets={[
        <>Pakai <InlineHighlight color={CPJ.skyLight}>random position</InlineHighlight></>,
        <>Muncul seperti lempar dadu</>,
        <>Klik apel untuk mencoba</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 04 — Jurus Langit Atas (set y to 180)
// ============================================================================
const Slide04PosisiAtas: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Taruh Buah di <Highlight color={CPJ.sunnyBright}>Langit Atas!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div
            style={{
              flex: 1,
              borderRadius: 28,
              border: `3px solid ${CPJ.sky}`,
              background: 'linear-gradient(180deg, #BAE6FD 0%, #E0F2FE 65%, #DCFCE7 100%)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'absolute', left: 0, right: 0, top: 94, height: 6, background: CPJ.coral }} />
            <div style={{ position: 'absolute', left: 26, top: 22, padding: '8px 22px', borderRadius: 99, background: CPJ.sunny, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
              Garis Langit Atas: y = 180
            </div>

            <div style={{ position: 'absolute', left: 160, top: 44 }}><RedAppleSvg size={115} /></div>
            <div style={{ position: 'absolute', left: 455, top: 44 }}><RedAppleSvg size={115} /></div>
            <div style={{ position: 'absolute', left: 745, top: 44 }}><YellowBananaSvg size={115} /></div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
            <Scratch3MotionBlock scale={1.12}>
              <span>go to</span>
              <BlueDrop label="random position" />
            </Scratch3MotionBlock>
            <Scratch3MotionBlock scale={1.12}>
              <span>set y to</span>
              <WhiteOval val={180} />
            </Scratch3MotionBlock>
          </div>
        </div>
      }
      descTitle="Garis Atas y = 180"
      bullets={[
        <>Sambung <InlineHighlight color={CPJ.skyLight}>set y to 180</InlineHighlight></>,
        <>Buah rapi di garis atas</>,
        <>Posisi kiri kanan acak</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 05 — Jurus Gravitasi: Meluncur Jatuh
// ============================================================================
const Slide05GerakJatuh: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Bikin Buah <Highlight color={CPJ.sunnyBright}>Meluncur Jatuh!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 28 }}>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
            <div
              style={{
                flex: 1,
                borderRadius: 26,
                background: '#FEF2F2',
                border: `3px solid ${CPJ.coral}`,
                padding: 28,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
              }}
            >
              <span style={{ padding: '6px 20px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                1. Turun Pelan
              </span>
              <Scratch3MotionBlock scale={1.15}>
                <span>change y by</span>
                <WhiteOval val={-5} />
              </Scratch3MotionBlock>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700 }}>
                Pakai angka minus -5
              </span>
            </div>

            <div
              style={{
                flex: 1,
                borderRadius: 26,
                background: '#ECFDF5',
                border: `3px solid ${CPJ.teal}`,
                padding: 28,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
              }}
            >
              <span style={{ padding: '6px 20px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                2. Sampai Lantai
              </span>
              <Scratch3OpLessThanBlock leftLabel="y position" rightVal="-170" scale={1.08} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700 }}>
                Ulang lagi dari atas
              </span>
            </div>
          </div>

          <div
            style={{
              borderRadius: 28,
              border: `3px solid ${CPJ.charcoal}`,
              background: 'linear-gradient(180deg, #BAE6FD 0%, #DCFCE7 100%)',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'center',
              paddingTop: 64,
            }}
          >
            <span style={{ position: 'absolute', left: 20, top: 18, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: '#0369A1' }}>
              y = 180
            </span>
            <span style={{ position: 'absolute', left: 20, bottom: 18, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: '#B91C1C' }}>
              y &lt; -170 (Kembali atas!)
            </span>
            <div style={{ animation: live ? 'cpj45-fall 2.2s linear infinite' : undefined }}>
              <RedAppleSvg size={115} />
            </div>
          </div>
        </div>
      }
      descTitle="Aturan Jatuh"
      bullets={[
        <>Pakai <InlineHighlight color={CPJ.coralLight}>change y by -5</InlineHighlight></>,
        <>Jika di bawah, ulang atas</>,
        <>Taruh dalam forever</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Pilih Blok Posisi Acak!
// ============================================================================
const Slide06AyoTebak: Page = () => {
  useExtraStyles();
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Mana Blok <Highlight color={CPJ.pinkLight}>Tempat Kejutan (Acak)?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => {
              playFruitSound('win');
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

            <SurpriseDiceSvg size={115} />

            <Scratch3MotionBlock scale={1.12}>
              <span>go to</span>
              <BlueDrop label="random position" />
            </Scratch3MotionBlock>

            <div style={{ minHeight: 46, display: 'flex', alignItems: 'center', gap: 10 }}>
              {picked === 'A' ? (
                <>
                  <CheckSvg size={32} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#047857' }}>
                    Benar! Posisi acak!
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
              playFruitSound('boing');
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
              animation: picked === 'B' ? 'cpj45-shake 320ms ease' : undefined,
            }}
          >
            <span style={{ width: 64, height: 64, borderRadius: 20, background: CPJ.sky, color: CPJ.white, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              B
            </span>

            <RedAppleSvg size={115} />

            <Scratch3MotionBlock scale={1.12}>
              <span>turn</span>
              <WhiteOval val={15} />
              <span>degrees</span>
            </Scratch3MotionBlock>

            <div style={{ minHeight: 46, display: 'flex', alignItems: 'center', gap: 10 }}>
              {picked === 'B' ? (
                <>
                  <CrossSvg size={32} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#B91C1C' }}>
                    Hanya berputar!
                  </span>
                </>
              ) : (
                <span style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>Klik untuk cek</span>
              )}
            </div>
          </button>
        </div>
      }
      descTitle={picked === 'A' ? 'Mantap!' : picked === 'B' ? 'Coba Lagi Ya!' : 'Ayo Tebak!'}
      bullets={
        picked === 'A'
          ? [
              <>Blok <InlineHighlight color={CPJ.skyLight}>random position</InlineHighlight></>,
              <>Buah lompat tempat acak</>,
            ]
          : picked === 'B'
            ? [
                <>turn hanya memutar apel</>,
                <>Cari kata <InlineHighlight color={CPJ.skyLight}>random</InlineHighlight></>,
              ]
            : [
                <>Pilih kartu A atau B</>,
                <>Cari blok lompat acak</>,
              ]
      }
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Resep Hujan Buah
// ============================================================================
const Slide07ResepHujanBuah: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Susun <Highlight color={CPJ.sunnyBright}>Kode Buah Jatuh!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: '#EFF6FF',
            border: `3px solid ${CPJ.skyLight}`,
            padding: 36,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 5 }}>
            <Scratch3HatFlagBlock scale={1.12} />
            <Scratch3MotionBlock scale={1.1}>
              <span>go to</span>
              <BlueDrop label="random position" />
            </Scratch3MotionBlock>
            <Scratch3MotionBlock scale={1.1}>
              <span>set y to</span>
              <WhiteOval val={180} />
            </Scratch3MotionBlock>
            <Scratch3ForeverCBlock scale={1.08}>
              <Scratch3MotionBlock scale={1.08}>
                <span>change y by</span>
                <WhiteOval val={-5} />
              </Scratch3MotionBlock>
              <Scratch3IfThenCBlock scale={1.04} condition={<Scratch3OpLessThanBlock leftLabel="y position" rightVal="-170" scale={1.04} />}>
                <Scratch3MotionBlock scale={1.04}>
                  <span>go to</span>
                  <BlueDrop label="random position" />
                </Scratch3MotionBlock>
                <Scratch3MotionBlock scale={1.04}>
                  <span>set y to</span>
                  <WhiteOval val={180} />
                </Scratch3MotionBlock>
              </Scratch3IfThenCBlock>
            </Scratch3ForeverCBlock>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
            <RedAppleSvg size={145} />
            <YellowBananaSvg size={135} />
          </div>
        </div>
      }
      descTitle="Susunan Apel:"
      bullets={[
        <>1. Mulai di <InlineHighlight color={CPJ.skyLight}>y = 180</InlineHighlight></>,
        <>2. Turun terus <InlineHighlight>-5</InlineHighlight></>,
        <>3. Ulang dari atas</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Hujan Buah (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsHujanBuah: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Rahasia Hujan Buah <Highlight color={CPJ.tealLight}>Lancar &amp; Seru!</Highlight>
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

            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <RedAppleSvg size={125} />
              <ArrowVerticalSvg size={64} direction="down" />
            </div>

            <Scratch3MotionBlock scale={1.08}>
              <span>change y by</span>
              <WhiteOval val={-5} />
            </Scratch3MotionBlock>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#047857' }}>
              Minus (-5) jatuh ke bawah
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

            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <RedAppleSvg size={125} />
              <ArrowVerticalSvg size={64} direction="up" />
            </div>

            <Scratch3MotionBlock scale={1.08}>
              <span>change y by</span>
              <WhiteOval val={5} />
            </Scratch3MotionBlock>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#B91C1C' }}>
              Positif (+5) terbang naik
            </span>
          </div>
        </div>
      }
      descTitle="Tips Catch Game:"
      bullets={[
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> angka minus -5</>,
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> pasang set y 180</>,
        <><InlineHighlight color="#FECACA">JANGAN</InlineHighlight> angka positif +5</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 09 — Misi Praktik: Simulasi Hujan Buah Kejutan
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();
  const [running, setRunning] = useState(true);
  const [fruits, setFruits] = useState([
    { id: 'apple-1', kind: 'apple' as const, x: 24, y: 12 },
    { id: 'banana-1', kind: 'banana' as const, x: 56, y: 48 },
    { id: 'apple-2', kind: 'apple' as const, x: 78, y: 28 },
  ]);

  useEffect(() => {
    if (!live || !running) return;
    const t = setInterval(() => {
      setFruits((prev) =>
        prev.map((f) => {
          const ny = f.y + 4.5;
          if (ny > 86) {
            return { ...f, x: Math.round(16 + Math.random() * 68), y: 8 };
          }
          return { ...f, y: ny };
        }),
      );
    }, 120);
    return () => clearInterval(t);
  }, [live, running]);

  const respawnFruits = () => {
    playFruitSound('pop');
    setFruits([
      { id: 'apple-1', kind: 'apple', x: Math.round(16 + Math.random() * 24), y: 10 },
      { id: 'banana-1', kind: 'banana', x: Math.round(42 + Math.random() * 20), y: 10 },
      { id: 'apple-2', kind: 'apple', x: Math.round(64 + Math.random() * 20), y: 10 },
    ]);
  };

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight>Hujan Buah Kejutan!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '0.88fr 1.12fr', gap: 20 }}>
            <div style={{ borderRadius: 24, background: '#F8FAFC', border: `3px solid ${CPJ.skyLight}`, padding: 18, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 4 }}>
              <Scratch3HatFlagBlock scale={0.82} />
              <Scratch3MotionBlock scale={0.8}>
                <span>go to</span>
                <BlueDrop label="random position" />
              </Scratch3MotionBlock>
              <Scratch3MotionBlock scale={0.8}>
                <span>set y to</span>
                <WhiteOval val={180} />
              </Scratch3MotionBlock>
              <Scratch3ForeverCBlock scale={0.78}>
                <Scratch3MotionBlock scale={0.78}>
                  <span>change y by</span>
                  <WhiteOval val={-5} />
                </Scratch3MotionBlock>
                <Scratch3IfThenCBlock scale={0.76} condition={<Scratch3OpLessThanBlock leftLabel="y position" rightVal="-170" scale={0.76} />}>
                  <Scratch3MotionBlock scale={0.76}>
                    <span>go to</span>
                    <BlueDrop label="random position" />
                  </Scratch3MotionBlock>
                  <Scratch3MotionBlock scale={0.76}>
                    <span>set y to</span>
                    <WhiteOval val={180} />
                  </Scratch3MotionBlock>
                </Scratch3IfThenCBlock>
              </Scratch3ForeverCBlock>
            </div>

            <div
              style={{
                borderRadius: 24,
                border: `3px solid ${CPJ.charcoal}`,
                background: 'linear-gradient(180deg, #BAE6FD 0%, #DCFCE7 74%, #86EFAC 100%)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{ position: 'absolute', left: 0, right: 0, top: '12%', height: 4, background: CPJ.coral, opacity: 0.75 }} />
              <div style={{ position: 'absolute', left: 16, top: 12, padding: '4px 14px', borderRadius: 99, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 17, fontWeight: 700 }}>
                Garis y = 180
              </div>

              {fruits.map((f) => (
                <div
                  key={f.id}
                  style={{
                    position: 'absolute',
                    left: `${f.x}%`,
                    top: `${f.y}%`,
                    transform: 'translate(-50%, -50%)',
                    transition: 'top 110ms linear',
                  }}
                >
                  {f.kind === 'apple' ? <RedAppleSvg size={78} /> : <YellowBananaSvg size={78} />}
                </div>
              ))}

              <div style={{ position: 'absolute', right: 24, bottom: 12 }}>
                <HarvestBasketSvg width={155} />
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 18 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={respawnFruits}
              style={{
                padding: '12px 28px',
                borderRadius: 18,
                background: CPJ.sunny,
                color: CPJ.charcoal,
                border: `3px solid ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              Acak Posisi Atas!
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => {
                playFruitSound('pop');
                setRunning((r) => !r);
              }}
              style={{
                padding: '12px 28px',
                borderRadius: 18,
                background: running ? '#FEF2F2' : CPJ.teal,
                color: running ? CPJ.charcoal : CPJ.white,
                border: `3px solid ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <FlagSvg size={22} />
              <span>{running ? 'Jeda' : 'Mulai'}</span>
            </button>
          </div>
        </div>
      }
      descTitle="3 Langkah Mudah:"
      bullets={[
        <>1. Pilih latar &amp; apel</>,
        <>2. Rangkai <InlineHighlight color={CPJ.skyLight}>random &amp; y 180</InlineHighlight></>,
        <>3. Klik bendera hijau!</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 45
// ============================================================================
const Slide10Lencana: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu Jagoan <Highlight color={CPJ.sunnyBright}>Posisi Acak!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: 'linear-gradient(135deg, #FEF9C3 0%, #DCFCE7 52%, #DBEAFE 100%)',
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
              <path d="M72 128 L52 195 L82 180 L96 198 L106 135 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <path d="M138 128 L158 195 L128 180 L114 198 L104 135 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="105" cy="96" r="72" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
              <circle cx="105" cy="96" r="56" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={3.2} />
              <path d="M105 64 C90 56, 79 68, 81 84 C82 100, 93 110, 105 107 C117 110, 128 100, 129 84 C131 68, 120 56, 105 64 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.5} />
              <path d="M106 58 C113 50, 122 54, 118 61 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.5} />
              <rect x="92" y="106" width="26" height="26" rx="6" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} />
              <circle cx="105" cy="119" r="3.5" fill={SCRATCH_BLUE} />
            </svg>

            <div style={{ animation: live ? 'cpj45-hop 2s ease-in-out infinite' : undefined }}>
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
            Lencana Master Hujan Buah Kejutan
          </div>
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>Jago <InlineHighlight color={CPJ.skyLight}>random position</InlineHighlight></>,
        <>Jago buat objek jatuh</>,
        <>Siap ke bagian 2!</>,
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
  `Selamat datang di Pertemuan 45 — Hujan Buah Kejutan (Panen Buah Bagian 1)! 🍎🍌
Hari ini anak-anak memulai proyek Catch Game dengan memprogram buah yang jatuh dari posisi acak di atas layar!`,

  `Dua misi panen buah hari ini:
1. Mengenal blok biru "go to [random position]".
2. Membuat buah jatuh terus-menerus dari atas layar!`,

  `Blok Biru Baru #1 — go to [random position]:
Seperti melempar dadu kejutan, blok ini membuat Apel atau Pisang muncul di titik acak panggung!`,

  `Jurus Posisi Atas — set y to (180):
Sambungkan tepat di bawah go to [random position] agar buah selalu muncul rapi di garis paling atas langit (y = 180)!`,

  `Jurus Gravitasi — Meluncur Jatuh:
- Pakai change y by (-5) di dalam forever supaya buah turun perlahan!
- Jika y position < -170 (sudah menyentuh lantai bawah), ulang kembali ke random position di atas!`,

  `Permainan Cepat! Ayo tebak bersama:
Blok mana yang membuat buah muncul di tempat kejutan (acak) — Pilihan A (go to [random position]) atau Pilihan B (turn 15 degrees)?`,

  `Resep Lengkap Hujan Buah:
1. Mulai di Atas: when Bendera clicked -> go to [random position] -> set y to (180)
2. Jatuh Terus: forever -> change y by (-5)
3. Ulang dari Atas: if <(y position) < (-170)> then -> go to [random position] + set y to (180)!`,

  `Tips Pembuat Catch Game:
BOLEH pakai tanda Minus (-5) untuk turun & set y to (180) setelah random position.
JANGAN pakai angka positif (+5) (buah malah terbang naik!), atau lupa set y to (180)!`,

  `Misi Praktik Hujan Buah Kejutan!
Jalankan simulasi panggung Scratch 3.0 dan amati buah Apel & Pisang jatuh dari titik acak garis y = 180 lalu berulang kembali dari atas!`,

  `Hore! Kamu Jagoan Posisi Acak! 🎉🏅
Selamat meraih Lencana Master Hujan Buah Kejutan di Pertemuan 45!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 45 — Hujan Buah Kejutan (Panen Buah Bagian 1)!',
  createdAt: '2026-11-16T16:10:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03BlokAcak,
  Slide04PosisiAtas,
  Slide05GerakJatuh,
  Slide06AyoTebak,
  Slide07ResepHujanBuah,
  Slide08TipsHujanBuah,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
