import { Fragment, useState, type CSSProperties, type ReactNode } from 'react';
import type { Page, SlideMeta } from '@open-slide/core';
import {
  CleanCanvas,
  StandardSlide,
  Highlight,
  InlineHighlight,
  BikoCorner,
  CLEAN_DESIGN,
  CLEAN_TRANSITION,
  CPJ,
  abs,
} from '../../components/CleanSlideKit';
import imgP11Full from '../../Gambar/pekan 11/P-11_00.png';
import imgP11Chars from '../../Gambar/pekan 11/P-11_01.png';
import imgP11Palette from '../../Gambar/pekan 11/P-11_03.png';
import imgP11Stage from '../../Gambar/pekan 11/P-11_04.png';
import imgP11Pages from '../../Gambar/pekan 11/P-11_06.png';
import imgTicSolo from '../../Gambar/pekan 11/Screenshot 2026-12-10 110943.png';
import imgIconBgAbc from '../../Gambar/pekan 11/Screenshot 2026-12-10 111413.png';
import imgBgGalleryPark from '../../Gambar/pekan 11/Screenshot 2026-12-10 112802.png';
import imgStageParkTic from '../../Gambar/pekan 11/Screenshot 2026-12-10 112852.png';
import imgIconCheckCancel from '../../Gambar/pekan 11/Screenshot 2026-12-10 112954.png';
import imgNewProject from '../../Gambar/pekan 11/Screenshot 2026-12-10 113805.png';
import imgBikoVictoryBadge from '../../assets/biko/biko-victory-badge.png';

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const SLIDE_ID = 'pertemuan-11-selamat-datang-di-rumah-scratchjr';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const ANIM_CSS = `
@keyframes cpj11-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-2deg); }
  75% { transform: translateX(7px) rotate(2deg); }
}
@keyframes cpj11-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.65); }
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
  if (style.textContent !== ANIM_CSS) style.textContent = ANIM_CSS;
}

const row: CSSProperties = { display: 'flex', alignItems: 'center' };
const centerCol: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
};

// ============================================================================
// Crisp Inline ScratchJr Illustrations & UI Icons
// ============================================================================

const IconHouse = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path d="M5 15 L16 5 L27 15 V27 H5 Z" fill={CPJ.sunnyLight} stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinejoin="round" />
    <path d="M3 16 L16 4 L29 16" stroke={CPJ.coral} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
    <rect x="13" y="18" width="6" height="9" rx="1.5" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2} />
  </svg>
);

const IconLandscape = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <rect x="3" y="5" width="26" height="22" rx="4" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <circle cx="22" cy="11" r="3.2" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={1.8} />
    <path d="M4 24 L12 14 L18 20 L22 16 L28 24 V26 H4 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2} strokeLinejoin="round" />
  </svg>
);

const IconAbc = ({ size = 26 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <text x="16" y="22" textAnchor="middle" fill={CPJ.charcoal} fontSize="13" fontWeight="800" fontFamily="sans-serif">
      ABC
    </text>
  </svg>
);

const IconFlag = ({ size = 24, color = CPJ.teal }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path d="M7 4 V24" stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinecap="round" />
    <path d="M8 5 H22 L19 10 L22 15 H8 Z" fill={color} stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinejoin="round" />
  </svg>
);

const IconPlusCircle = ({ size = 36 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <circle cx="20" cy="20" r="16" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M20 12 V28 M12 20 H28" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
  </svg>
);

const IconCheck = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="13" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M10 16.5 L14.2 20.5 L22.5 12" stroke={CPJ.white} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconArrowRight = ({ size = 28, color = CPJ.charcoal }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path d="M5 14 H21 M15 8 L22 14 L15 20" stroke={color} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconArrowUp = ({ size = 28, color = CPJ.white }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path d="M14 23 V6 M8 12 L14 5 L20 12" stroke={color} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconStop = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <rect x="7" y="7" width="14" height="14" rx="3" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.2} />
  </svg>
);

const IconSmile = ({ size = 26 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <circle cx="14" cy="14" r="10" fill={CPJ.sunnyBright} stroke={CPJ.charcoal} strokeWidth={2.2} />
    <circle cx="10.8" cy="12" r="1.5" fill={CPJ.charcoal} />
    <circle cx="17.2" cy="12" r="1.5" fill={CPJ.charcoal} />
    <path d="M10 16.5 Q14 20 18 16.5" stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinecap="round" />
  </svg>
);

const IconPlay = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M7 5 L19 12 L7 19 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2} strokeLinejoin="round" />
  </svg>
);

const BunnyMiniSvg = ({ size = 54 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <ellipse cx="24" cy="18" rx="6" ry="14" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <ellipse cx="40" cy="18" rx="6" ry="14" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <ellipse cx="24" cy="18" rx="2.5" ry="9" fill={CPJ.pinkLight} />
    <ellipse cx="40" cy="18" rx="2.5" ry="9" fill={CPJ.pinkLight} />
    <circle cx="32" cy="38" r="17" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="26" cy="36" r="2.6" fill={CPJ.charcoal} />
    <circle cx="38" cy="36" r="2.6" fill={CPJ.charcoal} />
    <ellipse cx="32" cy="41" rx="3" ry="2" fill={CPJ.coralLight} />
    <path d="M27 45 Q32 49 37 45" stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinecap="round" />
  </svg>
);

/** Official Kucing Tic character illustration (chunky cartoon style) */
const TicCatSvg = ({
  size = 140,
  waving = false,
  style,
}: {
  size?: number;
  waving?: boolean;
  style?: CSSProperties;
}) => (
  <svg width={size} height={size} viewBox="0 0 140 140" fill="none" style={style}>
    <ellipse cx="70" cy="126" rx="34" ry="7" fill="rgba(30,30,44,0.14)" />
    <path
      d="M96 98 C118 96, 126 76, 114 66 C106 60, 100 68, 104 75 C106 80, 100 88, 92 88"
      fill={CPJ.orange}
      stroke={CPJ.charcoal}
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <ellipse cx="56" cy="118" rx="11" ry="7" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="84" cy="118" rx="11" ry="7" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="70" cy="95" rx="27" ry="24" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} />
    <ellipse cx="70" cy="97" rx="16" ry="15" fill="#FEF9C3" />
    <path
      d={waving ? 'M44 82 C26 74, 22 58, 30 52 C37 47, 45 58, 46 72' : 'M45 86 C32 90, 32 104, 42 104 C48 104, 50 96, 48 88'}
      fill={CPJ.orange}
      stroke={CPJ.charcoal}
      strokeWidth={3.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M94 86 C107 90, 107 104, 97 104 C91 104, 89 96, 91 88"
      fill={CPJ.orange}
      stroke={CPJ.charcoal}
      strokeWidth={3.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M38 50 L36 18 L60 36 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
    <path d="M42 44 L41 25 L54 36 Z" fill="#FDBA74" />
    <path d="M102 50 L104 18 L80 36 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
    <path d="M98 44 L99 25 L86 36 Z" fill="#FDBA74" />
    <ellipse cx="70" cy="57" rx="34" ry="29" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} />
    <path d="M64 31 V39 M70 29 V41 M76 31 V39" stroke="#C2410C" strokeWidth={3.5} strokeLinecap="round" />
    <ellipse cx="70" cy="66" rx="22" ry="15" fill={CPJ.white} />
    <circle cx="57" cy="53" r="5" fill={CPJ.charcoal} />
    <circle cx="83" cy="53" r="5" fill={CPJ.charcoal} />
    <circle cx="58.5" cy="51.2" r="1.8" fill={CPJ.white} />
    <circle cx="84.5" cy="51.2" r="1.8" fill={CPJ.white} />
    <polygon points="66,60 74,60 70,65" fill={CPJ.coral} />
    <path d="M62 67 Q70 74 78 67" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" fill="none" />
    <path
      d="M42 58 L28 55 M42 64 L27 66 M98 58 L112 55 M98 64 L113 66"
      stroke={CPJ.charcoal}
      strokeWidth={2.8}
      strokeLinecap="round"
    />
  </svg>
);

/** Playground Scenery Backdrop used on Stage */
const PlaygroundBackdropSvg = ({
  width = 420,
  height = 240,
}: {
  width?: number | string;
  height?: number | string;
}) => (
  <svg width={width} height={height} viewBox="0 0 420 240" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="420" height="240" fill="#BAE6FD" />
    <circle cx="358" cy="48" r="24" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M48 56 C40 56, 38 44, 46 40 C48 30, 62 28, 69 34 C77 30, 88 36, 86 45 C92 48, 90 56, 82 56 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M188 44 C182 44, 180 35, 187 32 C189 24, 200 23, 206 28 C213 24, 222 29, 220 36 C225 38, 223 44, 217 44 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.2} />
    <path d="M0 156 Q110 128 220 152 Q320 174 420 144 V240 H0 Z" fill="#4ADE80" stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M0 178 Q160 162 420 178 V240 H0 Z" fill="#22C55E" />
    <rect x="46" y="106" width="16" height="58" rx="4" fill="#B45309" stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="54" cy="92" r="28" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="38" cy="100" r="18" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="70" cy="100" r="18" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
    <rect x="308" y="96" width="8" height="66" rx="3" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <path d="M294 98 H326" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" />
    <path d="M324 98 C346 98, 356 144, 388 152" stroke={CPJ.coral} strokeWidth={11} strokeLinecap="round" />
    <path d="M324 98 C346 98, 356 144, 388 152" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" />
    <circle cx="136" cy="196" r="5" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2} />
    <circle cx="248" cy="206" r="5" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2} />
  </svg>
);

type BlockKind = 'flag' | 'right' | 'up' | 'happy' | 'stop';

const ScratchBlockPill = ({
  color,
  kind,
  label,
  width = 104,
  height = 52,
}: {
  color: string;
  kind: BlockKind;
  label?: string;
  width?: number;
  height?: number;
}) => (
  <div
    style={{
      width,
      height,
      borderRadius: 14,
      background: color,
      border: `2.5px solid ${CPJ.charcoal}`,
      padding: '0 10px',
      ...row,
      justifyContent: 'center',
      gap: 6,
      color: color === CPJ.sunny ? CPJ.charcoal : CPJ.white,
      fontFamily: 'var(--osd-font-display)',
      fontSize: 20,
      fontWeight: 700,
      flexShrink: 0,
    }}
  >
    {kind === 'flag' && <IconFlag size={24} color={CPJ.teal} />}
    {kind === 'right' && <IconArrowRight size={24} color={CPJ.white} />}
    {kind === 'up' && <IconArrowUp size={24} color={CPJ.white} />}
    {kind === 'happy' && <IconSmile size={24} />}
    {kind === 'stop' && <IconStop size={22} />}
    {label && <span>{label}</span>}
  </div>
);

/** Clean ScratchJr Workspace Mockup inside WhiteBox */
const ScratchJrWorkspace = ({
  spotlight = 'none',
  hasPlayground = false,
  catCenter = false,
  catWaving = false,
  showExtraBunny = false,
  snappedCount = 2,
  onLandscapeClick,
  onStageClick,
  onPlusClick,
  onPaletteClick,
  width = 980,
  height = 610,
}: {
  spotlight?: 'none' | 'stage' | 'character' | 'landscape-btn' | 'palette';
  hasPlayground?: boolean;
  catCenter?: boolean;
  catWaving?: boolean;
  showExtraBunny?: boolean;
  snappedCount?: number;
  onLandscapeClick?: () => void;
  onStageClick?: () => void;
  onPlusClick?: () => void;
  onPaletteClick?: () => void;
  width?: number;
  height?: number;
}) => {
  const ring = (match: boolean): CSSProperties =>
    match
      ? {
          outline: `5px solid ${CPJ.sunny}`,
          outlineOffset: 3,
          animation: 'cpj11-pulse 1.8s infinite',
        }
      : {};

  const categoryDots = [CPJ.sunny, CPJ.sky, CPJ.lavender, CPJ.teal, CPJ.orange, CPJ.coral];

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 24,
        background: '#EEF2F6',
        border: `3px solid ${CPJ.charcoal}`,
        padding: 14,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        boxSizing: 'border-box',
      }}
    >
      {/* Top Toolbar */}
      <div
        style={{
          height: 52,
          borderRadius: 14,
          background: '#F8FAFC',
          border: `2px solid ${CPJ.charcoal}`,
          padding: '0 14px',
          ...row,
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div style={{ ...row, gap: 10 }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: '#FEF9C3',
              border: `2px solid ${CPJ.charcoal}`,
              ...centerCol,
            }}
          >
            <IconHouse size={24} />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 19, fontWeight: 700, color: CPJ.charcoal }}>
            ScratchJr
          </span>
        </div>

        <div style={{ ...row, gap: 10 }}>
          {onLandscapeClick ? (
            <button
              type="button"
              onClick={onLandscapeClick}
              className="cpj-card-btn"
              title="Tombol Latar Pemandangan"
              style={{
                width: 46,
                height: 40,
                borderRadius: 12,
                background: spotlight === 'landscape-btn' ? '#ECFDF5' : CPJ.white,
                border: `2.5px solid ${spotlight === 'landscape-btn' ? CPJ.teal : CPJ.charcoal}`,
                ...centerCol,
                padding: 0,
                ...ring(spotlight === 'landscape-btn'),
              }}
            >
              <IconLandscape size={28} />
            </button>
          ) : (
            <div
              style={{
                width: 46,
                height: 40,
                borderRadius: 12,
                background: spotlight === 'landscape-btn' ? '#ECFDF5' : CPJ.white,
                border: `2.5px solid ${spotlight === 'landscape-btn' ? CPJ.teal : CPJ.charcoal}`,
                ...centerCol,
                ...ring(spotlight === 'landscape-btn'),
              }}
            >
              <IconLandscape size={28} />
            </div>
          )}
          <div
            style={{
              width: 44,
              height: 40,
              borderRadius: 12,
              background: CPJ.white,
              border: `2px solid ${CPJ.charcoal}`,
              ...centerCol,
            }}
          >
            <IconAbc size={26} />
          </div>
          <div
            style={{
              width: 44,
              height: 40,
              borderRadius: 12,
              background: '#ECFDF5',
              border: `2px solid ${CPJ.charcoal}`,
              ...centerCol,
            }}
          >
            <IconFlag size={24} />
          </div>
        </div>
      </div>

      {/* Middle Section: Character Sidebar + Stage */}
      <div style={{ flex: 1, display: 'flex', gap: 12, minHeight: 0 }}>
        <div
          style={{
            width: 126,
            borderRadius: 18,
            background: CPJ.white,
            border: `2.5px solid ${CPJ.charcoal}`,
            padding: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            ...ring(spotlight === 'character'),
          }}
        >
          <div
            style={{
              width: '100%',
              height: 86,
              borderRadius: 14,
              background: '#FEF9C3',
              border: `2px solid ${CPJ.charcoal}`,
              ...centerCol,
            }}
          >
            <TicCatSvg size={64} />
          </div>
          {showExtraBunny && (
            <div
              style={{
                width: '100%',
                height: 68,
                borderRadius: 14,
                background: '#EFF6FF',
                border: `2px solid ${CPJ.charcoal}`,
                ...centerCol,
              }}
            >
              <BunnyMiniSvg size={46} />
            </div>
          )}
          {onPlusClick ? (
            <button
              type="button"
              onClick={onPlusClick}
              className="cpj-card-btn"
              style={{
                width: 68,
                height: 68,
                borderRadius: 99,
                background: '#EFF6FF',
                border: `2.5px dashed ${CPJ.charcoal}`,
                ...centerCol,
              }}
            >
              <IconPlusCircle size={40} />
            </button>
          ) : (
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 99,
                background: '#EFF6FF',
                border: `2.5px dashed ${CPJ.charcoal}`,
                ...centerCol,
              }}
            >
              <IconPlusCircle size={40} />
            </div>
          )}
        </div>

        {/* Center Main Stage */}
        {onStageClick ? (
          <button
            type="button"
            onClick={onStageClick}
            className="cpj-card-btn"
            style={{
              flex: 1,
              borderRadius: 20,
              background: CPJ.white,
              border: `3px solid ${spotlight === 'stage' ? CPJ.sunny : CPJ.charcoal}`,
              position: 'relative',
              overflow: 'hidden',
              padding: 0,
              textAlign: 'left',
              ...ring(spotlight === 'stage'),
            }}
          >
            {hasPlayground ? (
              <PlaygroundBackdropSvg width="100%" height="100%" />
            ) : (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: 'radial-gradient(#CBD5E1 1.5px, transparent 1.5px)',
                  backgroundSize: '24px 24px',
                  opacity: 0.6,
                }}
              />
            )}
            <div
              style={{
                position: 'absolute',
                top: 12,
                left: 14,
                padding: '5px 14px',
                borderRadius: 99,
                background: 'rgba(255,255,255,0.92)',
                border: `2px solid ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 16,
                fontWeight: 700,
                color: CPJ.charcoal,
                zIndex: 2,
              }}
            >
              Panggung (Stage)
            </div>
            <div
              style={{
                position: 'absolute',
                left: catCenter ? '50%' : '30%',
                top: catCenter ? '62%' : '58%',
                transform: 'translate(-50%, -50%)',
                transition: 'left 360ms cubic-bezier(0.22, 1, 0.36, 1), top 360ms cubic-bezier(0.22, 1, 0.36, 1)',
                zIndex: 2,
              }}
            >
              <TicCatSvg size={138} waving={catWaving} />
            </div>
            {showExtraBunny && (
              <div style={{ position: 'absolute', right: '18%', bottom: '18%', zIndex: 2 }}>
                <BunnyMiniSvg size={76} />
              </div>
            )}
          </button>
        ) : (
          <div
            style={{
              flex: 1,
              borderRadius: 20,
              background: CPJ.white,
              border: `3px solid ${spotlight === 'stage' ? CPJ.sunny : CPJ.charcoal}`,
              position: 'relative',
              overflow: 'hidden',
              ...ring(spotlight === 'stage'),
            }}
          >
            {hasPlayground ? (
              <PlaygroundBackdropSvg width="100%" height="100%" />
            ) : (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: 'radial-gradient(#CBD5E1 1.5px, transparent 1.5px)',
                  backgroundSize: '24px 24px',
                  opacity: 0.6,
                }}
              />
            )}
            <div
              style={{
                position: 'absolute',
                top: 12,
                left: 14,
                padding: '5px 14px',
                borderRadius: 99,
                background: 'rgba(255,255,255,0.92)',
                border: `2px solid ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 16,
                fontWeight: 700,
                color: CPJ.charcoal,
                zIndex: 2,
              }}
            >
              Panggung (Stage)
            </div>
            <div
              style={{
                position: 'absolute',
                left: catCenter ? '50%' : '30%',
                top: catCenter ? '62%' : '58%',
                transform: 'translate(-50%, -50%)',
                transition: 'left 360ms cubic-bezier(0.22, 1, 0.36, 1), top 360ms cubic-bezier(0.22, 1, 0.36, 1)',
                zIndex: 2,
              }}
            >
              <TicCatSvg size={138} waving={catWaving} />
            </div>
            {showExtraBunny && (
              <div style={{ position: 'absolute', right: '18%', bottom: '18%', zIndex: 2 }}>
                <BunnyMiniSvg size={76} />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom: Palet Blok + Area Kode */}
      {onPaletteClick ? (
        <button
          type="button"
          onClick={onPaletteClick}
          className="cpj-card-btn"
          style={{
            height: 174,
            borderRadius: 18,
            background: CPJ.white,
            border: `3px solid ${spotlight === 'palette' ? CPJ.lavender : CPJ.charcoal}`,
            padding: '10px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            textAlign: 'left',
            ...ring(spotlight === 'palette'),
          }}
        >
          <div style={{ width: '100%', ...row, gap: 12, justifyContent: 'space-between' }}>
            <div style={{ ...row, gap: 7 }}>
              {categoryDots.map((c, idx) => (
                <span
                  key={idx}
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 99,
                    background: c,
                    border: `2px solid ${CPJ.charcoal}`,
                  }}
                />
              ))}
            </div>
            <div style={{ ...row, gap: 10 }}>
              <ScratchBlockPill color={CPJ.sunny} kind="flag" width={78} height={44} />
              <ScratchBlockPill color={CPJ.sky} kind="right" width={78} height={44} />
              <ScratchBlockPill color={CPJ.sky} kind="up" width={78} height={44} />
              <ScratchBlockPill color={CPJ.lavender} kind="happy" width={78} height={44} />
              <ScratchBlockPill color={CPJ.coral} kind="stop" width={78} height={44} />
            </div>
          </div>
          <div
            style={{
              width: '100%',
              flex: 1,
              borderRadius: 14,
              background: '#F8FAFC',
              border: '2px dashed #94A3B8',
              padding: '0 14px',
              ...row,
              justifyContent: 'space-between',
              boxSizing: 'border-box',
            }}
          >
            <div style={{ ...row, gap: 8 }}>
              <ScratchBlockPill color={CPJ.sunny} kind="flag" width={82} height={46} />
              <ScratchBlockPill color={CPJ.sky} kind="right" label="2" width={92} height={46} />
              {snappedCount >= 3 && <ScratchBlockPill color={CPJ.sky} kind="up" label="1" width={92} height={46} />}
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 17, fontWeight: 700, color: CPJ.muted }}>
              Area Kode
            </span>
          </div>
        </button>
      ) : (
        <div
          style={{
            height: 174,
            borderRadius: 18,
            background: CPJ.white,
            border: `3px solid ${spotlight === 'palette' ? CPJ.lavender : CPJ.charcoal}`,
            padding: '10px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            ...ring(spotlight === 'palette'),
          }}
        >
          <div style={{ ...row, gap: 12, justifyContent: 'space-between' }}>
            <div style={{ ...row, gap: 7 }}>
              {categoryDots.map((c, idx) => (
                <span
                  key={idx}
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 99,
                    background: c,
                    border: `2px solid ${CPJ.charcoal}`,
                  }}
                />
              ))}
            </div>
            <div style={{ ...row, gap: 10 }}>
              <ScratchBlockPill color={CPJ.sunny} kind="flag" width={78} height={44} />
              <ScratchBlockPill color={CPJ.sky} kind="right" width={78} height={44} />
              <ScratchBlockPill color={CPJ.sky} kind="up" width={78} height={44} />
              <ScratchBlockPill color={CPJ.lavender} kind="happy" width={78} height={44} />
              <ScratchBlockPill color={CPJ.coral} kind="stop" width={78} height={44} />
            </div>
          </div>
          <div
            style={{
              flex: 1,
              borderRadius: 14,
              background: '#F8FAFC',
              border: '2px dashed #94A3B8',
              padding: '0 14px',
              ...row,
              justifyContent: 'space-between',
            }}
          >
            <div style={{ ...row, gap: 8 }}>
              <ScratchBlockPill color={CPJ.sunny} kind="flag" width={82} height={46} />
              <ScratchBlockPill color={CPJ.sky} kind="right" label="2" width={92} height={46} />
              {snappedCount >= 3 && <ScratchBlockPill color={CPJ.sky} kind="up" label="1" width={92} height={46} />}
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 17, fontWeight: 700, color: CPJ.muted }}>
              Area Kode
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// SLIDE 01 — Sampul Pertemuan (Judul di Atas + Gambar Besar di Bawah)
// ============================================================================
const Slide01Cover: Page = () => (
  <CleanCanvas theme="cover">
    <div
      style={{
        ...abs(96, 108, 1728, 880),
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 30,
      }}
    >
      <h1
        style={{
          margin: 0,
          textAlign: 'center',
          fontFamily: 'var(--osd-font-display)',
          fontSize: 72,
          fontWeight: 800,
          lineHeight: 1.12,
          letterSpacing: '-0.025em',
          color: CPJ.charcoal,
          textShadow: '0 4px 0 rgba(255,255,255,0.9)',
        }}
      >
        Selamat Datang di{' '}
        <span
          style={{
            display: 'inline-block',
            background: CPJ.sunnyBright,
            padding: '2px 24px 10px',
            borderRadius: 22,
            border: `4.5px solid ${CPJ.charcoal}`,
            boxShadow: '0 8px 0 rgba(30,30,44,0.16)',
          }}
        >
          Rumah ScratchJr!
        </span>
      </h1>

      <img
        src={imgP11Full}
        alt="Tampilan layar aplikasi ScratchJr"
        draggable={false}
        style={{
          width: 1120,
          height: 615,
          objectFit: 'contain',
          borderRadius: 24,
          filter: 'drop-shadow(0 14px 28px rgba(30,30,44,0.14))',
          display: 'block',
        }}
      />
    </div>

    <BikoCorner pose="wave" alt="Biko menyapa" width={300} right={36} bottom={18} />
  </CleanCanvas>
);

// ============================================================================
// SLIDE 03 — Tur Bagian #1: Panggung (Stage)
// ============================================================================
const Slide03Panggung: Page = () => {
  const [showFull, setShowFull] = useState(false);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Ini Namanya <Highlight color={CPJ.sunnyBright}>Stage/Panggung</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', gap: 18 }}>
          <img
            src={showFull ? imgP11Full : imgP11Stage}
            alt="Panggung ScratchJr di bagian tengah layar"
            draggable={false}
            style={{
              width: '100%',
              height: 590,
              objectFit: 'contain',
              borderRadius: 20,
              display: 'block',
            }}
          />
          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setShowFull((v) => !v)}
            style={{
              padding: '14px 30px',
              borderRadius: 18,
              background: CPJ.sunnyBright,
              color: CPJ.charcoal,
              border: `2.5px solid ${CPJ.charcoal}`,
              boxShadow: `0 4px 0 ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            {showFull ? 'Fokus ke Panggung Saja' : 'Lihat di Layar Penuh ScratchJr'}
          </button>
        </div>
      }
      descTitle="Panggung (Stage)"
      bullets={[
        <>
          Kotak besar di <InlineHighlight>tengah</InlineHighlight>
        </>,
        <>
          Tempat <InlineHighlight color={CPJ.skyLight}>karakter</InlineHighlight> tampil
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk panggung ScratchJr"
    />
  );
};

// ============================================================================
// SLIDE 04 — Tur Bagian #2: Karakter (Tic)
// ============================================================================
const Slide04Karakter: Page = () => {
  const [viewMode, setViewMode] = useState<'panel' | 'pages'>('panel');

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Kenalan Sama <Highlight color={CPJ.tealLight}>Karakter Tic!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '360px 1fr', gap: 28, alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
            <img
              src={viewMode === 'panel' ? imgP11Chars : imgP11Pages}
              alt="Daftar karakter dan tombol tambah di ScratchJr"
              draggable={false}
              style={{ width: '100%', height: 470, objectFit: 'contain', borderRadius: 20, display: 'block' }}
            />
            <button
              type="button"
              onClick={() => setViewMode((v) => (v === 'panel' ? 'pages' : 'panel'))}
              className="cpj-card-btn"
              style={{
                padding: '12px 22px',
                borderRadius: 18,
                background: CPJ.sky,
                color: CPJ.white,
                border: `3px solid ${CPJ.charcoal}`,
                boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 21,
                fontWeight: 700,
              }}
            >
              {viewMode === 'panel' ? 'Lihat Panel Halaman (Kanan)' : 'Lihat Panel Karakter (Kiri)'}
            </button>
          </div>

          <div style={{ ...centerCol, gap: 14 }}>
            <img
              src={imgTicSolo}
              alt="Karakter Tic di ScratchJr"
              draggable={false}
              style={{ width: '100%', height: 470, objectFit: 'contain', borderRadius: 24, display: 'block' }}
            />
            <div
              style={{
                fontFamily: 'var(--osd-font-display)',
                fontSize: 34,
                fontWeight: 800,
                color: CPJ.charcoal,
              }}
            >
              Ini namanya Tic!
            </div>
          </div>
        </div>
      }
      descTitle="Karakter Utama"
      bullets={[
        <>
          Karakter bernama <InlineHighlight color={CPJ.orangeLight}>Tic</InlineHighlight>
        </>,
        <>
          Klik tanda <InlineHighlight color={CPJ.skyLight}>Plus (+)</InlineHighlight>
        </>,
        <>Tambah teman baru</>,
      ]}
      mascot="wave"
      mascotAlt="Biko menyapa bersama karakter Tic"
    />
  );
};

