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

const STYLE_ID = 'cpj-p32-arcade-css';

const SCOPED_CSS = `
@keyframes cpj32-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-9px); }
}
@keyframes cpj32-hop {
  0%, 100% { transform: translateY(0px) scale(1); }
  45% { transform: translateY(-16px) scale(1.06); }
}
@keyframes cpj32-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-3deg); }
  75% { transform: translateX(7px) rotate(3deg); }
}
@keyframes cpj32-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.9); }
  50% { box-shadow: 0 0 0 12px rgba(251, 191, 36, 0); }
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

/** Cheerful star award chime for Arcade Party interactions */
function playPartyChime(celebration = false) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const seq = celebration ? [523.25, 659.25, 783.99, 1046.5] : [587.33, 880];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + i * 0.08;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.22, start + 0.02);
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

const SwapArrowSvg = ({ size = 56 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 60 60" fill="none">
    <path d="M12 22 H46 M38 14 L47 22 L38 30" stroke={TEAL} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M48 38 H14 M22 30 L13 38 L22 46" stroke={SKY} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MiniHouseSvg = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M4 11 L12 4 L20 11 V20 H14 V14 H10 V20 H4 Z" fill={WHITE} stroke={CHARCOAL} strokeWidth={2} strokeLinejoin="round" />
  </svg>
);

const MiniFullscreenSvg = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M4 9 V4 H9 M15 4 H20 V9 M20 15 V20 H15 M9 20 H4 V15" stroke={CHARCOAL} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MiniGridSvg = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="4" y="4" width="16" height="16" rx="3" stroke={CHARCOAL} strokeWidth={2} />
    <line x1="12" y1="4" x2="12" y2="20" stroke={CHARCOAL} strokeWidth={1.8} />
    <line x1="4" y1="12" x2="20" y2="12" stroke={CHARCOAL} strokeWidth={1.8} />
  </svg>
);

const MiniLandscapeSvg = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="3" y="4" width="18" height="16" rx="3" fill={SKY_SOFT} stroke={CHARCOAL} strokeWidth={2} />
    <path d="M4 17 L10 11 L15 15 L18 12 L20 17 Z" fill={TEAL} />
  </svg>
);

const MiniAbcSvg = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <text x="3" y="16" fontSize="11" fontWeight="800" fill={CHARCOAL}>Ab</text>
  </svg>
);

const MiniResetSvg = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M6 12 A6 6 0 1 1 8.5 17" stroke={CHARCOAL} strokeWidth={2.3} strokeLinecap="round" />
    <path d="M6 8 V12.5 H10.5" stroke={CHARCOAL} strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MiniFlagSvg = ({ size = 18 }: { size?: number }) => (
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

const MiniStarSvg = ({ size = 20, fill = SUNNY }: { size?: number; fill?: string }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <polygon
      points="14,2 17.5,9.5 25.5,10.5 19.5,16 21,24 14,20 7,24 8.5,16 2.5,10.5 10.5,9.5"
      fill={fill}
      stroke={CHARCOAL}
      strokeWidth={2}
      strokeLinejoin="round"
    />
  </svg>
);

const GamepadSvg = ({ size = 44 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none">
    <rect x="6" y="16" width="44" height="26" rx="13" fill={LAVENDER} stroke={CHARCOAL} strokeWidth={3.2} />
    <path d="M18 24 V34 M13 29 H23" stroke={WHITE} strokeWidth={3.4} strokeLinecap="round" />
    <circle cx="37" cy="26" r="2.8" fill={SUNNY} />
    <circle cx="42" cy="31" r="2.8" fill={TEAL} />
  </svg>
);

const BubbleGameIconSvg = ({ size = 46 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none">
    <circle cx="26" cy="30" r="16" fill={SKY_SOFT} stroke={CHARCOAL} strokeWidth={3} />
    <circle cx="20" cy="24" r="4" fill={WHITE} />
    <circle cx="40" cy="16" r="7" fill={SUNNY_SOFT} stroke={CHARCOAL} strokeWidth={2.5} />
  </svg>
);

const MazeGameIconSvg = ({ size = 46 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none">
    <rect x="8" y="10" width="40" height="36" rx="8" fill={TEAL_SOFT} stroke={CHARCOAL} strokeWidth={3} />
    <path d="M16 40 V24 H30 V34 H40 V16" stroke={TEAL} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="40" cy="16" r="4" fill={SUNNY} stroke={CHARCOAL} strokeWidth={2} />
  </svg>
);

const SoccerGameIconSvg = ({ size = 46 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none">
    <circle cx="28" cy="28" r="19" fill={WHITE} stroke={CHARCOAL} strokeWidth={3.2} />
    <polygon points="28,18 36,24 33,34 23,34 20,24" fill={CHARCOAL} />
    <path d="M28 18 V9 M36 24 L45 20 M33 34 L39 43 M23 34 L17 43 M20 24 L11 20" stroke={CHARCOAL} strokeWidth={2.5} strokeLinecap="round" />
  </svg>
);

const LaptopPlaySvg = ({ size = 82 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 96 96" fill="none">
    <rect x="16" y="20" width="64" height="44" rx="8" fill={SKY_SOFT} stroke={CHARCOAL} strokeWidth={3.5} />
    <rect x="24" y="28" width="48" height="28" rx="4" fill={WHITE} stroke={CHARCOAL} strokeWidth={2} />
    <polygon points="43,35 43,49 56,42" fill={TEAL} stroke={CHARCOAL} strokeWidth={2} strokeLinejoin="round" />
    <path d="M8 66 H88 L82 76 H14 Z" fill={SUNNY} stroke={CHARCOAL} strokeWidth={3.5} strokeLinejoin="round" />
  </svg>
);

const RaiseHandSvg = ({ size = 80 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 90 90" fill="none">
    <circle cx="45" cy="45" r="36" fill={SKY_SOFT} stroke={CHARCOAL} strokeWidth={3.2} />
    <path
      d="M34 50 V28 C34 25, 39 25, 39 28 V42 M39 24 C39 21, 45 21, 45 24 V42 M45 25 C45 22, 51 22, 51 25 V43 M51 30 C51 27, 56 27, 56 30 V52 C56 62, 48 68, 40 68 C33 68, 28 62, 28 52 V42 C28 39, 34 39, 34 42 Z"
      fill={SUNNY}
      stroke={CHARCOAL}
      strokeWidth={3}
      strokeLinejoin="round"
    />
  </svg>
);

const MouseClickSvg = ({ size = 80 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 90 90" fill="none">
    <rect x="27" y="18" width="36" height="54" rx="18" fill={WHITE} stroke={CHARCOAL} strokeWidth={3.5} />
    <line x1="27" y1="40" x2="63" y2="40" stroke={CHARCOAL} strokeWidth={3} />
    <line x1="45" y1="18" x2="45" y2="40" stroke={CHARCOAL} strokeWidth={3} />
    <path d="M29 38 C29 26, 36 20, 43 20 V38 Z" fill={SUNNY} />
    <circle cx="45" cy="30" r="3.5" fill={CHARCOAL} />
  </svg>
);

const PaletteIconSvg = ({ size = 26 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="12" fill={SKY_SOFT} stroke={CHARCOAL} strokeWidth={2.4} />
    <circle cx="11" cy="12" r="2.4" fill={CORAL} />
    <circle cx="18" cy="10" r="2.4" fill={SUNNY} />
    <circle cx="22" cy="16" r="2.4" fill={TEAL} />
  </svg>
);

const SpeakerIconSvg = ({ size = 26 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path d="M6 13 H12 L19 7 V25 L12 19 H6 Z" fill={TEAL} stroke={CHARCOAL} strokeWidth={2.2} strokeLinejoin="round" />
    <path d="M23 11 Q27 16 23 21" stroke={CHARCOAL} strokeWidth={2.4} strokeLinecap="round" fill="none" />
  </svg>
);

const HappyChatSvg = ({ size = 42 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="19" fill={SUNNY} stroke={CHARCOAL} strokeWidth={3} />
    <circle cx="18" cy="20" r="2.6" fill={CHARCOAL} />
    <circle cx="30" cy="20" r="2.6" fill={CHARCOAL} />
    <path d="M16 28 Q24 35 32 28" stroke={CHARCOAL} strokeWidth={3} strokeLinecap="round" fill="none" />
  </svg>
);

const SadChatSvg = ({ size = 42 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="19" fill={CORAL_SOFT} stroke={CHARCOAL} strokeWidth={3} />
    <circle cx="18" cy="20" r="2.6" fill={CHARCOAL} />
    <circle cx="30" cy="20" r="2.6" fill={CHARCOAL} />
    <path d="M17 32 Q24 26 31 32" stroke={CHARCOAL} strokeWidth={3} strokeLinecap="round" fill="none" />
  </svg>
);

// ============================================================================
// Reusable Pertemuan 32 Visuals (Party Tic Cat, Appreciation Stars, ScratchJr UI)
// ============================================================================
const TicCatSvg = ({
  size = 130,
  waving = false,
  partyHat = false,
}: {
  size?: number;
  waving?: boolean;
  partyHat?: boolean;
}) => (
  <svg width={size} height={size} viewBox="0 0 140 155" fill="none">
    <ellipse cx="70" cy="141" rx="34" ry="7" fill="rgba(30,30,44,0.14)" />
    <path d="M96 113 C118 111, 126 91, 114 81 C106 75, 100 83, 104 90 C106 95, 100 103, 92 103" fill={ORANGE} stroke={CHARCOAL} strokeWidth={4} strokeLinecap="round" />
    <ellipse cx="56" cy="133" rx="11" ry="7" fill={SUNNY} stroke={CHARCOAL} strokeWidth={3.6} />
    <ellipse cx="84" cy="133" rx="11" ry="7" fill={SUNNY} stroke={CHARCOAL} strokeWidth={3.6} />
    <ellipse cx="70" cy="110" rx="27" ry="24" fill={ORANGE} stroke={CHARCOAL} strokeWidth={4} />
    <ellipse cx="70" cy="112" rx="16" ry="15" fill={SUNNY_SOFT} />
    <path d={waving ? 'M44 97 C26 89, 22 73, 30 67 C37 62, 45 73, 46 87' : 'M45 101 C32 105, 32 119, 42 119 C48 119, 50 111, 48 103'} fill={ORANGE} stroke={CHARCOAL} strokeWidth={3.8} strokeLinecap="round" />
    <path d="M94 101 C107 105, 107 119, 97 119 C91 119, 89 111, 91 103" fill={ORANGE} stroke={CHARCOAL} strokeWidth={3.8} strokeLinecap="round" />
    <path d="M38 65 L36 33 L60 51 Z" fill={ORANGE} stroke={CHARCOAL} strokeWidth={4} strokeLinejoin="round" />
    <path d="M102 65 L104 33 L80 51 Z" fill={ORANGE} stroke={CHARCOAL} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx="70" cy="72" rx="34" ry="29" fill={ORANGE} stroke={CHARCOAL} strokeWidth={4} />
    <ellipse cx="70" cy="81" rx="22" ry="15" fill={WHITE} />
    <circle cx="57" cy="68" r="5" fill={CHARCOAL} />
    <circle cx="83" cy="68" r="5" fill={CHARCOAL} />
    <circle cx="58.5" cy="66.2" r="1.8" fill={WHITE} />
    <circle cx="84.5" cy="66.2" r="1.8" fill={WHITE} />
    <polygon points="66,75 74,75 70,80" fill={CORAL} />
    <path d="M62 82 Q70 89 78 82" stroke={CHARCOAL} strokeWidth={3.2} strokeLinecap="round" fill="none" />
    {partyHat && (
      <g>
        <polygon points="52,44 70,8 88,44" fill={SKY} stroke={CHARCOAL} strokeWidth={3.5} strokeLinejoin="round" />
        <line x1="59" y1="31" x2="81" y2="31" stroke={SUNNY} strokeWidth={4} />
        <circle cx="70" cy="8" r="6" fill={CORAL} stroke={CHARCOAL} strokeWidth={2.5} />
      </g>
    )}
  </svg>
);

const AppreciationStarSvg = ({
  size = 96,
  fill = SUNNY,
  ribbon = TEAL,
}: {
  size?: number;
  fill?: string;
  ribbon?: string;
}) => (
  <svg width={size} height={size} viewBox="0 0 110 110" fill="none">
    <path d="M38 72 L28 102 L44 92 L54 104 L58 76 Z" fill={ribbon} stroke={CHARCOAL} strokeWidth={3.2} strokeLinejoin="round" />
    <path d="M72 72 L82 102 L66 92 L56 104 L52 76 Z" fill={SKY} stroke={CHARCOAL} strokeWidth={3.2} strokeLinejoin="round" />
    <polygon
      points="55,10 66,34 92,38 73,56 78,82 55,70 32,82 37,56 18,38 44,34"
      fill={fill}
      stroke={CHARCOAL}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <circle cx="47" cy="48" r="3" fill={CHARCOAL} />
    <circle cx="63" cy="48" r="3" fill={CHARCOAL} />
    <path d="M48 56 Q55 62 62 56" stroke={CHARCOAL} strokeWidth={2.8} strokeLinecap="round" fill="none" />
  </svg>
);

/** Authentic ScratchJr Presentation / Arcade Showcase UI */
const AuthenticScratchJrArcadeUI = ({
  stars,
  onAwardStar,
  highlightFullscreen = false,
  width = '100%',
  height = '100%',
}: {
  stars: Record<number, number>;
  onAwardStar: (gameId: number) => void;
  highlightFullscreen?: boolean;
  width?: number | string;
  height?: number | string;
}) => {
  const games = [
    { id: 1, title: 'Gelembung', bg: SKY_SOFT, border: SKY, icon: <BubbleGameIconSvg size={48} /> },
    { id: 2, title: 'Labirin', bg: TEAL_SOFT, border: TEAL, icon: <MazeGameIconSvg size={48} /> },
    { id: 3, title: 'Mini Soccer', bg: SUNNY_SOFT, border: SUNNY, icon: <SoccerGameIconSvg size={48} /> },
  ];

  const totalStars = (stars[1] || 0) + (stars[2] || 0) + (stars[3] || 0);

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
            ScratchJr Arcade
          </span>
        </div>

        <div style={{ ...row, gap: 6 }}>
          <div
            style={{
              width: 38,
              height: 34,
              borderRadius: 10,
              background: highlightFullscreen ? SUNNY : SUNNY_SOFT,
              border: `2.5px solid ${highlightFullscreen ? CORAL : CHARCOAL}`,
              ...centerCol,
              animation: highlightFullscreen ? 'cpj32-pulse 1.8s infinite' : undefined,
            }}
          >
            <MiniFullscreenSvg size={20} />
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
          <div style={{ width: 34, height: 32, borderRadius: 9, background: WHITE, border: `2px solid ${CHARCOAL}`, ...centerCol }}>
            <MiniResetSvg size={18} />
          </div>
          <div style={{ width: 40, height: 32, borderRadius: 9, background: TEAL_SOFT, border: `2px solid ${TEAL}`, ...centerCol }}>
            <MiniFlagSvg size={18} />
          </div>
        </div>

        <div style={{ padding: '4px 12px', borderRadius: 10, background: SUNNY, border: `2px solid ${CHARCOAL}`, fontFamily: 'var(--osd-font-display)', fontSize: 13, fontWeight: 700, ...row, gap: 5 }}>
          <MiniStarSvg size={16} />
          <span>{totalStars} Bintang</span>
        </div>
      </div>

      {/* Middle Showcase: 3 Mini-Game Arcade Booth Cards */}
      <div style={{ flex: 1, display: 'flex', gap: 10, minHeight: 0 }}>
        {/* Left Characters Sidebar */}
        <div style={{ width: 84, borderRadius: 16, background: '#E2E8F0', border: `2.5px solid ${CHARCOAL}`, padding: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <div style={{ width: '100%', height: 54, borderRadius: 12, background: WHITE, border: `2.5px solid ${SUNNY}`, ...centerCol }}>
            <TicCatSvg size={44} partyHat />
          </div>
          <div style={{ width: '100%', height: 54, borderRadius: 12, background: WHITE, border: `2px solid ${CHARCOAL}`, ...centerCol }}>
            <GamepadSvg size={34} />
          </div>
          <div style={{ marginTop: 'auto' }}>
            <MiniPlusCircleSvg size={24} />
          </div>
        </div>

        {/* Center Arcade Party Stage */}
        <div
          style={{
            flex: 1,
            borderRadius: 18,
            border: `3px solid ${CHARCOAL}`,
            background: 'linear-gradient(180deg, #EFF6FF 0%, #FFFBF0 100%)',
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 17, fontWeight: 700, color: '#1E3A8A' }}>
              Klik Kartu Game untuk Beri Bintang!
            </span>
            <MiniStarSvg size={24} />
          </div>

          <div style={{ flex: 1, display: 'flex', gap: 12, alignItems: 'stretch', marginTop: 8 }}>
            {games.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => onAwardStar(g.id)}
                className="cpj-card-btn"
                style={{
                  flex: 1,
                  borderRadius: 18,
                  background: g.bg,
                  border: `3px solid ${g.border}`,
                  boxShadow: CPJ.softShadow,
                  padding: '10px 8px',
                  ...centerCol,
                  gap: 8,
                }}
              >
                {g.icon}
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 17, fontWeight: 700, color: CHARCOAL }}>
                  {g.title}
                </span>
                <div style={{ ...row, gap: 4, padding: '3px 10px', borderRadius: 99, background: WHITE, border: `2px solid ${CHARCOAL}`, fontSize: 14, fontWeight: 800 }}>
                  <MiniStarSvg size={16} />
                  <span>{stars[g.id] || 0}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Page 1 Thumbnail Highlighted */}
        <div style={{ width: 84, borderRadius: 16, background: WHITE, border: `2.5px solid ${CHARCOAL}`, padding: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <div style={{ width: '100%', height: 58, borderRadius: 12, background: SUNNY_SOFT, border: `2.5px solid ${SUNNY}`, ...centerCol, position: 'relative' }}>
            <GamepadSvg size={32} />
            <span style={{ position: 'absolute', right: 3, top: 3, width: 20, height: 20, borderRadius: 99, background: SUNNY, border: `2px solid ${CHARCOAL}`, fontFamily: 'var(--osd-font-display)', fontSize: 12, fontWeight: 700, ...centerCol }}>
              1
            </span>
          </div>
          <MiniPlusCircleSvg size={24} />
        </div>
      </div>

      {/* Bottom Coding Category Strip */}
      <div
        style={{
          height: 48,
          borderRadius: 14,
          background: WHITE,
          border: `2.5px solid ${CHARCOAL}`,
          padding: '0 14px',
          ...row,
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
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
        <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 14, fontWeight: 700, color: '#047857' }}>
          Mode Presentasi Arcade Party
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// SLIDE 01 — Sampul Pertemuan (CoverSlide)
// ============================================================================
const Slide01Cover: Page = () => {
  const [stars, setStars] = useState<Record<number, number>>({ 1: 1, 2: 1, 3: 1 });

  const handleAward = (id: number) => {
    playPartyChime(false);
    setStars((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  return (
    <CoverSlide
      title={
        <>
          <Highlight>Arcade Party!</Highlight>
          <br />
          Serunya Coba Game Teman!
        </>
      }
      subtitle="Bermain bersama dan memberi bintang apresiasi untuk karya teman!"
      previews={[
        {
          label: 'Gelembung',
          borderColor: SKY,
          visual: <BubbleGameIconSvg size={54} />,
        },
        {
          label: 'Labirin',
          borderColor: TEAL,
          visual: <MazeGameIconSvg size={54} />,
        },
        {
          label: 'Mini Soccer',
          borderColor: SUNNY,
          visual: <SoccerGameIconSvg size={54} />,
        },
      ]}
      heroVisual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ flex: 1, minHeight: 0 }}>
            <AuthenticScratchJrArcadeUI
              stars={stars}
              onAwardStar={handleAward}
              width="100%"
              height="100%"
            />
          </div>
          <div style={{ ...row, justifyContent: 'center', gap: 14, flexShrink: 0 }}>
            <TicCatSvg size={54} waving partyHat />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700, color: CHARCOAL }}>
              Klik game di atas untuk kasih bintang!
            </span>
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
        Apa Misi Kita di <InlineHighlight>Arcade Party?</InlineHighlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', gap: 28 }}>
        <div
          style={{
            flex: 1,
            borderRadius: 24,
            background: SKY_SOFT,
            border: `3px solid ${CHARCOAL}`,
            padding: '28px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <div style={{ padding: '8px 22px', borderRadius: 99, background: SKY, color: WHITE, border: `2.5px solid ${CHARCOAL}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
            MISI 1
          </div>
          <div style={{ width: 280, height: 220, borderRadius: 24, background: WHITE, border: `2.5px solid ${CHARCOAL}`, ...row, justifyContent: 'center', gap: 16 }}>
            <LaptopPlaySvg size={94} />
            <HappyChatSvg size={64} />
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.24, color: CHARCOAL }}>
            Mainkan Game Teman (Playtesting)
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
          <div style={{ width: 280, height: 220, borderRadius: 24, background: WHITE, border: `2.5px solid ${CHARCOAL}`, ...centerCol }}>
            <AppreciationStarSvg size={150} />
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.24, color: CHARCOAL }}>
            Beri Bintang Apresiasi &amp; Pujian
          </div>
        </div>
      </div>
    }
    descTitle="Dua Misi Pesta"
    bullets={[
      'Coba game buatan teman',
      'Beri bintang dan pujian seru',
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Apa Itu Playtesting di Arcade Party?
// ============================================================================
const Slide03KenalPlaytesting: Page = () => (
  <StandardSlide
    theme="sunnySky"
    title={
      <>
        Serunya Jadi <InlineHighlight>Tester Game!</InlineHighlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-around' }}>
        <div style={{ ...row, gap: 22 }}>
          <BubbleGameIconSvg size={54} />
          <MiniStarSvg size={44} />
          <GamepadSvg size={56} />
          <MiniStarSvg size={44} />
          <SoccerGameIconSvg size={54} />
        </div>

        <div
          style={{
            width: '100%',
            height: 380,
            borderRadius: 28,
            background: 'linear-gradient(155deg, #EFF6FF 0%, #ECFDF5 100%)',
            border: `3px solid ${CHARCOAL}`,
            ...row,
            justifyContent: 'space-around',
            padding: '0 28px',
          }}
        >
          <div style={{ ...centerCol, gap: 12, animation: 'cpj32-float 2.8s ease-in-out infinite' }}>
            <LaptopPlaySvg size={140} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: CHARCOAL }}>
              Game Teman
            </span>
          </div>

          <div style={{ ...centerCol, gap: 10 }}>
            <SwapArrowSvg size={64} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: '#047857' }}>
              Tukar Giliran!
            </span>
          </div>

          <div style={{ ...centerCol, gap: 8, animation: 'cpj32-hop 2.6s ease-in-out infinite' }}>
            <TicCatSvg size={180} waving partyHat />
          </div>
        </div>

        <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CHARCOAL }}>
          Saling Mencoba dan Menghargai Karya!
        </div>
      </div>
    }
    descTitle="Arti Playtesting"
    bullets={[
      'Mencoba game buatan teman',
      'Ikut senang melihat ide teman',
      'Jadi pemain yang ramah',
    ]}
    mascot="laptop"
  />
);

