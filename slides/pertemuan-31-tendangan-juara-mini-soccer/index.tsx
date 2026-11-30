import { useState, type CSSProperties } from 'react';
import type { Page, SlideMeta } from '@slides/core';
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

// Keep complete kit imports available
void CleanCanvas;
void SlideHeading;
void WhiteBox;
void BulletList;
void BikoCorner;
void abs;

const STYLE_ID = 'cpj-p31-soccer-css';

const SCOPED_CSS = `
@keyframes cpj31-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-9px); }
}
@keyframes cpj31-hop {
  0%, 100% { transform: translateY(0px) scale(1); }
  45% { transform: translateY(-16px) scale(1.06); }
}
@keyframes cpj31-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-3deg); }
  75% { transform: translateX(7px) rotate(3deg); }
}
@keyframes cpj31-goal-pop {
  0% { transform: scale(0.6) rotate(-6deg); opacity: 0.7; }
  60% { transform: scale(1.16) rotate(4deg); opacity: 1; }
  100% { transform: scale(1) rotate(0deg); opacity: 1; }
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

/** Playful stadium fanfare chime when kicking or scoring a goal */
function playGoalFanfare(goal = false) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const seq = goal ? [523.25, 659.25, 783.99, 1046.5] : [300];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + i * 0.08;
      osc.type = goal ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.24, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.24);
    });
    setTimeout(() => {
      void ctx.close();
    }, 650);
  } catch {
    // Ignore audio blocks
  }
}

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const WHITE = CPJ.white;
const CHARCOAL = CPJ.charcoal;
const MUTED = CPJ.muted;
const TEAL = CPJ.teal;
const TEAL_SOFT = CPJ.tealLight;
const CORAL = CPJ.coral;
const CORAL_SOFT = CPJ.coralLight;
const SUNNY = CPJ.sunnyBright;
const SUNNY_SOFT = CPJ.sunnyLight;
const LAVENDER = CPJ.lavender;
const LAVENDER_SOFT = CPJ.lavenderLight;
const SKY = CPJ.sky;
const SKY_SOFT = CPJ.skyLight;
const ORANGE = CPJ.orange;

const row: CSSProperties = { display: 'flex', alignItems: 'center' };
const centerCol: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
};

// ============================================================================
// Inline Micro-Icons (Custom SVGs)
// ============================================================================
const ArrowRightSvg = ({ size = 34, color = CHARCOAL }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <path d="M7 18 H27 M20 10 L28 18 L20 26" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CheckSvg = ({ size = 28, color = TEAL }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <circle cx="18" cy="18" r="15" fill={color} stroke={CHARCOAL} strokeWidth={2.5} />
    <path d="M11 18.5 L16 23.5 L25 13.5" stroke={WHITE} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CrossSvg = ({ size = 28, color = CORAL }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <circle cx="18" cy="18" r="15" fill={color} stroke={CHARCOAL} strokeWidth={2.5} />
    <path d="M12.5 12.5 L23.5 23.5 M23.5 12.5 L12.5 23.5" stroke={WHITE} strokeWidth={3.5} strokeLinecap="round" />
  </svg>
);

const QuestionSvg = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
    <path
      d="M15 16 C15 11, 29 11, 29 17 C29 21, 22 22, 22 27"
      stroke={CHARCOAL}
      strokeWidth={4.5}
      strokeLinecap="round"
    />
    <circle cx="22" cy="34" r="3" fill={CHARCOAL} />
  </svg>
);

const MiniHouseSvg = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M4 11 L12 4 L20 11 V20 H14 V14 H10 V20 H4 Z" fill={WHITE} stroke={CHARCOAL} strokeWidth={2} strokeLinejoin="round" />
  </svg>
);

const MiniFullscreenSvg = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M4 9 V4 H9 M15 4 H20 V9 M20 15 V20 H15 M9 20 H4 V15" stroke={CHARCOAL} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MiniGridSvg = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="4" y="4" width="16" height="16" rx="3" stroke={CHARCOAL} strokeWidth={2} />
    <line x1="12" y1="4" x2="12" y2="20" stroke={CHARCOAL} strokeWidth={1.8} />
    <line x1="4" y1="12" x2="20" y2="12" stroke={CHARCOAL} strokeWidth={1.8} />
  </svg>
);

const MiniLandscapeSvg = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="3" y="4" width="18" height="16" rx="3" fill={SKY_SOFT} stroke={CHARCOAL} strokeWidth={2} />
    <path d="M4 17 L10 11 L15 15 L18 12 L20 17 Z" fill={TEAL} />
  </svg>
);

const MiniAbcSvg = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <text x="3" y="16" fontSize="11" fontWeight="800" fill={CHARCOAL}>Ab</text>
  </svg>
);

const MiniResetSvg = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M6 12 A6 6 0 1 1 8.5 17" stroke={CHARCOAL} strokeWidth={2.3} strokeLinecap="round" />
    <path d="M6 8 V12.5 H10.5" stroke={CHARCOAL} strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MiniFlagSvg = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <line x1="6" y1="4" x2="6" y2="20" stroke={CHARCOAL} strokeWidth={2.4} strokeLinecap="round" />
    <path d="M6 5 C11 3, 15 7, 19 5 V13 C15 15, 11 11, 6 13 Z" fill={TEAL} stroke={CHARCOAL} strokeWidth={1.8} strokeLinejoin="round" />
  </svg>
);

const MiniPlusCircleSvg = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <circle cx="14" cy="14" r="11" fill={SKY_SOFT} stroke={CHARCOAL} strokeWidth={2.2} />
    <path d="M14 9 V19 M9 14 H19" stroke={CHARCOAL} strokeWidth={2.4} strokeLinecap="round" />
  </svg>
);

// ============================================================================
// Reusable Pertemuan 31 Visuals (Soccer Field, Ball, Goal, Star, Tic, Blocks)
// ============================================================================
const SoccerBallSvg = ({ size = 62 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <ellipse cx="40" cy="72" rx="22" ry="5" fill="rgba(30,30,44,0.16)" />
    <circle cx="40" cy="40" r="30" fill={WHITE} stroke={CHARCOAL} strokeWidth={4} />
    <polygon points="40,25 53,34 48,49 32,49 27,34" fill={CHARCOAL} />
    <path d="M40 25 V10 M53 34 L67 28 M48 49 L57 63 M32 49 L23 63 M27 34 L13 28" stroke={CHARCOAL} strokeWidth={3.5} strokeLinecap="round" />
  </svg>
);

const SoccerGoalSvg = ({ width = 88, height = 112 }: { width?: number; height?: number }) => (
  <svg width={width} height={height} viewBox="0 0 96 120" fill="none">
    <path d="M16 110 V20 H82 V110" fill={SKY_SOFT} fillOpacity={0.55} stroke={WHITE} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 110 V20 H82 V110" fill="none" stroke={CHARCOAL} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    {[34, 52, 68].map((x) => (
      <line key={x} x1={x} y1="22" x2={x} y2="110" stroke={CHARCOAL} strokeWidth={2} opacity={0.45} />
    ))}
    {[44, 68, 90].map((y) => (
      <line key={y} x1="18" y1={y} x2="80" y2={y} stroke={CHARCOAL} strokeWidth={2} opacity={0.45} />
    ))}
  </svg>
);

const ScoreStarSvg = ({ size = 56, active = true }: { size?: number; active?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={{ opacity: active ? 1 : 0.25, transition: 'opacity 260ms ease, transform 260ms ease' }}>
    <polygon
      points="40,6 49,26 71,29 55,44 59,66 40,56 21,66 25,44 9,29 31,26"
      fill={SUNNY}
      stroke={CHARCOAL}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <circle cx="34" cy="36" r="2.8" fill={CHARCOAL} />
    <circle cx="46" cy="36" r="2.8" fill={CHARCOAL} />
    <path d="M35 44 Q40 48 45 44" stroke={CHARCOAL} strokeWidth={2.8} strokeLinecap="round" fill="none" />
  </svg>
);

const SoccerFieldBackdropSvg = () => (
  <svg width="100%" height="100%" viewBox="0 0 520 260" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="520" height="122" fill="#DBEAFE" />
    <circle cx="448" cy="40" r="22" fill={SUNNY} stroke={CHARCOAL} strokeWidth={2.8} />
    <path d="M58 50 C58 40, 74 36, 82 44 C90 34, 110 38, 110 50 Z" fill={WHITE} stroke={CHARCOAL} strokeWidth={2.4} />
    <rect x="0" y="122" width="520" height="138" fill="#4ADE80" stroke={CHARCOAL} strokeWidth={2.8} />
    <rect x="85" y="122" width="85" height="138" fill="#22C55E" fillOpacity={0.38} />
    <rect x="260" y="122" width="85" height="138" fill="#22C55E" fillOpacity={0.38} />
    <rect x="435" y="122" width="85" height="138" fill="#22C55E" fillOpacity={0.38} />
    <line x1="20" y1="145" x2="500" y2="145" stroke={WHITE} strokeWidth={3} opacity={0.85} />
    <circle cx="260" cy="195" r="34" stroke={WHITE} strokeWidth={3} opacity={0.8} />
  </svg>
);

const GoalBurstBadge = ({ size = 86 }: { size?: number }) => (
  <div
    style={{
      width: size,
      height: size,
      position: 'relative',
      ...centerCol,
      animation: 'cpj31-goal-pop 0.55s ease-in-out infinite alternate',
    }}
  >
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: 'absolute', inset: 0 }}>
      <path
        d="M50 4 L60 26 L84 14 L74 38 L96 48 L74 60 L86 84 L62 74 L50 96 L38 74 L14 84 L26 60 L4 48 L26 38 L16 14 L40 26 Z"
        fill={SUNNY}
        stroke={CHARCOAL}
        strokeWidth={4}
        strokeLinejoin="round"
      />
    </svg>
    <span
      style={{
        position: 'relative',
        zIndex: 2,
        fontFamily: 'var(--osd-font-display)',
        fontSize: Math.round(size * 0.21),
        fontWeight: 700,
        color: CORAL,
      }}
    >
      GOOOL!
    </span>
  </div>
);

const TicCatSvg = ({ size = 128, waving = false }: { size?: number; waving?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
    <ellipse cx="70" cy="126" rx="34" ry="7" fill="rgba(30,30,44,0.14)" />
    <path d="M96 98 C118 96, 126 76, 114 66 C106 60, 100 68, 104 75 C106 80, 100 88, 92 88" fill={ORANGE} stroke={CHARCOAL} strokeWidth={4} strokeLinecap="round" />
    <ellipse cx="56" cy="118" rx="11" ry="7" fill={SUNNY} stroke={CHARCOAL} strokeWidth={3.6} />
    <ellipse cx="84" cy="118" rx="11" ry="7" fill={SUNNY} stroke={CHARCOAL} strokeWidth={3.6} />
    <ellipse cx="70" cy="95" rx="27" ry="24" fill={ORANGE} stroke={CHARCOAL} strokeWidth={4} />
    <ellipse cx="70" cy="97" rx="16" ry="15" fill={SUNNY_SOFT} />
    <path d={waving ? 'M44 82 C26 74, 22 58, 30 52 C37 47, 45 58, 46 72' : 'M45 86 C32 90, 32 104, 42 104 C48 104, 50 96, 48 88'} fill={ORANGE} stroke={CHARCOAL} strokeWidth={3.8} strokeLinecap="round" />
    <path d="M94 86 C107 90, 107 104, 97 104 C91 104, 89 96, 91 88" fill={ORANGE} stroke={CHARCOAL} strokeWidth={3.8} strokeLinecap="round" />
    <path d="M38 50 L36 18 L60 36 Z" fill={ORANGE} stroke={CHARCOAL} strokeWidth={4} strokeLinejoin="round" />
    <path d="M102 50 L104 18 L80 36 Z" fill={ORANGE} stroke={CHARCOAL} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx="70" cy="57" rx="34" ry="29" fill={ORANGE} stroke={CHARCOAL} strokeWidth={4} />
    <ellipse cx="70" cy="66" rx="22" ry="15" fill={WHITE} />
    <circle cx="57" cy="53" r="5" fill={CHARCOAL} />
    <circle cx="83" cy="53" r="5" fill={CHARCOAL} />
    <circle cx="58.5" cy="51.2" r="1.8" fill={WHITE} />
    <circle cx="84.5" cy="51.2" r="1.8" fill={WHITE} />
    <polygon points="66,60 74,60 70,65" fill={CORAL} />
    <path d="M62 67 Q70 74 78 67" stroke={CHARCOAL} strokeWidth={3.2} strokeLinecap="round" fill="none" />
  </svg>
);

type SoccerBlockKind =
  | 'start-flag'
  | 'start-tap'
  | 'start-bump'
  | 'send-yellow'
  | 'recv-yellow'
  | 'move-right'
  | 'move-left'
  | 'hop'
  | 'turn-right'
  | 'speed-fast'
  | 'sound-goal'
  | 'show'
  | 'hide'
  | 'grow'
  | 'say-goal';

const ScratchJrBlock = ({
  kind,
  num = 2,
  scale = 1,
  activeGlow = false,
}: {
  kind: SoccerBlockKind;
  num?: number;
  scale?: number;
  activeGlow?: boolean;
}) => {
  const isTrigger = kind === 'start-flag' || kind === 'start-tap' || kind === 'start-bump' || kind === 'recv-yellow';
  const fill = isTrigger || kind === 'send-yellow'
    ? SUNNY
    : kind === 'move-right' || kind === 'move-left' || kind === 'hop' || kind === 'turn-right'
      ? SKY
      : kind === 'sound-goal'
        ? TEAL
        : kind === 'speed-fast'
          ? ORANGE
          : LAVENDER;

  const w = Math.round(134 * scale);
  const h = Math.round(118 * scale);

  const pathData = isTrigger
    ? 'M30 16 H110 C118 16 124 22 124 30 V48 C134 48 134 74 124 74 V92 C124 100 118 106 110 106 H24 C14 106 8 98 8 88 V38 C8 25 18 16 30 16 Z'
    : 'M14 16 H110 C118 16 124 22 124 30 V48 C134 48 134 74 124 74 V92 C124 100 118 106 110 106 H14 V74 C24 74 24 48 14 48 V16 Z';

  const hasNumber = kind === 'move-right' || kind === 'move-left' || kind === 'hop';

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        filter: activeGlow ? 'drop-shadow(0 0 12px rgba(251, 191, 36, 0.95))' : undefined,
        transform: activeGlow ? 'scale(1.07)' : 'scale(1)',
        transition: 'transform 180ms ease, filter 180ms ease',
      }}
    >
      <svg width={w} height={h} viewBox="0 0 140 120">
        <path d={pathData} fill={fill} stroke={CHARCOAL} strokeWidth={5} strokeLinejoin="round" />

        {kind === 'start-flag' && (
          <>
            <line x1="48" y1="30" x2="48" y2="90" stroke={CHARCOAL} strokeWidth={5.5} strokeLinecap="round" />
            <path d="M50 33 C68 27, 84 40, 98 35 V62 C84 68, 68 54, 50 61 Z" fill={TEAL} stroke={CHARCOAL} strokeWidth={3.2} strokeLinejoin="round" />
          </>
        )}

        {kind === 'start-tap' && (
          <>
            <circle cx="56" cy="44" r="10.5" fill={WHITE} stroke={CHARCOAL} strokeWidth={2.6} />
            <path d="M38 80 C38 60, 74 60, 74 80 Z" fill={WHITE} stroke={CHARCOAL} strokeWidth={2.6} strokeLinejoin="round" />
            <path d="M72 58 L92 73 L85 77 L95 90 L87 94 L77 81 L71 86 Z" fill={CORAL} stroke={CHARCOAL} strokeWidth={2.6} strokeLinejoin="round" />
          </>
        )}

        {kind === 'start-bump' && (
          <>
            <circle cx="48" cy="43" r="10" fill={WHITE} stroke={CHARCOAL} strokeWidth={2.8} />
            <path d="M31 82 C31 61, 65 61, 65 82 Z" fill={WHITE} stroke={CHARCOAL} strokeWidth={2.8} strokeLinejoin="round" />
            <circle cx="86" cy="43" r="10" fill={SKY_SOFT} stroke={CHARCOAL} strokeWidth={2.8} />
            <path d="M69 82 C69 61, 103 61, 103 82 Z" fill={SKY_SOFT} stroke={CHARCOAL} strokeWidth={2.8} strokeLinejoin="round" />
            <polygon points="67,54 73,63 61,63" fill={CORAL} />
          </>
        )}

        {kind === 'send-yellow' && (
          <>
            <rect x="30" y="38" width="76" height="48" rx="8" fill={SUNNY_SOFT} stroke={CHARCOAL} strokeWidth={3.5} />
            <path d="M32 41 L68 65 L104 41" fill="none" stroke={CHARCOAL} strokeWidth={3.2} strokeLinejoin="round" />
          </>
        )}

        {kind === 'recv-yellow' && (
          <>
            <path d="M32 50 L68 25 L104 50 V88 H32 Z" fill={WHITE} stroke={CHARCOAL} strokeWidth={3.5} strokeLinejoin="round" />
            <rect x="46" y="38" width="44" height="28" rx="4" fill={SUNNY} stroke={CHARCOAL} strokeWidth={2.5} />
            <path d="M32 50 L68 72 L104 50 V88 H32 Z" fill={SUNNY_SOFT} stroke={CHARCOAL} strokeWidth={3.5} strokeLinejoin="round" />
          </>
        )}

        {kind === 'move-right' && (
          <path d="M36 52 H72 V37 L102 60 L72 83 V68 H36 Z" fill={WHITE} stroke={CHARCOAL} strokeWidth={3.2} strokeLinejoin="round" />
        )}

        {kind === 'move-left' && (
          <path d="M102 52 H66 V37 L36 60 L66 83 V68 H102 Z" fill={WHITE} stroke={CHARCOAL} strokeWidth={3.2} strokeLinejoin="round" />
        )}

        {kind === 'hop' && (
          <path d="M40 76 C40 34, 88 34, 88 68 M76 58 L88 71 L98 56" fill="none" stroke={WHITE} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        )}

        {kind === 'turn-right' && (
          <path d="M46 65 A24 24 0 1 1 88 73 M88 86 V70 H72" fill="none" stroke={WHITE} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        )}

        {kind === 'speed-fast' && (
          <>
            <path d="M42 40 L94 40 M50 56 L100 56 M40 72 L88 72" stroke={WHITE} strokeWidth={5} strokeLinecap="round" />
            <circle cx="88" cy="56" r="13" fill={SUNNY} stroke={CHARCOAL} strokeWidth={2.8} />
          </>
        )}

        {kind === 'sound-goal' && (
          <>
            <path d="M32 52 H46 L66 35 V83 L46 66 H32 Z" fill={WHITE} stroke={CHARCOAL} strokeWidth={2.8} strokeLinejoin="round" />
            <path d="M74 46 Q83 59 74 72" fill="none" stroke={SUNNY} strokeWidth={4.5} strokeLinecap="round" />
            <path d="M84 37 Q98 59 84 81" fill="none" stroke={WHITE} strokeWidth={4} strokeLinecap="round" />
          </>
        )}

        {kind === 'show' && (
          <>
            <circle cx="69" cy="43" r="11" fill={WHITE} stroke={CHARCOAL} strokeWidth={3} />
            <path d="M47 84 C47 61, 91 61, 91 84 Z" fill={WHITE} stroke={CHARCOAL} strokeWidth={3} strokeLinejoin="round" />
          </>
        )}

        {kind === 'hide' && (
          <>
            <circle cx="69" cy="43" r="11" fill="rgba(255,255,255,0.22)" stroke={WHITE} strokeWidth={4} strokeDasharray="6 4.5" />
            <path d="M47 84 C47 61, 91 61, 91 84 Z" fill="rgba(255,255,255,0.22)" stroke={WHITE} strokeWidth={4} strokeDasharray="7 5" strokeLinejoin="round" />
          </>
        )}

        {kind === 'grow' && (
          <>
            <circle cx="69" cy="60" r="22" fill={WHITE} stroke={CHARCOAL} strokeWidth={3} />
            <path d="M36 60 H26 M32 54 L25 60 L32 66" fill="none" stroke={SUNNY_SOFT} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M102 60 H112 M106 54 L113 60 L106 66" fill="none" stroke={SUNNY_SOFT} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}

        {kind === 'say-goal' && (
          <>
            <rect x="28" y="34" width="80" height="44" rx="16" fill={WHITE} stroke={CHARCOAL} strokeWidth={3.2} />
            <polygon points="48,77 42,91 62,77" fill={WHITE} stroke={CHARCOAL} strokeWidth={2.8} strokeLinejoin="round" />
            <circle cx="52" cy="56" r="4.2" fill={CHARCOAL} />
            <circle cx="68" cy="56" r="4.2" fill={CHARCOAL} />
            <circle cx="84" cy="56" r="4.2" fill={CHARCOAL} />
          </>
        )}
      </svg>

      {hasNumber && (
        <div
          style={{
            marginTop: Math.round(-16 * scale),
            minWidth: Math.round(42 * scale),
            height: Math.round(28 * scale),
            borderRadius: Math.round(9 * scale),
            background: WHITE,
            border: `2.6px solid ${CHARCOAL}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: Math.round(17 * scale),
            fontWeight: 700,
            ...centerCol,
            padding: '0 6px',
            zIndex: 2,
          }}
        >
          {num}
        </div>
      )}
    </div>
  );
};