// ============================================================================
// SLIDE 05 — Tur Bagian #3: Tombol Latar & Toolbar Atas
// ============================================================================
const Slide05LatarTaman: Page = () => {
  const [showFull, setShowFull] = useState(false);

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Ganti <Highlight color={CPJ.lavenderLight}>Background</Highlight> Panggung!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
          <div style={{ position: 'relative', width: 320, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img
              src={imgIconBgAbc}
              alt="Ikon gambar pemandangan untuk ganti background"
              draggable={false}
              style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 16, display: 'block' }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '4%',
                top: '5%',
                width: '47%',
                height: '90%',
                borderRadius: '50%',
                border: `5px solid ${CPJ.coral}`,
                boxShadow: '0 0 0 4px rgba(255,255,255,0.85)',
                pointerEvents: 'none',
              }}
            />
          </div>
          <img
            src={showFull ? imgP11Full : imgStageParkTic}
            alt="Panggung ScratchJr dengan latar belakang taman"
            draggable={false}
            style={{ width: '100%', height: 430, objectFit: 'contain', borderRadius: 20, display: 'block' }}
          />
          <div style={{ width: '100%', ...row, justifyContent: 'space-between', gap: 16 }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, color: CPJ.charcoal }}>
              {showFull ? 'Tampilan Layar Penuh ScratchJr' : 'Tekan ikon gambar pemandangan yang dilingkari!'}
            </span>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setShowFull((v) => !v)}
              style={{
                padding: '12px 28px',
                borderRadius: 16,
                background: CPJ.teal,
                color: CPJ.white,
                border: `2.5px solid ${CPJ.charcoal}`,
                boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 23,
                fontWeight: 700,
              }}
            >
              {showFull ? 'Fokus Panggung' : 'Lihat Layar Penuh'}
            </button>
          </div>
        </div>
      }
      descTitle="Latar Pemandangan"
      bullets={[
        <>
          Klik ikon <InlineHighlight color={CPJ.skyLight}>Gunung</InlineHighlight>
        </>,
        <>
          Pilih <InlineHighlight color={CPJ.tealLight}>Latar Taman</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk tombol latar"
    />
  );
};

