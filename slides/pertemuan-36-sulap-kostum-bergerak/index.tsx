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
const SLIDE_ID = 'pertemuan-36-sulap-kostum-bergerak';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj36-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-9px); }
}
@keyframes cpj36-shake {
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

/** Playful magic sparkle wand chime */
function playMagicWandChime() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [587.33, 739.99, 880, 1174.66].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + i * 0.06;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.18, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.2);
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
const SCRATCH_LOOKS = '#9966FF';
const SCRATCH_SOUND = '#CF63CF';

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

const AppleSvg = ({ size = 100 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M50 26 C50 14, 62 12, 68 18" stroke="#65A30D" strokeWidth={4} strokeLinecap="round" fill="none" />
    <ellipse cx="62" cy="18" rx="10" ry="5" fill="#84CC16" stroke={CPJ.charcoal} strokeWidth={2.4} transform="rotate(-15 62 18)" />
    <path d="M50 32 C34 26, 18 38, 22 60 C25 80, 40 88, 50 84 C60 88, 75 80, 78 60 C82 38, 66 26, 50 32 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.5} />
    <ellipse cx="36" cy="48" rx="4" ry="8" fill="rgba(255,255,255,0.45)" transform="rotate(15 36 48)" />
  </svg>
);

const ScratchCatWalkSvg = ({ size = 110, pose = 1 }: { size?: number; pose?: 1 | 2 }) => (
  <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
    <ellipse cx="70" cy="128" rx="34" ry="7" fill="rgba(30,30,44,0.14)" />
    <path d="M40 100 C20 96, 14 78, 25 69 C32 63, 38 71, 35 78 C33 83, 38 90, 46 90" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinecap="round" />
    {pose === 1 ? (
      <>
        <ellipse cx="47" cy="120" rx="12" ry="7" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} transform="rotate(-12 47 120)" />
        <ellipse cx="93" cy="118" rx="12" ry="7" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} transform="rotate(14 93 118)" />
      </>
    ) : (
      <>
        <ellipse cx="61" cy="122" rx="11" ry="7" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} />
        <ellipse cx="81" cy="116" rx="11" ry="7" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} transform="rotate(-14 81 116)" />
      </>
    )}
    <ellipse cx="70" cy="96" rx="25" ry="23" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="70" cy="98" rx="14" ry="14" fill={CPJ.white} />
    <path d={pose === 1 ? 'M46 86 C32 82, 28 96, 40 99' : 'M46 88 C39 98, 44 106, 52 103'} fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
    <path d={pose === 1 ? 'M94 84 C110 78, 112 64, 102 60' : 'M94 88 C102 96, 98 106, 89 102'} fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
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

