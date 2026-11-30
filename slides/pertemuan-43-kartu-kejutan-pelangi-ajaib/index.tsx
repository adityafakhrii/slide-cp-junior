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
// Scoped Stage Keyframes (animations only; fonts & .cpj-card-btn in CleanSlideKit)
// ============================================================================
const EXTRA_STYLE_ID = 'osd-styles-p43-extra';
const EXTRA_CSS = `
@keyframes cpj43-rainbow {
  0% { filter: hue-rotate(0deg); }
  100% { filter: hue-rotate(360deg); }
}
@keyframes cpj43-hop {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-10px) scale(1.03); }
}
@keyframes cpj43-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-7px); }
}
@keyframes cpj43-shake {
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

/** Playful magic chime or gentle buzzer via Web Audio API */
function playMagicSound(kind: 'magic' | 'boing' | 'reset') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    if (kind === 'magic') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.06);
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.12);
      osc.frequency.exponentialRampToValueAtTime(1046.5, ctx.currentTime + 0.24);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.32);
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
      osc.frequency.setValueAtTime(784, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(523.25, ctx.currentTime + 0.16);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    }
    setTimeout(() => {
      void ctx.close();
    }, 380);
  } catch {
    // Ignore audio blocks
  }
}

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const SCRATCH_BLUE = '#4D97FF';
const SCRATCH_LOOKS = '#9966FF';
const SCRATCH_EVENT = '#FFBF00';

// Keep unused imports referenced cleanly if needed by type checks
void CleanCanvas;
void SlideHeading;
void WhiteBox;
void BulletList;
void BikoCorner;
void abs;

// ============================================================================
// Clean Inline SVG Visuals (Pure SVG, Zero Unicode Emojis)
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

const PaintbrushSvg = ({ size = 80 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M16 74 C12 84, 24 88, 34 80 C40 75, 42 66, 34 62 C26 58, 19 66, 16 74 Z" fill={SCRATCH_LOOKS} stroke={CPJ.charcoal} strokeWidth={3.5} />
    <path d="M35 61 L76 20 C80 16, 86 22, 82 26 L41 67 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
    <circle cx="26" cy="30" r="10" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <circle cx="48" cy="20" r="8" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <circle cx="78" cy="56" r="9" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.8} />
  </svg>
);

const BalloonSvg = ({ size = 110, color = '#EC4899' }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 110 120" fill="none">
    <path d="M55 86 Q48 100 58 114" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" fill="none" />
    <polygon points="55,78 48,88 62,88" fill={color} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
    <ellipse cx="55" cy="44" rx="30" ry="36" fill={color} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="43" cy="30" rx="7" ry="12" transform="rotate(-20 43 30)" fill={CPJ.white} fillOpacity={0.55} />
  </svg>
);

const StarSvg = ({ size = 110, color = CPJ.sunnyBright }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 110 110" fill="none">
    <path
      d="M55 10 L67 38 L98 41 L74 62 L81 92 L55 76 L29 92 L36 62 L12 41 L43 38 Z"
      fill={color}
      stroke={CPJ.charcoal}
      strokeWidth={3.8}
      strokeLinejoin="round"
    />
    <circle cx="46" cy="50" r="3.2" fill={CPJ.charcoal} />
    <circle cx="64" cy="50" r="3.2" fill={CPJ.charcoal} />
    <path d="M48 61 Q55 67 62 61" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinecap="round" fill="none" />
  </svg>
);

const ScratchCatSvg = ({
  size = 115,
  furColor = '#FF8C1A',
  waving = false,
  effect = 'none',
}: {
  size?: number;
  furColor?: string;
  waving?: boolean;
  effect?: 'none' | 'whirl' | 'fisheye' | 'pixelate';
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 140 140"
    fill="none"
    style={{
      transform:
        effect === 'whirl'
          ? 'skewX(-12deg) rotate(-14deg)'
          : effect === 'fisheye'
            ? 'scale(1.18, 0.94)'
            : undefined,
      transition: 'transform 220ms ease',
    }}
  >
    <ellipse cx="70" cy="128" rx="34" ry="7" fill="rgba(30,30,44,0.14)" />
    <path d="M40 100 C20 96, 14 78, 25 69 C32 63, 38 71, 35 78 C33 83, 38 90, 46 90" fill={furColor} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinecap="round" />
    <ellipse cx="56" cy="120" rx="11" ry="7" fill={furColor} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="84" cy="120" rx="11" ry="7" fill={furColor} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="70" cy="96" rx={effect === 'fisheye' ? 32 : 25} ry="23" fill={furColor} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="70" cy="98" rx="14" ry="14" fill={CPJ.white} />
    <path d="M46 86 C35 90, 35 103, 45 103" fill={furColor} stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
    <path d={waving ? 'M94 82 C112 72, 114 54, 105 50 C98 46, 92 58, 92 72' : 'M94 86 C105 90, 105 103, 95 103'} fill={furColor} stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
    <path d="M36 52 L34 16 L60 35 Z" fill={furColor} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
    <path d="M104 52 L106 16 L80 35 Z" fill={furColor} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
    <ellipse cx="70" cy="56" rx={effect === 'fisheye' ? 46 : 38} ry={effect === 'fisheye' ? 34 : 29} fill={furColor} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="70" cy="65" rx="25" ry="16" fill={CPJ.white} />
    <ellipse cx="56" cy="50" rx={effect === 'fisheye' ? 11 : 7} ry={effect === 'fisheye' ? 13 : 9} fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <ellipse cx="84" cy="50" rx={effect === 'fisheye' ? 11 : 7} ry={effect === 'fisheye' ? 13 : 9} fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <circle cx="58" cy="50" r="3.6" fill={CPJ.charcoal} />
    <circle cx="82" cy="50" r="3.6" fill={CPJ.charcoal} />
    <polygon points="66,58 74,58 70,63" fill={CPJ.charcoal} />
    <path d="M62 67 Q70 74 78 67" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
    {effect === 'pixelate' && (
      <g opacity={0.45} stroke={CPJ.white} strokeWidth={2.5}>
        <line x1="25" y1="36" x2="115" y2="36" />
        <line x1="25" y1="54" x2="115" y2="54" />
        <line x1="25" y1="72" x2="115" y2="72" />
        <line x1="25" y1="90" x2="115" y2="90" />
        <line x1="46" y1="20" x2="46" y2="122" />
        <line x1="64" y1="20" x2="64" y2="122" />
        <line x1="82" y1="20" x2="82" y2="122" />
        <line x1="100" y1="20" x2="100" y2="122" />
      </g>
    )}
  </svg>
);

const Scratch3HatBlock = ({ scale = 1, kind = 'sprite' }: { scale?: number; kind?: 'sprite' | 'flag' }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(8 * scale),
      height: Math.round(50 * scale),
      padding: `0 ${Math.round(18 * scale)}px`,
      borderRadius: `${Math.round(28 * scale)}px ${Math.round(28 * scale)}px ${Math.round(10 * scale)}px ${Math.round(10 * scale)}px`,
      background: SCRATCH_EVENT,
      border: `2.5px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(18 * scale),
      fontWeight: 700,
      color: CPJ.charcoal,
      whiteSpace: 'nowrap',
    }}
  >
    {kind === 'sprite' ? (
      <span>when this sprite clicked</span>
    ) : (
      <>
        <span>when</span>
        <FlagSvg size={Math.round(22 * scale)} />
        <span>clicked</span>
      </>
    )}
  </div>
);