// ============================================================================
// SLIDE 06 — Tur Bagian #4: Palet Blok & Area Kode
// ============================================================================
const Slide06PaletBlok: Page = () => {
  const [activePart, setActivePart] = useState<'palette' | 'blocks' | 'canvas'>('palette');

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          <Highlight color={CPJ.pinkLight}>Pallete Blok</Highlight> &amp; Kanvas Blok
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 18 }}>
          {/* Labels for Top Row */}
          <div style={{ width: '100%', ...row, justifyContent: 'space-between', padding: '0 16px', gap: 16 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setActivePart('palette')}
              style={{
                padding: '10px 24px',
                borderRadius: 16,
                background: activePart === 'palette' ? CPJ.sunnyBright : '#FEF9C3',
                border: `3px solid ${CPJ.charcoal}`,
                boxShadow: activePart === 'palette' ? `0 0 0 4px ${CPJ.sunny}` : `0 4px 0 ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 800,
                color: CPJ.charcoal,
              }}
            >
              ↓ Pallete blok (Kuning–Merah)
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setActivePart('blocks')}
              style={{
                padding: '10px 24px',
                borderRadius: 16,
                background: activePart === 'blocks' ? CPJ.sky : '#EFF6FF',
                color: activePart === 'blocks' ? CPJ.white : CPJ.charcoal,
                border: `3px solid ${CPJ.charcoal}`,
                boxShadow: activePart === 'blocks' ? `0 0 0 4px ${CPJ.sunny}` : `0 4px 0 ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 800,
              }}
            >
              ↓ Blok Kode (Biru)
            </button>
          </div>

          <img
            src={imgP11Palette}
            alt="Pallete blok, Blok Kode, dan Kanvas blok ScratchJr"
            style={{
              width: '100%',
              maxHeight: 450,
              objectFit: 'contain',
              borderRadius: 20,
            }}
          />

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setActivePart('canvas')}
            style={{
              padding: '10px 28px',
              borderRadius: 16,
              background: activePart === 'canvas' ? CPJ.lavender : '#F3E8FF',
              color: activePart === 'canvas' ? CPJ.white : CPJ.charcoal,
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: activePart === 'canvas' ? `0 0 0 4px ${CPJ.sunny}` : `0 4px 0 ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 800,
            }}
          >
            ↑ Kanvas blok (Area putih sebelah gambar Tic)
          </button>
        </div>
      }
      descTitle="Bagian Kode"
      bullets={[
        <>
          <InlineHighlight color={CPJ.sunnyBright}>Pallete blok</InlineHighlight>: tombol warna
        </>,
        <>
          <InlineHighlight color={CPJ.skyLight}>Blok Kode</InlineHighlight>: perintah biru
        </>,
        <>
          <InlineHighlight color={CPJ.lavenderLight}>Kanvas blok</InlineHighlight>: area susun
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk palet blok"
    />
  );
};

// ============================================================================
// SLIDE 07 — Permainan Cepat: Ayo Tebak Tombolnya!
// ============================================================================
const Slide07AyoTebak: Page = () => {
  const [choice, setChoice] = useState<'A' | 'B' | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Tombol Mana untuk <Highlight color={CPJ.tealLight}>Ganti Latar?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('A')}
              style={{
                borderRadius: 30,
                background: choice === 'A' ? '#ECFDF5' : '#F8FAFC',
                border: `4px solid ${choice === 'A' ? CPJ.teal : CPJ.charcoal}`,
                boxShadow: choice === 'A' ? `0 0 0 6px ${CPJ.teal}` : `0 6px 0 ${CPJ.charcoal}`,
                padding: 28,
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  padding: '8px 24px',
                  borderRadius: 99,
                  background: '#ECFDF5',
                  border: `2px solid ${CPJ.charcoal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 24,
                  fontWeight: 700,
                }}
              >
                PILIHAN A
              </span>
              <img
                src={imgIconBgAbc}
                alt="Ikon gambar pemandangan untuk ganti latar"
                style={{ width: '92%', height: 150, objectFit: 'contain', borderRadius: 16 }}
              />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: CPJ.charcoal }}>
                Tombol Latar
              </span>
            </button>

            <button
              key={shakeKey}
              type="button"
              className="cpj-card-btn"
              onClick={() => {
                setChoice('B');
                setShakeKey((k) => k + 1);
              }}
              style={{
                borderRadius: 30,
                background: choice === 'B' ? '#FEF2F2' : '#F8FAFC',
                border: `4px solid ${choice === 'B' ? CPJ.coral : CPJ.charcoal}`,
                boxShadow: `0 6px 0 ${CPJ.charcoal}`,
                padding: 28,
                ...centerCol,
                justifyContent: 'space-between',
                animation: choice === 'B' ? 'cpj11-shake 380ms ease' : undefined,
              }}
            >
              <span
                style={{
                  padding: '8px 24px',
                  borderRadius: 99,
                  background: '#EFF6FF',
                  border: `2px solid ${CPJ.charcoal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 24,
                  fontWeight: 700,
                }}
              >
                PILIHAN B
              </span>
              <img
                src={imgP11Chars}
                alt="Panel karakter kiri ScratchJr"
                style={{ width: '92%', height: 150, objectFit: 'contain', borderRadius: 16 }}
              />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: CPJ.charcoal }}>
                Tambah Karakter
              </span>
            </button>
          </div>

          <div
            style={{
              padding: '10px 18px',
              ...row,
              justifyContent: 'center',
              gap: 14,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 26,
              fontWeight: 700,
              color: choice === 'A' ? '#047857' : choice === 'B' ? '#B91C1C' : CPJ.charcoal,
            }}
          >
            {choice === 'A' && <IconCheck size={32} />}
            <span>
              {choice === 'A'
                ? 'Betul! Ikon Gunung dipakai untuk Ganti Latar Taman!'
                : choice === 'B'
                  ? 'Ups, Plus (+) untuk Tambah Karakter. Coba pilih A!'
                  : 'Klik Pilihan A atau Pilihan B untuk menebak!'}
            </span>
          </div>
        </div>
      }
      descTitle="Ayo Tebak!"
      bullets={[
        <>
          Pilih tombol <InlineHighlight color={CPJ.tealLight}>A atau B</InlineHighlight>
        </>,
        <>Cari ikon gunung</>,
      ]}
      mascot={choice === 'A' ? 'thumbs-up' : 'thinking'}
      mascotAlt="Biko mengajak menebak tombol"
    />
  );
};

// ============================================================================
// SLIDE 08 — Jurus Jitu: Cara Pasang Latar Taman
// ============================================================================
const Slide08CaraPasang: Page = () => {
  const [stepIdx, setStepIdx] = useState<0 | 1 | 2>(2);

  const steps = [
    { num: '1', color: CPJ.sky, soft: '#EFF6FF', label: 'Klik ikon Gunung' },
    { num: '2', color: CPJ.sunny, soft: '#FEF9C3', label: 'Pilih Taman Bermain' },
    { num: '3', color: CPJ.teal, soft: '#ECFDF5', label: 'Tekan Centang!' },
  ];

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Cara Pasang <Highlight color={CPJ.sunnyBright}>Latar Taman!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', gap: 18 }}>
          {/* 3-Step Flow separated by right arrows */}
          <div style={{ width: '100%', ...row, justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setStepIdx(0)}
              style={{
                flex: 1,
                border: 'none',
                background: 'transparent',
                ...centerCol,
                gap: 10,
                opacity: stepIdx === 0 ? 1 : 0.72,
                transform: stepIdx === 0 ? 'scale(1.04)' : 'scale(1)',
                transition: 'all 0.25s ease',
              }}
            >
              <img
                src={imgIconBgAbc}
                alt="1. Klik ikon Gunung"
                style={{ width: '100%', height: 145, objectFit: 'contain', borderRadius: 16 }}
              />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: CPJ.charcoal }}>
                1. Klik Ikon Gunung
              </span>
            </button>

            <IconArrowRight size={36} color={CPJ.charcoal} />

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setStepIdx(1)}
              style={{
                flex: 1.15,
                border: 'none',
                background: 'transparent',
                ...centerCol,
                gap: 10,
                opacity: stepIdx === 1 ? 1 : 0.72,
                transform: stepIdx === 1 ? 'scale(1.04)' : 'scale(1)',
                transition: 'all 0.25s ease',
              }}
            >
              <img
                src={imgBgGalleryPark}
                alt="2. Pilih Taman Bermain"
                style={{ width: '100%', height: 145, objectFit: 'contain', borderRadius: 16 }}
              />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: CPJ.charcoal }}>
                2. Pilih Taman Bermain
              </span>
            </button>

            <IconArrowRight size={36} color={CPJ.charcoal} />

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setStepIdx(2)}
              style={{
                flex: 1,
                border: 'none',
                background: 'transparent',
                ...centerCol,
                gap: 10,
                opacity: stepIdx === 2 ? 1 : 0.72,
                transform: stepIdx === 2 ? 'scale(1.04)' : 'scale(1)',
                transition: 'all 0.25s ease',
              }}
            >
              <img
                src={imgIconCheckCancel}
                alt="3. Tekan Centang"
                style={{ width: '100%', height: 145, objectFit: 'contain', borderRadius: 16 }}
              />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: CPJ.charcoal }}>
                3. Tekan Centang
              </span>
            </button>
          </div>

          {/* Output below */}
          <div style={{ width: '100%', flex: 1, ...centerCol, gap: 10 }}>
            <img
              src={imgStageParkTic}
              alt="Output: Karakter Tic dengan latar belakang taman"
              style={{ width: '100%', maxHeight: 360, objectFit: 'contain', borderRadius: 20 }}
            />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: '#047857' }}>
              Output: Kucing Tic di Taman Bermain!
            </span>
          </div>
        </div>
      }
      descTitle="3 Jurus Pasang:"
      bullets={[
        <>
          1. Klik <InlineHighlight color={CPJ.skyLight}>ikon gunung</InlineHighlight>
        </>,
        <>
          2. Pilih <InlineHighlight>Taman</InlineHighlight>
        </>,
        <>
          3. Tekan <InlineHighlight color={CPJ.tealLight}>Centang</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk langkah pasang latar"
    />
  );
};

// ============================================================================
// SLIDE 09 — Misi Praktik: Buat Taman Bermain Kucing Tic!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [missionStep, setMissionStep] = useState<1 | 2 | 3>(3);

  const steps: Array<{ num: 1 | 2 | 3; color: string; soft: string; label: string }> = [
    { num: 1, color: CPJ.sky, soft: '#EFF6FF', label: 'Buka Proyek (+)' },
    { num: 2, color: CPJ.sunny, soft: '#FEF9C3', label: 'Pilih Taman' },
    { num: 3, color: CPJ.teal, soft: '#ECFDF5', label: 'Geser Kucing Tic' },
  ];

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Misi <Highlight color={CPJ.tealLight}>Taman Kucing Tic!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', gap: 14 }}>
          <div style={{ width: '100%', ...row, justifyContent: 'space-between', gap: 12 }}>
            {steps.map((b, idx) => {
              const active = missionStep === b.num;
              return (
                <Fragment key={b.num}>
                  <button
                    type="button"
                    className="cpj-card-btn"
                    onClick={() => setMissionStep(b.num)}
                    style={{
                      flex: 1,
                      height: 76,
                      borderRadius: 18,
                      background: b.soft,
                      border: `3px solid ${CPJ.charcoal}`,
                      boxShadow: active ? `0 0 0 5px ${CPJ.sunny}, 0 4px 0 ${CPJ.charcoal}` : `0 4px 0 ${CPJ.charcoal}`,
                      padding: '0 16px',
                      ...row,
                      gap: 12,
                      textAlign: 'left',
                    }}
                  >
                    <span
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 12,
                        background: b.color,
                        color: b.color === CPJ.sunny ? CPJ.charcoal : CPJ.white,
                        border: `2px solid ${CPJ.charcoal}`,
                        fontFamily: 'var(--osd-font-display)',
                        fontSize: 22,
                        fontWeight: 700,
                        ...centerCol,
                        flexShrink: 0,
                      }}
                    >
                      {b.num}
                    </span>
                    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: CPJ.charcoal }}>
                      {b.label}
                    </span>
                  </button>
                  {idx < 2 && <IconArrowRight size={24} />}
                </Fragment>
              );
            })}
          </div>

          <div style={{ width: '100%', flex: 1, ...centerCol }}>
            <img
              src={missionStep === 1 ? imgNewProject : missionStep === 2 ? imgBgGalleryPark : imgStageParkTic}
              alt={
                missionStep === 1
                  ? 'Buka proyek baru dengan menekan ikon Plus (+)'
                  : missionStep === 2
                    ? 'Pilih latar Taman Bermain di galeri latar'
                    : 'Karakter Tic berada di Taman Bermain'
              }
              style={{
                width: '100%',
                maxHeight: 500,
                objectFit: 'contain',
                borderRadius: 20,
              }}
            />
          </div>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setMissionStep((s) => (s === 3 ? 1 : ((s + 1) as 1 | 2 | 3)))}
            style={{
              padding: '12px 28px',
              borderRadius: 16,
              background: CPJ.teal,
              color: CPJ.white,
              border: `2.5px solid ${CPJ.charcoal}`,
              boxShadow: `0 4px 0 ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 23,
              fontWeight: 700,
              ...row,
              gap: 10,
            }}
          >
            <IconPlay size={22} />
            <span>Simulasikan Langkah {missionStep}/3</span>
          </button>
        </div>
      }
      descTitle="Langkah Praktik:"
      bullets={[
        <>
          1. Buka <InlineHighlight color={CPJ.skyLight}>proyek baru</InlineHighlight>
        </>,
        <>
          2. Ganti <InlineHighlight>latar taman</InlineHighlight>
        </>,
        <>
          3. Geser <InlineHighlight color={CPJ.tealLight}>Kucing Tic</InlineHighlight>
        </>,
      ]}
      mascot="thumbs-up"
      mascotAlt="Biko memberi jempol semangat"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 11
