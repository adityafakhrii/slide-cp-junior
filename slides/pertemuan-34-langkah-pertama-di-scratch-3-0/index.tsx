import { useState, type CSSProperties } from 'react';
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
const SLIDE_ID = 'pertemuan-34-langkah-pertama-di-scratch-3-0';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj34-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-9px); }
}
@keyframes cpj34-shake {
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

/** Synthesized playful "Meow!" pitch glide for interactive Scratch 3.0 demos */
function playMeowSound() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    const t = ctx.currentTime;
    osc.frequency.setValueAtTime(520, t);
    osc.frequency.exponentialRampToValueAtTime(840, t + 0.12);
    osc.frequency.exponentialRampToValueAtTime(480, t + 0.34);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.exponentialRampToValueAtTime(0.24, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.38);
    setTimeout(() => {
      void ctx.close();
    }, 500);
  } catch {
    // Ignore audio blocks
  }
}

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const SCRATCH_BLUE = '#4D97FF';
const SCRATCH_EVENT = '#FFBF00';
const SCRATCH_SOUND = '#CF63CF';
const PINK = '#EC4899';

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

const MusicNoteSvg = ({ size = 20, color = PINK }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="8" cy="17.5" r="3.2" fill={color} />
    <circle cx="17" cy="15.5" r="3.2" fill={color} />
    <path d="M11.2 17.5V6L20.2 4V15.5" stroke={color} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowRightSvg = ({ size = 48 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M4 12H19M13 6L19 12L13 18" stroke={CPJ.teal} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowDownSvg = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 4V19M6 13L12 19L18 13" stroke={CPJ.muted} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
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
    <line x1="28" y1="58" x2="42" y2="61" stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinecap="round" />
    <line x1="27" y1="67" x2="42" y2="67" stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinecap="round" />
    <line x1="98" y1="61" x2="113" y2="58" stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinecap="round" />
    <line x1="98" y1="67" x2="113" y2="67" stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinecap="round" />
    <polygon points="66,58 74,58 70,63" fill={CPJ.charcoal} />
    <path d="M62 67 Q70 74 78 67" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
  </svg>
);

const Scratch3HatFlagBlock = ({ scale = 1, activeGlow = false }: { scale?: number; activeGlow?: boolean }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(10 * scale),
      height: Math.round(62 * scale),
      padding: `0 ${Math.round(24 * scale)}px`,
      borderRadius: `${Math.round(32 * scale)}px ${Math.round(32 * scale)}px ${Math.round(12 * scale)}px ${Math.round(12 * scale)}px`,
      background: SCRATCH_EVENT,
      border: `3px solid ${CPJ.charcoal}`,
      boxShadow: activeGlow ? `0 0 0 6px ${CPJ.sunnyLight}` : undefined,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(22 * scale),
      fontWeight: 700,
      color: CPJ.charcoal,
    }}
  >
    <span>when</span>
    <GreenFlagSvg size={Math.round(26 * scale)} />
    <span>clicked</span>
  </div>
);