const Scratch3LooksBlock = ({ scale = 1, children }: { scale?: number; children: ReactNode }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(8 * scale),
      height: Math.round(46 * scale),
      padding: `0 ${Math.round(18 * scale)}px`,
      borderRadius: Math.round(12 * scale),
      background: SCRATCH_LOOKS,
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

const Scratch3BlueBlock = ({ scale = 1, children }: { scale?: number; children: ReactNode }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(8 * scale),
      height: Math.round(46 * scale),
      padding: `0 ${Math.round(18 * scale)}px`,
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

const RainbowPill = ({ children }: { children: string }) => (
  <span style={{ padding: '2px 11px', borderRadius: 99, background: '#774DCB', border: `2px solid ${CPJ.white}`, color: CPJ.white }}>
    {children}
  </span>
);

const NumPill = ({ val }: { val: number | string }) => (
  <span style={{ padding: '2px 11px', borderRadius: 99, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, color: CPJ.charcoal }}>
    {val}
  </span>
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
          Kartu Kejutan
          <br />
          <Highlight color={CPJ.sunnyBright}>Pelangi Ajaib!</Highlight>
        </>
      }
      subtitle="Sulap Warna & Ukuran di Scratch 3.0"
      previews={[
        {
          label: 'Warna',
          borderColor: CPJ.lavender,
          visual: <PaintbrushSvg size={82} />,
        },
        {
          label: 'Ukuran',
          borderColor: CPJ.sunny,
          visual: <ScratchCatSvg size={88} furColor="#38BDF8" waving />,
        },
        {
          label: 'Kejutan',
          borderColor: CPJ.teal,
          visual: <StarSvg size={82} />,
        },
      ]}
      heroVisual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: 'linear-gradient(135deg, #FEF9C3 0%, #FCE7F3 48%, #DBEAFE 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-around',
            padding: 28,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', width: '100%' }}>
            <div style={{ animation: live ? 'cpj43-float 2.6s ease-in-out infinite' : undefined }}>
              <BalloonSvg size={115} color="#EC4899" />
            </div>
            <div style={{ animation: live ? 'cpj43-float 3s ease-in-out infinite' : undefined }}>
              <StarSvg size={110} />
            </div>
          </div>

          <div
            style={{
              animation: live ? 'cpj43-rainbow 4.5s linear infinite, cpj43-hop 2.4s ease-in-out infinite' : undefined,
            }}
          >
            <ScratchCatSvg size={240} furColor="#A78BFA" waving />
          </div>

          <Scratch3LooksBlock scale={1.12}>
            <span>change</span>
            <RainbowPill>color</RainbowPill>
            <span>effect by</span>
            <NumPill val={25} />
          </Scratch3LooksBlock>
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
          Apa <Highlight color={CPJ.skyLight}>Misi Sulap</Highlight> Hari Ini?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          <div
            style={{
              borderRadius: 28,
              background: '#F5F3FF',
              border: `3px solid ${CPJ.lavenderLight}`,
              boxShadow: CPJ.softShadow,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '8px 24px', borderRadius: 99, background: SCRATCH_LOOKS, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              1. Blok Ungu
            </span>
            <PaintbrushSvg size={150} />
            <Scratch3LooksBlock scale={0.95}>
              <span>change</span>
              <RainbowPill>color</RainbowPill>
              <span>effect</span>
            </Scratch3LooksBlock>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Sulap Warna &amp; Ukuran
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
            <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.sunny, color: CPJ.charcoal, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              2. Kartu Pelangi
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <BalloonSvg size={95} color="#38BDF8" />
              <ScratchCatSvg size={150} furColor="#38BDF8" waving />
              <StarSvg size={92} />
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Kartu Kejutan Interaktif
            </span>
          </div>
        </div>
      }
      descTitle="Misi Hari Ini:"
      bullets={[
        <>Kenali <InlineHighlight color={CPJ.lavenderLight}>blok ungu</InlineHighlight> warna</>,
        <>Ubah <InlineHighlight color={CPJ.sunnyBright}>ukuran</InlineHighlight> karakter</>,
        <>Buat kartu pelangi</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 03 — Blok Ungu #1: Sulap Warna Pelangi
// ============================================================================
const Slide03SulapWarna: Page = () => {
  useExtraStyles();
  const RAINBOW_CAT_COLORS = ['#FF8C1A', '#60A5FA', '#A78BFA', '#10B981', '#EC4899'];
  const [colorIdx, setColorIdx] = useState(1);

  const cycleColor = () => {
    playMagicSound('magic');
    setColorIdx((i) => (i + 1) % RAINBOW_CAT_COLORS.length);
  };

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Blok Ungu <Highlight color={CPJ.lavenderLight}>Sulap Warna!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
          <button
            type="button"
            className="cpj-card-btn"
            onClick={cycleColor}
            style={{
              width: '100%',
              flex: 1,
              borderRadius: 28,
              background: 'linear-gradient(135deg, #F5F3FF 0%, #EFF6FF 100%)',
              border: `3px solid ${CPJ.lavender}`,
              boxShadow: CPJ.softShadow,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 44,
            }}
          >
            <ScratchCatSvg size={280} furColor={RAINBOW_CAT_COLORS[colorIdx]} waving />
            <PaintbrushSvg size={135} />
          </button>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={cycleColor}
            style={{ background: 'transparent', border: 'none', padding: 0 }}
          >
            <Scratch3LooksBlock scale={1.38}>
              <span>change</span>
              <RainbowPill>color</RainbowPill>
              <span>effect by</span>
              <NumPill val={25} />
            </Scratch3LooksBlock>
          </button>
        </div>
      }
      descTitle="Sulap Warna Pelangi"
      bullets={[
        <>Pakai <InlineHighlight color={CPJ.lavenderLight}>color effect</InlineHighlight></>,
        <>Klik untuk ganti warna</>,
        <>Warna berubah <InlineHighlight>pelangi</InlineHighlight></>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 04 — Blok Ungu #2: Ubah Ukuran (change size by)
// ============================================================================
const Slide04UbahUkuran: Page = () => {
  useExtraStyles();
  const [catScale, setCatScale] = useState<'normal' | 'big' | 'small'>('normal');

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Blok Ungu <Highlight color={CPJ.tealLight}>Ubah Ukuran!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
          <div
            style={{
              flex: 1,
              borderRadius: 28,
              background: 'linear-gradient(135deg, #ECFDF5 0%, #EFF6FF 100%)',
              border: `3px solid ${CPJ.tealLight}`,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-around',
              padding: '28px 36px',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
              <span style={{ padding: '6px 20px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
                +10 Membesar
              </span>
              <ScratchCatSvg size={catScale === 'big' ? 290 : 240} furColor="#FF8C1A" waving />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
              <span style={{ padding: '6px 20px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
                -10 Mengecil
              </span>
              <ScratchCatSvg size={catScale === 'small' ? 105 : 135} furColor="#FF8C1A" />
            </div>
          </div>

          <div style={{ display: 'flex', gap: 24 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => {
                playMagicSound('magic');
                setCatScale('big');
              }}
              style={{
                flex: 1,
                padding: '18px 20px',
                borderRadius: 22,
                background: catScale === 'big' ? '#ECFDF5' : CPJ.white,
                border: `3px solid ${CPJ.teal}`,
                boxShadow: CPJ.softShadow,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <Scratch3LooksBlock scale={0.95}>
                <span>change size by</span>
                <NumPill val={10} />
              </Scratch3LooksBlock>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, color: '#047857' }}>
                Klik Jadi Besar
              </span>
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => {
                playMagicSound('reset');
                setCatScale('small');
              }}
              style={{
                flex: 1,
                padding: '18px 20px',
                borderRadius: 22,
                background: catScale === 'small' ? '#FEF2F2' : CPJ.white,
                border: `3px solid ${CPJ.coral}`,
                boxShadow: CPJ.softShadow,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <Scratch3LooksBlock scale={0.95}>
                <span>change size by</span>
                <NumPill val={-10} />
              </Scratch3LooksBlock>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, color: '#B91C1C' }}>
                Klik Jadi Kecil
              </span>
            </button>
          </div>
        </div>
      }
      descTitle="Besar dan Kecil"
      bullets={[
        <>Angka <InlineHighlight color={CPJ.tealLight}>10</InlineHighlight> jadi besar</>,
        <>Angka <InlineHighlight color={CPJ.coralLight}>-10</InlineHighlight> jadi kecil</>,
        <>Klik tombol untuk tes</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 05 — Efek Grafis Lucu (whirl, fisheye, pixelate)
// ============================================================================
const Slide05EfekGrafis: Page = () => {
  useExtraStyles();
  const [activeEffect, setActiveEffect] = useState<'whirl' | 'fisheye' | 'pixelate'>('whirl');

  const cards = [
    { key: 'whirl' as const, title: 'whirl', bg: '#EFF6FF', border: CPJ.sky, desc: 'Berputar pusaran' },
    { key: 'fisheye' as const, title: 'fisheye', bg: '#ECFDF5', border: CPJ.teal, desc: 'Gembung balon' },
    { key: 'pixelate' as const, title: 'pixelate', bg: '#FEF2F2', border: CPJ.coral, desc: 'Kotak retro' },
  ];

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Coba <Highlight color={CPJ.lavenderLight}>Efek Grafis</Highlight> Lucu!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', gap: 24 }}>
          {cards.map((card) => {
            const active = activeEffect === card.key;
            return (
              <button
                key={card.key}
                type="button"
                className="cpj-card-btn"
                onClick={() => {
                  playMagicSound('magic');
                  setActiveEffect(card.key);
                }}
                style={{
                  flex: 1,
                  borderRadius: 28,
                  background: card.bg,
                  border: `4px solid ${active ? CPJ.charcoal : card.border}`,
                  boxShadow: active ? `0 0 0 4px ${CPJ.charcoal}` : CPJ.softShadow,
                  padding: '28px 18px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  textAlign: 'center',
                }}
              >
                <span style={{ padding: '8px 24px', borderRadius: 99, background: SCRATCH_LOOKS, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
                  {card.title}
                </span>
                <ScratchCatSvg size={220} effect={card.key} furColor="#FF8C1A" />
                <span style={{ padding: '10px 18px', borderRadius: 16, background: CPJ.white, border: `2px solid ${card.border}`, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
                  {card.desc}
                </span>
              </button>
            );
          })}
        </div>
      }
      descTitle="Efek Grafis Unik"
      bullets={[
        <><InlineHighlight color={CPJ.skyLight}>whirl</InlineHighlight> berputar pusaran</>,
        <><InlineHighlight color={CPJ.tealLight}>fisheye</InlineHighlight> menggembung lucu</>,
        <><InlineHighlight color={CPJ.coralLight}>pixelate</InlineHighlight> kotak retro</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Pilih Blok Sulap Warna!
// ============================================================================
const Slide06AyoTebak: Page = () => {
  useExtraStyles();
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Mana Blok <Highlight color={CPJ.pinkLight}>Sulap Warna</Highlight> Pelangi?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => {
              playMagicSound('magic');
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

            <PaintbrushSvg size={120} />

            <Scratch3LooksBlock scale={1.0}>
              <span>change</span>
              <RainbowPill>color</RainbowPill>
              <span>effect by</span>
              <NumPill val={25} />
            </Scratch3LooksBlock>

            <div style={{ minHeight: 46, display: 'flex', alignItems: 'center', gap: 10 }}>
              {picked === 'A' ? (
                <>
                  <CheckSvg size={32} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#047857' }}>
                    Benar!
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
              playMagicSound('boing');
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
              animation: picked === 'B' ? 'cpj43-shake 320ms ease' : undefined,
            }}
          >
            <span style={{ width: 64, height: 64, borderRadius: 20, background: CPJ.sky, color: CPJ.white, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              B
            </span>

            <ScratchCatSvg size={135} furColor="#FF8C1A" />

            <Scratch3BlueBlock scale={1.15}>
              <span>move (10) steps</span>
            </Scratch3BlueBlock>

            <div style={{ minHeight: 46, display: 'flex', alignItems: 'center', gap: 10 }}>
              {picked === 'B' ? (
                <>
                  <CrossSvg size={32} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#B91C1C' }}>
                    Untuk berjalan!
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
              <>Blok ungu <InlineHighlight color={CPJ.tealLight}>color effect</InlineHighlight></>,
              <>Menyulap warna pelangi</>,
            ]
          : picked === 'B'
            ? [
                <>move hanya berjalan</>,
                <>Cari <InlineHighlight color={CPJ.lavenderLight}>blok ungu</InlineHighlight></>,
              ]
            : [
                <>Pilih kartu A atau B</>,
                <>Cari blok sulap warna</>,
              ]
      }
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Resep Kartu Kejutan Interaktif
// ============================================================================
const Slide07ResepKartu: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Sulap Saat <Highlight color={CPJ.sunnyBright}>Karakter Diklik!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          <div
            style={{
              borderRadius: 28,
              background: '#FEF9C3',
              border: `3px solid ${CPJ.sunnyLight}`,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              gap: 18,
            }}
          >
            <span style={{ padding: '6px 18px', borderRadius: 99, background: CPJ.sunny, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
              1. Saat Diklik
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}>
              <Scratch3HatBlock kind="sprite" scale={1.08} />
              <Scratch3LooksBlock scale={1.08}>
                <span>change</span>
                <RainbowPill>color</RainbowPill>
                <span>effect by</span>
                <NumPill val={25} />
              </Scratch3LooksBlock>
              <Scratch3LooksBlock scale={1.08}>
                <span>change size by</span>
                <NumPill val={10} />
              </Scratch3LooksBlock>
            </div>
          </div>

          <div
            style={{
              borderRadius: 28,
              background: '#ECFDF5',
              border: `3px solid ${CPJ.tealLight}`,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              gap: 18,
            }}
          >
            <span style={{ padding: '6px 18px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
              2. Reset Rapi
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}>
              <Scratch3HatBlock kind="flag" scale={1.08} />
              <Scratch3LooksBlock scale={1.08}>
                <span>clear graphic effects</span>
              </Scratch3LooksBlock>
              <Scratch3LooksBlock scale={1.08}>
                <span>set size to</span>
                <NumPill val="100" />
                <span>%</span>
              </Scratch3LooksBlock>
            </div>
          </div>
        </div>
      }
      descTitle="Resep Kartu Kejutan"
      bullets={[
        <>Mulai <InlineHighlight>when sprite clicked</InlineHighlight></>,
        <>Ubah warna &amp; ukuran</>,
        <>Reset pakai <InlineHighlight color={CPJ.tealLight}>bendera hijau</InlineHighlight></>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Pesulap Coder (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsSulap: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Rahasia Kartu <Highlight color={CPJ.tealLight}>Keren &amp; Rapi!</Highlight>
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

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
              <BalloonSvg size={95} color="#EC4899" />
              <ScratchCatSvg size={160} furColor="#A78BFA" waving />
              <StarSvg size={95} />
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#047857' }}>
              Reset dengan clear graphic effects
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

            <ScratchCatSvg size={235} furColor="#FF8C1A" />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#B91C1C' }}>
              Membesar terus hingga penuh
            </span>
          </div>
        </div>
      }
      descTitle="Tips Pesulap:"
      bullets={[
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> reset bendera hijau</>,
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> tambah balon</>,
        <><InlineHighlight color="#FECACA">JANGAN</InlineHighlight> terlalu besar</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 09 — Misi Praktik: Buat Kartu Kejutan Pelangi Ajaib!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  useExtraStyles();
  const HUES = [0, 65, 130, 195, 260, 310];
  const [catState, setCatState] = useState({ hueIdx: 0, scale: 1 });
  const [balloonState, setBalloonState] = useState({ hueIdx: 1, scale: 1 });
  const [starState, setStarState] = useState({ hueIdx: 2, scale: 1 });

  const clickSprite = (which: 'cat' | 'balloon' | 'star') => {
    playMagicSound('magic');
    if (which === 'cat') {
      setCatState((s) => ({ hueIdx: (s.hueIdx + 1) % HUES.length, scale: Math.min(1.38, s.scale + 0.1) }));
    } else if (which === 'balloon') {
      setBalloonState((s) => ({ hueIdx: (s.hueIdx + 1) % HUES.length, scale: Math.min(1.38, s.scale + 0.1) }));
    } else {
      setStarState((s) => ({ hueIdx: (s.hueIdx + 1) % HUES.length, scale: Math.min(1.38, s.scale + 0.1) }));
    }
  };

  const resetAll = () => {
    playMagicSound('reset');
    setCatState({ hueIdx: 0, scale: 1 });
    setBalloonState({ hueIdx: 0, scale: 1 });
    setStarState({ hueIdx: 0, scale: 1 });
  };

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight>Kartu Pelangi Ajaib!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div
            style={{
              flex: 1,
              borderRadius: 28,
              border: `3px solid ${CPJ.skyLight}`,
              background: 'linear-gradient(135deg, #FEF9C3 0%, #FCE7F3 48%, #DBEAFE 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-around',
              padding: 24,
            }}
          >
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => clickSprite('balloon')}
              aria-label="Klik balon pelangi"
              style={{
                background: 'transparent',
                border: 'none',
                filter: `hue-rotate(${HUES[balloonState.hueIdx]}deg)`,
                transform: `scale(${balloonState.scale})`,
                transition: 'transform 180ms ease, filter 180ms ease',
              }}
            >
              <BalloonSvg size={155} color="#EC4899" />
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => clickSprite('cat')}
              aria-label="Klik kucing Scratch pelangi"
              style={{
                background: 'transparent',
                border: 'none',
                filter: `hue-rotate(${HUES[catState.hueIdx]}deg)`,
                transform: `scale(${catState.scale})`,
                transition: 'transform 180ms ease, filter 180ms ease',
              }}
            >
              <ScratchCatSvg size={215} waving />
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => clickSprite('star')}
              aria-label="Klik bintang pelangi"
              style={{
                background: 'transparent',
                border: 'none',
                filter: `hue-rotate(${HUES[starState.hueIdx]}deg)`,
                transform: `scale(${starState.scale})`,
                transition: 'transform 180ms ease, filter 180ms ease',
              }}
            >
              <StarSvg size={150} />
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <Scratch3LooksBlock scale={0.95}>
              <span>when clicked: color +25 &amp; size +10</span>
            </Scratch3LooksBlock>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={resetAll}
              style={{
                padding: '14px 28px',
                borderRadius: 20,
                background: CPJ.teal,
                color: CPJ.white,
                border: `3px solid ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <FlagSvg size={24} />
              <span>Reset Normal</span>
            </button>
          </div>
        </div>
      }
      descTitle="3 Langkah Mudah:"
      bullets={[
        <>1. Pasang <InlineHighlight color={CPJ.skyLight}>latar &amp; sprite</InlineHighlight></>,
        <>2. Rangkai <InlineHighlight>blok sulap</InlineHighlight></>,
        <>3. Klik lalu <InlineHighlight color={CPJ.tealLight}>reset</InlineHighlight></>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 43
// ============================================================================
const Slide10Lencana: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight color={CPJ.sunnyBright}>Pesulap Visual!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: 'linear-gradient(135deg, #FEF9C3 0%, #EDE9FE 52%, #DCFCE7 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-around',
            padding: 32,
            textAlign: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
            <div style={{ animation: live ? 'cpj43-float 2.6s ease-in-out infinite' : undefined }}>
              <svg width={240} height={240} viewBox="0 0 210 210">
                <path d="M72 128 L52 195 L82 180 L96 198 L106 135 Z" fill={SCRATCH_LOOKS} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <path d="M138 128 L158 195 L128 180 L114 198 L104 135 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <circle cx="105" cy="96" r="72" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
                <circle cx="105" cy="96" r="56" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={3.2} />
                <path d="M62 114 A43 43 0 0 1 148 114" fill="none" stroke={CPJ.coral} strokeWidth={8} strokeLinecap="round" />
                <path d="M70 114 A35 35 0 0 1 140 114" fill="none" stroke={CPJ.sky} strokeWidth={8} strokeLinecap="round" />
                <path d="M78 114 A27 27 0 0 1 132 114" fill="none" stroke={CPJ.teal} strokeWidth={8} strokeLinecap="round" />
                <polygon points="105,60 110,72 123,74 114,83 116,96 105,90 94,96 96,83 87,74 100,72" fill={SCRATCH_LOOKS} stroke={CPJ.white} strokeWidth={2.5} />
              </svg>
            </div>

            <div style={{ animation: live ? 'cpj43-rainbow 5s linear infinite, cpj43-hop 2s ease-in-out infinite' : undefined }}>
              <ScratchCatSvg size={220} furColor="#A78BFA" waving />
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
            Lencana Master Sulap Warna &amp; Efek Grafis
          </div>
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>Jago <InlineHighlight color={CPJ.lavenderLight}>color effect</InlineHighlight></>,
        <>Jago <InlineHighlight color={CPJ.tealLight}>change size</InlineHighlight></>,
        <>Siap belajar lagi!</>,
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
  `Selamat datang di Pertemuan 43 — Kartu Kejutan Pelangi Ajaib! 🌈🪄
Hari ini anak-anak belajar menyulap warna, ukuran, dan efek grafis lucu pada Sprite di Scratch 3.0 saat diklik!`,

  `Dua misi sulap hari ini:
1. Mengenal blok ungu Looks untuk mengubah warna & ukuran karakter.
2. Membuat Kartu Kejutan Pelangi interaktif yang merespons klik!`,

  `Blok Ungu Baru #1 — Sulap Warna:
change [color] effect by (25)! Setiap kali blok ini dijalankan, warna karakter berubah seperti pelangi.`,

  `Blok Ungu Baru #2 — Ubah Ukuran:
- change size by (10) -> Karakter jadi MEMBESAR!
- change size by (-10) -> Karakter jadi MENGECIL!`,

  `Coba Efek Grafis Unik Lainnya di menu dropdown blok efek:
- whirl -> Berputar pusaran lucu
- fisheye -> Menggembung seperti balon
- pixelate -> Jadi kotak-kotak retro!`,

  `Permainan Cepat! Ayo tebak bersama:
Blok mana yang membuat Kucing berubah warna menjadi pelangi — Pilihan A (change [color] effect by (25)) atau Pilihan B (move (10) steps)?`,

  `Resep Kartu Kejutan Interaktif:
1. Pemicu: when this sprite clicked
2. Kejutan: change [color] effect by (25) + change size by (10)
3. Kembali Normal: when Bendera clicked -> clear graphic effects & set size to (100)%!`,

  `Tips Pesulap Coder:
BOLEH pasang clear graphic effects di bawah Bendera Hijau & tambah Sprite Balon/Bintang.
JANGAN tekan change size by (50) terus-terusan sampai layar penuh, atau lupa memasang when this sprite clicked!`,

  `Misi Praktik Kartu Kejutan Pelangi Ajaib!
Ajak anak-anak mengklik Balon, Kucing Scratch, dan Bintang di panggung slide untuk melihat sulap pelangi & ukuran, lalu klik Reset Normal untuk merapikan kembali!`,

  `Hore! Kamu Pesulap Visual Scratch 3.0 Hebat! 🎉🏅
Selamat meraih Lencana Master Sulap Warna & Efek Grafis di Pertemuan 43!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 43 — Kartu Kejutan Pelangi Ajaib!',
  createdAt: '2026-11-16T15:58:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03SulapWarna,
  Slide04UbahUkuran,
  Slide05EfekGrafis,
  Slide06AyoTebak,
  Slide07ResepKartu,
  Slide08TipsSulap,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