// ============================================================================
// SLIDE 04 — Cek Siap Pameran: Siapkan Game Terbaikmu!
// ============================================================================
const Slide04SiapPameran: Page = () => {
  const [stars, setStars] = useState<Record<number, number>>({ 1: 2, 2: 2, 3: 2 });

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Siapkan <InlineHighlight>Game Terbaikmu!</InlineHighlight>
        </>
      }
      visual={
        <AuthenticScratchJrArcadeUI
          stars={stars}
          highlightFullscreen
          onAwardStar={(id) => {
            playPartyChime(false);
            setStars((p) => ({ ...p, [id]: (p[id] || 0) + 1 }));
          }}
          width="100%"
          height="100%"
        />
      }
      descTitle="Cek Siap Pameran"
      bullets={[
        'Buka game favorit pilihanmu',
        'Ketuk Halaman 1 dari awal',
        'Klik tombol Layar Penuh',
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 05 — Jurus Tester Hebat: 3 Langkah Main Game Teman!
// ============================================================================
const Slide05JurusTester: Page = () => (
  <StandardSlide
    theme="lavenderPeach"
    title={
      <>
        <InlineHighlight>3 Langkah</InlineHighlight> Mencoba Game Teman!
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', gap: 22 }}>
        {[
          {
            step: 'LANGKAH 1',
            bg: SKY_SOFT,
            accent: SKY,
            badgeText: WHITE,
            visual: <RaiseHandSvg size={108} />,
            title: 'Minta Izin',
            desc: 'Sapa ramah sebelum main',
          },
          {
            step: 'LANGKAH 2',
            bg: SUNNY_SOFT,
            accent: SUNNY,
            badgeText: CHARCOAL,
            visual: <MouseClickSvg size={108} />,
            title: 'Main Pelan',
            desc: 'Klik tombol dengan lembut',
          },
          {
            step: 'LANGKAH 3',
            bg: TEAL_SOFT,
            accent: TEAL,
            badgeText: WHITE,
            visual: <AppreciationStarSvg size={110} />,
            title: 'Beri Bintang',
            desc: 'Ucapkan pujian dan terima kasih',
          },
        ].map((card) => (
          <div
            key={card.step}
            style={{
              flex: 1,
              borderRadius: 24,
              background: card.bg,
              border: `3px solid ${CHARCOAL}`,
              padding: '26px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <div style={{ padding: '7px 18px', borderRadius: 99, background: card.accent, color: card.badgeText, border: `2px solid ${CHARCOAL}`, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
              {card.step}
            </div>
            <div style={{ width: 165, height: 165, borderRadius: 28, background: WHITE, border: `3px solid ${CHARCOAL}`, ...centerCol }}>
              {card.visual}
            </div>
            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 29, fontWeight: 700, color: CHARCOAL, marginBottom: 6 }}>
                {card.title}
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: MUTED, lineHeight: 1.3 }}>
                {card.desc}
              </div>
            </div>
          </div>
        ))}
      </div>
    }
    descTitle="Jurus Tester Hebat"
    bullets={[
      'Minta izin dengan sopan',
      'Mainkan pelan dan tertib',
      'Beri bintang apresiasi',
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 06 — Permainan Cepat: Ucapan Mana yang Bikin Teman Senang?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Setelah Coba Game Teman, <InlineHighlight>Ucapkan Apa?</InlineHighlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', gap: 28 }}>
          <button
            type="button"
            onClick={() => {
              playPartyChime(false);
              setPicked('A');
            }}
            className="cpj-card-btn"
            style={{
              flex: 1,
              borderRadius: 28,
              background: picked === 'A' ? TEAL_SOFT : WHITE,
              border: `3.5px solid ${picked === 'A' ? TEAL : CHARCOAL}`,
              boxShadow: CPJ.softShadow,
              padding: 26,
              ...centerCol,
              gap: 20,
              position: 'relative',
            }}
          >
            <div style={{ ...abs(20, 18), padding: '6px 16px', borderRadius: 99, background: TEAL_SOFT, border: `2px solid ${CHARCOAL}`, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
              PILIHAN A
            </div>
            <div style={{ marginTop: 22, padding: '18px 20px', borderRadius: 22, background: SUNNY_SOFT, border: `2.5px solid ${CHARCOAL}`, ...centerCol, gap: 12 }}>
              <HappyChatSvg size={64} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 27, fontWeight: 700, color: CHARCOAL, lineHeight: 1.25 }}>
                &ldquo;Wah, gamemu seru sekali!&rdquo;
              </span>
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: '#047857' }}>
              Pujian Hangat
            </div>
            {picked === 'A' && (
              <div style={{ ...row, gap: 8, padding: '8px 18px', borderRadius: 99, background: TEAL, color: WHITE, border: `2px solid ${CHARCOAL}`, fontSize: 19, fontWeight: 800 }}>
                <CheckSvg size={22} />
                <span>Benar! Bikin teman bangga!</span>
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
              padding: 26,
              ...centerCol,
              gap: 20,
              position: 'relative',
              animation: picked === 'B' ? 'cpj32-shake 0.35s ease' : undefined,
            }}
          >
            <div style={{ ...abs(20, 18), padding: '6px 16px', borderRadius: 99, background: CORAL_SOFT, border: `2px solid ${CHARCOAL}`, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
              PILIHAN B
            </div>
            <div style={{ marginTop: 22, padding: '18px 20px', borderRadius: 22, background: CORAL_SOFT, border: `2.5px solid ${CHARCOAL}`, ...centerCol, gap: 12 }}>
              <SadChatSvg size={64} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CHARCOAL, lineHeight: 1.25 }}>
                &ldquo;Gamemu susah, aku tidak mau!&rdquo;
              </span>
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CORAL }}>
              Kurang Ramah
            </div>
            {picked === 'B' && (
              <div style={{ ...row, gap: 8, padding: '8px 18px', borderRadius: 99, background: CORAL, color: WHITE, border: `2px solid ${CHARCOAL}`, fontSize: 19, fontWeight: 800 }}>
                <CrossSvg size={22} />
                <span>Ups! Bisa bikin teman sedih!</span>
              </div>
            )}
          </button>
        </div>
      }
      descTitle="Ayo Tebak!"
      bullets={[
        'Pilih ucapan paling baik',
        'Beri semangat untuk teman',
      ]}
      mascot="thinking"
    />
  );
};