const Scratch3MoveBlock = ({
  steps = 50,
  scale = 1,
  highlightNum = false,
}: {
  steps?: number;
  scale?: number;
  highlightNum?: boolean;
}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(10 * scale),
      height: Math.round(54 * scale),
      padding: `0 ${Math.round(22 * scale)}px`,
      borderRadius: Math.round(12 * scale),
      background: SCRATCH_BLUE,
      border: `3px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(22 * scale),
      fontWeight: 700,
      color: CPJ.white,
    }}
  >
    <span>move</span>
    <span
      style={{
        minWidth: Math.round(48 * scale),
        height: Math.round(34 * scale),
        borderRadius: 99,
        background: CPJ.white,
        color: CPJ.charcoal,
        border: `2.5px solid ${highlightNum ? CPJ.sunny : CPJ.charcoal}`,
        boxShadow: highlightNum ? `0 0 0 5px rgba(251,191,36,0.75)` : undefined,
        ...centerCol,
        padding: '0 8px',
        fontSize: Math.round(20 * scale),
      }}
    >
      {steps}
    </span>
    <span>steps</span>
  </div>
);

const Scratch3SoundBlock = ({ scale = 1, activeGlow = false }: { scale?: number; activeGlow?: boolean }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(10 * scale),
      height: Math.round(54 * scale),
      padding: `0 ${Math.round(22 * scale)}px`,
      borderRadius: Math.round(12 * scale),
      background: SCRATCH_SOUND,
      border: `3px solid ${CPJ.charcoal}`,
      boxShadow: activeGlow ? `0 0 0 6px ${CPJ.pinkLight}` : undefined,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(21 * scale),
      fontWeight: 700,
      color: CPJ.white,
    }}
  >
    <span>start sound</span>
    <span
      style={{
        height: Math.round(34 * scale),
        borderRadius: 99,
        background: '#A855F7',
        border: `2px solid ${CPJ.white}`,
        padding: '0 12px',
        ...centerCol,
        fontSize: Math.round(18 * scale),
      }}
    >
      Meow
    </span>
  </div>
);

/** Authentic Playable Scratch 3.0 Move + Meow Workspace */
const AuthenticScratch3MoveMeowUI = ({
  steps = 100,
  stepCount,
  onRunFlag,
  onReset,
  width = '100%',
  height = '100%',
  compact = false,
}: {
  steps?: number;
  stepCount: number;
  onRunFlag: () => void;
  onReset: () => void;
  width?: number | string;
  height?: number | string;
  compact?: boolean;
}) => {
  const catLeftPct = Math.min(68, 12 + stepCount * (steps >= 80 ? 22 : 12));
  const meowing = stepCount > 0;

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
      <div
        style={{
          height: compact ? 38 : 42,
          background: SCRATCH_BLUE,
          padding: '0 16px',
          ...row,
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div style={{ ...row, gap: 10 }}>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: compact ? 16 : 18, fontWeight: 700, color: CPJ.white }}>
            Scratch 3.0
          </span>
          <span style={{ padding: '3px 11px', borderRadius: '8px 8px 0 0', background: CPJ.white, fontSize: 12, fontWeight: 800, color: SCRATCH_BLUE }}>
            Kode
          </span>
        </div>
        <span style={{ fontSize: 12, fontWeight: 800, color: CPJ.white }}>Jalan &amp; Meong!</span>
      </div>

      <div style={{ flex: 1, display: 'flex', minHeight: 0, padding: 10, gap: 10 }}>
        <div style={{ flex: compact ? 1.05 : 1.2, display: 'flex', borderRadius: 16, background: CPJ.white, border: '2px solid #CBD5E1', overflow: 'hidden' }}>
          {!compact && (
            <div style={{ width: 60, background: '#F8FAFC', borderRight: '2px solid #E2E8F0', padding: '10px 4px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              {[
                { name: 'Gerakan', color: SCRATCH_BLUE },
                { name: 'Tampilan', color: '#9966FF' },
                { name: 'Suara', color: SCRATCH_SOUND },
                { name: 'Kejadian', color: SCRATCH_EVENT },
              ].map((c) => (
                <div key={c.name} style={{ ...centerCol, gap: 2 }}>
                  <span style={{ width: 18, height: 18, borderRadius: 99, background: c.color, border: `2px solid ${CPJ.charcoal}` }} />
                  <span style={{ fontSize: 9, fontWeight: 800, color: CPJ.muted }}>{c.name}</span>
                </div>
              ))}
            </div>
          )}

          <div
            style={{
              flex: 1,
              backgroundColor: CPJ.white,
              backgroundImage: 'radial-gradient(#CBD5E1 1.4px, transparent 1.4px)',
              backgroundSize: '18px 18px',
              padding: compact ? 10 : 14,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: 4,
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 800, color: CPJ.muted, marginBottom: 4 }}>Area Kode</div>
            <Scratch3HatFlagBlock scale={compact ? 0.68 : 0.85} activeGlow={meowing} />
            <Scratch3MoveBlock steps={steps} scale={compact ? 0.68 : 0.85} />
            <Scratch3SoundBlock scale={compact ? 0.68 : 0.85} activeGlow={meowing} />
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ height: 40, borderRadius: 12, background: CPJ.white, border: '2px solid #CBD5E1', padding: '0 10px', ...row, justifyContent: 'space-between' }}>
            <div style={{ ...row, gap: 8 }}>
              <button
                type="button"
                onClick={onRunFlag}
                className="cpj-card-btn"
                title="Klik Bendera Hijau!"
                style={{ width: 34, height: 28, borderRadius: 8, background: '#ECFDF5', border: `2px solid ${CPJ.teal}`, ...centerCol, padding: 0 }}
              >
                <GreenFlagSvg size={18} />
              </button>
              <button
                type="button"
                onClick={onReset}
                className="cpj-card-btn"
                title="Stop / Reset Posisi"
                style={{ width: 34, height: 28, borderRadius: 8, background: '#FEF2F2', border: `2px solid ${CPJ.coral}`, ...centerCol, padding: 0 }}
              >
                <RedStopSvg size={18} />
              </button>
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 12, fontWeight: 700, color: CPJ.teal }}>
              {meowing ? 'Meong!' : 'Siap Jalan'}
            </span>
          </div>

          <div
            style={{
              flex: 1,
              borderRadius: 16,
              background: 'linear-gradient(180deg, #BAE6FD 0%, #BAE6FD 62%, #4ADE80 62%, #4ADE80 100%)',
              border: '2px solid #CBD5E1',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: `${catLeftPct}%`,
                bottom: '14%',
                transition: 'left 360ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <ScratchCatSvg size={compact ? 84 : 108} waving={meowing} />
              {meowing && (
                <div style={{ position: 'absolute', right: -64, top: -6, padding: '4px 10px', borderRadius: 14, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 14, fontWeight: 700, ...row, gap: 4 }}>
                  <MusicNoteSvg size={14} />
                  <span>Meong!</span>
                </div>
              )}
            </div>
          </div>

          <div style={{ height: 54, borderRadius: 14, background: CPJ.white, border: '2px solid #CBD5E1', padding: '0 12px', ...row, justifyContent: 'space-between' }}>
            <div style={{ ...row, gap: 8 }}>
              <ScratchCatSvg size={38} />
              <span style={{ fontSize: 12, fontWeight: 800 }}>Sprite1 (Kucing)</span>
            </div>
            <span style={{ fontSize: 12, fontWeight: 800, color: CPJ.muted }}>x: {stepCount * steps}</span>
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
  const [stepCount, setStepCount] = useState(0);

  const handleRunFlag = () => {
    playMeowSound();
    setStepCount((c) => (c >= 2 ? 0 : c + 1));
  };

  return (
    <CoverSlide
      title={
        <>
          Langkah Pertama di
          <br />
          <Highlight color={CPJ.sunnyBright}>Scratch 3.0!</Highlight>
        </>
      }
      subtitle="Merangkai Blok Gerak Maju & Suara Meong"
      previews={[
        {
          label: 'Bendera',
          borderColor: CPJ.sunny,
          visual: <Scratch3HatFlagBlock scale={0.56} />,
        },
        {
          label: 'Gerak Maju',
          borderColor: CPJ.sky,
          visual: <Scratch3MoveBlock steps={50} scale={0.56} />,
        },
        {
          label: 'Suara',
          borderColor: CPJ.coralLight,
          visual: <Scratch3SoundBlock scale={0.52} />,
        },
      ]}
      heroVisual={
        <AuthenticScratch3MoveMeowUI
          compact
          steps={100}
          stepCount={stepCount}
          onRunFlag={handleRunFlag}
          onReset={() => setStepCount(0)}
          width="100%"
          height={520}
        />
      }
      mascot="wave"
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
        Apa <Highlight color={CPJ.skyLight}>Misi Kita</Highlight> Hari Ini?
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
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}>
            <Scratch3HatFlagBlock scale={1.0} />
            <Scratch3MoveBlock steps={50} scale={1.0} />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Gerakkan Kucing Maju
          </span>
        </div>

        <div
          style={{
            height: 520,
            borderRadius: 28,
            background: '#FDF2F8',
            border: `4px solid ${CPJ.pinkLight}`,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 24px', borderRadius: 99, background: PINK, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 2
          </span>
          <div style={{ ...centerCol, gap: 16 }}>
            <Scratch3SoundBlock scale={0.96} />
            <div style={{ ...row, gap: 10 }}>
              <MusicNoteSvg size={40} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: PINK }}>
                Meong!
              </span>
            </div>
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Tambah Suara Meong
          </span>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Gerakkan kucing <InlineHighlight color={CPJ.skyLight}>maju</InlineHighlight>
      </>,
      <>
        Tambah <InlineHighlight color={CPJ.pinkLight}>suara Meong</InlineHighlight>
      </>,
      <>
        Mulai pakai <InlineHighlight>Bendera Hijau</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Blok Ajaib #1: Bendera Hijau (Events)
// ============================================================================
const Slide03BlokEvents: Page = () => (
  <StandardSlide
    theme="sunnySky"
    title={
      <>
        Blok Topi <Highlight color={CPJ.sunnyBright}>Bendera Hijau!</Highlight>
      </>
    }
    visual={
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 28,
          background: '#FEF9C3',
          border: `4px solid ${CPJ.sunnyLight}`,
          ...centerCol,
          gap: 34,
        }}
      >
        <span style={{ padding: '10px 26px', borderRadius: 99, background: SCRATCH_EVENT, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
          Kategori Kuning (Events)
        </span>
        <Scratch3HatFlagBlock scale={1.7} activeGlow />
        <span style={{ padding: '10px 24px', borderRadius: 16, background: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
          Selalu di paling atas susunan kode
        </span>
      </div>
    }
    descTitle="Blok Events:"
    bullets={[
      <>
        Bentuknya seperti <InlineHighlight>Topi</InlineHighlight>
      </>,
      <>
        Jalan saat <InlineHighlight color={CPJ.tealLight}>Bendera Hijau</InlineHighlight> diklik
      </>,
      <>Selalu ditaruh paling atas</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 04 — Blok Ajaib #2: Gerak Maju (Motion)
// ============================================================================
const Slide04BlokMotion: Page = () => (
  <StandardSlide
    theme="mintSky"
    title={
      <>
        Blok Biru <Highlight color={CPJ.skyLight}>Gerak Maju</Highlight>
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
        <div style={{ padding: '44px 48px', borderRadius: 28, background: '#EFF6FF', border: `4px solid ${CPJ.skyLight}`, ...centerCol, gap: 18 }}>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: '#1D4ED8' }}>
            Ubah angka 10 menjadi 50 atau 100
          </span>
          <Scratch3MoveBlock steps={50} scale={1.6} highlightNum />
        </div>

        <div style={{ width: '100%', padding: '24px 36px', borderRadius: 28, background: '#ECFDF5', border: `4px solid ${CPJ.tealLight}`, ...row, justifyContent: 'space-around' }}>
          <div style={{ opacity: 0.35 }}>
            <ScratchCatSvg size={120} />
          </div>
          <ArrowRightSvg size={72} />
          <ScratchCatSvg size={140} waving />
        </div>
      </div>
    }
    descTitle="Blok Motion:"
    bullets={[
      <>
        Melangkah <InlineHighlight color={CPJ.skyLight}>maju</InlineHighlight> ke depan
      </>,
      <>
        Ganti angka jadi <InlineHighlight>50 atau 100</InlineHighlight>
      </>,
      <>Langkah kucing jadi lebar</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 05 — Blok Ajaib #3: Suara Meong (Sound)
// ============================================================================
const Slide05BlokSound: Page = () => (
  <StandardSlide
    theme="roseSunny"
    title={
      <>
        Blok Pink <Highlight color={CPJ.pinkLight}>Suara Meong!</Highlight>
      </>
    }
    visual={
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 28,
          background: '#FDF2F8',
          border: `4px solid ${CPJ.pinkLight}`,
          padding: 32,
          ...centerCol,
          justifyContent: 'space-around',
        }}
      >
        <div style={{ ...row, gap: 18 }}>
          <span style={{ padding: '12px 28px', borderRadius: 99, background: SCRATCH_SOUND, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
            Kategori Sound
          </span>
          <button
            type="button"
            onClick={playMeowSound}
            className="cpj-card-btn"
            style={{
              padding: '12px 28px',
              borderRadius: 99,
              background: CPJ.sunnyBright,
              color: CPJ.charcoal,
              border: 'none',
              boxShadow: CPJ.softShadow,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 26,
              fontWeight: 700,
              ...row,
              gap: 10,
            }}
          >
            <MusicNoteSvg size={26} color={CPJ.charcoal} />
            <span>Tes Bunyi Meong!</span>
          </button>
        </div>

        <Scratch3SoundBlock scale={1.55} activeGlow />

        <div style={{ ...row, gap: 22 }}>
          <ScratchCatSvg size={150} waving />
          <div style={{ padding: '14px 28px', borderRadius: 22, background: CPJ.white, border: `3px solid ${CPJ.pinkLight}`, fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: PINK }}>
            Meow!
          </div>
        </div>
      </div>
    }
    descTitle="Blok Sound:"
    bullets={[
      <>
        Pilih kategori <InlineHighlight color={CPJ.pinkLight}>Pink (Sound)</InlineHighlight>
      </>,
      <>
        Tarik blok <InlineHighlight>start sound Meow</InlineHighlight>
      </>,
      <>Nyalakan speaker laptop</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 06 — Permainan Cepat: Rangkaian Mana yang Benar?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Susunan Mana yang <Highlight color={CPJ.sunnyBright}>Bisa Jalan?</Highlight>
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
              playMeowSound();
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

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}>
              <Scratch3HatFlagBlock scale={1.15} />
              <Scratch3MoveBlock steps={50} scale={1.15} />
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: picked === 'A' ? '#047857' : CPJ.muted }}>
              {picked === 'A' ? 'Benar! Ada blok Topi' : 'Klik untuk pilih'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setPicked('B')}
            className="cpj-card-btn"
            style={{
              borderRadius: 28,
              background: picked === 'B' ? '#FEF2F2' : '#F8FAFC',
              border: `4px solid ${picked === 'B' ? CPJ.coral : CPJ.skyLight}`,
              boxShadow: CPJ.softShadow,
              padding: 28,
              ...centerCol,
              justifyContent: 'space-between',
              animation: picked === 'B' ? 'cpj34-shake 0.35s ease' : undefined,
            }}
          >
            <span style={{ padding: '8px 22px', borderRadius: 99, background: '#FECACA', fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
              PILIHAN B
            </span>

            <Scratch3MoveBlock steps={50} scale={1.2} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: picked === 'B' ? '#B91C1C' : CPJ.muted }}>
              {picked === 'B' ? 'Ups! Tidak ada blok Topi' : 'Klik untuk pilih'}
            </span>
          </button>
        </div>
      }
      descTitle={
        picked === 'A' ? (
          <>
            Hebat! <Highlight color={CPJ.tealLight}>Benar!</Highlight>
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
          Pilih susunan <InlineHighlight color={CPJ.tealLight}>A</InlineHighlight> atau{' '}
          <InlineHighlight color={CPJ.pinkLight}>B</InlineHighlight>
        </>,
        picked === 'A' ? (
          <>
            Ada <InlineHighlight color={CPJ.tealLight}>Bendera Hijau</InlineHighlight> di atas
          </>
        ) : picked === 'B' ? (
          <>
            Tanpa <InlineHighlight color="#FECACA">blok Topi</InlineHighlight> tidak jalan
          </>
        ) : (
          <>Cari yang ada Bendera Hijau</>
        ),
      ]}
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Jurus Merangkai Puzzle ke Bawah!
// ============================================================================
const Slide07RangkaiPuzzle: Page = () => (
  <StandardSlide
    theme="lavenderPeach"
    title={
      <>
        Susun <Highlight color={CPJ.lavenderLight}>Menempel ke Bawah!</Highlight>
      </>
    }
    visual={
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          gap: 32,
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {[
            { num: '1', bg: '#FEF9C3', badge: CPJ.sunny, text: 'Taruh when Bendera clicked di atas' },
            { num: '2', bg: '#EFF6FF', badge: SCRATCH_BLUE, darkText: false, text: 'Tempel move 50 steps di bawahnya' },
            { num: '3', bg: '#FDF2F8', badge: PINK, darkText: false, text: 'Tempel start sound Meow paling bawah' },
          ].map((item) => (
            <div
              key={item.num}
              style={{
                borderRadius: 24,
                background: item.bg,
                border: `3px solid ${CPJ.lavenderLight}`,
                padding: '22px 24px',
                ...row,
                gap: 18,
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

        <div
          style={{
            height: '100%',
            borderRadius: 28,
            background: '#FFFDF5',
            border: `4px solid ${CPJ.lavenderLight}`,
            ...centerCol,
            gap: 10,
          }}
        >
          <Scratch3HatFlagBlock scale={1.18} />
          <ArrowDownSvg size={28} />
          <Scratch3MoveBlock steps={50} scale={1.18} />
          <ArrowDownSvg size={28} />
          <Scratch3SoundBlock scale={1.18} activeGlow />
        </div>
      </div>
    }
    descTitle="Urutan Kode:"
    bullets={[
      <>
        1. Blok <InlineHighlight>Bendera Hijau</InlineHighlight>
      </>,
      <>
        2. Blok <InlineHighlight color={CPJ.skyLight}>Gerak Maju</InlineHighlight>
      </>,
      <>
        3. Blok <InlineHighlight color={CPJ.pinkLight}>Suara Meong</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 08 — Tips Jagoan Kode Pertama Scratch 3.0 (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsKode: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Rahasia Kucing <Highlight color={CPJ.tealLight}>Berjalan &amp; Bersuara</Highlight>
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

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}>
            <Scratch3HatFlagBlock scale={1.05} />
            <Scratch3MoveBlock steps={100} scale={1.05} />
          </div>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#047857' }}>
            Tempel rapat ke bawah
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

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 56 }}>
            <Scratch3HatFlagBlock scale={1.0} />
            <Scratch3MoveBlock steps={50} scale={1.0} />
          </div>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#B91C1C' }}>
            Jangan biarkan terpisah
          </span>
        </div>
      </div>
    }
    descTitle="Tips Berhasil:"
    bullets={[
      <>
        Ganti angka jadi <InlineHighlight color={CPJ.tealLight}>50 / 100</InlineHighlight>
      </>,
      <>
        Tempel balok <InlineHighlight>rapat</InlineHighlight>
      </>,
      <>
        Jangan <InlineHighlight color="#FECACA">matikan suara</InlineHighlight>
      </>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Kucing Scratch Jalan & Meong!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [stepCount, setStepCount] = useState(0);

  const handleRunFlag = () => {
    playMeowSound();
    setStepCount((c) => (c >= 2 ? 0 : c + 1));
  };

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight color={CPJ.tealLight}>Jalan &amp; Meong!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ flex: 1, minHeight: 0 }}>
            <AuthenticScratch3MoveMeowUI
              steps={100}
              stepCount={stepCount}
              onRunFlag={handleRunFlag}
              onReset={() => setStepCount(0)}
              width="100%"
              height="100%"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 20 }}>
            <button
              type="button"
              onClick={handleRunFlag}
              className="cpj-card-btn"
              style={{
                padding: '14px 32px',
                borderRadius: 18,
                background: CPJ.teal,
                color: CPJ.white,
                border: 'none',
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 26,
                fontWeight: 700,
                ...row,
                gap: 10,
              }}
            >
              <GreenFlagSvg size={24} />
              <span>Klik Bendera Hijau!</span>
            </button>

            <button
              type="button"
              onClick={() => setStepCount(0)}
              className="cpj-card-btn"
              style={{
                padding: '14px 28px',
                borderRadius: 18,
                background: CPJ.sunnyBright,
                color: CPJ.charcoal,
                border: 'none',
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              Reset Posisi
            </button>
          </div>
        </div>
      }
      descTitle="3 Langkah Praktik:"
      bullets={[
        <>
          1. Pilih <InlineHighlight color={CPJ.skyLight}>Kucing Scratch</InlineHighlight>
        </>,
        <>
          2. Susun <InlineHighlight>Bendera + Move + Meow</InlineHighlight>
        </>,
        <>
          3. Klik <InlineHighlight color={CPJ.tealLight}>Bendera Hijau</InlineHighlight>
        </>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 34
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kode Pertamamu <Highlight color={CPJ.sunnyBright}>Berhasil!</Highlight>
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
          <div style={{ ...row, gap: 40, animation: live ? 'cpj34-float 3.2s ease-in-out infinite' : undefined }}>
            <svg width={280} height={280} viewBox="0 0 240 240" fill="none">
              <path d="M84 152 L66 222 L98 202 L114 224 L118 160 Z" fill={SCRATCH_BLUE} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <path d="M156 152 L174 222 L142 202 L126 224 L122 160 Z" fill={PINK} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="120" cy="108" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
              <circle cx="120" cy="108" r="68" fill="#EFF6FF" stroke={CPJ.charcoal} strokeWidth={3.5} />
              <line x1="88" y1="68" x2="88" y2="146" stroke={CPJ.charcoal} strokeWidth={6} strokeLinecap="round" />
              <path d="M90 72 C110 64, 128 80, 146 73 V110 C128 117, 110 101, 90 109 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="150" cy="134" r="11" fill={PINK} stroke={CPJ.charcoal} strokeWidth={3.2} />
              <path d="M159 134 V96 L175 92 V104 L159 108" fill={PINK} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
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
            Lencana Coder Pemula Scratch 3.0
          </div>
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>
          Bisa pakai <InlineHighlight color={CPJ.tealLight}>Bendera Hijau</InlineHighlight>
        </>,
        <>
          Kucing <InlineHighlight color={CPJ.skyLight}>gerak maju</InlineHighlight>
        </>,
        <>
          Bersuara <InlineHighlight color={CPJ.pinkLight}>Meong!</InlineHighlight>
        </>,
      ]}
      mascot="jump"
    />
  );
};

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 34 — Langkah Pertama di Scratch 3.0! 🐱🎵
Hari ini kita merangkai kode pertama di Scratch 3.0: menggerakkan Kucing Scratch maju sambil bersuara Meong!`,

  `Dua misi seru hari ini:
1. Menggerakkan Kucing Scratch maju memakai Bendera Hijau & blok Motion.
2. Menambahkan suara Meong memakai kategori Sound!`,

  `Blok Ajaib #1 — Bendera Hijau (Events):
Bentuknya melengkung seperti Topi di paling atas. Perintah akan mulai berjalan saat Bendera Hijau diklik!`,

  `Blok Ajaib #2 — Gerak Maju (Motion):
Blok biru "move ( ) steps" menggerakkan karakter maju. Ubah angka 10 menjadi 50 atau 100 supaya langkahnya terlihat lebar!`,

  `Blok Ajaib #3 — Suara Meong (Sound):
Klik kategori Pink (Sound), lalu tarik blok "start sound [ Meow ]"! Coba klik tombol "Tes Bunyi Meong!" di layar!`,

  `Permainan Cepat! Ayo tebak bersama:
Susunan blok mana yang bisa berjalan saat Bendera Hijau diklik — Pilihan A (dengan blok Topi Bendera Hijau) atau Pilihan B (tanpa blok Topi)?`,

  `Jurus Merangkai Puzzle ke Bawah:
1. Taruh "when Bendera clicked" di paling atas.
2. Tempel "move 50 steps" tepat di bawahnya.
3. Tempel "start sound Meow" di paling bawah!`,

  `Tips Jagoan Kode Pertama Scratch 3.0:
BOLEH ubah angka 10 menjadi 50/100 dan tes dengan Bendera Hijau.
JANGAN biarkan balok terpisah jauh tidak menempel, atau mengecilkan volume laptop sampai habis!`,

  `Misi Praktik Kucing Scratch Jalan & Meong!
Klik Bendera Hijau pada panggung slide atau di Scratch 3.0 anak untuk melihat Kucing Scratch melangkah maju sambil berbunyi Meong!`,

  `Hore! Kode Pertamamu di Scratch 3.0 Berhasil! 🎉🏅
Selamat meraih Lencana Coder Pemula Scratch 3.0 di Pertemuan 34!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 34 — Langkah Pertama di Scratch 3.0!',
  createdAt: '2026-11-16T15:15:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03BlokEvents,
  Slide04BlokMotion,
  Slide05BlokSound,
  Slide06AyoTebak,
  Slide07RangkaiPuzzle,
  Slide08TipsKode,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