/** Authentic ScratchJr Workspace for Playable Mini Soccer Game */
const AuthenticScratchJrSoccerUI = ({
  kickPhase,
  selectedChar = 'cat',
  onSelectChar,
  onKickBall,
  onReset,
  width = '100%',
  height = '100%',
}: {
  kickPhase: 'ready' | 'kicking' | 'goal';
  selectedChar?: 'cat' | 'ball' | 'goal' | 'star';
  onSelectChar?: (c: 'cat' | 'ball' | 'goal' | 'star') => void;
  onKickBall?: () => void;
  onReset?: () => void;
  width?: number | string;
  height?: number | string;
}) => {
  const catLeft = kickPhase === 'kicking' ? '20%' : '8%';
  const ballLeft = kickPhase === 'ready' ? '28%' : kickPhase === 'kicking' ? '44%' : '76%';

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 22,
        background: '#CBD5E1',
        border: `3px solid ${CHARCOAL}`,
        padding: 12,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        boxSizing: 'border-box',
      }}
    >
      {/* Top Toolbar */}
      <div
        style={{
          height: 46,
          borderRadius: 14,
          background: '#DBEAFE',
          border: `2.5px solid ${CHARCOAL}`,
          padding: '0 12px',
          ...row,
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div style={{ ...row, gap: 8 }}>
          <div style={{ width: 34, height: 32, borderRadius: 9, background: '#93C5FD', border: `2px solid ${CHARCOAL}`, ...centerCol }}>
            <MiniHouseSvg size={18} />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 16, fontWeight: 700, color: '#1E3A8A' }}>
            ScratchJr
          </span>
        </div>

        <div style={{ ...row, gap: 6 }}>
          <div style={{ width: 34, height: 32, borderRadius: 9, background: SUNNY_SOFT, border: `2px solid ${SUNNY}`, ...centerCol }}>
            <MiniFullscreenSvg size={18} />
          </div>
          <div style={{ width: 34, height: 32, borderRadius: 9, background: WHITE, border: `2px solid ${CHARCOAL}`, ...centerCol }}>
            <MiniGridSvg size={18} />
          </div>
          <div style={{ width: 34, height: 32, borderRadius: 9, background: WHITE, border: `2px solid ${CHARCOAL}`, ...centerCol }}>
            <MiniLandscapeSvg size={18} />
          </div>
          <div style={{ width: 34, height: 32, borderRadius: 9, background: WHITE, border: `2px solid ${CHARCOAL}`, ...centerCol }}>
            <MiniAbcSvg size={18} />
          </div>
          <button
            type="button"
            onClick={onReset}
            className="cpj-card-btn"
            title="Reset Game"
            style={{ width: 36, height: 32, borderRadius: 9, background: WHITE, border: `2px solid ${CHARCOAL}`, boxShadow: CPJ.softShadow, ...centerCol, padding: 0 }}
          >
            <MiniResetSvg size={18} />
          </button>
          <button
            type="button"
            onClick={onReset}
            className="cpj-card-btn"
            title="Bendera Hijau"
            style={{ width: 42, height: 32, borderRadius: 9, background: TEAL_SOFT, border: `2px solid ${TEAL}`, boxShadow: CPJ.softShadow, ...centerCol, padding: 0 }}
          >
            <MiniFlagSvg size={18} />
          </button>
        </div>

        <div style={{ padding: '4px 12px', borderRadius: 10, background: kickPhase === 'goal' ? SUNNY : WHITE, border: `2px solid ${CHARCOAL}`, fontFamily: 'var(--osd-font-display)', fontSize: 14, fontWeight: 700 }}>
          {kickPhase === 'goal' ? 'GOOOL!' : 'Klik Kucing Tic!'}
        </div>
      </div>

      {/* Middle 3-Column Row */}
      <div style={{ flex: 1, display: 'flex', gap: 10, minHeight: 0 }}>
        {/* Left 4 Characters Sidebar */}
        <div style={{ width: 92, borderRadius: 16, background: '#E2E8F0', border: `2.5px solid ${CHARCOAL}`, padding: 6, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-around', gap: 6 }}>
          {[
            { id: 'cat' as const, node: <TicCatSvg size={38} /> },
            { id: 'ball' as const, node: <SoccerBallSvg size={34} /> },
            { id: 'goal' as const, node: <SoccerGoalSvg width={36} height={40} /> },
            { id: 'star' as const, node: <ScoreStarSvg size={36} /> },
          ].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelectChar?.(c.id)}
              className="cpj-card-btn"
              style={{
                width: '100%',
                height: 54,
                borderRadius: 12,
                background: WHITE,
                border: `${selectedChar === c.id ? 3 : 2}px solid ${selectedChar === c.id ? SUNNY : CHARCOAL}`,
                boxShadow: CPJ.softShadow,
                ...centerCol,
                padding: 0,
              }}
            >
              {c.node}
            </button>
          ))}
        </div>

        {/* Center Soccer Pitch Stage */}
        <div style={{ flex: 1, borderRadius: 18, border: `3px solid ${CHARCOAL}`, position: 'relative', overflow: 'hidden' }}>
          <SoccerFieldBackdropSvg />

          {/* Score Star in top-right sky */}
          <div
            style={{
              position: 'absolute',
              right: '14%',
              top: '6%',
              transform: kickPhase === 'goal' ? 'scale(1.3)' : 'scale(0.85)',
              transition: 'transform 300ms ease',
              zIndex: 3,
            }}
          >
            <ScoreStarSvg size={58} active={kickPhase === 'goal'} />
          </div>

          {/* Clickable Kucing Tic */}
          <button
            type="button"
            onClick={onKickBall}
            className="cpj-card-btn"
            title="Klik untuk Menendang!"
            style={{
              position: 'absolute',
              left: catLeft,
              bottom: '10%',
              background: 'transparent',
              border: 'none',
              padding: 0,
              transition: 'left 250ms ease',
              animation: kickPhase === 'goal' ? 'cpj31-hop 1s ease-in-out infinite' : undefined,
              zIndex: 4,
            }}
          >
            <TicCatSvg size={112} waving={kickPhase === 'goal'} />
          </button>

          {/* Soccer Ball */}
          <div
            style={{
              position: 'absolute',
              left: ballLeft,
              bottom: '14%',
              transition: 'left 420ms cubic-bezier(0.22, 1, 0.36, 1)',
              zIndex: 4,
            }}
          >
            <SoccerBallSvg size={52} />
          </div>

          {/* Soccer Goal Net */}
          <div style={{ position: 'absolute', right: '6%', bottom: '10%', zIndex: 3 }}>
            <SoccerGoalSvg width={86} height={110} />
          </div>

          {/* GOOOL! Burst */}
          {kickPhase === 'goal' && (
            <div style={{ position: 'absolute', left: '42%', top: '16%', zIndex: 5 }}>
              <GoalBurstBadge size={96} />
            </div>
          )}
        </div>

        {/* Right Page Thumbnail */}
        <div style={{ width: 92, borderRadius: 16, background: WHITE, border: `2.5px solid ${CHARCOAL}`, padding: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <div style={{ width: '100%', height: 60, borderRadius: 12, border: `2.5px solid ${SUNNY}`, overflow: 'hidden', position: 'relative' }}>
            <SoccerFieldBackdropSvg />
            <span style={{ position: 'absolute', right: 3, top: 3, width: 20, height: 20, borderRadius: 99, background: SUNNY, border: `2px solid ${CHARCOAL}`, fontFamily: 'var(--osd-font-display)', fontSize: 12, fontWeight: 700, ...centerCol }}>
              1
            </span>
          </div>
          <MiniPlusCircleSvg size={26} />
        </div>
      </div>

      {/* Bottom Coding Area */}
      <div
        style={{
          height: 136,
          borderRadius: 16,
          background: WHITE,
          border: `2.5px solid ${CHARCOAL}`,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        <div style={{ height: 34, background: '#E0F2FE', borderBottom: `2px solid ${CHARCOAL}`, padding: '0 12px', ...row, justifyContent: 'space-between' }}>
          <div style={{ ...row, gap: 7 }}>
            {[SUNNY, SKY, LAVENDER, TEAL, ORANGE, CORAL].map((c, idx) => (
              <span
                key={idx}
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: 99,
                  background: c,
                  border: `2px solid ${CHARCOAL}`,
                  display: 'inline-block',
                }}
              />
            ))}
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 14, fontWeight: 700, color: MUTED }}>
            {selectedChar === 'cat'
              ? 'Kode Kucing Tic: Tendang dan Selebrasi'
              : selectedChar === 'ball'
                ? 'Kode Bola: Melesat ke Gawang!'
                : selectedChar === 'goal'
                  ? 'Kode Gawang: Suara Gol + Kirim Amplop Kuning'
                  : 'Kode Bintang Skor: Sembunyi lalu Muncul dan Membesar!'}
          </span>
        </div>

        <div style={{ flex: 1, padding: '6px 12px', ...row, justifyContent: 'center', alignItems: 'flex-start', overflow: 'hidden' }}>
          {selectedChar === 'cat' && (
            <div style={{ ...row, alignItems: 'flex-start' }}>
              <ScratchJrBlock kind="start-tap" scale={0.64} />
              <div style={{ marginLeft: -8 }}><ScratchJrBlock kind="move-right" num={2} scale={0.64} /></div>
              <div style={{ marginLeft: -8 }}><ScratchJrBlock kind="move-left" num={2} scale={0.64} /></div>
            </div>
          )}
          {selectedChar === 'ball' && (
            <div style={{ ...row, alignItems: 'flex-start' }}>
              <ScratchJrBlock kind="start-bump" scale={0.64} />
              <div style={{ marginLeft: -8 }}><ScratchJrBlock kind="speed-fast" scale={0.64} /></div>
              <div style={{ marginLeft: -8 }}><ScratchJrBlock kind="move-right" num={6} scale={0.64} /></div>
            </div>
          )}
          {selectedChar === 'goal' && (
            <div style={{ ...row, alignItems: 'flex-start' }}>
              <ScratchJrBlock kind="start-bump" scale={0.64} />
              <div style={{ marginLeft: -8 }}><ScratchJrBlock kind="sound-goal" scale={0.64} /></div>
              <div style={{ marginLeft: -8 }}><ScratchJrBlock kind="send-yellow" scale={0.64} /></div>
            </div>
          )}
          {selectedChar === 'star' && (
            <div style={{ ...row, alignItems: 'flex-start' }}>
              <ScratchJrBlock kind="recv-yellow" scale={0.64} />
              <div style={{ marginLeft: -8 }}><ScratchJrBlock kind="show" scale={0.64} /></div>
              <div style={{ marginLeft: -8 }}><ScratchJrBlock kind="grow" scale={0.64} /></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// SLIDE 01 — Sampul Pertemuan (CoverSlide)
// ============================================================================
const Slide01Cover: Page = () => {
  const [kickPhase, setKickPhase] = useState<'ready' | 'kicking' | 'goal'>('ready');

  const handleKick = () => {
    playGoalFanfare(false);
    setKickPhase('kicking');
    setTimeout(() => {
      playGoalFanfare(true);
      setKickPhase('goal');
    }, 380);
  };

  return (
    <CoverSlide
      title={
        <>
          <Highlight>Tendangan Juara</Highlight>
          <br />
          Mini Soccer!
        </>
      }
      subtitle="Bikin game sepak bola seru lengkap dengan selebrasi gol dan bintang skor!"
      previews={[
        {
          label: 'Tendang Bola',
          borderColor: TEAL,
          visual: <SoccerBallSvg size={54} />,
        },
        {
          label: 'Wasit Gawang',
          borderColor: SKY,
          visual: <SoccerGoalSvg width={50} height={64} />,
        },
        {
          label: 'Bintang Skor',
          borderColor: SUNNY,
          visual: <ScoreStarSvg size={58} active />,
        },
      ]}
      heroVisual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ flex: 1, minHeight: 0 }}>
            <AuthenticScratchJrSoccerUI
              kickPhase={kickPhase}
              onKickBall={handleKick}
              onReset={() => setKickPhase('ready')}
              width="100%"
              height="100%"
            />
          </div>
          <div style={{ ...row, justifyContent: 'center', gap: 12, flexShrink: 0 }}>
            <button
              type="button"
              onClick={handleKick}
              className="cpj-card-btn"
              style={{
                padding: '10px 24px',
                borderRadius: 16,
                background: TEAL,
                color: WHITE,
                border: `2.5px solid ${CHARCOAL}`,
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              {kickPhase === 'goal' ? 'Tendang Lagi!' : 'Klik Kucing Tic!'}
            </button>
          </div>
        </div>
      }
      mascot="wave"
    />
  );
};

// ============================================================================
// SLIDE 02 — Misi Hari Ini (2 Kartu Misi Besar)
// ============================================================================
const Slide02Misi: Page = () => (
  <StandardSlide
    theme="skyMint"
    title={
      <>
        Apa Misi Kita <InlineHighlight>Hari Ini?</InlineHighlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', gap: 28 }}>
        <div
          style={{
            flex: 1,
            borderRadius: 24,
            background: TEAL_SOFT,
            border: `3px solid ${CHARCOAL}`,
            padding: '28px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <div style={{ padding: '8px 22px', borderRadius: 99, background: TEAL, color: WHITE, border: `2.5px solid ${CHARCOAL}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
            MISI 1
          </div>
          <div style={{ width: 280, height: 220, borderRadius: 24, background: WHITE, border: `2.5px solid ${CHARCOAL}`, ...row, justifyContent: 'center', gap: 12 }}>
            <SoccerBallSvg size={64} />
            <ArrowRightSvg size={38} />
            <SoccerGoalSvg width={78} height={96} />
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.24, color: CHARCOAL }}>
            Game Mini Soccer &amp; Selebrasi Gol
          </div>
        </div>

        <div
          style={{
            flex: 1,
            borderRadius: 24,
            background: SUNNY_SOFT,
            border: `3px solid ${CHARCOAL}`,
            padding: '28px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <div style={{ padding: '8px 22px', borderRadius: 99, background: SUNNY, color: CHARCOAL, border: `2.5px solid ${CHARCOAL}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
            MISI 2
          </div>
          <div style={{ width: 280, height: 220, borderRadius: 24, background: WHITE, border: `2.5px solid ${CHARCOAL}`, ...row, justifyContent: 'center', gap: 8 }}>
            <ScoreStarSvg size={64} />
            <ScoreStarSvg size={82} />
            <ScoreStarSvg size={64} />
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.24, color: CHARCOAL }}>
            Munculkan Bintang Skor Saat Gol
          </div>
        </div>
      </div>
    }
    descTitle="Dua Misi Seru"
    bullets={[
      'Bikin game sepak bola mini',
      'Tambah selebrasi dan bintang skor',
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Langkah #1: Siapkan Lapangan & 4 Karakter!
// ============================================================================
const Slide03SiapkanLapangan: Page = () => (
  <StandardSlide
    theme="sunnySky"
    title={
      <>
        Siapkan <InlineHighlight>Lapangan</InlineHighlight> &amp; <InlineHighlight color="#D1FAE5">4 Karakter!</InlineHighlight>
      </>
    }
    visual={
      <AuthenticScratchJrSoccerUI kickPhase="ready" selectedChar="cat" width="100%" height="100%" />
    }
    descTitle="4 Karakter Lapangan"
    bullets={[
      'Pasang latar lapangan hijau',
      'Tambah Tic, Bola, dan Gawang',
      'Taruh Bintang Skor di langit',
    ]}
    mascot="laptop"
  />
);

// ============================================================================
// SLIDE 04 — Jurus Tendangan Juara!
// ============================================================================
const Slide04JurusTendangan: Page = () => (
  <StandardSlide
    theme="mintSky"
    title={
      <>
        Tendang Bola <InlineHighlight>Melesat Kencang!</InlineHighlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div
          style={{
            flex: 1,
            borderRadius: 24,
            background: SUNNY_SOFT,
            border: `3px solid ${CHARCOAL}`,
            padding: '22px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 16 }}>
            <TicCatSvg size={84} />
            <div style={{ padding: '8px 20px', borderRadius: 99, background: SUNNY, border: `2.5px solid ${CHARCOAL}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
              Kode Kucing Tic
            </div>
          </div>
          <div style={{ ...row, alignItems: 'flex-start' }}>
            <ScratchJrBlock kind="start-tap" scale={1.08} />
            <div style={{ marginLeft: -14 }}><ScratchJrBlock kind="move-right" num={2} scale={1.08} /></div>
            <div style={{ marginLeft: -14 }}><ScratchJrBlock kind="move-left" num={2} scale={1.08} /></div>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            borderRadius: 24,
            background: SKY_SOFT,
            border: `3px solid ${CHARCOAL}`,
            padding: '22px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 16 }}>
            <SoccerBallSvg size={76} />
            <div style={{ padding: '8px 20px', borderRadius: 99, background: SKY, color: WHITE, border: `2.5px solid ${CHARCOAL}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
              Kode Bola
            </div>
          </div>
          <div style={{ ...row, alignItems: 'flex-start' }}>
            <ScratchJrBlock kind="start-bump" scale={1.08} activeGlow />
            <div style={{ marginLeft: -14 }}><ScratchJrBlock kind="speed-fast" scale={1.08} activeGlow /></div>
            <div style={{ marginLeft: -14 }}><ScratchJrBlock kind="move-right" num={6} scale={1.08} /></div>
          </div>
        </div>
      </div>
    }
    descTitle="Kerja Sama Tendang"
    bullets={[
      'Diklik: Tic maju lalu mundur',
      'Tabrakan: bola melesat kencang',
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 05 — Rahasia Wasit Gol: Gawang Kirim Amplop!
// ============================================================================
const Slide05WasitGol: Page = () => (
  <StandardSlide
    theme="lavenderPeach"
    title={
      <>
        Gawang <InlineHighlight>Bersorak &ldquo;GOOOL!&rdquo;</InlineHighlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', gap: 22 }}>
        <div style={{ width: '100%', flex: 1, borderRadius: 24, border: `3px solid ${CHARCOAL}`, position: 'relative', overflow: 'hidden' }}>
          <SoccerFieldBackdropSvg />
          <div style={{ position: 'absolute', inset: 0, ...row, justifyContent: 'center', alignItems: 'flex-end', paddingBottom: 28, gap: 24 }}>
            <SoccerBallSvg size={82} />
            <GoalBurstBadge size={110} />
            <SoccerGoalSvg width={120} height={154} />
          </div>
        </div>

        <div style={{ ...row, alignItems: 'flex-start', justifyContent: 'center' }}>
          <ScratchJrBlock kind="start-bump" scale={1.32} activeGlow />
          <div style={{ marginLeft: -18 }}><ScratchJrBlock kind="sound-goal" scale={1.32} /></div>
          <div style={{ marginLeft: -18 }}><ScratchJrBlock kind="send-yellow" scale={1.32} activeGlow /></div>
        </div>
      </div>
    }
    descTitle="Wasit Gawang Ajaib"
    bullets={[
      'Tabrakan bola berbunyi GOOOL!',
      'Kirim amplop kuning ke semua',
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 06 — Permainan Cepat: Blok Apa untuk Bintang Skor?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Blok Apa Biar <InlineHighlight>Bintang Skor Muncul?</InlineHighlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div
            style={{
              height: 150,
              borderRadius: 24,
              background: SUNNY_SOFT,
              border: `3px solid ${CHARCOAL}`,
              padding: '0 28px',
              ...row,
              justifyContent: 'center',
              gap: 22,
            }}
          >
            <ScratchJrBlock kind="recv-yellow" scale={0.86} />
            <ArrowRightSvg size={38} />
            <div
              style={{
                width: 118,
                height: 98,
                borderRadius: 20,
                background: picked === 'A' ? TEAL_SOFT : WHITE,
                border: `3px dashed ${picked === 'A' ? TEAL : CHARCOAL}`,
                ...centerCol,
              }}
            >
              {picked === 'A' ? <ScratchJrBlock kind="show" scale={0.78} /> : <QuestionSvg size={44} />}
            </div>
            <ArrowRightSvg size={38} />
            <ScratchJrBlock kind="sound-goal" scale={0.86} />
          </div>

          <div style={{ flex: 1, display: 'flex', gap: 28 }}>
            <button
              type="button"
              onClick={() => {
                playGoalFanfare(true);
                setPicked('A');
              }}
              className="cpj-card-btn"
              style={{
                flex: 1,
                borderRadius: 28,
                background: picked === 'A' ? TEAL_SOFT : WHITE,
                border: `3.5px solid ${picked === 'A' ? TEAL : CHARCOAL}`,
                boxShadow: CPJ.softShadow,
                padding: 24,
                ...centerCol,
                gap: 14,
                position: 'relative',
              }}
            >
              <div style={{ ...abs(20, 18), padding: '6px 16px', borderRadius: 99, background: TEAL_SOFT, border: `2px solid ${CHARCOAL}`, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
                PILIHAN A
              </div>
              <div style={{ marginTop: 18 }}>
                <ScratchJrBlock kind="show" scale={1.36} />
              </div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CHARCOAL }}>
                Blok Muncul (Show)
              </div>
              {picked === 'A' && (
                <div style={{ ...row, gap: 8, padding: '8px 18px', borderRadius: 99, background: TEAL, color: WHITE, border: `2px solid ${CHARCOAL}`, fontSize: 19, fontWeight: 800 }}>
                  <CheckSvg size={22} />
                  <span>Benar! Bintang Muncul!</span>
                </div>
              )}
            </button>

            <button
              type="button"
              onClick={() => setPicked('B')}
              className="cpj-card-btn"
              style={{
                flex: 1,
                borderRadius: 28,
                background: picked === 'B' ? CORAL_SOFT : WHITE,
                border: `3.5px solid ${picked === 'B' ? CORAL : CHARCOAL}`,
                boxShadow: CPJ.softShadow,
                padding: 24,
                ...centerCol,
                gap: 14,
                position: 'relative',
                animation: picked === 'B' ? 'cpj31-shake 0.35s ease' : undefined,
              }}
            >
              <div style={{ ...abs(20, 18), padding: '6px 16px', borderRadius: 99, background: CORAL_SOFT, border: `2px solid ${CHARCOAL}`, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
                PILIHAN B
              </div>
              <div style={{ marginTop: 18 }}>
                <ScratchJrBlock kind="hide" scale={1.36} />
              </div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CHARCOAL }}>
                Blok Sembunyi (Hide)
              </div>
              {picked === 'B' && (
                <div style={{ ...row, gap: 8, padding: '8px 18px', borderRadius: 99, background: CORAL, color: WHITE, border: `2px solid ${CHARCOAL}`, fontSize: 19, fontWeight: 800 }}>
                  <CrossSvg size={22} />
                  <span>Ups! Itu sembunyi!</span>
                </div>
              )}
            </button>
          </div>
        </div>
      }
      descTitle="Ayo Tebak Blok!"
      bullets={[
        'Gawang kirim amplop kuning',
        'Pilih blok pemuncul bintang',
      ]}
      mascot="thinking"
    />
  );
};

// ============================================================================
// SLIDE 07 — Jurus Bintang Skor & Selebrasi Gol!
// ============================================================================
const Slide07SelebrasiSkor: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Rangkai <InlineHighlight>Bintang Skor</InlineHighlight> &amp; <InlineHighlight color="#F3EEFF">Selebrasi!</InlineHighlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div
          style={{
            flex: 1,
            borderRadius: 24,
            background: SUNNY_SOFT,
            border: `3px solid ${CHARCOAL}`,
            padding: '20px 26px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 14 }}>
            <ScoreStarSvg size={50} />
            <div style={{ padding: '6px 20px', borderRadius: 99, background: SUNNY, border: `2.5px solid ${CHARCOAL}`, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
              KODE BINTANG SKOR
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ ...row, alignItems: 'flex-start' }}>
              <ScratchJrBlock kind="start-flag" scale={0.94} />
              <div style={{ marginLeft: -12 }}><ScratchJrBlock kind="hide" scale={0.94} /></div>
            </div>
            <div style={{ width: 3, height: 100, background: '#E2E8F0' }} />
            <div style={{ ...row, alignItems: 'flex-start' }}>
              <ScratchJrBlock kind="recv-yellow" scale={0.94} activeGlow />
              <div style={{ marginLeft: -12 }}><ScratchJrBlock kind="show" scale={0.94} activeGlow /></div>
              <div style={{ marginLeft: -12 }}><ScratchJrBlock kind="grow" scale={0.94} activeGlow /></div>
            </div>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            borderRadius: 24,
            background: LAVENDER_SOFT,
            border: `3px solid ${CHARCOAL}`,
            padding: '20px 26px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 14 }}>
            <TicCatSvg size={60} waving />
            <div style={{ padding: '6px 20px', borderRadius: 99, background: LAVENDER, color: WHITE, border: `2.5px solid ${CHARCOAL}`, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
              KODE SELEBRASI KUCING TIC
            </div>
          </div>

          <div style={{ ...row, alignItems: 'flex-start', justifyContent: 'center' }}>
            <ScratchJrBlock kind="recv-yellow" scale={1.04} activeGlow />
            <div style={{ marginLeft: -14 }}><ScratchJrBlock kind="hop" num={3} scale={1.04} /></div>
            <div style={{ marginLeft: -14 }}><ScratchJrBlock kind="turn-right" scale={1.04} /></div>
            <div style={{ marginLeft: -14 }}><ScratchJrBlock kind="say-goal" scale={1.04} /></div>
          </div>
        </div>
      </div>
    }
    descTitle="Bintang & Selebrasi"
    bullets={[
      'Bendera hijau: bintang sembunyi',
      'Amplop kuning: bintang muncul besar',
      'Tic lompat, putar, dan bersorak',
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 08 — Tips Jagoan Game Mini Soccer (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsSoccer: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia Tendanganmu <InlineHighlight>Selalu Gol!</InlineHighlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', gap: 26 }}>
        <div
          style={{
            flex: 1,
            borderRadius: 24,
            background: TEAL_SOFT,
            border: `3px solid ${CHARCOAL}`,
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 12 }}>
            <CheckSvg size={32} />
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#047857' }}>
              BOLEH
            </div>
          </div>
          <div style={{ fontSize: 25, fontWeight: 700, lineHeight: 1.35, color: CHARCOAL }}>
            Sejajarkan tinggi Kucing Tic, Bola, dan Gawang.
          </div>
          <div style={{ height: 260, borderRadius: 20, border: `3px solid ${TEAL}`, position: 'relative', overflow: 'hidden' }}>
            <SoccerFieldBackdropSvg />
            <div style={{ position: 'absolute', inset: 0, ...row, justifyContent: 'space-around', alignItems: 'flex-end', paddingBottom: 18 }}>
              <TicCatSvg size={110} />
              <SoccerBallSvg size={54} />
              <SoccerGoalSvg width={82} height={106} />
            </div>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            borderRadius: 24,
            background: CORAL_SOFT,
            border: `3px solid ${CHARCOAL}`,
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 12 }}>
            <CrossSvg size={32} />
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#B91C1C' }}>
              JANGAN
            </div>
          </div>
          <div style={{ fontSize: 25, fontWeight: 700, lineHeight: 1.35, color: CHARCOAL }}>
            Jangan taruh gawang melayang tinggi di langit.
          </div>
          <div style={{ height: 260, borderRadius: 20, background: WHITE, border: `3px solid ${CORAL}`, position: 'relative', overflow: 'hidden', ...row, justifyContent: 'space-around', alignItems: 'center', padding: '0 20px' }}>
            <div style={{ alignSelf: 'flex-end', marginBottom: 22 }}>
              <SoccerBallSvg size={64} />
            </div>
            <ArrowRightSvg size={42} color={CORAL} />
            <div style={{ alignSelf: 'flex-start', marginTop: 18 }}>
              <SoccerGoalSvg width={86} height={105} />
            </div>
          </div>
        </div>
      </div>
    }
    descTitle="Tips Tendangan Jitu"
    bullets={[
      'Sejajarkan posisi Tic dan gawang',
      'Sembunyikan bintang saat mulai',
      'Samakan warna amplop pesan',
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Mainkan Mini Soccer Buatanmu!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [kickPhase, setKickPhase] = useState<'ready' | 'kicking' | 'goal'>('ready');
  const [charTab, setCharTab] = useState<'cat' | 'ball' | 'goal' | 'star'>('cat');

  const handleKick = () => {
    playGoalFanfare(false);
    setKickPhase('kicking');
    setTimeout(() => {
      playGoalFanfare(true);
      setKickPhase('goal');
    }, 380);
  };

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Misi <InlineHighlight>Tendangan Juara Mini Soccer!</InlineHighlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ flex: 1, minHeight: 0 }}>
            <AuthenticScratchJrSoccerUI
              kickPhase={kickPhase}
              selectedChar={charTab}
              onSelectChar={setCharTab}
              onKickBall={handleKick}
              onReset={() => setKickPhase('ready')}
              width="100%"
              height="100%"
            />
          </div>
          <div style={{ ...row, justifyContent: 'center', gap: 16, flexShrink: 0 }}>
            <button
              type="button"
              onClick={handleKick}
              className="cpj-card-btn"
              style={{
                padding: '12px 28px',
                borderRadius: 18,
                background: TEAL,
                color: WHITE,
                border: `3px solid ${CHARCOAL}`,
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              Klik Kucing Tic!
            </button>
            <button
              type="button"
              onClick={() => setKickPhase('ready')}
              className="cpj-card-btn"
              style={{
                padding: '12px 24px',
                borderRadius: 18,
                background: SUNNY,
                color: CHARCOAL,
                border: `3px solid ${CHARCOAL}`,
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              Ulangi
            </button>
          </div>
        </div>
      }
      descTitle="Waktunya Praktik!"
      bullets={[
        'Pilih karakter di panel kiri',
        'Rangkai kode tendang dan gol',
        'Klik Tic dan cetak gol!',
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 31
// ============================================================================
const Slide10Lencana: Page = () => (
  <StandardSlide
    theme="celebrate"
    title={
      <>
        Hore! Kamu <InlineHighlight>Juara Game Olahraga!</InlineHighlight>
      </>
    }
    visual={
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 24,
          background: SUNNY_SOFT,
          border: `3px solid ${CHARCOAL}`,
          padding: 36,
          ...centerCol,
          justifyContent: 'space-between',
          textAlign: 'center',
        }}
      >
        <div style={{ ...row, gap: 34, animation: 'cpj31-float 3.2s ease-in-out infinite' }}>
          <svg width={270} height={270} viewBox="0 0 240 240" fill="none">
            <path d="M84 152 L66 222 L98 202 L114 224 L118 160 Z" fill={TEAL} stroke={CHARCOAL} strokeWidth={4} strokeLinejoin="round" />
            <path d="M156 152 L174 222 L142 202 L126 224 L122 160 Z" fill={SUNNY} stroke={CHARCOAL} strokeWidth={4} strokeLinejoin="round" />
            <circle cx="120" cy="108" r="82" fill={SUNNY} stroke={CHARCOAL} strokeWidth={5} />
            <circle cx="120" cy="108" r="68" fill={TEAL_SOFT} stroke={CHARCOAL} strokeWidth={3.5} />
            <circle cx="120" cy="108" r="38" fill={WHITE} stroke={CHARCOAL} strokeWidth={4} />
            <polygon points="120,89 136,100 130,119 110,119 104,100" fill={CHARCOAL} />
            <path d="M120 89 V70 M136 100 L153 93 M130 119 L141 136 M110 119 L99 136 M104 100 L87 93" stroke={CHARCOAL} strokeWidth={3.4} strokeLinecap="round" />
            <polygon points="74,64 78,73 88,74 80,81 82,91 74,86 66,91 68,81 60,74 70,73" fill={SUNNY} stroke={CHARCOAL} strokeWidth={2.2} />
            <polygon points="166,64 170,73 180,74 172,81 174,91 166,86 158,91 160,81 152,74 162,73" fill={SUNNY} stroke={CHARCOAL} strokeWidth={2.2} />
          </svg>
          <div style={{ animation: 'cpj31-hop 1.9s ease-in-out infinite' }}>
            <TicCatSvg size={200} waving />
          </div>
        </div>

        <div
          style={{
            padding: '14px 36px',
            borderRadius: 99,
            background: SUNNY,
            border: `3px solid ${CHARCOAL}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 32,
            fontWeight: 700,
            color: CHARCOAL,
          }}
        >
          Lencana Master Mini Soccer &amp; Bintang Skor
        </div>

        <div
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 28,
            fontWeight: 700,
            lineHeight: 1.38,
            color: CHARCOAL,
          }}
        >
          Kamu sudah jago bikin <InlineHighlight color="#D1FAE5">Game Sepak Bola &amp; Papan Skor!</InlineHighlight>
        </div>
      </div>
    }
    descTitle="Selamat Juara!"
    bullets={[
      'Game mini soccer sukses',
      'Bintang skor menyala saat gol',
      'Siap ke pesta arcade!',
    ]}
    mascot="jump"
  />
);

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 31 — Tendangan Juara Mini Soccer! ⚽🥅
Hari ini kita membuat game sepak bola seru lengkap dengan selebrasi gol & Bintang Skor!`,

  `Dua misi seru hari ini:
1. Bikin Game Mini Soccer lengkap dengan Selebrasi Gol.
2. Munculkan Bintang Skor otomatis di atas layar saat terjadi gol!`,

  `Langkah #1 — Siapkan Lapangan & 4 Karakter!
Pilih latar Lapangan Hijau / Taman, lalu tambahkan Kucing Tic, Bola Sepak, Gawang, dan Bintang Skor di pojok kanan atas.`,

  `Jurus Tendangan Juara:
- Kode Kucing Tic: Sentuh Karakter -> Maju 2 -> Mundur 2 (gerakan menendang).
- Kode Bola: Tabrakan -> Cepat -> Maju 6 (meluncur kencang ke gawang)!`,

  `Rahasia Wasit Gol: Gawang Kirim Amplop Kuning!
Di karakter Gawang, rangkai Tabrakan -> Suara "Goool!" -> Kirim Amplop Kuning!`,

  `Permainan Cepat! Ayo tebak bersama:
Saat Gol terjadi dan Amplop Kuning diterima Bintang Skor, blok apa untuk memunculkannya — Pilihan A (Show) atau Pilihan B (Hide)?`,

  `Jurus Bintang Skor & Selebrasi Gol:
- Bintang Skor: Bendera Hijau -> Sembunyi | Terima Amplop Kuning -> Muncul -> Membesar!
- Kucing Tic: Terima Amplop Kuning -> Lompat 3 -> Berputar -> Say "GOOOL!"`,

  `Tips Jagoan Game Mini Soccer:
BOLEH sejajarkan tinggi Tic, Bola, & Gawang, serta sembunyikan Bintang Skor saat mulai.
JANGAN taruh gawang melayang tinggi di langit, atau pakai warna amplop berbeda!`,

  `Waktunya Misi Praktik Tendangan Juara Mini Soccer!
Klik 4 karakter di panel kiri untuk melihat kodenya masing-masing, lalu klik Kucing Tic di lapangan untuk menendang bola hingga GOOOL!`,

  `Hore! Kamu Juara Pembuat Game Olahraga! 🎉🏅
Selamat meraih Lencana Master Mini Soccer & Bintang Skor di Pertemuan 31!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 31 — Tendangan Juara Mini Soccer!',
  createdAt: '2026-11-16T14:55:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03SiapkanLapangan,
  Slide04JurusTendangan,
  Slide05WasitGol,
  Slide06AyoTebak,
  Slide07SelebrasiSkor,
  Slide08TipsSoccer,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