// ============================================================================
const Slide10Lencana: Page = () => {
  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu Kenal <Highlight color={CPJ.sunnyBright}>Rumah ScratchJr!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            ...centerCol,
            justifyContent: 'space-around',
            textAlign: 'center',
            gap: 20,
          }}
        >
          <div style={{ ...centerCol, width: '100%' }}>
            <img
              src={imgBikoVictoryBadge}
              alt="Biko memakai lencana kemenangan dengan pose tangan mengangkat ke atas"
              style={{
                width: 440,
                height: 460,
                objectFit: 'contain',
              }}
            />
          </div>

          <div
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 34,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Lencana Penjelajah Rumah ScratchJr
          </div>
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>
          Kenal <InlineHighlight color={CPJ.skyLight}>Panggung</InlineHighlight> &amp; Tic
        </>,
        <>
          Bisa pasang <InlineHighlight color={CPJ.tealLight}>latar taman</InlineHighlight>
        </>,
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
  `Selamat datang di Pertemuan 11 — Selamat Datang di Rumah ScratchJr!
Hari ini kita mulai masuk ke aplikasi coding sesungguhnya: ScratchJr! Kenalkan anak-anak pada Biko yang mengajak masuk melihat Kucing Tic di taman bermain.`,

  `Tur #1 — Stage/Panggung:
Tunjukkan kotak besar di tengah layar! Ini namanya Panggung, seperti panggung pertunjukan tempat Kucing Tic dan karakter lain tampil bergerak.`,

  `Tur #2 — Karakter (Kucing Tic):
Ini dia teman bermain baru kita di ScratchJr: Kucing Tic! Di panel sebelah kiri ada daftar karakter dan tombol tanda Plus (+) untuk menambah teman baru.`,

  `Tur #3 — Latar Taman Bermain:
Supaya panggungnya tidak putih polos, klik ikon gambar Gunung & Matahari di bagian atas layar untuk menggantinya menjadi Taman Bermain yang indah!`,

  `Tur #4 — Palet Blok & Area Kode:
Di bagian bawah layar ada Palet Blok berisi balok perintah warna-warni, dan Area Kode berwarna putih tempat kita menyusun balok menjadi urutan perintah.`,

  `Permainan Cepat! Ayo tebak tombolnya:
Tombol mana untuk ganti latar taman? Pilihan A (Gambar Gunung & Matahari) atau Pilihan B (Tanda Plus +)?`,

  `Ingat 3 jurus memasang Latar Taman:
1. Klik ikon Pemandangan di atas. 2. Pilih gambar Taman Bermain. 3. Tekan tanda Centang di pojok kanan atas!`,

  `Waktunya praktik langsung di laptop atau tablet masing-masing:
1. Buka Proyek Baru (+). 2. Ganti latar menjadi Taman Bermain. 3. Geser Kucing Tic ke tengah rumput!`,

  `Hore! Selamat untuk semua Penjelajah Rumah ScratchJr!
Kalian sudah mengenal Panggung, Kucing Tic, Latar Taman, dan Palet Blok dengan sangat hebat!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 11 — Selamat Datang di Rumah ScratchJr!',
  createdAt: '2026-11-14T13:45:00.000Z',
};

export default [
  Slide01Cover,
  Slide03Panggung,
  Slide04Karakter,
  Slide05LatarTaman,
  Slide06PaletBlok,
  Slide07AyoTebak,
  Slide08CaraPasang,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
