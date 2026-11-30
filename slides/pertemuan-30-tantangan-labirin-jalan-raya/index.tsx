import { useState, type CSSProperties } from 'react';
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

void CleanCanvas;
void SlideHeading;
void WhiteBox;
void BulletList;
void BikoCorner;
void abs;

const SLIDE_ID = 'pertemuan-30-tantangan-labirin-jalan-raya';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj30-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-3deg); }
  75% { transform: translateX(7px) rotate(3deg); }
}
@keyframes cpj30-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.8); }
  50% { box-shadow: 0 0 0 12px rgba(16, 185, 129, 0); }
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

/** Playful step blip or victory arpeggio for Maze Game */
function playMazeChime(win = false) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notesSeq = win ? [523.25, 659.25, 783.99, 1046.5] : [440];
    notesSeq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + i * 0.08;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.22, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.2);
    });
    setTimeout(() => {
      void ctx.close();
    }, 600);
  } catch {
    // Ignore audio blocks
  }
}

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const row: CSSProperties = { display: 'flex', alignItems: 'center' };
const centerCol: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
};

// ============================================================================
// Crisp Inline ScratchJr & Maze SVGs
// ============================================================================
const SjrToolbarIcon = ({
  kind,
  size = 20,
}: {
  kind: 'house' | 'fullscreen' | 'grid' | 'landscape' | 'abc' | 'reset' | 'flag' | 'plus' | 'pencil' | 'bucket';
  size?: number;
}) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ display: 'block' }}>
    {kind === 'house' && (
      <path d="M4 13 L14 4 L24 13 V23 H17 V16 H11 V23 H4 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinejoin="round" />
    )}
    {kind === 'fullscreen' && (
      <path d="M5 10 V5 H10 M18 5 H23 V10 M23 18 V23 H18 M10 23 H5 V18" stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
    )}
    {kind === 'grid' && (
      <>
        <rect x="4" y="4" width="20" height="20" rx="3" stroke={CPJ.charcoal} strokeWidth={2.2} fill={CPJ.skyLight} />
        <path d="M11 4 V24 M17 4 V24 M4 11 H24 M4 17 H24" stroke={CPJ.charcoal} strokeWidth={1.8} />
      </>
    )}
    {kind === 'landscape' && (
      <>
        <rect x="4" y="5" width="20" height="18" rx="3" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={2.2} />
        <circle cx="10" cy="10" r="2.2" fill={CPJ.sunny} />
        <path d="M5 20 L11 13 L16 18 L19 15 L23 20 Z" fill={CPJ.teal} />
      </>
    )}
    {kind === 'abc' && (
      <text x="14" y="19" textAnchor="middle" fill={CPJ.charcoal} fontSize="11" fontWeight="800" fontFamily="Fredoka, sans-serif">
        ABC
      </text>
    )}
    {kind === 'reset' && (
      <path d="M21 10 A7.5 7.5 0 1 0 22 16 M21 5 V10 H16" stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    )}
    {kind === 'flag' && (
      <>
        <line x1="7" y1="5" x2="7" y2="23" stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinecap="round" />
        <path d="M8 6 C14 4, 18 9, 23 7 V16 C18 18, 14 13, 8 15 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2} strokeLinejoin="round" />
      </>
    )}
    {kind === 'pencil' && (
      <path d="M6 22 L8 15 L19 4 L24 9 L13 20 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinejoin="round" />
    )}
    {kind === 'bucket' && (
      <>
        <path d="M7 13 L15 5 L23 13 L15 21 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinejoin="round" />
        <path d="M5 20 C5 17, 9 17, 9 20 C9 22, 5 22, 5 20 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={1.8} />
      </>
    )}
    {kind === 'plus' && (
      <>
        <circle cx="14" cy="14" r="10.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.2} />
        <path d="M14 9 V19 M9 14 H19" stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinecap="round" />
      </>
    )}
  </svg>
);

const ArrowRightSvg = ({ size = 34 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" style={{ flexShrink: 0 }}>
    <path d="M6 14 H20 V7 L31 18 L20 29 V22 H6 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinejoin="round" />
  </svg>
);

const CheckBadgeSvg = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" style={{ flexShrink: 0 }}>
    <circle cx="18" cy="18" r="16" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M10.5 18.5 L15.5 23.5 L25.5 13" stroke={CPJ.white} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CrossBadgeSvg = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" style={{ flexShrink: 0 }}>
    <circle cx="18" cy="18" r="16" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M12 12 L24 24 M24 12 L12 24" stroke={CPJ.white} strokeWidth={3.5} strokeLinecap="round" />
  </svg>
);

const RedCarSvg = ({ width = 84 }: { width?: number }) => (
  <svg width={width} height={Math.round(width * 0.62)} viewBox="0 0 160 100" fill="none">
    <ellipse cx="80" cy="91" rx="64" ry="7" fill="rgba(30,30,44,0.16)" />
    <path
      d="M28 48 L44 20 H106 L124 48 H144 C150 48 154 52 154 58 V74 C154 79 150 82 144 82 H16 C10 82 6 78 6 72 V56 C6 51 10 48 18 48 Z"
      fill={CPJ.coral}
      stroke={CPJ.charcoal}
      strokeWidth={4.5}
      strokeLinejoin="round"
    />
    <path d="M48 26 H73 V47 H36 Z" fill="#EFF6FF" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
    <path d="M82 26 H103 L116 47 H82 Z" fill="#EFF6FF" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
    <rect x="136" y="55" width="14" height="10" rx="4" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <circle cx="44" cy="82" r="14" fill="#334155" stroke={CPJ.charcoal} strokeWidth={4} />
    <circle cx="44" cy="82" r="6" fill={CPJ.white} />
    <circle cx="118" cy="82" r="14" fill="#334155" stroke={CPJ.charcoal} strokeWidth={4} />
    <circle cx="118" cy="82" r="6" fill={CPJ.white} />
  </svg>
);

