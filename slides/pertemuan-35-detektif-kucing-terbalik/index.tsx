import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import type { Page, SlideMeta } from '@open-slide/core';
import { useIsActivePage } from '@open-slide/core';
import {
  CoverSlide,
  StandardSlide,
  Highlight,
  InlineHighlight,
  CLEAN_DESIGN,
  CLEAN_TRANSITION,
  CPJ,
} from '../../components/CleanSlideKit';

// ============================================================================
// Scoped Keyframes (animations only; .cpj-card-btn comes from CleanSlideKit)
// ============================================================================
const SLIDE_ID = 'pertemuan-35-detektif-kucing-terbalik';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj35-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-9px); }
}
@keyframes cpj35-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-2deg); }
  75% { transform: translateX(7px) rotate(2deg); }
}
`;

if (typeof document !== 'undefined') {
  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = STYLE_ID;
    document.head.appendChild(style);
  }
  if (style.textContent !== SCOPED_CSS) style.textContent = SCOPED_CSS;
}

/** Playful detective discovery chime */
function playDetectiveChime(solved = true) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notesSeq = solved ? [523.25, 659.25, 783.99] : [330, 293.66];
    notesSeq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + i * 0.08;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.2, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.22);
    });
    setTimeout(() => {
      void ctx.close();
    }, 550);
  } catch {
    // Ignore audio blocks
  }
}

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const SCRATCH_BLUE = '#4D97FF';
const SCRATCH_EVENT = '#FFBF00';
const SCRATCH_CTRL = '#FFAB19';

const row: CSSProperties = { display: 'flex', alignItems: 'center' };
const centerCol: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
};

// ============================================================================
// Clean Inline SVG Helpers
// ============================================================================
const GreenFlagSvg = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M5 3V21" stroke={CPJ.teal} strokeWidth={2.8} strokeLinecap="round" />
    <path d="M5 4C9 2.5 13 6 19 4V13C13 15 9 11.5 5 13V4Z" fill={CPJ.teal} stroke="#047857" strokeWidth={1.6} strokeLinejoin="round" />
  </svg>
);

const RedStopSvg = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <polygon points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8" fill={CPJ.coral} stroke="#B91C1C" strokeWidth={1.8} strokeLinejoin="round" />
  </svg>
);

const ArrowLeftRightSvg = ({ size = 48 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 24" fill="none">
    <path d="M4 12H32M10 6L4 12L10 18M26 6L32 12L26 18" stroke={CPJ.teal} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowLeftSvg = ({ size = 48 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M19 12H5M11 6L5 12L11 18" stroke={CPJ.coral} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ScratchCatSvg = ({
  size = 110,
  waving = false,
  facing = 'right',
  upsideDown = false,
}: {
  size?: number;
  waving?: boolean;
  facing?: 'left' | 'right';
  upsideDown?: boolean;
}) => {
  const transform = upsideDown ? 'rotate(180deg)' : facing === 'left' ? 'scaleX(-1)' : undefined;

  return (
    <svg width={size} height={size} viewBox="0 0 140 140" fill="none" style={{ transform, transition: 'transform 220ms ease' }}>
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
      <line x1="28" y1="58" x2="42" y2="61" stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinecap="round" />
      <line x1="27" y1="67" x2="42" y2="67" stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinecap="round" />
      <line x1="98" y1="61" x2="113" y2="58" stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinecap="round" />
      <line x1="98" y1="67" x2="113" y2="67" stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinecap="round" />
      <polygon points="66,58 74,58 70,63" fill={CPJ.charcoal} />
      <path d="M62 67 Q70 74 78 67" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
    </svg>
  );
};

const Scratch3HatFlagBlock = ({ scale = 1 }: { scale?: number }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(8 * scale),
      height: Math.round(52 * scale),
      padding: `0 ${Math.round(18 * scale)}px`,
      borderRadius: `${Math.round(28 * scale)}px ${Math.round(28 * scale)}px ${Math.round(10 * scale)}px ${Math.round(10 * scale)}px`,
      background: SCRATCH_EVENT,
      border: `2.8px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(18 * scale),
      fontWeight: 700,
      color: CPJ.charcoal,
    }}
  >
    <span>when</span>
    <GreenFlagSvg size={Math.round(22 * scale)} />
    <span>clicked</span>
  </div>
);