const ParrotSvg = ({ size = 95, wingUp = true }: { size?: number; wingUp?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 110 110" fill="none">
    <path d="M26 66 L10 88 L28 84 L38 72 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
    {wingUp ? (
      <path d="M48 48 C34 18, 60 10, 74 36 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.4} strokeLinejoin="round" />
    ) : (
      <path d="M44 58 C34 86, 62 94, 72 64 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.4} strokeLinejoin="round" />
    )}
    <ellipse cx="56" cy="58" rx="22" ry="18" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <circle cx="74" cy="40" r="16" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <circle cx="77" cy="37" r="4.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2} />
    <circle cx="78" cy="37" r="2" fill={CPJ.charcoal} />
    <path d="M88 38 C98 40, 100 50, 88 50 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
  </svg>
);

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

const Scratch3BlockPill = ({
  bg,
  children,
  scale = 1,
  activeGlow = false,
}: {
  bg: string;
  children: ReactNode;
  scale?: number;
  activeGlow?: boolean;
}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(8 * scale),
      height: Math.round(48 * scale),
      padding: `0 ${Math.round(18 * scale)}px`,
      borderRadius: Math.round(10 * scale),
      background: bg,
      border: `2.8px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(18 * scale),
      fontWeight: 700,
      color: CPJ.white,
      boxShadow: activeGlow ? `0 0 0 5px ${CPJ.sunnyLight}` : undefined,
    }}
  >
    {children}
  </div>
);

const Scratch3RepeatCostumeStack = ({ scale = 1 }: { scale?: number }) => (
  <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}>
    <Scratch3HatFlagBlock scale={scale} />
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
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: Math.round(18 * scale), fontWeight: 700, color: CPJ.white, ...row, gap: 6 }}>
        <span>repeat</span>
        <span style={{ padding: '1px 10px', borderRadius: 99, background: CPJ.white, color: CPJ.charcoal }}>10</span>
      </div>
      <div style={{ borderLeft: `${Math.round(12 * scale)}px solid ${SCRATCH_CTRL}`, display: 'flex', flexDirection: 'column', gap: 3, paddingLeft: 4 }}>
        <Scratch3BlockPill bg={SCRATCH_BLUE} scale={scale}>
          <span>move</span>
          <span style={{ padding: '1px 10px', borderRadius: 99, background: CPJ.white, color: CPJ.charcoal }}>15</span>
          <span>steps</span>
        </Scratch3BlockPill>
        <Scratch3BlockPill bg={SCRATCH_LOOKS} scale={scale}>
          <span>next costume</span>
        </Scratch3BlockPill>
        <Scratch3BlockPill bg={SCRATCH_CTRL} scale={scale}>
          <span>wait</span>
          <span style={{ padding: '1px 10px', borderRadius: 99, background: CPJ.white, color: CPJ.charcoal }}>0.2</span>
          <span>seconds</span>
        </Scratch3BlockPill>
      </div>
    </div>
  </div>
);

/** Authentic Scratch 3.0 Costume Magic Playground (Code + Costumes Tab + Stage) */
const AuthenticScratch3CostumeUI = ({
  activeTab = 'code',
  running = true,
  withWait = true,
  onToggleRun,
  onSwitchTab,
  width = '100%',
  height = '100%',
  compact = false,
}: {
  activeTab?: 'code' | 'costumes';
  running?: boolean;
  withWait?: boolean;
  onToggleRun?: () => void;
  onSwitchTab?: (t: 'code' | 'costumes') => void;
  width?: number | string;
  height?: number | string;
  compact?: boolean;
}) => {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (!running) return;
    const ms = withWait ? 340 : 65;
    const id = setInterval(() => {
      setFrame((f) => (f + 1) % 6);
    }, ms);
    return () => clearInterval(id);
  }, [running, withWait]);

  const pose: 1 | 2 = frame % 2 === 0 ? 1 : 2;
  const wingUp = frame % 2 === 0;
  const xPct = 10 + frame * 9;

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 24,
        background: '#E5F0FF',
        border: `3px solid ${CPJ.lavenderLight}`,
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
          <div style={{ ...row, gap: 4 }}>
            <button
              type="button"
              onClick={() => onSwitchTab?.('code')}
              className="cpj-card-btn"
              style={{
                padding: '3px 11px',
                borderRadius: '8px 8px 0 0',
                background: activeTab === 'code' ? CPJ.white : 'transparent',
                color: activeTab === 'code' ? SCRATCH_BLUE : '#DBEAFE',
                border: 'none',
                fontSize: 12,
                fontWeight: 800,
              }}
            >
              Kode
            </button>
            <button
              type="button"
              onClick={() => onSwitchTab?.('costumes')}
              className="cpj-card-btn"
              style={{
                padding: '3px 11px',
                borderRadius: '8px 8px 0 0',
                background: activeTab === 'costumes' ? CPJ.white : '#FEF9C3',
                color: activeTab === 'costumes' ? SCRATCH_LOOKS : CPJ.charcoal,
                border: `2px solid ${CPJ.sunny}`,
                fontSize: 12,
                fontWeight: 800,
              }}
            >
              Costumes
            </button>
          </div>
        </div>
        <span style={{ fontSize: 12, fontWeight: 800, color: CPJ.white }}>Sulap Kostum</span>
      </div>

      <div style={{ flex: 1, display: 'flex', minHeight: 0, padding: 10, gap: 10 }}>
        {!compact && (
          activeTab === 'costumes' ? (
            <div style={{ flex: 1.15, borderRadius: 16, background: CPJ.white, border: `3px solid ${CPJ.sunny}`, padding: 12, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 15, fontWeight: 700, color: SCRATCH_LOOKS }}>
                Tab Costumes (Pose Kucing &amp; Burung)
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <div style={{ flex: 1, borderRadius: 14, background: '#EFF6FF', border: `2px solid ${SCRATCH_BLUE}`, padding: 10, ...centerCol, gap: 4 }}>
                  <ScratchCatWalkSvg size={82} pose={1} />
                  <span style={{ fontSize: 12, fontWeight: 800 }}>costume1</span>
                </div>
                <div style={{ flex: 1, borderRadius: 14, background: '#F3EEFF', border: `2px solid ${SCRATCH_LOOKS}`, padding: 10, ...centerCol, gap: 4 }}>
                  <ScratchCatWalkSvg size={82} pose={2} />
                  <span style={{ fontSize: 12, fontWeight: 800 }}>costume2</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <div style={{ flex: 1, borderRadius: 14, background: '#ECFDF5', border: `2px solid ${CPJ.teal}`, padding: 8, ...centerCol, gap: 2 }}>
                  <ParrotSvg size={64} wingUp />
                  <span style={{ fontSize: 11, fontWeight: 800 }}>parrot-a</span>
                </div>
                <div style={{ flex: 1, borderRadius: 14, background: '#ECFDF5', border: `2px solid ${CPJ.teal}`, padding: 8, ...centerCol, gap: 2 }}>
                  <ParrotSvg size={64} wingUp={false} />
                  <span style={{ fontSize: 11, fontWeight: 800 }}>parrot-b</span>
                </div>
              </div>
            </div>
          ) : (
            <div
              style={{
                flex: 1.1,
                borderRadius: 16,
                backgroundColor: CPJ.white,
                backgroundImage: 'radial-gradient(#CBD5E1 1.4px, transparent 1.4px)',
                backgroundSize: '18px 18px',
                border: '2px solid #CBD5E1',
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 800, color: CPJ.muted, marginBottom: 6 }}>Area Kode</div>
              <Scratch3RepeatCostumeStack scale={0.72} />
            </div>
          )
        )}

        <div style={{ flex: 1.05, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ height: 40, borderRadius: 12, background: CPJ.white, border: '2px solid #CBD5E1', padding: '0 10px', ...row, justifyContent: 'space-between' }}>
            <div style={{ ...row, gap: 8 }}>
              <button
                type="button"
                onClick={onToggleRun}
                className="cpj-card-btn"
                title="Mulai Animasi"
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
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 12, fontWeight: 700, color: SCRATCH_LOOKS }}>
              Kostum {pose}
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
            <div style={{ position: 'absolute', left: `${xPct}%`, top: '10%', transition: 'left 240ms linear' }}>
              <ParrotSvg size={compact ? 94 : 84} wingUp={wingUp} />
            </div>
            <div style={{ position: 'absolute', left: `${xPct}%`, bottom: '10%', transition: 'left 240ms linear' }}>
              <ScratchCatWalkSvg size={compact ? 110 : 98} pose={pose} />
            </div>
          </div>

          <div style={{ height: 50, borderRadius: 14, background: CPJ.white, border: '2px solid #CBD5E1', padding: '0 12px', ...row, justifyContent: 'space-between' }}>
            <span style={{ fontSize: 12, fontWeight: 800 }}>Kucing &amp; Burung</span>
            <span style={{ fontSize: 12, fontWeight: 800, color: withWait ? CPJ.teal : CPJ.coral }}>
              {withWait ? 'wait (0.2)' : 'Tanpa wait!'}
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
          Sulap <Highlight color={CPJ.sunnyBright}>Kostum</Highlight>
          <br />
          <Highlight color={CPJ.lavenderLight}>Bergerak!</Highlight>
        </>
      }
      subtitle="Menghidupkan Langkah Kucing & Kepakan Burung"
      previews={[
        {
          label: 'Kostum',
          borderColor: CPJ.lavender,
          visual: (
            <div style={{ ...row, gap: 4 }}>
              <ScratchCatWalkSvg size={54} pose={1} />
              <ScratchCatWalkSvg size={54} pose={2} />
            </div>
          ),
        },
        {
          label: 'Burung',
          borderColor: CPJ.teal,
          visual: <ParrotSvg size={70} wingUp />,
        },
        {
          label: 'repeat',
          borderColor: CPJ.sunny,
          visual: <Scratch3BlockPill bg={SCRATCH_LOOKS} scale={0.56}><span>next costume</span></Scratch3BlockPill>,
        },
      ]}
      heroVisual={
        <AuthenticScratch3CostumeUI
          compact
          activeTab="code"
          running={live && running}
          withWait
          onToggleRun={() => {
            playMagicWandChime();
            setRunning((r) => !r);
          }}
          width="100%"
          height={520}
        />
      }
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 02 — Misi Hari Ini
// ============================================================================
const Slide02Misi: Page = () => (
  <StandardSlide
    theme="lavenderPeach"
    title={
      <>
        Apa Misi <Highlight color={CPJ.lavenderLight}>Sulap</Highlight> Hari Ini?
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
            background: '#F3EEFF',
            border: `4px solid ${CPJ.lavenderLight}`,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 24px', borderRadius: 99, background: SCRATCH_LOOKS, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 1
          </span>
          <div style={{ ...centerCol, gap: 16 }}>
            <Scratch3BlockPill bg={SCRATCH_LOOKS} scale={1.15}>
              <span>next costume</span>
            </Scratch3BlockPill>
            <div style={{ ...row, gap: 12 }}>
              <ScratchCatWalkSvg size={95} pose={1} />
              <ScratchCatWalkSvg size={95} pose={2} />
            </div>
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Kenali Tab Costumes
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
          <div style={{ ...row, gap: 12 }}>
            <ScratchCatWalkSvg size={120} pose={1} />
            <ParrotSvg size={115} wingUp />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Hidupkan Gerak Kartun
          </span>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Kenali tab <InlineHighlight color={CPJ.lavenderLight}>Costumes</InlineHighlight>
      </>,
      <>
        Pakai blok <InlineHighlight color={CPJ.tealLight}>next costume</InlineHighlight>
      </>,
      <>Animasi halus pakai repeat</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Rahasia Kartun: Apa Itu Kostum?
// ============================================================================
const Slide03TabCostumes: Page = () => (
  <StandardSlide
    theme="skyMint"
    title={
      <>
        Mengenal Tab <Highlight color={CPJ.lavenderLight}>Costumes!</Highlight>
      </>
    }
    visual={<AuthenticScratch3CostumeUI activeTab="costumes" running width="100%" height="100%" />}
    descTitle="Buku Flipbook:"
    bullets={[
      <>
        Klik tab <InlineHighlight color={CPJ.lavenderLight}>Costumes</InlineHighlight>
      </>,
      <>
        Satu Sprite punya <InlineHighlight>banyak pose</InlineHighlight>
      </>,
      <>Ditukar cepat jadi bergerak</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 04 — Blok Ungu Baru: Next Costume (Looks)
// ============================================================================
const Slide04BlokNextCostume: Page = () => {
  const [flip, setFlip] = useState(false);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Blok Ungu <Highlight color={CPJ.lavenderLight}>next costume</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: '#F3EEFF',
            border: `4px solid ${CPJ.lavenderLight}`,
            padding: 32,
            ...centerCol,
            justifyContent: 'space-around',
          }}
        >
          <button
            type="button"
            onClick={() => {
              playMagicWandChime();
              setFlip((f) => !f);
            }}
            className="cpj-card-btn"
            style={{ background: 'transparent', border: 'none', padding: 0 }}
          >
            <Scratch3BlockPill bg={SCRATCH_LOOKS} scale={1.65} activeGlow>
              <span>next costume (Klik!)</span>
            </Scratch3BlockPill>
          </button>

          <div style={{ width: '100%', padding: '26px 32px', borderRadius: 28, background: '#ECFDF5', border: `4px solid ${CPJ.tealLight}`, ...row, justifyContent: 'space-around' }}>
            <div style={{ ...centerCol, gap: 10 }}>
              <ScratchCatWalkSvg size={160} pose={flip ? 2 : 1} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
                {flip ? 'costume2' : 'costume1'}
              </span>
            </div>
            <div style={{ ...centerCol, gap: 10 }}>
              <ParrotSvg size={150} wingUp={!flip} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
                {flip ? 'parrot-b' : 'parrot-a'}
              </span>
            </div>
          </div>
        </div>
      }
      descTitle="Blok Looks:"
      bullets={[
        <>
          Kategori <InlineHighlight color={CPJ.lavenderLight}>Ungu (Looks)</InlineHighlight>
        </>,
        <>
          Ganti ke <InlineHighlight color={CPJ.tealLight}>pose berikutnya</InlineHighlight>
        </>,
        <>Klik blok ungunya untuk coba</>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 05 — Rahasia Animator: Pakai Jeda (wait)!
// ============================================================================
const Slide05JurusWait: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Kenapa Harus Pakai <Highlight color={CPJ.sunnyBright}>wait (0.2)?</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div
          style={{
            flex: 1,
            borderRadius: 28,
            background: '#FEF2F2',
            border: `4px solid ${CPJ.coralLight}`,
            padding: '24px 36px',
            ...row,
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: '#B91C1C' }}>
              Tanpa Jeda (Ngebut!)
            </span>
            <span style={{ fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
              Ganti kostum terlalu cepat sampai buram
            </span>
          </div>
          <Scratch3BlockPill bg={SCRATCH_LOOKS} scale={1.15}><span>next costume</span></Scratch3BlockPill>
        </div>

        <div
          style={{
            flex: 1,
            borderRadius: 28,
            background: '#ECFDF5',
            border: `4px solid ${CPJ.tealLight}`,
            padding: '24px 36px',
            ...row,
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: '#047857' }}>
              Pakai wait (0.2) seconds
            </span>
            <span style={{ fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
              Langkah &amp; sayap terlihat jelas dan halus
            </span>
          </div>
          <div style={{ ...row, gap: 16 }}>
            <Scratch3BlockPill bg={SCRATCH_CTRL} scale={1.15} activeGlow>
              <span>wait</span>
              <span style={{ padding: '2px 12px', borderRadius: 99, background: CPJ.white, color: CPJ.charcoal }}>0.2</span>
              <span>seconds</span>
            </Scratch3BlockPill>
            <ParrotSvg size={105} wingUp />
          </div>
        </div>
      </div>
    }
    descTitle="Jurus Jeda:"
    bullets={[
      <>
        Tanpa wait jadi <InlineHighlight color="#FECACA">terlalu cepat</InlineHighlight>
      </>,
      <>
        Pakai <InlineHighlight color={CPJ.tealLight}>wait (0.2)</InlineHighlight> biar halus
      </>,
      <>Gerakan terlihat jelas</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 06 — Permainan Cepat: Blok Apa Agar Tidak Terlalu Ngebut?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Blok Mana Biar <Highlight color={CPJ.sunnyBright}>Gerakan Jelas?</Highlight>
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
              playMagicWandChime();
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

            <Scratch3BlockPill bg={SCRATCH_CTRL} scale={1.22}>
              <span>wait</span>
              <span style={{ padding: '2px 12px', borderRadius: 99, background: CPJ.white, color: CPJ.charcoal }}>0.2</span>
              <span>seconds</span>
            </Scratch3BlockPill>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
              Blok Jeda (Wait)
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
              animation: picked === 'B' ? 'cpj36-shake 0.35s ease' : undefined,
            }}
          >
            <span style={{ padding: '8px 22px', borderRadius: 99, background: '#FECACA', fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
              PILIHAN B
            </span>

            <Scratch3BlockPill bg={SCRATCH_SOUND} scale={1.22}>
              <span>start sound Meow</span>
            </Scratch3BlockPill>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
              Blok Suara (Sound)
            </span>
          </button>
        </div>
      }
      descTitle={
        picked === 'A' ? (
          <>
            Pas <Highlight color={CPJ.tealLight}>Banget!</Highlight>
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
            <InlineHighlight color={CPJ.tealLight}>wait 0.2</InlineHighlight> bikin animasi halus
          </>
        ) : picked === 'B' ? (
          <>
            <InlineHighlight color="#FECACA">Sound</InlineHighlight> hanya membunyikan suara
          </>
        ) : (
          <>Cari blok pengatur jeda</>
        ),
      ]}
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Resep Sulap: Rangkai di Dalam repeat!
// ============================================================================
const Slide07ResepRepeat: Page = () => (
  <StandardSlide
    theme="lavenderPeach"
    title={
      <>
        Masukkan ke Dalam <Highlight color={CPJ.lavenderLight}>repeat!</Highlight>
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
            background: '#F3EEFF',
            border: `4px solid ${CPJ.lavenderLight}`,
            ...centerCol,
          }}
        >
          <Scratch3RepeatCostumeStack scale={1.2} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {[
            { num: '1', bg: '#FEF9C3', badge: CPJ.sunny, text: 'Atas: when Bendera clicked' },
            { num: '2', bg: '#FFF7ED', badge: CPJ.orange, text: 'Peluk: repeat (10)' },
            { num: '3', bg: '#EFF6FF', badge: SCRATCH_BLUE, text: 'Isi: move 15 + next costume + wait 0.2' },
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
    descTitle="Resep Sulap:"
    bullets={[
      <>
        1. <InlineHighlight>Bendera Hijau</InlineHighlight>
      </>,
      <>
        2. <InlineHighlight color={CPJ.orangeLight}>repeat (10)</InlineHighlight>
      </>,
      <>
        3. <InlineHighlight color={CPJ.lavenderLight}>next costume</InlineHighlight> + wait
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 08 — Tips Jagoan Sulap Kostum (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsSulap: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Rahasia Karakter <Highlight color={CPJ.tealLight}>Hidup Seperti Kartun</Highlight>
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
            <ParrotSvg size={130} wingUp />
            <ParrotSvg size={130} wingUp={false} />
          </div>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#047857' }}>
            Pilih Sprite 2 kostum + wait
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

          <div style={{ ...row, gap: 20 }}>
            <AppleSvg size={120} />
            <Scratch3BlockPill bg={SCRATCH_LOOKS} scale={0.95}><span>next costume</span></Scratch3BlockPill>
          </div>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#B91C1C' }}>
            Jangan pilih Sprite 1 kostum
          </span>
        </div>
      </div>
    }
    descTitle="Tips Animator:"
    bullets={[
      <>
        Pilih Sprite <InlineHighlight color={CPJ.tealLight}>2+ kostum</InlineHighlight>
      </>,
      <>
        Pasang <InlineHighlight>wait (0.2)</InlineHighlight> di bawahnya
      </>,
      <>
        Jangan taruh di <InlineHighlight color="#FECACA">luar repeat</InlineHighlight>
      </>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Hidupkan Kucing & Burung!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const live = useIsActivePage();
  const [running, setRunning] = useState(true);
  const [withWait, setWithWait] = useState(true);

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight color={CPJ.tealLight}>Sulap Kostum Bergerak!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ flex: 1, minHeight: 0 }}>
            <AuthenticScratch3CostumeUI
              activeTab="code"
              running={live && running}
              withWait={withWait}
              onToggleRun={() => setRunning((r) => !r)}
              width="100%"
              height="100%"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 20 }}>
            <button
              type="button"
              onClick={() => {
                playMagicWandChime();
                setWithWait((w) => !w);
              }}
              className="cpj-card-btn"
              style={{
                padding: '14px 30px',
                borderRadius: 18,
                background: withWait ? CPJ.teal : CPJ.coral,
                color: CPJ.white,
                border: 'none',
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 25,
                fontWeight: 700,
              }}
            >
              {withWait ? 'Pakai wait (0.2)' : 'Tanpa wait!'}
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
          1. Siapkan <InlineHighlight color={CPJ.skyLight}>Kucing &amp; Burung</InlineHighlight>
        </>,
        <>
          2. Rangkai <InlineHighlight>repeat (10)</InlineHighlight> + wait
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
// SLIDE 10 — Lencana Juara Pertemuan 36
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight color={CPJ.sunnyBright}>Animator Kartun Hebat!</Highlight>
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
          <div style={{ ...row, gap: 36, animation: live ? 'cpj36-float 3.2s ease-in-out infinite' : undefined }}>
            <svg width={260} height={260} viewBox="0 0 240 240" fill="none">
              <path d="M84 152 L66 222 L98 202 L114 224 L118 160 Z" fill={SCRATCH_LOOKS} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <path d="M156 152 L174 222 L142 202 L126 224 L122 160 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="120" cy="108" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
              <circle cx="120" cy="108" r="68" fill="#F3EEFF" stroke={CPJ.charcoal} strokeWidth={3.5} />
              <rect x="74" y="72" width="92" height="70" rx="12" fill={SCRATCH_LOOKS} stroke={CPJ.charcoal} strokeWidth={4} />
              <rect x="82" y="82" width="12" height="10" rx="2" fill={CPJ.white} />
              <rect x="82" y="102" width="12" height="10" rx="2" fill={CPJ.white} />
              <rect x="82" y="122" width="12" height="10" rx="2" fill={CPJ.white} />
              <rect x="146" y="82" width="12" height="10" rx="2" fill={CPJ.white} />
              <rect x="146" y="102" width="12" height="10" rx="2" fill={CPJ.white} />
              <rect x="146" y="122" width="12" height="10" rx="2" fill={CPJ.white} />
              <polygon points="120,86 125,97 137,99 128,107 130,119 120,113 110,119 112,107 103,99 115,97" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.5} />
            </svg>

            <ScratchCatWalkSvg size={190} pose={1} />
            <ParrotSvg size={145} wingUp />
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
            Lencana Master Sulap Kostum
          </div>
        </div>
      }
      descTitle="Animator Cilik!"
      bullets={[
        <>
          Bisa pakai <InlineHighlight color={CPJ.lavenderLight}>next costume</InlineHighlight>
        </>,
        <>
          Pakai <InlineHighlight color={CPJ.tealLight}>wait (0.2)</InlineHighlight> halus
        </>,
        <>Karakter hidup seperti kartun!</>,
      ]}
      mascot="jump"
    />
  );
};

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 36 — Sulap Kostum Bergerak! ✨🐱🐦
Hari ini kita menjadi Animator Kartun yang menghidupkan langkah kaki Kucing Scratch & kepakan sayap Burung!`,

  `Dua misi sulap hari ini:
1. Mengenal Tab Costumes & Blok Ungu "next costume".
2. Menghidupkan gerak kaki & sayap di dalam blok "repeat"!`,

  `Rahasia Kartun — Apa Itu Kostum?
Klik tab Costumes di kiri atas! Satu karakter bisa punya beberapa gambar pose seperti buku flipbook (costume1, costume2, parrot-a, parrot-b)!`,

  `Blok Ungu Baru — next costume (Looks):
Klik kategori Ungu (Looks), lalu tarik blok "next costume"! Coba klik langsung blok ungunya di slide untuk melihat Kucing & Burung berganti pose!`,

  `Rahasia Animator — Kenapa Harus Pakai wait (0.2)?
Tanpa jeda, kostum berganti terlalu ngebut sampai mata tak sempat melihat. Dengan "wait (0.2) seconds", gerakan terlihat jelas dan halus!`,

  `Permainan Cepat! Ayo tebak bersama:
Blok mana biar pergantian kostum terlihat jelas — Pilihan A (Blok Jeda wait 0.2 seconds) atau Pilihan B (Blok Suara)?`,

  `Resep Sulap Rangkai di Dalam repeat (10):
1. Atas: when Bendera clicked
2. Peluk: repeat (10)
3. Isi dalamnya: move (15) steps -> next costume -> wait (0.2) seconds!`,

  `Tips Jagoan Sulap Kostum:
BOLEH pilih Sprite yang punya 2 kostum atau lebih, dan taruh wait (0.2) tepat di bawah next costume.
JANGAN memilih Sprite yang cuma punya 1 kostum (seperti Apel), atau menaruh next costume di luar repeat!`,

  `Misi Praktik Hidupkan Kucing & Burung!
Ajak siswa menekan tombol "Pakai wait (0.2) / Tanpa wait!" pada slide untuk membandingkan kelancaran animasi!`,

  `Hore! Kamu Animator Kartun Hebat! 🎉🏅
Selamat meraih Lencana Master Sulap Kostum di Pertemuan 36!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 36 — Sulap Kostum Bergerak!',
  createdAt: '2026-11-16T15:25:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03TabCostumes,
  Slide04BlokNextCostume,
  Slide05JurusWait,
  Slide06AyoTebak,
  Slide07ResepRepeat,
  Slide08TipsSulap,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