const FinishFlagSvg = ({ size = 76 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 90 90" fill="none">
    <line x1="20" y1="14" x2="20" y2="78" stroke={CPJ.charcoal} strokeWidth={6} strokeLinecap="round" />
    <rect x="23" y="16" width="52" height="34" rx="5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} />
    <rect x="23" y="16" width="17" height="17" fill={CPJ.charcoal} />
    <rect x="57" y="16" width="18" height="17" fill={CPJ.charcoal} />
    <rect x="40" y="33" width="17" height="17" fill={CPJ.charcoal} />
    <circle cx="20" cy="13" r="5" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.6} />
  </svg>
);

const MazeRoadBackdropSvg = () => (
  <svg width="100%" height="100%" viewBox="0 0 520 280" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="520" height="280" fill="#86EFAC" />
    <circle cx="52" cy="54" r="16" fill="#4ADE80" />
    <circle cx="458" cy="232" r="18" fill="#4ADE80" />
    <circle cx="310" cy="236" r="14" fill="#4ADE80" />
    <path
      d="M 55 210 H 245 V 125 H 350 V 58 H 460"
      fill="none"
      stroke={CPJ.charcoal}
      strokeWidth={74}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M 55 210 H 245 V 125 H 350 V 58 H 460"
      fill="none"
      stroke="#94A3B8"
      strokeWidth={66}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M 55 210 H 245 V 125 H 350 V 58 H 460"
      fill="none"
      stroke="#FEF9C3"
      strokeWidth={5}
      strokeDasharray="16 14"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SteeringBtnSvg = ({
  dir,
  size = 56,
}: {
  dir: 'right' | 'up' | 'down';
  size?: number;
}) => {
  const fill = dir === 'right' ? CPJ.orange : dir === 'up' ? CPJ.sky : CPJ.teal;
  const rot = dir === 'right' ? 0 : dir === 'up' ? -90 : 90;
  return (
    <svg width={size} height={size} viewBox="0 0 90 90" fill="none">
      <circle cx="45" cy="45" r="39" fill={fill} stroke={CPJ.charcoal} strokeWidth={4.5} />
      <circle cx="45" cy="45" r="31" fill="none" stroke={CPJ.white} strokeWidth={2.4} opacity={0.45} />
      <g transform={`rotate(${rot} 45 45)`}>
        <path d="M25 39 H48 V27 L67 45 L48 63 V51 H25 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
      </g>
    </svg>
  );
};

const TicCatSvg = ({ size = 128, waving = false }: { size?: number; waving?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
    <ellipse cx="70" cy="126" rx="34" ry="7" fill="rgba(30,30,44,0.14)" />
    <path d="M96 98 C118 96, 126 76, 114 66 C106 60, 100 68, 104 75 C106 80, 100 88, 92 88" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" />
    <ellipse cx="56" cy="118" rx="11" ry="7" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="84" cy="118" rx="11" ry="7" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="70" cy="95" rx="27" ry="24" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} />
    <ellipse cx="70" cy="97" rx="16" ry="15" fill="#FEF9C3" />
    <path d={waving ? 'M44 82 C26 74, 22 58, 30 52 C37 47, 45 58, 46 72' : 'M45 86 C32 90, 32 104, 42 104 C48 104, 50 96, 48 88'} fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinecap="round" />
    <path d="M94 86 C107 90, 107 104, 97 104 C91 104, 89 96, 91 88" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinecap="round" />
    <path d="M38 50 L36 18 L60 36 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
    <path d="M102 50 L104 18 L80 36 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx="70" cy="57" rx="34" ry="29" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} />
    <ellipse cx="70" cy="66" rx="22" ry="15" fill={CPJ.white} />
    <circle cx="57" cy="53" r="5" fill={CPJ.charcoal} />
    <circle cx="83" cy="53" r="5" fill={CPJ.charcoal} />
    <circle cx="58.5" cy="51.2" r="1.8" fill={CPJ.white} />
    <circle cx="84.5" cy="51.2" r="1.8" fill={CPJ.white} />
    <polygon points="66,60 74,60 70,65" fill={CPJ.coral} />
    <path d="M62 67 Q70 74 78 67" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" fill="none" />
  </svg>
);

type EnvColor = 'orange' | 'blue' | 'green';

const ENV_HEX: Record<EnvColor, string> = {
  orange: CPJ.orange,
  blue: CPJ.sky,
  green: CPJ.teal,
};

type MazeBlockKind =
  | 'start-bump'
  | 'recv-msg'
  | 'move-right'
  | 'move-up'
  | 'move-down'
  | 'shrink'
  | 'sound-pop'
  | 'say-win';

const ScratchJrBlock = ({
  kind,
  envColor = 'orange',
  num = 1,
  scale = 1,
  activeGlow = false,
}: {
  kind: MazeBlockKind;
  envColor?: EnvColor;
  num?: number;
  scale?: number;
  activeGlow?: boolean;
}) => {
  const isTrigger = kind === 'start-bump' || kind === 'recv-msg';
  const fill = isTrigger
    ? CPJ.sunny
    : kind === 'move-right' || kind === 'move-up' || kind === 'move-down'
      ? CPJ.sky
      : kind === 'shrink' || kind === 'say-win'
        ? CPJ.lavender
        : CPJ.teal;

  const w = Math.round(134 * scale);
  const h = Math.round(118 * scale);

  const pathData = isTrigger
    ? 'M30 16 H110 C118 16 124 22 124 30 V48 C134 48 134 74 124 74 V92 C124 100 118 106 110 106 H24 C14 106 8 98 8 88 V38 C8 25 18 16 30 16 Z'
    : 'M14 16 H110 C118 16 124 22 124 30 V48 C134 48 134 74 124 74 V92 C124 100 118 106 110 106 H14 V74 C24 74 24 48 14 48 V16 Z';

  const hasNumber = kind === 'move-right' || kind === 'move-up' || kind === 'move-down';

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        filter: activeGlow ? 'drop-shadow(0 0 12px rgba(16, 185, 129, 0.95))' : undefined,
        transform: activeGlow ? 'scale(1.06)' : 'scale(1)',
        transition: 'transform 180ms ease, filter 180ms ease',
      }}
    >
      <svg width={w} height={h} viewBox="0 0 140 120">
        <path d={pathData} fill={fill} stroke={CPJ.charcoal} strokeWidth={5} strokeLinejoin="round" />

        {kind === 'start-bump' && (
          <>
            <circle cx="48" cy="43" r="10" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} />
            <path d="M31 82 C31 61, 65 61, 65 82 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
            <circle cx="86" cy="43" r="10" fill="#EFF6FF" stroke={CPJ.charcoal} strokeWidth={2.8} />
            <path d="M69 82 C69 61, 103 61, 103 82 Z" fill="#EFF6FF" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
            <polygon points="67,54 73,63 61,63" fill={CPJ.coral} />
          </>
        )}

        {kind === 'recv-msg' && (
          <>
            <path d="M32 50 L68 25 L104 50 V88 H32 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
            <rect x="46" y="38" width="44" height="28" rx="4" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={2.5} />
            <path d="M32 50 L68 72 L104 50 V88 H32 Z" fill={ENV_HEX[envColor]} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
          </>
        )}

        {kind === 'move-right' && (
          <path d="M36 52 H72 V37 L102 60 L72 83 V68 H36 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
        )}

        {kind === 'move-up' && (
          <path d="M62 88 V52 H47 L69 22 L91 52 H76 V88 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
        )}

        {kind === 'move-down' && (
          <path d="M62 32 V68 H47 L69 98 L91 68 H76 V32 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
        )}

        {kind === 'shrink' && (
          <>
            <circle cx="69" cy="60" r="15" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} />
            <path d="M32 60 H48 M42 54 L49 60 L42 66" fill="none" stroke="#FEF9C3" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M106 60 H90 M96 54 L89 60 L96 66" fill="none" stroke="#FEF9C3" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}

        {kind === 'sound-pop' && (
          <>
            <path d="M32 52 H46 L66 35 V83 L46 66 H32 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
            <path d="M74 46 Q83 59 74 72" fill="none" stroke={CPJ.sunny} strokeWidth={4.5} strokeLinecap="round" />
            <path d="M84 37 Q98 59 84 81" fill="none" stroke={CPJ.white} strokeWidth={4} strokeLinecap="round" />
          </>
        )}

        {kind === 'say-win' && (
          <>
            <rect x="28" y="34" width="80" height="44" rx="16" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} />
            <polygon points="48,77 42,91 62,77" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
            <circle cx="52" cy="56" r="4.2" fill={CPJ.charcoal} />
            <circle cx="68" cy="56" r="4.2" fill={CPJ.charcoal} />
            <circle cx="84" cy="56" r="4.2" fill={CPJ.charcoal} />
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
            background: CPJ.white,
            border: `2.6px solid ${CPJ.charcoal}`,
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

const AuthenticScratchJrMazeUI = ({
  carX,
  carY,
  onSteer,
  onReset,
  selectedTab = 'car',
  onSelectTab,
  width = 880,
  height = 540,
}: {
  carX: number;
  carY: number;
  onSteer: (dir: 'right' | 'up' | 'down') => void;
  onReset: () => void;
  selectedTab?: 'car' | 'finish';
  onSelectTab?: (t: 'car' | 'finish') => void;
  width?: number | string;
  height?: number | string;
}) => {
  const reachedFinish = carX >= 74 && carY <= 25;

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 24,
        background: '#E2E8F0',
        border: `3.5px solid ${CPJ.charcoal}`,
        boxShadow: CPJ.softShadow,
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
          border: `2.5px solid ${CPJ.charcoal}`,
          padding: '0 12px',
          ...row,
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div style={{ ...row, gap: 8 }}>
          <div style={{ width: 36, height: 32, borderRadius: 10, background: '#93C5FD', border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
            <SjrToolbarIcon kind="house" size={20} />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 16, fontWeight: 700, color: '#1E3A8A' }}>
            ScratchJr
          </span>
        </div>

        <div style={{ ...row, gap: 7 }}>
          {(['fullscreen', 'grid', 'landscape', 'abc'] as const).map((k) => (
            <div key={k} style={{ width: 36, height: 34, borderRadius: 10, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
              <SjrToolbarIcon kind={k} size={20} />
            </div>
          ))}
          <button
            type="button"
            onClick={onReset}
            className="cpj-card-btn"
            title="Reset Mobil"
            style={{ width: 38, height: 34, borderRadius: 10, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol, padding: 0 }}
          >
            <SjrToolbarIcon kind="reset" size={20} />
          </button>
          <div style={{ width: 44, height: 34, borderRadius: 10, background: '#ECFDF5', border: `2px solid ${CPJ.teal}`, ...centerCol }}>
            <SjrToolbarIcon kind="flag" size={22} />
          </div>
        </div>

        <div style={{ padding: '4px 12px', borderRadius: 10, background: reachedFinish ? CPJ.teal : CPJ.sunny, color: reachedFinish ? CPJ.white : CPJ.charcoal, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 13, fontWeight: 700 }}>
          {reachedFinish ? 'MENANG!' : 'Cari Finish'}
        </div>
      </div>

      {/* Middle 3-Column Row */}
      <div style={{ flex: 1, display: 'flex', gap: 10, minHeight: 0 }}>
        <div style={{ width: 92, borderRadius: 16, background: '#F1F5F9', border: `2.5px solid ${CPJ.charcoal}`, padding: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          {onSelectTab ? (
            <>
              <button
                type="button"
                onClick={() => onSelectTab('car')}
                className="cpj-card-btn"
                style={{
                  width: '100%',
                  height: 52,
                  borderRadius: 12,
                  background: CPJ.white,
                  border: `${selectedTab === 'car' ? 3 : 2}px solid ${selectedTab === 'car' ? CPJ.sunny : CPJ.charcoal}`,
                  ...centerCol,
                  padding: 0,
                }}
              >
                <RedCarSvg width={56} />
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('finish')}
                className="cpj-card-btn"
                style={{
                  width: '100%',
                  height: 52,
                  borderRadius: 12,
                  background: CPJ.white,
                  border: `${selectedTab === 'finish' ? 3 : 2}px solid ${selectedTab === 'finish' ? CPJ.sunny : CPJ.charcoal}`,
                  ...centerCol,
                  padding: 0,
                }}
              >
                <FinishFlagSvg size={40} />
              </button>
            </>
          ) : (
            <>
              <div style={{ width: '100%', height: 52, borderRadius: 12, background: CPJ.white, border: `3px solid ${CPJ.sunny}`, ...centerCol }}>
                <RedCarSvg width={56} />
              </div>
              <div style={{ width: '100%', height: 52, borderRadius: 12, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
                <FinishFlagSvg size={40} />
              </div>
            </>
          )}
          <div style={{ marginTop: 'auto', opacity: 0.85 }}>
            <SjrToolbarIcon kind="plus" size={24} />
          </div>
        </div>

        <div style={{ flex: 1, borderRadius: 18, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
          <MazeRoadBackdropSvg />
          <div style={{ position: 'absolute', right: '6%', top: '8%', zIndex: 2 }}>
            <FinishFlagSvg size={68} />
          </div>
          {reachedFinish && (
            <div style={{ position: 'absolute', right: '14%', top: '3%', padding: '5px 14px', borderRadius: 16, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 18, fontWeight: 700, color: CPJ.teal, zIndex: 5 }}>
              Menang!
            </div>
          )}
          <div
            style={{
              position: 'absolute',
              left: `${carX}%`,
              top: `${carY}%`,
              transition: 'left 260ms ease, top 260ms ease',
              zIndex: 4,
            }}
          >
            <RedCarSvg width={64} />
          </div>
          <div style={{ position: 'absolute', left: '3%', bottom: '4%', ...row, gap: 6, zIndex: 5 }}>
            <button type="button" onClick={() => onSteer('right')} className="cpj-card-btn" title="Kanan" style={{ background: 'transparent', border: 'none', padding: 0 }}>
              <SteeringBtnSvg dir="right" size={42} />
            </button>
            <button type="button" onClick={() => onSteer('up')} className="cpj-card-btn" title="Atas" style={{ background: 'transparent', border: 'none', padding: 0 }}>
              <SteeringBtnSvg dir="up" size={42} />
            </button>
            <button type="button" onClick={() => onSteer('down')} className="cpj-card-btn" title="Bawah" style={{ background: 'transparent', border: 'none', padding: 0 }}>
              <SteeringBtnSvg dir="down" size={42} />
            </button>
          </div>
        </div>

        <div style={{ width: 88, borderRadius: 16, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, padding: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <div style={{ width: '100%', height: 56, borderRadius: 12, border: `2.5px solid ${CPJ.sunny}`, overflow: 'hidden', position: 'relative' }}>
            <MazeRoadBackdropSvg />
            <span style={{ position: 'absolute', right: 3, top: 3, width: 20, height: 20, borderRadius: 99, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 12, fontWeight: 700, ...centerCol }}>
              1
            </span>
          </div>
          <SjrToolbarIcon kind="plus" size={24} />
        </div>
      </div>

      {/* Bottom Coding Area */}
      <div
        style={{
          height: 120,
          borderRadius: 16,
          background: CPJ.white,
          border: `2.5px solid ${CPJ.charcoal}`,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        <div style={{ height: 32, background: '#E0F2FE', borderBottom: `2px solid ${CPJ.charcoal}`, padding: '0 12px', ...row, justifyContent: 'space-between' }}>
          <div style={{ ...row, gap: 8 }}>
            {[CPJ.sunny, CPJ.sky, CPJ.lavender, CPJ.teal, CPJ.orange, CPJ.coral].map((c) => (
              <span key={c} style={{ width: 16, height: 16, borderRadius: 99, background: c, border: `2px solid ${CPJ.charcoal}`, display: 'inline-block' }} />
            ))}
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 13, fontWeight: 700, color: CPJ.muted }}>
            {selectedTab === 'car' ? 'Kode Mobil: 3 Amplop Arah' : 'Kode Finish: Tabrakan -> Menang!'}
          </span>
        </div>

        <div style={{ flex: 1, padding: '4px 10px', ...row, justifyContent: 'space-around', alignItems: 'flex-start', overflow: 'hidden' }}>
          {selectedTab === 'car' ? (
            <>
              <div style={{ ...row, alignItems: 'flex-start' }}>
                <ScratchJrBlock kind="recv-msg" envColor="orange" scale={0.54} />
                <div style={{ marginLeft: -8 }}>
                  <ScratchJrBlock kind="move-right" num={1} scale={0.54} />
                </div>
              </div>
              <div style={{ ...row, alignItems: 'flex-start' }}>
                <ScratchJrBlock kind="recv-msg" envColor="blue" scale={0.54} />
                <div style={{ marginLeft: -8 }}>
                  <ScratchJrBlock kind="move-up" num={1} scale={0.54} />
                </div>
              </div>
              <div style={{ ...row, alignItems: 'flex-start' }}>
                <ScratchJrBlock kind="recv-msg" envColor="green" scale={0.54} />
                <div style={{ marginLeft: -8 }}>
                  <ScratchJrBlock kind="move-down" num={1} scale={0.54} />
                </div>
              </div>
            </>
          ) : (
            <div style={{ ...row, alignItems: 'flex-start' }}>
              <ScratchJrBlock kind="start-bump" scale={0.62} activeGlow={reachedFinish} />
              <div style={{ marginLeft: -10 }}>
                <ScratchJrBlock kind="sound-pop" scale={0.62} activeGlow={reachedFinish} />
              </div>
              <div style={{ marginLeft: -10 }}>
                <ScratchJrBlock kind="say-win" scale={0.62} activeGlow={reachedFinish} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// SLIDE 01 — Cover
// ============================================================================
const Slide01Cover: Page = () => {
  const [carPos, setCarPos] = useState({ x: 8, y: 67 });

  const handleSteer = (dir: 'right' | 'up' | 'down') => {
    setCarPos((prev) => {
      const next = {
        x: dir === 'right' ? Math.min(78, prev.x + 17) : prev.x,
        y: dir === 'up' ? Math.max(14, prev.y - 18) : dir === 'down' ? Math.min(68, prev.y + 18) : prev.y,
      };
      const won = next.x >= 74 && next.y <= 25;
      playMazeChime(won);
      return next;
    });
  };

  return (
    <CoverSlide
      title={
        <>
          Tantangan <Highlight>Labirin</Highlight>
          <br />
          <Highlight color={CPJ.tealLight}>Jalan Raya!</Highlight>
        </>
      }
      subtitle="Kemudikan Mobil Melewati Jalur ke Finish"
      previews={[
        { label: 'Kanan', visual: <SteeringBtnSvg dir="right" size={64} />, borderColor: CPJ.orange },
        { label: 'Atas', visual: <SteeringBtnSvg dir="up" size={64} />, borderColor: CPJ.sky },
        { label: 'Finish', visual: <FinishFlagSvg size={64} />, borderColor: CPJ.teal },
      ]}
      heroVisual={
        <AuthenticScratchJrMazeUI
          carX={carPos.x}
          carY={carPos.y}
          onSteer={handleSteer}
          onReset={() => setCarPos({ x: 8, y: 67 })}
          width={530}
          height={420}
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
        Apa Misi Kita <Highlight color={CPJ.skyLight}>Hari Ini?</Highlight>
      </>
    }
    visual={
      <div style={{ display: 'flex', gap: 32, width: '100%', height: '100%', alignItems: 'center' }}>
        <div
          style={{
            flex: 1,
            height: 620,
            borderRadius: 28,
            background: '#EFF6FF',
            border: `3.5px solid ${CPJ.sky}`,
            padding: '32px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.sky, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
            MISI 1
          </span>
          <div style={{ width: 270, height: 205, borderRadius: 24, background: CPJ.white, border: `3px solid ${CPJ.sky}`, overflow: 'hidden', position: 'relative' }}>
            <MazeRoadBackdropSvg />
            <div style={{ position: 'absolute', left: 16, bottom: 18 }}>
              <RedCarSvg width={72} />
            </div>
            <div style={{ position: 'absolute', right: 14, top: 14 }}>
              <FinishFlagSvg size={58} />
            </div>
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>
            Buat Peta Labirin &amp; Finish
          </div>
        </div>

        <div
          style={{
            flex: 1,
            height: 620,
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3.5px solid ${CPJ.teal}`,
            padding: '32px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
            MISI 2
          </span>
          <div style={{ width: 270, height: 205, borderRadius: 28, background: CPJ.white, border: `3px solid ${CPJ.teal}`, ...row, justifyContent: 'center', gap: 10 }}>
            <SteeringBtnSvg dir="right" size={68} />
            <SteeringBtnSvg dir="up" size={68} />
            <SteeringBtnSvg dir="down" size={68} />
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>
            Kemudikan Mobilmu!
          </div>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Gambar <InlineHighlight color={CPJ.skyLight}>peta labirin</InlineHighlight>
      </>,
      <>
        Kemudi pakai <InlineHighlight color={CPJ.tealLight}>3 tombol</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Gambar Jalur Berliku & Finish!
// ============================================================================
const Slide03GambarLabirin: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Gambar <Highlight>Jalur Berliku</Highlight> &amp; <Highlight color={CPJ.tealLight}>Finish!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', gap: 22 }}>
          <div style={{ width: 108, borderRadius: 22, background: '#FFFDF5', border: `3px solid ${CPJ.charcoal}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-around', padding: '18px 0' }}>
            <div style={{ width: 72, height: 72, borderRadius: 16, background: CPJ.sunny, border: `3.5px solid ${CPJ.charcoal}`, ...centerCol, animation: live ? 'cpj30-pulse 1.8s infinite' : undefined }}>
              <SjrToolbarIcon kind="pencil" size={32} />
            </div>
            <div style={{ width: 68, height: 68, borderRadius: 16, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, ...centerCol }}>
              <SjrToolbarIcon kind="bucket" size={32} />
            </div>
            <div style={{ width: 68, height: 68, borderRadius: 16, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, ...centerCol }}>
              <div style={{ width: 34, height: 34, borderRadius: 99, border: `3.5px solid ${CPJ.charcoal}` }} />
            </div>
          </div>

          <div style={{ flex: 1, borderRadius: 26, border: `3.5px solid ${CPJ.charcoal}`, overflow: 'hidden', position: 'relative' }}>
            <MazeRoadBackdropSvg />
            <div style={{ position: 'absolute', left: 28, bottom: 28, padding: '7px 16px', borderRadius: 99, background: CPJ.sunny, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
              START
            </div>
            <div style={{ position: 'absolute', right: 26, top: 22 }}>
              <FinishFlagSvg size={94} />
            </div>
          </div>
        </div>
      }
      descTitle="Persiapan Peta:"
      bullets={[
        <>
          Gambar <InlineHighlight>jalan berliku</InlineHighlight> lebar
        </>,
        <>
          Tambah <InlineHighlight color={CPJ.tealLight}>Bendera Finish</InlineHighlight>
        </>,
        <>Pakai kuas tebal!</>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 04 — Kecilkan Mobil Biar Muat di Jalan!
// ============================================================================
const Slide04KecilkanMobil: Page = () => (
  <StandardSlide
    theme="mintSky"
    title={
      <>
        <Highlight color={CPJ.tealLight}>Kecilkan Mobil</Highlight> Biar Muat di Jalan!
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', gap: 22 }}>
        <div style={{ width: '100%', height: 390, borderRadius: 26, border: `3.5px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
          <MazeRoadBackdropSvg />
          <div style={{ position: 'absolute', left: '16%', bottom: '18%' }}>
            <RedCarSvg width={92} />
          </div>
          <div style={{ position: 'absolute', right: 20, bottom: 20, padding: '8px 18px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, ...row, gap: 8 }}>
            <CheckBadgeSvg size={24} />
            <span>Pas di Jalur!</span>
          </div>
        </div>

        <div style={{ ...row, gap: 24, alignItems: 'center' }}>
          <div style={{ opacity: 0.45, ...centerCol }}>
            <RedCarSvg width={145} />
            <span style={{ fontSize: 18, fontWeight: 800, color: CPJ.coral }}>Terlalu Besar</span>
          </div>
          <ArrowRightSvg size={38} />
          <ScratchJrBlock kind="shrink" scale={1.25} activeGlow />
          <ArrowRightSvg size={38} />
          <div style={{ ...centerCol }}>
            <RedCarSvg width={78} />
            <span style={{ fontSize: 18, fontWeight: 800, color: CPJ.teal }}>Mungil &amp; Pas!</span>
          </div>
        </div>
      </div>
    }
    descTitle="Ukuran Mobil:"
    bullets={[
      <>
        Tap blok ungu <InlineHighlight color={CPJ.lavenderLight}>Mengecil</InlineHighlight>
      </>,
      <>
        Mobil jadi <InlineHighlight color={CPJ.tealLight}>mungil &amp; pas</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 05 — Pasang 3 Tombol Arah!
// ============================================================================
const Slide05TigaTombol: Page = () => {
  const buttons = [
    {
      title: 'KANAN',
      dir: 'right' as const,
      bg: '#FFF7ED',
      border: CPJ.orange,
      envText: 'Amplop Oranye',
      envColor: 'orange' as const,
    },
    {
      title: 'ATAS',
      dir: 'up' as const,
      bg: '#EFF6FF',
      border: CPJ.sky,
      envText: 'Amplop Biru',
      envColor: 'blue' as const,
    },
    {
      title: 'BAWAH',
      dir: 'down' as const,
      bg: '#ECFDF5',
      border: CPJ.teal,
      envText: 'Amplop Hijau',
      envColor: 'green' as const,
    },
  ];

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Pasang <Highlight color={CPJ.lavenderLight}>3 Tombol Arah!</Highlight>
        </>
      }
      visual={
        <div style={{ display: 'flex', gap: 22, width: '100%', height: '100%', alignItems: 'center' }}>
          {buttons.map((b) => (
            <div
              key={b.title}
              style={{
                flex: 1,
                height: 620,
                borderRadius: 28,
                background: b.bg,
                border: `3.5px solid ${b.border}`,
                padding: '28px 18px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                textAlign: 'center',
              }}
            >
              <span style={{ padding: '7px 22px', borderRadius: 99, background: b.border, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                {b.title}
              </span>
              <SteeringBtnSvg dir={b.dir} size={105} />
              <ScratchJrBlock kind="recv-msg" envColor={b.envColor} scale={0.95} />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: CPJ.charcoal }}>
                {b.envText}
              </div>
            </div>
          ))}
        </div>
      }
      descTitle="3 Tombol Kemudi:"
      bullets={[
        <>
          Kanan: <InlineHighlight>Oranye</InlineHighlight>
        </>,
        <>
          Atas: <InlineHighlight color={CPJ.skyLight}>Biru</InlineHighlight>
        </>,
        <>
          Bawah: <InlineHighlight color={CPJ.tealLight}>Hijau</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 06 — Ayo Tebak: Belokan ke Atas!
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Jalan Belok ke <Highlight color={CPJ.skyLight}>Atas!</Highlight> Tekan Mana?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          <div
            style={{
              padding: '12px 26px',
              borderRadius: 24,
              background: '#FFFDF5',
              border: `3px solid ${CPJ.charcoal}`,
              ...row,
              justifyContent: 'space-around',
            }}
          >
            <RedCarSvg width={90} />
            <div style={{ padding: '8px 18px', borderRadius: 16, background: '#EFF6FF', border: `2.5px solid ${CPJ.sky}`, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              Belok ke Atas!
            </div>
            <FinishFlagSvg size={70} />
          </div>

          <div style={{ display: 'flex', gap: 28, flex: 1 }}>
            <button
              type="button"
              onClick={() => {
                playMazeChime(false);
                setPicked('A');
              }}
              className="cpj-card-btn"
              style={{
                flex: 1,
                borderRadius: 28,
                background: picked === 'A' ? '#ECFDF5' : '#F8FAFC',
                border: `4px solid ${picked === 'A' ? CPJ.teal : CPJ.charcoal}`,
                boxShadow: CPJ.softShadow,
                padding: 24,
                ...centerCol,
                gap: 16,
              }}
            >
              <span style={{ padding: '6px 20px', borderRadius: 99, background: '#D1FAE5', border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
                PILIHAN A
              </span>
              <SteeringBtnSvg dir="up" size={135} />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Tombol Atas
              </div>
              {picked === 'A' && (
                <div style={{ ...row, gap: 10, padding: '8px 18px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontSize: 20, fontWeight: 800 }}>
                  <CheckBadgeSvg size={26} />
                  <span>Benar! Belok ke jalan atas!</span>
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
                background: picked === 'B' ? '#FEF2F2' : '#F8FAFC',
                border: `4px solid ${picked === 'B' ? CPJ.coral : CPJ.charcoal}`,
                boxShadow: CPJ.softShadow,
                padding: 24,
                ...centerCol,
                gap: 16,
                animation: picked === 'B' ? 'cpj30-shake 0.35s ease' : undefined,
              }}
            >
              <span style={{ padding: '6px 20px', borderRadius: 99, background: '#FFE4E6', border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
                PILIHAN B
              </span>
              <SteeringBtnSvg dir="right" size={135} />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Tombol Kanan
              </div>
              {picked === 'B' && (
                <div style={{ ...row, gap: 10, padding: '8px 18px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontSize: 20, fontWeight: 800 }}>
                  <CrossBadgeSvg size={26} />
                  <span>Nanti mobil keluar jalur!</span>
                </div>
              )}
            </button>
          </div>
        </div>
      }
      descTitle="Ayo Tebak:"
      bullets={[
        <>
          Jalan mengarah ke <InlineHighlight color={CPJ.skyLight}>atas</InlineHighlight>
        </>,
        <>
          Pilih panah yang <InlineHighlight color={CPJ.tealLight}>sesuai</InlineHighlight>
        </>,
      ]}
      mascot="thinking"
    />
  );
};

// ============================================================================
// SLIDE 07 — Resep Kode Mobil & Finish!
// ============================================================================
const Slide07ResepKode: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Rangkai <Highlight color={CPJ.tealLight}>Kode Mobil &amp; Finish!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 24, justifyContent: 'center' }}>
        <div
          style={{
            flex: 1.1,
            borderRadius: 28,
            background: '#EFF6FF',
            border: `3.5px solid ${CPJ.sky}`,
            padding: '20px 26px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 14 }}>
            <RedCarSvg width={74} />
            <span style={{ padding: '6px 20px', borderRadius: 99, background: CPJ.sky, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
              KODE MOBIL (3 AMPLOP ARAH)
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-start' }}>
            <div style={{ ...row, alignItems: 'flex-start' }}>
              <ScratchJrBlock kind="recv-msg" envColor="orange" scale={0.84} />
              <div style={{ marginLeft: -10 }}>
                <ScratchJrBlock kind="move-right" num={1} scale={0.84} />
              </div>
            </div>
            <div style={{ ...row, alignItems: 'flex-start' }}>
              <ScratchJrBlock kind="recv-msg" envColor="blue" scale={0.84} />
              <div style={{ marginLeft: -10 }}>
                <ScratchJrBlock kind="move-up" num={1} scale={0.84} />
              </div>
            </div>
            <div style={{ ...row, alignItems: 'flex-start' }}>
              <ScratchJrBlock kind="recv-msg" envColor="green" scale={0.84} />
              <div style={{ marginLeft: -10 }}>
                <ScratchJrBlock kind="move-down" num={1} scale={0.84} />
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3.5px solid ${CPJ.teal}`,
            padding: '20px 26px',
            ...row,
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 16 }}>
            <FinishFlagSvg size={84} />
            <div>
              <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 19, fontWeight: 700, marginBottom: 8 }}>
                KODE FINISH
              </span>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
                Tabrakan -&gt; Pop! -&gt; Menang!
              </div>
            </div>
          </div>

          <div style={{ ...row, alignItems: 'flex-start' }}>
            <ScratchJrBlock kind="start-bump" scale={0.92} activeGlow />
            <div style={{ marginLeft: -12 }}>
              <ScratchJrBlock kind="sound-pop" scale={0.92} />
            </div>
            <div style={{ marginLeft: -12 }}>
              <ScratchJrBlock kind="say-win" scale={0.92} />
            </div>
          </div>
        </div>
      </div>
    }
    descTitle="Resep Labirin:"
    bullets={[
      <>
        Mobil: <InlineHighlight color={CPJ.skyLight}>3 amplop arah</InlineHighlight>
      </>,
      <>
        Finish: <InlineHighlight color={CPJ.tealLight}>Tabrakan &amp; Menang</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 08 — Tips Game Labirin (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsLabirin: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia Labirinmu <Highlight>Seru Dimainkan!</Highlight>
      </>
    }
    visual={
      <div style={{ display: 'flex', gap: 28, width: '100%', height: '100%', alignItems: 'center' }}>
        <div
          style={{
            flex: 1,
            height: 640,
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3.5px solid ${CPJ.teal}`,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 12 }}>
            <CheckBadgeSvg size={40} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: '#047857' }}>
              BOLEH
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.teal}`, fontSize: 24, fontWeight: 700 }}>
              Gambar jalan yang <strong>cukup lebar</strong>
            </div>
            <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.teal}`, fontSize: 24, fontWeight: 700 }}>
              <strong>Warna amplop berbeda</strong> tiap arah
            </div>
          </div>

          <div style={{ height: 210, borderRadius: 20, border: `3px solid ${CPJ.teal}`, position: 'relative', overflow: 'hidden' }}>
            <MazeRoadBackdropSvg />
            <div style={{ position: 'absolute', left: '22%', bottom: '18%' }}>
              <RedCarSvg width={74} />
            </div>
            <div style={{ position: 'absolute', right: 16, bottom: 16 }}>
              <CheckBadgeSvg size={48} />
            </div>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            height: 640,
            borderRadius: 28,
            background: '#FEF2F2',
            border: `3.5px solid ${CPJ.coral}`,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 12 }}>
            <CrossBadgeSvg size={40} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: '#B91C1C' }}>
              JANGAN
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.coral}`, fontSize: 24, fontWeight: 700 }}>
              Warna amplop <strong>sama semua</strong>
            </div>
            <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.coral}`, fontSize: 24, fontWeight: 700 }}>
              Mobil <strong>terlalu besar</strong> menutup jalan
            </div>
          </div>

          <div style={{ height: 210, borderRadius: 20, border: `3px solid ${CPJ.coral}`, position: 'relative', overflow: 'hidden' }}>
            <MazeRoadBackdropSvg />
            <div style={{ position: 'absolute', left: '18%', bottom: '10%' }}>
              <RedCarSvg width={175} />
            </div>
            <div style={{ position: 'absolute', right: 16, bottom: 16 }}>
              <CrossBadgeSvg size={48} />
            </div>
          </div>
        </div>
      </div>
    }
    descTitle="Tips Labirin:"
    bullets={[
      <>
        Buat jalan <InlineHighlight color={CPJ.tealLight}>cukup lebar</InlineHighlight>
      </>,
      <>
        Warna amplop <InlineHighlight>harus berbeda</InlineHighlight>
      </>,
      <>Mobil jangan terlalu besar</>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Tantangan Labirin!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [carPos, setCarPos] = useState({ x: 8, y: 67 });
  const [tab, setTab] = useState<'car' | 'finish'>('car');

  const handleSteer = (dir: 'right' | 'up' | 'down') => {
    setCarPos((prev) => {
      const next = {
        x: dir === 'right' ? Math.min(78, prev.x + 17) : prev.x,
        y: dir === 'up' ? Math.max(14, prev.y - 18) : dir === 'down' ? Math.min(68, prev.y + 18) : prev.y,
      };
      const won = next.x >= 74 && next.y <= 25;
      playMazeChime(won);
      return next;
    });
  };

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Misi <Highlight>Tantangan Labirin!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <AuthenticScratchJrMazeUI
            carX={carPos.x}
            carY={carPos.y}
            onSteer={handleSteer}
            onReset={() => setCarPos({ x: 8, y: 67 })}
            selectedTab={tab}
            onSelectTab={setTab}
            width="100%"
            height={595}
          />
          <button
            type="button"
            onClick={() => setCarPos({ x: 8, y: 67 })}
            className="cpj-card-btn"
            style={{
              padding: '16px 28px',
              borderRadius: 20,
              background: CPJ.sky,
              color: CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: CPJ.softShadow,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 26,
              fontWeight: 700,
              ...row,
              justifyContent: 'center',
              gap: 12,
            }}
          >
            <SjrToolbarIcon kind="reset" size={26} />
            <span>Ulang dari Start</span>
          </button>
        </div>
      }
      descTitle="Ayo Main:"
      bullets={[
        <>
          Klik panah <InlineHighlight>Kanan &amp; Atas</InlineHighlight>
        </>,
        <>
          Capai <InlineHighlight color={CPJ.tealLight}>Garis Finish</InlineHighlight>
        </>,
        <>Uji di Layar Penuh!</>,
      ]}
      mascot="laptop"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 30
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight>Juara Game Labirin!</Highlight>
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
            justifyContent: 'space-around',
            textAlign: 'center',
          }}
        >
          <div style={{ ...row, gap: 36, alignItems: 'center' }}>
            <div style={{ animation: live ? 'cpj-hop 2.6s ease-in-out infinite' : undefined }}>
              <svg width={275} height={275} viewBox="0 0 240 240" fill="none">
                <path d="M84 152 L66 222 L98 202 L114 224 L118 160 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <path d="M156 152 L174 222 L142 202 L126 224 L122 160 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <circle cx="120" cy="108" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
                <circle cx="120" cy="108" r="68" fill="#ECFDF5" stroke={CPJ.charcoal} strokeWidth={3.5} />
                <path d="M74 140 H118 V108 H148 V78" fill="none" stroke={CPJ.charcoal} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
                <path d="M74 140 H118 V108 H148 V78" fill="none" stroke={CPJ.sunny} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
                <rect x="136" y="54" width="32" height="22" rx="4" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} />
                <rect x="136" y="54" width="11" height="11" fill={CPJ.charcoal} />
                <rect x="157" y="54" width="11" height="11" fill={CPJ.charcoal} />
                <rect x="147" y="65" width="10" height="11" fill={CPJ.charcoal} />
              </svg>
            </div>
            <TicCatSvg size={180} waving />
          </div>

          <div
            style={{
              padding: '16px 38px',
              borderRadius: 99,
              background: CPJ.sunny,
              border: `3.5px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 33,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Lencana Master Game Labirin
          </div>

          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Gabungkan <Highlight color="#D1FAE5">Kemudi, Amplop, &amp; Tabrakan!</Highlight>
          </div>
        </div>
      }
      descTitle="Misi Selesai:"
      bullets={[
        <>
          Buat game <InlineHighlight color={CPJ.tealLight}>labirin lengkap</InlineHighlight>
        </>,
        <>
          Berhasil capai <InlineHighlight>Garis Finish</InlineHighlight>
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
  `Selamat datang di Pertemuan 30 — Tantangan Labirin Jalan Raya! 🚗🏁
Hari ini kita menggabungkan semua jurus sebelumnya menjadi game labirin lengkap dengan 3 tombol kemudi!`,

  `Dua misi seru hari ini:
1. Membuat Peta Labirin jalan berliku & karakter Garis Finish.
2. Mengemudikan Mobil pakai 3 Tombol Kemudi buatanmu sendiri!`,

  `Langkah #1 — Gambar Jalur Labirin & Garis Finish:
Buka Paint Editor latar, gambar jalan berliku lebar dengan titik Start di kiri bawah, lalu tambahkan karakter Bendera Finish di ujung kanan atas!`,

  `Rahasia Pembuat Game Labirin: Kecilkan Mobilmu!
Gunakan blok ungu Mengecil (Shrink) 2–3 kali sampai Mobil Merah mungil dan muat melewati tikungan jalan tanpa keluar jalur!`,

  `Langkah #2 — Pasang 3 Tombol Kemudi di pojok kiri bawah:
1. Tombol Kanan -> Kirim Amplop Oranye
2. Tombol Atas -> Kirim Amplop Biru
3. Tombol Bawah -> Kirim Amplop Hijau`,

  `Permainan Cepat! Ayo tebak bersama:
Jika jalan di depan Mobil berbelok ke ATAS, tombol mana yang harus ditekan — Pilihan A (Tombol Atas) atau Pilihan B (Tombol Kanan)?`,

  `Resep Game Labirin:
Di karakter Mobil: pasang 3 amplop penerima (Oranye -> Maju 1, Biru -> Naik 1, Hijau -> Turun 1).
Di Bendera Finish: pasang Start on Bump -> Bunyi "Pop!" -> Say "Menang!"`,

  `Tips Jagoan Game Labirin:
BOLEH gambar jalan cukup lebar & pakai warna amplop berbeda untuk tiap arah.
JANGAN pakai warna amplop yang sama untuk semua tombol, atau biarkan mobil terlalu besar menutup jalan!`,

  `Waktunya Misi Praktik Tantangan Labirin!
Ajak siswa mencoba menekan tombol panah Oranye (Kanan) dan Biru (Atas) langsung di panggung slide untuk mengantar Mobil ke Garis Finish!`,

  `Hebat sekali! Kalian sudah menyelesaikan Pertemuan 30 dan meraih Lencana Master Game Labirin! 🎉🏅`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 30 — Tantangan Labirin Jalan Raya!',
  createdAt: '2026-11-16T14:47:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03GambarLabirin,
  Slide04KecilkanMobil,
  Slide05TigaTombol,
  Slide06AyoTebak,
  Slide07ResepKode,
  Slide08TipsLabirin,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