const Scratch3MotionBlock = ({
  label,
  highlightPill,
  scale = 1,
}: {
  label: ReactNode;
  highlightPill?: boolean;
  scale?: number;
}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(8 * scale),
      height: Math.round(48 * scale),
      padding: `0 ${Math.round(18 * scale)}px`,
      borderRadius: Math.round(10 * scale),
      background: SCRATCH_BLUE,
      border: `2.8px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(18 * scale),
      fontWeight: 700,
      color: CPJ.white,
      boxShadow: highlightPill ? `0 0 0 5px ${CPJ.sunnyLight}` : undefined,
    }}
  >
    {label}
  </div>
);

const Scratch3ForeverHugStack = ({ scale = 1 }: { scale?: number }) => (
  <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}>
    <Scratch3HatFlagBlock scale={scale} />
    <Scratch3MotionBlock
      scale={scale}
      label={
        <>
          <span>set rotation style</span>
          <span style={{ padding: '2px 10px', borderRadius: 99, background: '#2563EB', border: `2px solid ${CPJ.white}` }}>
            left-right
          </span>
        </>
      }
    />
    <div
      style={{
        borderRadius: Math.round(14 * scale),
        background: SCRATCH_CTRL,
        border: `2.8px solid ${CPJ.charcoal}`,
        padding: `${Math.round(8 * scale)}px ${Math.round(10 * scale)}px ${Math.round(10 * scale)}px ${Math.round(18 * scale)}px`,
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
      }}
    >
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: Math.round(18 * scale), fontWeight: 700, color: CPJ.white }}>
        forever
      </div>
      <div style={{ borderLeft: `${Math.round(12 * scale)}px solid ${SCRATCH_CTRL}`, display: 'flex', flexDirection: 'column', gap: 3, paddingLeft: 4 }}>
        <Scratch3MotionBlock
          scale={scale}
          label={
            <>
              <span>move</span>
              <span style={{ padding: '1px 10px', borderRadius: 99, background: CPJ.white, color: CPJ.charcoal }}>10</span>
              <span>steps</span>
            </>
          }
        />
        <Scratch3MotionBlock scale={scale} label={<span>if on edge, bounce</span>} />
      </div>
    </div>
  </div>
);

/** Authentic Scratch 3.0 Playground showing Back-and-Forth Bounce Detective Mode */
const AuthenticScratch3BounceUI = ({
  rotationMode,
  running,
  onToggleRun,
  onToggleRotation,
  width = '100%',
  height = '100%',
  compact = false,
}: {
  rotationMode: 'left-right' | 'all-around';
  running: boolean;
  onToggleRun?: () => void;
  onToggleRotation?: () => void;
  width?: number | string;
  height?: number | string;
  compact?: boolean;
}) => {
  const [posIdx, setPosIdx] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setPosIdx((p) => (p + 1) % 4);
    }, 650);
    return () => clearInterval(id);
  }, [running]);

  const isReturning = posIdx >= 2;
  const catLeft = posIdx === 0 ? '10%' : posIdx === 1 ? '62%' : posIdx === 2 ? '58%' : '14%';

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 24,
        background: '#E5F0FF',
        border: `3px solid ${CPJ.skyLight}`,
        boxShadow: CPJ.softShadow,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ height: compact ? 38 : 42, background: SCRATCH_BLUE, padding: '0 16px', ...row, justifyContent: 'space-between', flexShrink: 0 }}>
        <div style={{ ...row, gap: 10 }}>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: compact ? 16 : 18, fontWeight: 700, color: CPJ.white }}>Scratch 3.0</span>
          <span style={{ padding: '3px 11px', borderRadius: '8px 8px 0 0', background: CPJ.white, fontSize: 12, fontWeight: 800, color: SCRATCH_BLUE }}>Kode</span>
        </div>
        <span style={{ fontSize: 12, fontWeight: 800, color: CPJ.white }}>Detektif Pantulan</span>
      </div>

      <div style={{ flex: 1, display: 'flex', minHeight: 0, padding: 10, gap: 10 }}>
        {!compact && (
          <div
            style={{
              flex: 1.05,
              borderRadius: 16,
              backgroundColor: CPJ.white,
              backgroundImage: 'radial-gradient(#CBD5E1 1.4px, transparent 1.4px)',
              backgroundSize: '18px 18px',
              border: '2px solid #CBD5E1',
              padding: 12,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, color: CPJ.muted, marginBottom: 6 }}>Area Kode</div>
              <Scratch3ForeverHugStack scale={0.76} />
            </div>

            {onToggleRotation && (
              <button
                type="button"
                onClick={onToggleRotation}
                className="cpj-card-btn"
                style={{
                  padding: '8px 14px',
                  borderRadius: 12,
                  background: rotationMode === 'left-right' ? '#ECFDF5' : '#FEF2F2',
                  border: `2.5px solid ${rotationMode === 'left-right' ? CPJ.teal : CPJ.coral}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 15,
                  fontWeight: 700,
                  color: CPJ.charcoal,
                }}
              >
                Mode: {rotationMode === 'left-right' ? 'left-right (Tegak!)' : 'all around (Terbalik!)'}
              </button>
            )}
          </div>
        )}

        <div style={{ flex: 1.05, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ height: 40, borderRadius: 12, background: CPJ.white, border: '2px solid #CBD5E1', padding: '0 10px', ...row, justifyContent: 'space-between' }}>
            <div style={{ ...row, gap: 8 }}>
              <button
                type="button"
                onClick={onToggleRun}
                className="cpj-card-btn"
                title="Mulai"
                style={{ width: 34, height: 28, borderRadius: 8, background: '#ECFDF5', border: `2px solid ${CPJ.teal}`, ...centerCol, padding: 0 }}
              >
                <GreenFlagSvg size={18} />
              </button>
              <button
                type="button"
                onClick={onToggleRun}
                className="cpj-card-btn"
                title="Stop"
                style={{ width: 34, height: 28, borderRadius: 8, background: '#FEF2F2', border: `2px solid ${CPJ.coral}`, ...centerCol, padding: 0 }}
              >
                <RedStopSvg size={18} />
              </button>
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 12, fontWeight: 700, color: CPJ.teal }}>
              {running ? 'Bolak-Balik!' : 'Klik Bendera'}
            </span>
          </div>

          <div
            style={{
              flex: 1,
              borderRadius: 16,
              background: 'linear-gradient(180deg, #BAE6FD 0%, #BAE6FD 62%, #86EFAC 62%, #86EFAC 100%)',
              border: '2px solid #CBD5E1',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: catLeft,
                bottom: '12%',
                transition: 'left 550ms ease',
              }}
            >
              <ScratchCatSvg
                size={compact ? 118 : 104}
                facing={isReturning ? 'left' : 'right'}
                upsideDown={rotationMode === 'all-around' && isReturning}
              />
            </div>
          </div>

          <div style={{ height: 50, borderRadius: 14, background: CPJ.white, border: '2px solid #CBD5E1', padding: '0 12px', ...row, justifyContent: 'space-between' }}>
            <span style={{ fontSize: 12, fontWeight: 800 }}>Sprite1: Kucing Scratch</span>
            <span style={{ fontSize: 12, fontWeight: 800, color: CPJ.muted }}>
              {isReturning ? 'Arah: Kiri' : 'Arah: Kanan'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// SLIDE 01 — Sampul Pertemuan (Cover)
// ============================================================================
const Slide01Cover: Page = () => {
  const live = useIsActivePage();
  const [running, setRunning] = useState(true);

  return (
    <CoverSlide
      title={
        <>
          <Highlight color={CPJ.sunnyBright}>Detektif</Highlight> Kucing
          <br />
          Terbalik!
        </>
      }
      subtitle="Mengatur Pantulan Layar & Gaya Rotasi Rapi"
      previews={[
        {
          label: 'Pantul',
          borderColor: CPJ.sky,
          visual: <Scratch3MotionBlock scale={0.58} label={<span>bounce</span>} />,
        },
        {
          label: 'Kiri-Kanan',
          borderColor: CPJ.teal,
          visual: (
            <div style={{ ...row, gap: 6 }}>
              <ScratchCatSvg size={56} facing="left" />
              <ScratchCatSvg size={56} facing="right" />
            </div>
          ),
        },
        {
          label: 'Terbalik?',
          borderColor: CPJ.coralLight,
          visual: <ScratchCatSvg size={64} upsideDown />,
        },
      ]}
      heroVisual={
        <AuthenticScratch3BounceUI
          compact
          rotationMode="left-right"
          running={live && running}
          onToggleRun={() => {
            playDetectiveChime(true);
            setRunning((r) => !r);
          }}
          width="100%"
          height={520}
        />
      }
      mascot="detective"
    />
  );
};

// ============================================================================
// SLIDE 02 — Misi Hari Ini
// ============================================================================
const Slide02Misi: Page = () => (
  <StandardSlide
    theme="skyMint"
    title={
      <>
        Apa Misi <Highlight color={CPJ.skyLight}>Detektif</Highlight> Hari Ini?
      </>
    }
    visual={
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 32,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            height: 520,
            borderRadius: 28,
            background: '#EFF6FF',
            border: `4px solid ${CPJ.skyLight}`,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 24px', borderRadius: 99, background: SCRATCH_BLUE, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 1
          </span>
          <div style={{ ...centerCol, gap: 18 }}>
            <Scratch3MotionBlock label={<span>if on edge, bounce</span>} scale={1.08} />
            <ArrowLeftRightSvg size={64} />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Pantul di Pinggir Layar
          </span>
        </div>

        <div
          style={{
            height: 520,
            borderRadius: 28,
            background: '#ECFDF5',
            border: `4px solid ${CPJ.tealLight}`,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 2
          </span>
          <div style={{ ...row, gap: 16 }}>
            <ScratchCatSvg size={135} facing="left" />
            <ScratchCatSvg size={135} facing="right" />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Perbaiki Kucing Terbalik
          </span>
        </div>
      </div>
    }
    descTitle="Misi Detektif:"
    bullets={[
      <>
        Bikin kucing <InlineHighlight color={CPJ.skyLight}>memantul</InlineHighlight>
      </>,
      <>
        Atur arah <InlineHighlight color={CPJ.tealLight}>kiri-kanan</InlineHighlight>
      </>,
      <>Jalan bolak-balik rapi</>,
    ]}
    mascot="detective"
  />
);

// ============================================================================
// SLIDE 03 — Blok Biru Baru #1: Pantul Pinggir Layar!
// ============================================================================
const Slide03BlokBounce: Page = () => (
  <StandardSlide
    theme="sunnySky"
    title={
      <>
        Blok <Highlight color={CPJ.skyLight}>Pantul Pinggir Layar!</Highlight>
      </>
    }
    visual={
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-around',
          alignItems: 'center',
          gap: 24,
        }}
      >
        <div style={{ padding: '40px 44px', borderRadius: 28, background: '#EFF6FF', border: `4px solid ${CPJ.skyLight}` }}>
          <Scratch3MotionBlock label={<span>if on edge, bounce</span>} scale={1.55} highlightPill />
        </div>

        <div style={{ width: '100%', height: 270, borderRadius: 28, background: '#ECFDF5', border: `4px solid ${CPJ.tealLight}`, position: 'relative', overflow: 'hidden', ...row, justifyContent: 'flex-end', paddingRight: 20 }}>
          <div style={{ ...row, gap: 22, marginRight: 28 }}>
            <ArrowLeftSvg size={70} />
            <ScratchCatSvg size={160} facing="left" />
          </div>
          <div style={{ width: 26, height: '100%', background: CPJ.coral, borderRadius: '0 22px 22px 0' }} />
        </div>
      </div>
    }
    descTitle="Blok Bounce:"
    bullets={[
      <>
        Pilih <InlineHighlight color={CPJ.skyLight}>if on edge, bounce</InlineHighlight>
      </>,
      <>
        Sentuh tepi langsung <InlineHighlight color={CPJ.tealLight}>balik arah</InlineHighlight>
      </>,
      <>Tidak nyangkut di pinggir</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 04 — Misteri Detektif: Kenapa Kucing Jadi Terbalik?!
// ============================================================================
const Slide04MisteriTerbalik: Page = () => (
  <StandardSlide
    theme="roseSunny"
    title={
      <>
        Ups! Kenapa Kucing <Highlight color={CPJ.pinkLight}>Jadi Terbalik?</Highlight>
      </>
    }
    visual={
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 28,
          background: 'linear-gradient(180deg, #BAE6FD 0%, #BAE6FD 64%, #86EFAC 64%, #86EFAC 100%)',
          border: `4px solid ${CPJ.coralLight}`,
          ...centerCol,
          gap: 24,
        }}
      >
        <ScratchCatSvg size={240} upsideDown />
        <span style={{ padding: '12px 32px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>
          Kepala di Bawah?! (all around)
        </span>
      </div>
    }
    descTitle="Petunjuk Misteri:"
    bullets={[
      <>
        Kepala kucing <InlineHighlight color="#FECACA">di bawah</InlineHighlight>
      </>,
      <>
        Mode bawaan <InlineHighlight>all around</InlineHighlight>
      </>,
      <>Ikut berputar saat balik</>,
    ]}
    mascot="detective"
  />
);

// ============================================================================
// SLIDE 05 — Blok Biru Baru #2: Jurus Anti Terbalik!
// ============================================================================
const Slide05BlokRotasi: Page = () => (
  <StandardSlide
    theme="mintSky"
    title={
      <>
        Blok <Highlight color={CPJ.tealLight}>Putaran Kiri-Kanan!</Highlight>
      </>
    }
    visual={
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-around',
          alignItems: 'center',
          gap: 24,
        }}
      >
        <div style={{ padding: '40px 36px', borderRadius: 28, background: '#ECFDF5', border: `4px solid ${CPJ.tealLight}` }}>
          <Scratch3MotionBlock
            scale={1.45}
            label={
              <>
                <span>set rotation style</span>
                <span style={{ padding: '4px 16px', borderRadius: 99, background: CPJ.white, color: CPJ.charcoal, border: `3px solid ${CPJ.sunny}` }}>
                  left-right
                </span>
              </>
            }
          />
        </div>

        <div style={{ width: '100%', padding: '26px 32px', borderRadius: 28, background: '#EFF6FF', border: `4px solid ${CPJ.skyLight}`, ...row, justifyContent: 'space-around' }}>
          <div style={{ ...centerCol, gap: 10 }}>
            <ScratchCatSvg size={145} facing="left" />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>Menengok Kiri</span>
          </div>
          <ArrowLeftRightSvg size={72} />
          <div style={{ ...centerCol, gap: 10 }}>
            <ScratchCatSvg size={145} facing="right" />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>Menengok Kanan</span>
          </div>
        </div>
      </div>
    }
    descTitle="Jurus Anti Terbalik:"
    bullets={[
      <>
        Pilih <InlineHighlight color={CPJ.tealLight}>left-right</InlineHighlight>
      </>,
      <>
        Menengok <InlineHighlight color={CPJ.skyLight}>kiri &amp; kanan</InlineHighlight>
      </>,
      <>Kaki tetap menapak rapi</>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 06 — Permainan Cepat: Pilih Blok Pemecah Misteri!
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Blok Mana Biar <Highlight color={CPJ.sunnyBright}>Tidak Terbalik?</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 32,
            alignItems: 'stretch',
          }}
        >
          <button
            type="button"
            onClick={() => {
              playDetectiveChime(true);
              setPicked('A');
            }}
            className="cpj-card-btn"
            style={{
              borderRadius: 28,
              background: picked === 'A' ? '#ECFDF5' : '#F8FAFC',
              border: `4px solid ${picked === 'A' ? CPJ.teal : CPJ.skyLight}`,
              boxShadow: CPJ.softShadow,
              padding: 28,
              ...centerCol,
              justifyContent: 'space-between',
            }}
          >
            <span style={{ padding: '8px 22px', borderRadius: 99, background: CPJ.tealLight, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
              PILIHAN A
            </span>

            <Scratch3MotionBlock
              scale={1.08}
              label={
                <>
                  <span>set rotation style</span>
                  <span style={{ padding: '2px 10px', borderRadius: 99, background: '#2563EB', border: `2px solid ${CPJ.white}` }}>left-right</span>
                </>
              }
            />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
              Putaran Kiri-Kanan
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              playDetectiveChime(false);
              setPicked('B');
            }}
            className="cpj-card-btn"
            style={{
              borderRadius: 28,
              background: picked === 'B' ? '#FEF2F2' : '#F8FAFC',
              border: `4px solid ${picked === 'B' ? CPJ.coral : CPJ.skyLight}`,
              boxShadow: CPJ.softShadow,
              padding: 28,
              ...centerCol,
              justifyContent: 'space-between',
              animation: picked === 'B' ? 'cpj35-shake 0.35s ease' : undefined,
            }}
          >
            <span style={{ padding: '8px 22px', borderRadius: 99, background: '#FECACA', fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
              PILIHAN B
            </span>

            <Scratch3MotionBlock scale={1.25} label={<span>move 10 steps</span>} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
              Gerak Maju
            </span>
          </button>
        </div>
      }
      descTitle={
        picked === 'A' ? (
          <>
            Kasus <Highlight color={CPJ.tealLight}>Tuntas!</Highlight>
          </>
        ) : picked === 'B' ? (
          <>
            Coba <Highlight color={CPJ.pinkLight}>Lagi Ya!</Highlight>
          </>
        ) : (
          'Ayo Tebak!'
        )
      }
      bullets={[
        <>
          Pilih blok <InlineHighlight color={CPJ.tealLight}>A</InlineHighlight> atau{' '}
          <InlineHighlight color={CPJ.pinkLight}>B</InlineHighlight>
        </>,
        picked === 'A' ? (
          <>
            <InlineHighlight color={CPJ.tealLight}>left-right</InlineHighlight> bikin tetap tegak
          </>
        ) : picked === 'B' ? (
          <>
            <InlineHighlight color="#FECACA">move 10</InlineHighlight> cuma jalan maju
          </>
        ) : (
          <>Cari blok pengatur putaran</>
        ),
      ]}
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Resep Kode: Jalan Bolak-Balik Rapi!
// ============================================================================
const Slide07ResepKode: Page = () => (
  <StandardSlide
    theme="lavenderPeach"
    title={
      <>
        Rangkai <Highlight color={CPJ.lavenderLight}>Jalan Bolak-Balik!</Highlight>
      </>
    }
    visual={
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 32,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            height: '100%',
            borderRadius: 28,
            background: '#FEF9C3',
            border: `4px solid ${CPJ.sunnyLight}`,
            ...centerCol,
          }}
        >
          <Scratch3ForeverHugStack scale={1.25} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {[
            { num: '1', bg: '#FEF9C3', badge: CPJ.sunny, text: 'Atas: when Bendera clicked' },
            { num: '2', bg: '#EFF6FF', badge: SCRATCH_BLUE, text: 'Tengah: set rotation style left-right' },
            { num: '3', bg: '#FFF7ED', badge: CPJ.orange, text: 'forever memeluk move + bounce' },
          ].map((item) => (
            <div
              key={item.num}
              style={{
                borderRadius: 24,
                background: item.bg,
                border: `3px solid ${CPJ.lavenderLight}`,
                padding: '22px 24px',
                ...row,
                gap: 16,
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 16,
                  background: item.badge,
                  color: item.num === '1' ? CPJ.charcoal : CPJ.white,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 28,
                  fontWeight: 700,
                  ...centerCol,
                  flexShrink: 0,
                }}
              >
                {item.num}
              </div>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: CPJ.charcoal }}>
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    }
    descTitle="Resep 3 Langkah:"
    bullets={[
      <>
        1. <InlineHighlight>Bendera Hijau</InlineHighlight>
      </>,
      <>
        2. <InlineHighlight color={CPJ.skyLight}>left-right</InlineHighlight>
      </>,
      <>
        3. <InlineHighlight color={CPJ.orangeLight}>forever</InlineHighlight> + bounce
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 08 — Tips Detektif Kode Rapi (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsDetektif: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Rahasia Jalan <Highlight color={CPJ.tealLight}>Mondar-Mandir Rapi!</Highlight>
      </>
    }
    visual={
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 32,
          alignItems: 'stretch',
        }}
      >
        <div
          style={{
            borderRadius: 28,
            background: '#ECFDF5',
            border: `4px solid ${CPJ.tealLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 26px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
            BOLEH
          </span>

          <div style={{ ...row, gap: 16 }}>
            <ScratchCatSvg size={130} facing="right" />
            <ArrowLeftRightSvg size={54} />
            <ScratchCatSvg size={130} facing="left" />
          </div>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#047857' }}>
            Pasang left-right &amp; bounce
          </span>
        </div>

        <div
          style={{
            borderRadius: 28,
            background: '#FEF2F2',
            border: `4px solid ${CPJ.coralLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 26px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
            JANGAN
          </span>

          <div style={{ ...row, gap: 24 }}>
            <ScratchCatSvg size={145} upsideDown />
            <div style={{ width: 22, height: 170, borderRadius: 8, background: CPJ.coral }} />
          </div>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#B91C1C' }}>
            Jangan biarkan all around
          </span>
        </div>
      </div>
    }
    descTitle="Tips Detektif:"
    bullets={[
      <>
        Taruh <InlineHighlight color={CPJ.tealLight}>bounce</InlineHighlight> di dalam forever
      </>,
      <>
        Pakai <InlineHighlight color={CPJ.skyLight}>left-right</InlineHighlight> di atas
      </>,
      <>
        Hindari mode <InlineHighlight color="#FECACA">all around</InlineHighlight>
      </>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Pecahkan Misteri Kucing Terbalik!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const live = useIsActivePage();
  const [rotationMode, setRotationMode] = useState<'left-right' | 'all-around'>('left-right');
  const [running, setRunning] = useState(true);

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight color={CPJ.tealLight}>Detektif Kucing Terbalik!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ flex: 1, minHeight: 0 }}>
            <AuthenticScratch3BounceUI
              rotationMode={rotationMode}
              running={live && running}
              onToggleRun={() => setRunning((r) => !r)}
              onToggleRotation={() => {
                const next = rotationMode === 'left-right' ? 'all-around' : 'left-right';
                playDetectiveChime(next === 'left-right');
                setRotationMode(next);
              }}
              width="100%"
              height="100%"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 20 }}>
            <button
              type="button"
              onClick={() => {
                const next = rotationMode === 'left-right' ? 'all-around' : 'left-right';
                playDetectiveChime(next === 'left-right');
                setRotationMode(next);
              }}
              className="cpj-card-btn"
              style={{
                padding: '14px 30px',
                borderRadius: 18,
                background: rotationMode === 'left-right' ? CPJ.teal : CPJ.coral,
                color: CPJ.white,
                border: 'none',
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 25,
                fontWeight: 700,
              }}
            >
              Coba Mode: {rotationMode}
            </button>

            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="cpj-card-btn"
              style={{
                padding: '14px 28px',
                borderRadius: 18,
                background: CPJ.sunnyBright,
                color: CPJ.charcoal,
                border: 'none',
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 25,
                fontWeight: 700,
              }}
            >
              {running ? 'Jeda' : 'Jalankan'}
            </button>
          </div>
        </div>
      }
      descTitle="3 Langkah Praktik:"
      bullets={[
        <>
          1. Pasang latar <InlineHighlight color={CPJ.skyLight}>Taman</InlineHighlight>
        </>,
        <>
          2. Rangkai <InlineHighlight>left-right + forever</InlineHighlight>
        </>,
        <>
          3. Tes mode <InlineHighlight color={CPJ.tealLight}>di Panggung</InlineHighlight>
        </>,
      ]}
      mascot="detective"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 35
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight color={CPJ.sunnyBright}>Detektif Kode Hebat!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 28,
            textAlign: 'center',
          }}
        >
          <div style={{ ...row, gap: 40, animation: live ? 'cpj35-float 3.2s ease-in-out infinite' : undefined }}>
            <svg width={280} height={280} viewBox="0 0 240 240" fill="none">
              <path d="M84 152 L66 222 L98 202 L114 224 L118 160 Z" fill={SCRATCH_BLUE} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <path d="M156 152 L174 222 L142 202 L126 224 L122 160 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="120" cy="108" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
              <circle cx="120" cy="108" r="68" fill="#EFF6FF" stroke={CPJ.charcoal} strokeWidth={3.5} />
              <path d="M68 134 H104 M78 124 L66 134 L78 144" fill="none" stroke={CPJ.teal} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
              <path d="M172 134 H136 M162 124 L174 134 L162 144" fill="none" stroke={CPJ.teal} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="114" cy="90" r="28" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={5} />
              <line x1="135" y1="111" x2="156" y2="132" stroke={CPJ.charcoal} strokeWidth={9} strokeLinecap="round" />
              <polygon points="114,72 119,83 131,84 122,92 125,104 114,98 103,104 106,92 97,84 109,83" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.2} />
            </svg>

            <ScratchCatSvg size={230} waving />
          </div>

          <div
            style={{
              padding: '16px 38px',
              borderRadius: 99,
              background: CPJ.sunnyBright,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 34,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Lencana Detektif Pantulan &amp; Rotasi
          </div>
        </div>
      }
      descTitle="Kasus Tuntas!"
      bullets={[
        <>
          Pakai <InlineHighlight color={CPJ.skyLight}>if on edge, bounce</InlineHighlight>
        </>,
        <>
          Atur <InlineHighlight color={CPJ.tealLight}>left-right</InlineHighlight>
        </>,
        <>Kucing jalan tegak rapi!</>,
      ]}
      mascot="jump"
    />
  );
};

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 35 — Detektif Kucing Terbalik! 🔍🐱
Hari ini anak-anak menjadi Detektif Kode untuk memecahkan misteri kucing yang memantul terbalik di pinggir layar!`,

  `Dua misi detektif hari ini:
1. Bikin Kucing Memantul di pinggir layar dengan "if on edge, bounce".
2. Perbaiki Kucing yang Jalan Terbalik memakai "set rotation style [left-right]"!`,

  `Blok Biru Baru #1 — Pantul Pinggir Layar (if on edge, bounce):
Saat menyentuh tepi kanan/kiri panggung, Kucing Scratch langsung balik arah!`,

  `Misteri Detektif: Kenapa Kucingnya Jadi Terbalik?!
Karena gaya putaran bawaannya "all around", ketika memantul ke kiri, kepala Kucing ikut berputar ke bawah!`,

  `Blok Biru Baru #2 — Jurus Anti Terbalik: set rotation style [left-right]!
Pilih blok biru ini lalu atur ke "left-right" agar Kucing hanya menengok kiri & kanan dengan kaki tetap menapak rapi!`,

  `Permainan Cepat! Ayo tebak bersama:
Blok mana biar Kucing tidak jalan terbalik — Pilihan A (set rotation style left-right) atau Pilihan B (move 10 steps)?`,

  `Resep Kode Jalan Bolak-Balik Rapi:
1. Atas: when Bendera clicked
2. Tengah: set rotation style [left-right]
3. Peluk Terus: forever memeluk "move 10 steps" + "if on edge, bounce"!`,

  `Tips Detektif Kode Rapi:
BOLEH taruh "if on edge, bounce" DI DALAM blok forever, dan pasang "left-right" di bagian atas.
JANGAN lupa pasang bounce atau membiarkan mode "all around"!`,

  `Misi Praktik Detektif Kucing Terbalik!
Ajak siswa mengklik tombol "Coba Mode: left-right / all-around" pada panggung slide untuk melihat langsung perbedaannya!`,

  `Hore! Kamu Detektif Kode Hebat! 🎉🔍
Selamat meraih Lencana Detektif Pantulan & Rotasi di Pertemuan 35!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 35 — Detektif Kucing Terbalik!',
  createdAt: '2026-11-16T15:21:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03BlokBounce,
  Slide04MisteriTerbalik,
  Slide05BlokRotasi,
  Slide06AyoTebak,
  Slide07ResepKode,
  Slide08TipsDetektif,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