// ============================================================================
// SLIDE 07 — Pilih 3 Bintang Apresiasimu!
// ============================================================================
const Slide07BintangApresiasi: Page = () => {
  const [lit, setLit] = useState<number[]>([0, 1, 2]);

  const toggleStar = (idx: number) => {
    playPartyChime(false);
    setLit((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]));
  };

  const awards = [
    {
      idx: 0,
      bg: SKY_SOFT,
      accent: SKY,
      starFill: SKY,
      ribbon: CORAL,
      icon: <PaletteIconSvg size={26} />,
      title: 'Gambar Keren!',
      sub: 'Karakter & latar bagus',
    },
    {
      idx: 1,
      bg: SUNNY_SOFT,
      accent: SUNNY,
      starFill: SUNNY,
      ribbon: TEAL,
      icon: <GamepadSvg size={28} />,
      title: 'Seru Dimainkan!',
      sub: 'Asyik dan menantang',
    },
    {
      idx: 2,
      bg: TEAL_SOFT,
      accent: TEAL,
      starFill: TEAL,
      ribbon: SUNNY,
      icon: <SpeakerIconSvg size={26} />,
      title: 'Suara & Aksi Lucu!',
      sub: 'Efek game meriah',
    },
  ];

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Beri <InlineHighlight>Bintang Spesial</InlineHighlight> untuk Teman!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', gap: 22 }}>
          {awards.map((a) => {
            const isLit = lit.includes(a.idx);
            return (
              <button
                key={a.idx}
                type="button"
                onClick={() => toggleStar(a.idx)}
                className="cpj-card-btn"
                style={{
                  flex: 1,
                  borderRadius: 24,
                  background: isLit ? a.bg : WHITE,
                  border: `3.5px solid ${a.accent}`,
                  boxShadow: CPJ.softShadow,
                  padding: '24px 18px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  textAlign: 'center',
                }}
              >
                <div style={{ padding: '8px 18px', borderRadius: 99, background: WHITE, border: `2px solid ${CHARCOAL}`, ...row, gap: 8 }}>
                  {a.icon}
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 19, fontWeight: 700 }}>
                    KATEGORI {a.idx + 1}
                  </span>
                </div>

                <div style={{ transform: isLit ? 'scale(1.06)' : 'scale(0.92)', transition: 'transform 200ms ease' }}>
                  <AppreciationStarSvg size={175} fill={a.starFill} ribbon={a.ribbon} />
                </div>

                <div>
                  <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 29, fontWeight: 700, color: CHARCOAL, marginBottom: 8 }}>
                    {a.title}
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: MUTED }}>
                    {a.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      }
      descTitle="3 Bintang Apresiasi"
      bullets={[
        'Bintang biru gambar keren',
        'Bintang emas seru dimainkan',
        'Bintang hijau suara lucu',
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 08 — Aturan Main di Arcade Party! (BOLEH vs JANGAN)
// ============================================================================
const Slide08AturanArcade: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Main Bersama dengan <InlineHighlight>Tertib!</InlineHighlight>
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
            Klik mouse dengan lembut dan antre bergantian dengan sabar.
          </div>
          <div style={{ height: 260, borderRadius: 20, background: WHITE, border: `3px solid ${TEAL}`, ...row, justifyContent: 'space-around', alignItems: 'center', padding: '0 20px' }}>
            <MouseClickSvg size={94} />
            <TicCatSvg size={135} waving partyHat />
            <CheckSvg size={54} />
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
            Jangan ubah kode teman tanpa izin atau merebut mouse teman.
          </div>
          <div style={{ height: 260, borderRadius: 20, background: WHITE, border: `3px solid ${CORAL}`, ...row, justifyContent: 'space-around', alignItems: 'center', padding: '0 20px' }}>
            <MouseClickSvg size={94} />
            <CrossSvg size={64} />
          </div>
        </div>
      </div>
    }
    descTitle="Aturan Arcade Party"
    bullets={[
      'Klik lembut dan antre sabar',
      'Jangan ubah kode teman',
      'Jangan rebut mouse teman',
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Waktunya Arcade Party: Ayo Keliling & Mainkan!
// ============================================================================
const Slide09ArcadeParty: Page = () => {
  const [stars, setStars] = useState<Record<number, number>>({ 1: 3, 2: 2, 3: 4 });

  const handleAward = (id: number) => {
    playPartyChime(true);
    setStars((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Ayo <InlineHighlight>Keliling &amp; Mainkan!</InlineHighlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ flex: 1, minHeight: 0 }}>
            <AuthenticScratchJrArcadeUI
              stars={stars}
              onAwardStar={handleAward}
              highlightFullscreen
              width="100%"
              height="100%"
            />
          </div>
          <div style={{ ...row, justifyContent: 'center', gap: 16, flexShrink: 0 }}>
            <button
              type="button"
              onClick={() => playPartyChime(true)}
              className="cpj-card-btn"
              style={{
                padding: '12px 28px',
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
              Rayakan Arcade Party!
            </button>
          </div>
        </div>
      }
      descTitle="Waktunya Arcade Party!"
      bullets={[
        'Kunjungi meja dan sapa teman',
        'Mainkan game di Layar Penuh',
        'Beri bintang dan pujian terbaik',
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 32 & Game Maker Cilik!
// ============================================================================
const Slide10Lencana: Page = () => (
  <StandardSlide
    theme="celebrate"
    title={
      <>
        Selamat! Kamu <InlineHighlight>Game Maker Cilik Hebat!</InlineHighlight>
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
        <div style={{ ...row, gap: 34, animation: 'cpj32-float 3.2s ease-in-out infinite' }}>
          <svg width={270} height={260} viewBox="0 0 260 250" fill="none">
            <path d="M90 154 L70 228 L104 206 L122 230 L126 160 Z" fill={SKY} stroke={CHARCOAL} strokeWidth={4} strokeLinejoin="round" />
            <path d="M170 154 L190 228 L156 206 L138 230 L134 160 Z" fill={TEAL} stroke={CHARCOAL} strokeWidth={4} strokeLinejoin="round" />
            <circle cx="130" cy="108" r="88" fill={SUNNY} stroke={CHARCOAL} strokeWidth={5} />
            <circle cx="130" cy="108" r="73" fill={WHITE} stroke={CHARCOAL} strokeWidth={3.5} />
            <path d="M98 62 H162 V100 C162 122, 148 134, 130 134 C112 134, 98 122, 98 100 Z" fill={SUNNY} stroke={CHARCOAL} strokeWidth={4} strokeLinejoin="round" />
            <path d="M98 72 H82 C82 96, 94 102, 100 100" fill="none" stroke={CHARCOAL} strokeWidth={4} strokeLinecap="round" />
            <path d="M162 72 H178 C178 96, 166 102, 160 100" fill="none" stroke={CHARCOAL} strokeWidth={4} strokeLinecap="round" />
            <rect x="122" y="134" width="16" height="16" fill={SUNNY} stroke={CHARCOAL} strokeWidth={3.5} />
            <rect x="104" y="150" width="52" height="14" rx="5" fill={ORANGE} stroke={CHARCOAL} strokeWidth={3.5} />
            <rect x="64" y="168" width="132" height="26" rx="10" fill={TEAL} stroke={CHARCOAL} strokeWidth={3} />
            <text x="130" y="186" textAnchor="middle" fill={WHITE} fontSize="11.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              CODEPOLITAN JUNIOR
            </text>
          </svg>
          <div style={{ animation: 'cpj32-hop 1.9s ease-in-out infinite' }}>
            <TicCatSvg size={200} waving partyHat />
          </div>
        </div>

        <div
          style={{
            padding: '14px 36px',
            borderRadius: 99,
            background: SUNNY,
            border: `3px solid ${CHARCOAL}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 31,
            fontWeight: 700,
            color: CHARCOAL,
          }}
        >
          Lencana Utama Game Maker &amp; Tester Apresiatif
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
          Jago <InlineHighlight color="#D1FAE5">Membuat Game</InlineHighlight> &amp;{' '}
          <InlineHighlight color="#DBEAFE">Menghargai Karya Teman!</InlineHighlight>
        </div>
      </div>
    }
    descTitle="Lulus Level 1!"
    bullets={[
      'Jago bikin game sendiri',
      'Ramah menghargai karya teman',
      'Lulus Level 1 Code Explorer!',
    ]}
    mascot="jump"
  />
);

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 32 — Arcade Party! 🎮🎉
Hari spesial penutup rangkaian game Level 1: anak-anak bermain bersama dan memberi Bintang Apresiasi pada game buatan teman!`,

  `Dua misi spesial di Arcade Party:
1. Mencoba memainkan game buatan teman (Playtesting).
2. Memberi Bintang Apresiasi & pujian seru atas karya teman!`,

  `Apa itu Playtesting?
Playtesting artinya mencoba memainkan game buatan teman, ikut senang melihat ide teman, dan memberi semangat!`,

  `Cek Siap Pameran sebelum berkeliling:
1. Buka Game Favoritmu (Gelembung, Labirin, atau Mini Soccer).
2. Ketuk Halaman 1 agar mulai dari awal.
3. Klik tombol Layar Penuh (Presentation Mode) di toolbar atas!`,

  `Jurus Tester Hebat — 3 Langkah Main Game Teman:
1. Minta izin ramah: "Boleh aku coba gamemu?"
2. Mainkan pelan-pelan dan ikuti aturannya.
3. Beri Bintang Apresiasi & ucapkan terima kasih!`,

  `Permainan Cepat! Ayo tebak bersama:
Setelah mencoba game teman, ucapan mana yang bikin teman senang — Pilihan A ("Wah, gamemu seru sekali!") atau Pilihan B?`,

  `Pilih 3 Bintang Apresiasi spesial untuk teman:
- Bintang Gambar Keren! (Biru)
- Bintang Seru Dimainkan! (Emas)
- Bintang Aksi & Suara Lucu! (Hijau)`,

  `Aturan Main di Arcade Party:
BOLEH klik mouse/tombol dengan lembut dan antre bergantian dengan sabar.
JANGAN mengubah kode teman tanpa izin atau merebut mouse saat teman bermain!`,

  `Waktunya Arcade Party — Ayo Keliling & Mainkan!
1. Kunjungi meja teman & sapa ramah. 2. Mainkan gamenya di Layar Penuh. 3. Berikan Bintang Apresiasi & pujian terbaikmu!`,

  `Selamat! Kalian semua sudah menjadi Game Maker Cilik Hebat! 🏆🎉
Terima kasih sudah menyelesaikan Level 1 Code Explorer dan meraih Lencana Utama Game Maker & Tester Apresiatif!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 32 — Arcade Party!',
  createdAt: '2026-11-16T15:05:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03KenalPlaytesting,
  Slide04SiapPameran,
  Slide05JurusTester,
  Slide06AyoTebak,
  Slide07BintangApresiasi,
  Slide08AturanArcade,
  Slide09ArcadeParty,
  Slide10Lencana,
] satisfies Page[];
