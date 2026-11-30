import { useEffect, useState, type CSSProperties } from 'react';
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

// Unused kit primitives kept imported to align with the shared CleanSlideKit interface
void CleanCanvas;
void SlideHeading;
void WhiteBox;
void BulletList;
void BikoCorner;
void abs;

const SLIDE_ID = 'pertemuan-22-panggung-pendongeng-cilik';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj22-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-3deg); }
  75% { transform: translateX(7px) rotate(3deg); }
}
@keyframes cpj22-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.85); }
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
// Crisp Inline ScratchJr & UI SVGs (no emojis, no external icon packs)
// ============================================================================
const SjrToolbarIcon = ({
  kind,
  size = 22,
}: {
  kind: 'house' | 'fullscreen' | 'grid' | 'landscape' | 'abc' | 'reset' | 'flag' | 'paintbrush' | 'plus';
  size?: number;
}) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ display: 'block' }}>
    {kind === 'house' && (
      <>
        <path d="M4 13 L14 4 L24 13 V23 H17 V16 H11 V23 H4 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinejoin="round" />
      </>
    )}
    {kind === 'fullscreen' && (
      <>
        <path d="M5 10 V5 H10 M18 5 H23 V10 M23 18 V23 H18 M10 23 H5 V18" stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
      </>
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
    {kind === 'paintbrush' && (
      <path d="M18 4 L24 10 L12 22 L6 23 L7 17 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2} strokeLinejoin="round" />
    )}
    {kind === 'plus' && (
      <>
        <circle cx="14" cy="14" r="10.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.2} />
        <path d="M14 9 V19 M9 14 H19" stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinecap="round" />
      </>
    )}
  </svg>
);

const CheckBadgeSvg = ({ size = 34 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" style={{ flexShrink: 0 }}>
    <circle cx="18" cy="18" r="16" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M10.5 18.5 L15.5 23.5 L25.5 13" stroke={CPJ.white} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CrossBadgeSvg = ({ size = 34 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" style={{ flexShrink: 0 }}>
    <circle cx="18" cy="18" r="16" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M12 12 L24 24 M24 12 L12 24" stroke={CPJ.white} strokeWidth={3.5} strokeLinecap="round" />
  </svg>
);

const TicCatSvg = ({
  size = 120,
  waving = false,
  shy = false,
  gradCap = false,
}: {
  size?: number;
  waving?: boolean;
  shy?: boolean;
  gradCap?: boolean;
}) => (
  <div style={{ position: 'relative', display: 'inline-flex' }}>
    <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
      <ellipse cx="70" cy="126" rx="34" ry="7" fill="rgba(30,30,44,0.14)" />
      <path
        d="M96 98 C118 96, 126 76, 114 66 C106 60, 100 68, 104 75 C106 80, 100 88, 92 88"
        fill={CPJ.orange}
        stroke={CPJ.charcoal}
        strokeWidth={4}
        strokeLinecap="round"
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
      />
      <path
        d="M94 86 C107 90, 107 104, 97 104 C91 104, 89 96, 91 88"
        fill={CPJ.orange}
        stroke={CPJ.charcoal}
        strokeWidth={3.8}
        strokeLinecap="round"
      />
      <path d="M38 50 L36 18 L60 36 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
      <path d="M102 50 L104 18 L80 36 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
      <ellipse cx="70" cy="57" rx="34" ry="29" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} />
      <ellipse cx="70" cy="66" rx="22" ry="15" fill={CPJ.white} />
      {shy ? (
        <>
          <path d="M51 54 Q57 59 63 54" stroke={CPJ.charcoal} strokeWidth={3.4} strokeLinecap="round" fill="none" />
          <path d="M77 54 Q83 59 89 54" stroke={CPJ.charcoal} strokeWidth={3.4} strokeLinecap="round" fill="none" />
          <path d="M64 70 Q70 67 76 70" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx="57" cy="53" r="5" fill={CPJ.charcoal} />
          <circle cx="83" cy="53" r="5" fill={CPJ.charcoal} />
          <circle cx="58.5" cy="51.2" r="1.8" fill={CPJ.white} />
          <circle cx="84.5" cy="51.2" r="1.8" fill={CPJ.white} />
          <path d="M62 67 Q70 74 78 67" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" fill="none" />
        </>
      )}
      <polygon points="66,60 74,60 70,65" fill={CPJ.coral} />
      {gradCap && (
        <g>
          <polygon points="70,8 104,20 70,32 36,20" fill={CPJ.charcoal} stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinejoin="round" />
          <rect x="52" y="24" width="36" height="12" rx="4" fill={CPJ.charcoal} />
          <line x1="98" y1="22" x2="98" y2="38" stroke={CPJ.sunny} strokeWidth={3} strokeLinecap="round" />
          <circle cx="98" cy="40" r="4" fill={CPJ.sunny} />
        </g>
      )}
    </svg>
  </div>
);

const WhiteRabbitSvg = ({ size = 100 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 150 160" fill="none">
    <ellipse cx="75" cy="148" rx="40" ry="7" fill="rgba(30,30,44,0.16)" />
    <ellipse cx="54" cy="34" rx="13" ry="30" transform="rotate(-10 54 34)" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4} />
    <ellipse cx="96" cy="34" rx="13" ry="30" transform="rotate(10 96 34)" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4} />
    <ellipse cx="54" cy="35" rx="6.5" ry="20" transform="rotate(-10 54 35)" fill="#FBCFE8" />
    <ellipse cx="96" cy="35" rx="6.5" ry="20" transform="rotate(10 96 35)" fill="#FBCFE8" />
    <ellipse cx="75" cy="115" rx="30" ry="28" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4} />
    <ellipse cx="75" cy="117" rx="17" ry="18" fill="#FCE7F3" />
    <ellipse cx="56" cy="141" rx="13" ry="7" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="94" cy="141" rx="13" ry="7" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="75" cy="74" rx="34" ry="28" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4} />
    <circle cx="51" cy="79" r="6" fill="#FBCFE8" />
    <circle cx="99" cy="79" r="6" fill="#FBCFE8" />
    <circle cx="62" cy="69" r="4.5" fill={CPJ.charcoal} />
    <circle cx="88" cy="69" r="4.5" fill={CPJ.charcoal} />
    <polygon points="71,76 79,76 75,81" fill={CPJ.coral} />
    <path d="M68 83 Q75 89 82 83" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
  </svg>
);

const HomeBackdropSvg = () => (
  <svg width="100%" height="100%" viewBox="0 0 360 220" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="360" height="220" fill="#DBEAFE" />
    <circle cx="310" cy="36" r="18" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M0 155 Q120 132 240 154 Q300 165 360 146 V220 H0 Z" fill="#4ADE80" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="65" y="96" width="120" height="78" rx="6" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M54 100 L125 48 L196 100 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
    <rect x="110" y="126" width="30" height="48" rx="4" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="78" y="114" width="22" height="22" rx="4" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <rect x="275" y="114" width="16" height="52" rx="4" fill="#92400E" stroke={CPJ.charcoal} strokeWidth={2.5} />
    <circle cx="283" cy="96" r="28" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.8} />
  </svg>
);

const ParkBackdropSvg = () => (
  <svg width="100%" height="100%" viewBox="0 0 360 220" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="360" height="220" fill="#E0F2FE" />
    <circle cx="54" cy="38" r="18" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M0 152 Q120 120 240 150 Q310 166 360 140 V220 H0 Z" fill="#86EFAC" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="52" y="98" width="16" height="62" rx="4" fill="#92400E" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <circle cx="60" cy="80" r="32" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <rect x="278" y="90" width="18" height="68" rx="4" fill="#92400E" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <circle cx="287" cy="72" r="34" fill="#22C55E" stroke={CPJ.charcoal} strokeWidth={2.8} />
  </svg>
);

const StarPartyBackdropSvg = () => (
  <svg width="100%" height="100%" viewBox="0 0 360 220" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="360" height="220" fill="#F3EEFF" />
    <path d="M0 158 Q180 132 360 158 V220 H0 Z" fill="#A7F3D0" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <path d="M0 24 Q90 54 180 28 Q270 54 360 24" stroke={CPJ.charcoal} strokeWidth={2.4} fill="none" />
    <polygon points="40,36 58,54 72,34" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2} />
    <polygon points="108,42 124,62 140,38" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2} />
    <polygon points="205,38 220,62 238,42" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2} />
    <polygon points="282,34 298,54 316,36" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2} />
  </svg>
);

type ShowcaseBlockKind = 'start-flag' | 'move-right' | 'sound-pop' | 'say' | 'go-page-2' | 'go-page-3';

const ScratchJrBlock = ({
  kind,
  num = 5,
  sayText = 'Halo!',
  scale = 1,
}: {
  kind: ShowcaseBlockKind;
  num?: number;
  sayText?: string;
  scale?: number;
}) => {
  const isTrigger = kind === 'start-flag';
  const isEndCap = kind === 'go-page-2' || kind === 'go-page-3';
  const fill =
    kind === 'start-flag'
      ? CPJ.sunny
      : kind === 'move-right'
        ? CPJ.sky
        : kind === 'sound-pop'
          ? CPJ.teal
          : kind === 'say'
            ? CPJ.lavender
            : CPJ.coral;

  const w = Math.round(134 * scale);
  const h = Math.round(118 * scale);

  const pathData = isTrigger
    ? 'M30 16 H110 C118 16 124 22 124 30 V48 C134 48 134 74 124 74 V92 C124 100 118 106 110 106 H24 C14 106 8 98 8 88 V38 C8 25 18 16 30 16 Z'
    : isEndCap
      ? 'M14 16 H104 C118 16 128 26 128 40 V82 C128 96 118 106 104 106 H14 V74 C24 74 24 48 14 48 V16 Z'
      : 'M14 16 H110 C118 16 124 22 124 30 V48 C134 48 134 74 124 74 V92 C124 100 118 106 110 106 H14 V74 C24 74 24 48 14 48 V16 Z';

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
      <svg width={w} height={h} viewBox="0 0 140 120">
        <path d={pathData} fill={fill} stroke={CPJ.charcoal} strokeWidth={5} strokeLinejoin="round" />

        {kind === 'start-flag' && (
          <>
            <line x1="48" y1="30" x2="48" y2="90" stroke={CPJ.charcoal} strokeWidth={5.5} strokeLinecap="round" />
            <path d="M50 33 C68 27, 84 40, 98 35 V62 C84 68, 68 54, 50 61 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
          </>
        )}

        {kind === 'move-right' && (
          <path d="M36 53 H72 V38 L104 60 L72 82 V67 H36 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
        )}

        {kind === 'sound-pop' && (
          <>
            <path d="M34 52 H48 L68 35 V83 L48 66 H34 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
            <path d="M76 46 Q85 59 76 72" fill="none" stroke={CPJ.sunny} strokeWidth={4.5} strokeLinecap="round" />
            <path d="M86 37 Q100 59 86 81" fill="none" stroke={CPJ.white} strokeWidth={4} strokeLinecap="round" />
          </>
        )}

        {kind === 'say' && (
          <>
            <path
              d="M34 32 H104 C109 32 113 36 113 41 V71 C113 76 109 80 104 80 H64 L48 93 V80 H34 C29 80 25 76 25 71 V41 C25 36 29 32 34 32 Z"
              fill={CPJ.white}
              stroke={CPJ.charcoal}
              strokeWidth={3.2}
              strokeLinejoin="round"
            />
            <text x="69" y="61" textAnchor="middle" fill={CPJ.charcoal} fontSize="14" fontWeight="800" fontFamily="Fredoka, sans-serif">
              {sayText}
            </text>
          </>
        )}

        {isEndCap && (
          <>
            <rect x="40" y="30" width="60" height="58" rx="9" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} />
            <rect x="46" y="36" width="48" height="22" rx="4" fill="#E0F2FE" stroke={CPJ.charcoal} strokeWidth={2} />
            <circle cx="88" cy="76" r="14" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.5} />
            <text x="88" y="82" textAnchor="middle" fill={CPJ.charcoal} fontSize="17" fontWeight="800" fontFamily="Fredoka, sans-serif">
              {kind === 'go-page-2' ? '2' : '3'}
            </text>
          </>
        )}
      </svg>

      {kind === 'move-right' && (
        <div
          style={{
            marginTop: Math.round(-16 * scale),
            minWidth: Math.round(42 * scale),
            height: Math.round(28 * scale),
            borderRadius: Math.round(10 * scale),
            background: CPJ.white,
            border: `2.8px solid ${CPJ.charcoal}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: Math.round(17 * scale),
            fontWeight: 700,
            ...centerCol,
            padding: '0 8px',
            zIndex: 2,
          }}
        >
          {num}
        </div>
      )}
    </div>
  );
};

/** Clean ScratchJr Tablet Interface matching ScratchJr toolbar & stage layout */
const AuthenticScratchJrUI = ({
  page,
  onSelectPage,
  spotlight = 'none',
  fullscreen = false,
  onToggleFullscreen,
  onRunStory,
  activeStoryStep = false,
  width = 860,
  height = 540,
}: {
  page: 1 | 2 | 3;
  onSelectPage?: (p: 1 | 2 | 3) => void;
  spotlight?: 'none' | 'ready-check' | 'fullscreen';
  fullscreen?: boolean;
  onToggleFullscreen?: () => void;
  onRunStory?: () => void;
  activeStoryStep?: boolean;
  width?: number | string;
  height?: number | string;
}) => {
  const ringStyle = (on: boolean): CSSProperties =>
    on
      ? {
          outline: `5px solid ${CPJ.sunny}`,
          outlineOffset: 2,
          animation: 'cpj22-pulse 1.6s infinite',
        }
      : {};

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
          {onToggleFullscreen ? (
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="cpj-card-btn"
              title="Layar Penuh"
              style={{
                width: 40,
                height: 34,
                borderRadius: 10,
                background: fullscreen || spotlight === 'ready-check' || spotlight === 'fullscreen' ? CPJ.sunny : CPJ.white,
                border: `2.5px solid ${CPJ.charcoal}`,
                ...centerCol,
                padding: 0,
                ...ringStyle(spotlight === 'ready-check' || spotlight === 'fullscreen'),
              }}
            >
              <SjrToolbarIcon kind="fullscreen" size={22} />
            </button>
          ) : (
            <div
              style={{
                width: 40,
                height: 34,
                borderRadius: 10,
                background: fullscreen || spotlight === 'ready-check' || spotlight === 'fullscreen' ? CPJ.sunny : CPJ.white,
                border: `2.5px solid ${CPJ.charcoal}`,
                ...centerCol,
              }}
            >
              <SjrToolbarIcon kind="fullscreen" size={22} />
            </div>
          )}
          {(['grid', 'landscape', 'abc', 'reset'] as const).map((k) => (
            <div key={k} style={{ width: 36, height: 34, borderRadius: 10, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
              <SjrToolbarIcon kind={k} size={20} />
            </div>
          ))}
          {onRunStory ? (
            <button
              type="button"
              onClick={onRunStory}
              className="cpj-card-btn"
              title="Bendera Hijau"
              style={{
                width: 42,
                height: 34,
                borderRadius: 10,
                background: '#ECFDF5',
                border: `2.5px solid ${CPJ.teal}`,
                ...centerCol,
                padding: 0,
              }}
            >
              <SjrToolbarIcon kind="flag" size={22} />
            </button>
          ) : (
            <div
              style={{
                width: 42,
                height: 34,
                borderRadius: 10,
                background: '#ECFDF5',
                border: `2.5px solid ${CPJ.teal}`,
                ...centerCol,
              }}
            >
              <SjrToolbarIcon kind="flag" size={22} />
            </div>
          )}
        </div>

        <div
          style={{
            padding: '4px 12px',
            borderRadius: 10,
            background: CPJ.sunny,
            border: `2px solid ${CPJ.charcoal}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          Hal. {page}
        </div>
      </div>

      {/* Middle 3-Column Row */}
      <div style={{ flex: 1, display: 'flex', gap: 10, minHeight: 0 }}>
        {!fullscreen && (
          <div
            style={{
              width: 92,
              borderRadius: 16,
              background: '#F1F5F9',
              border: `2.5px solid ${CPJ.charcoal}`,
              padding: 8,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <div style={{ width: '100%', height: 60, borderRadius: 12, background: CPJ.white, border: `3px solid ${CPJ.sky}`, ...centerCol, position: 'relative' }}>
              <TicCatSvg size={44} />
              <div style={{ position: 'absolute', right: -4, top: -4, width: 20, height: 20, borderRadius: 99, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
                <SjrToolbarIcon kind="paintbrush" size={12} />
              </div>
            </div>
            {page > 1 && (
              <div style={{ width: '100%', height: 52, borderRadius: 12, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
                <WhiteRabbitSvg size={38} />
              </div>
            )}
            <div style={{ marginTop: 'auto', opacity: 0.85 }}>
              <SjrToolbarIcon kind="plus" size={26} />
            </div>
          </div>
        )}

        {/* Center Stage */}
        <div style={{ flex: 1, borderRadius: 18, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
          {page === 1 && <HomeBackdropSvg />}
          {page === 2 && <ParkBackdropSvg />}
          {page === 3 && <StarPartyBackdropSvg />}

          <div
            style={{
              position: 'absolute',
              left: page === 1 ? (activeStoryStep ? 235 : 85) : 135,
              bottom: activeStoryStep ? 36 : 16,
              transition: 'all 420ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <TicCatSvg size={fullscreen ? 140 : 102} waving />
          </div>

          {page > 1 && (
            <div style={{ position: 'absolute', right: 85, bottom: 16 }}>
              <WhiteRabbitSvg size={fullscreen ? 124 : 94} />
            </div>
          )}
        </div>

        {/* Right Pages Panel */}
        {!fullscreen && (
          <div
            style={{
              width: 102,
              borderRadius: 16,
              background: CPJ.white,
              border: `2.5px solid ${CPJ.charcoal}`,
              padding: 8,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              justifyContent: 'space-around',
            }}
          >
            {([1, 2, 3] as const).map((p) => {
              const active = page === p;
              const spotP1 = spotlight === 'ready-check' && p === 1;
              const inner = (
                <>
                  {p === 1 && <HomeBackdropSvg />}
                  {p === 2 && <ParkBackdropSvg />}
                  {p === 3 && <StarPartyBackdropSvg />}
                  <span
                    style={{
                      position: 'absolute',
                      right: 4,
                      top: 4,
                      width: 22,
                      height: 22,
                      borderRadius: 99,
                      background: active ? CPJ.sunny : CPJ.white,
                      border: `2px solid ${CPJ.charcoal}`,
                      fontFamily: 'var(--osd-font-display)',
                      fontSize: 13,
                      fontWeight: 700,
                      ...centerCol,
                    }}
                  >
                    {p}
                  </span>
                </>
              );
              const sharedStyle: CSSProperties = {
                height: 54,
                borderRadius: 12,
                border: `2.5px solid ${active || spotP1 ? CPJ.sunny : CPJ.charcoal}`,
                position: 'relative',
                overflow: 'hidden',
                padding: 0,
                width: '100%',
                ...ringStyle(spotP1),
              };
              return onSelectPage ? (
                <button
                  key={p}
                  type="button"
                  onClick={() => onSelectPage(p)}
                  className="cpj-card-btn"
                  style={sharedStyle}
                >
                  {inner}
                </button>
              ) : (
                <div key={p} style={sharedStyle}>
                  {inner}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Coding Palette & Workspace */}
      {!fullscreen && (
        <div
          style={{
            height: 112,
            borderRadius: 16,
            background: CPJ.white,
            border: `2.5px solid ${CPJ.charcoal}`,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              height: 30,
              background: '#E0F2FE',
              borderBottom: `2px solid ${CPJ.charcoal}`,
              padding: '0 12px',
              ...row,
              gap: 8,
            }}
          >
            {[CPJ.sunny, CPJ.sky, CPJ.lavender, CPJ.teal, CPJ.orange, CPJ.coral].map((c) => (
              <span
                key={c}
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: 99,
                  background: c,
                  border: `2px solid ${CPJ.charcoal}`,
                  display: 'inline-block',
                }}
              />
            ))}
          </div>
          <div style={{ flex: 1, padding: '4px 14px', ...row, alignItems: 'flex-start', overflow: 'hidden' }}>
            <ScratchJrBlock kind="start-flag" scale={0.64} />
            <div style={{ marginLeft: -10 }}>
              <ScratchJrBlock kind="move-right" num={5} scale={0.64} />
            </div>
            <div style={{ marginLeft: -10 }}>
              <ScratchJrBlock kind="sound-pop" scale={0.64} />
            </div>
            <div style={{ marginLeft: -10 }}>
              <ScratchJrBlock kind="say" sayText="Halo!" scale={0.64} />
            </div>
            {page < 3 && (
              <div style={{ marginLeft: -10 }}>
                <ScratchJrBlock kind={page === 1 ? 'go-page-2' : 'go-page-3'} scale={0.64} />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// SLIDE 01 — Cover
// ============================================================================
const Slide01Cover: Page = () => (
  <CoverSlide
    title={
      <>
        Panggung
        <br />
        <Highlight>Pendongeng Cilik!</Highlight>
      </>
    }
    subtitle="Pameran & Cerita Seru Buku Digitalku"
    previews={[
      { label: 'Halaman 1', visual: <HomeBackdropSvg />, borderColor: CPJ.sky },
      { label: 'Halaman 2', visual: <ParkBackdropSvg />, borderColor: CPJ.teal },
      { label: 'Halaman 3', visual: <StarPartyBackdropSvg />, borderColor: CPJ.lavender },
    ]}
    heroVisual={<AuthenticScratchJrUI page={1} width={530} height={410} />}
    mascot="wave"
  />
);

// ============================================================================
// SLIDE 02 — Misi Spesial Hari Ini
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
          <span
            style={{
              padding: '8px 24px',
              borderRadius: 99,
              background: CPJ.sky,
              color: CPJ.white,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            MISI 1
          </span>
          <div style={{ width: 320, height: 210, borderRadius: 20, border: `3px solid ${CPJ.charcoal}`, overflow: 'hidden', position: 'relative' }}>
            <HomeBackdropSvg />
            <div style={{ position: 'absolute', left: 36, bottom: 10 }}>
              <TicCatSvg size={105} waving />
            </div>
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>
            Putar Buku di Layar Penuh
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
          <span
            style={{
              padding: '8px 24px',
              borderRadius: 99,
              background: CPJ.teal,
              color: CPJ.white,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            MISI 2
          </span>
          <div style={{ ...row, gap: 12, justifyContent: 'center' }}>
            <TicCatSvg size={145} waving />
            <WhiteRabbitSvg size={135} />
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>
            Ceritakan Karyamu!
          </div>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Putar di <InlineHighlight color={CPJ.skyLight}>layar penuh</InlineHighlight>
      </>,
      <>
        Cerita <InlineHighlight color={CPJ.tealLight}>percaya diri</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Jejak Perjalanan Hebatku!
// ============================================================================
const Slide03JejakBelajar: Page = () => {
  const stages = [
    {
      title: 'Kenal Laptop & Klik',
      sub: 'Pertemuan 1–3',
      bg: '#EFF6FF',
      border: CPJ.sky,
      visual: (
        <svg width={84} height={84} viewBox="0 0 80 80" fill="none">
          <rect x="12" y="16" width="56" height="36" rx="6" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={3} />
          <path d="M6 56 H74 L68 66 H12 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      title: 'Pola, Arah & Logika',
      sub: 'Pertemuan 4–10',
      bg: '#FEF9C3',
      border: CPJ.sunny,
      visual: (
        <svg width={84} height={84} viewBox="0 0 80 80" fill="none">
          <rect x="12" y="18" width="24" height="24" rx="6" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} />
          <rect x="44" y="18" width="24" height="24" rx="6" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3} />
          <rect x="28" y="44" width="24" height="24" rx="6" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
        </svg>
      ),
    },
    {
      title: 'Gerak, Suara & Dialog',
      sub: 'Pertemuan 11–18',
      bg: '#F3EEFF',
      border: CPJ.lavender,
      visual: <TicCatSvg size={84} waving />,
    },
    {
      title: 'Karya Buku 3 Halaman',
      sub: 'Pertemuan 19–21',
      bg: '#ECFDF5',
      border: CPJ.teal,
      visual: (
        <svg width={84} height={84} viewBox="0 0 80 80" fill="none">
          <path d="M12 20 C24 14, 34 18, 40 24 C46 18, 56 14, 68 20 V60 C56 54, 46 58, 40 64 C34 58, 24 54, 12 60 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
          <line x1="40" y1="24" x2="40" y2="64" stroke={CPJ.teal} strokeWidth={3} />
        </svg>
      ),
    },
  ];

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Lihat <Highlight>Perjalanan Hebatmu!</Highlight>
        </>
      }
      visual={
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 28, width: '100%', height: '100%' }}>
          {stages.map((s) => (
            <div
              key={s.title}
              style={{
                borderRadius: 28,
                background: s.bg,
                border: `3.5px solid ${s.border}`,
                padding: '24px 28px',
                ...row,
                gap: 22,
              }}
            >
              <div
                style={{
                  width: 108,
                  height: 108,
                  borderRadius: 24,
                  background: CPJ.white,
                  border: `3px solid ${s.border}`,
                  ...centerCol,
                  flexShrink: 0,
                }}
              >
                {s.visual}
              </div>
              <div>
                <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal, lineHeight: 1.2 }}>
                  {s.title}
                </div>
                <div style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted, marginTop: 6 }}>{s.sub}</div>
              </div>
            </div>
          ))}
        </div>
      }
      descTitle="Jejak Belajarku:"
      bullets={[
        <>
          Dari kenal <InlineHighlight>laptop</InlineHighlight>
        </>,
        <>
          Paham <InlineHighlight color={CPJ.skyLight}>pola &amp; logika</InlineHighlight>
        </>,
        <>
          Buat <InlineHighlight color={CPJ.tealLight}>buku cerita</InlineHighlight>
        </>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 04 — Cek Siap Tampil: Siapkan Panggungmu!
// ============================================================================
const Slide04CekSiapTampil: Page = () => {
  const [page, setPage] = useState<1 | 2 | 3>(1);
  const [fullscreen, setFullscreen] = useState(false);

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Yuk Siapkan <Highlight color={CPJ.tealLight}>Panggungmu!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <AuthenticScratchJrUI
            page={page}
            onSelectPage={setPage}
            spotlight="ready-check"
            fullscreen={fullscreen}
            onToggleFullscreen={() => setFullscreen((f) => !f)}
            width="100%"
            height={610}
          />
          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            className="cpj-card-btn"
            style={{
              padding: '16px 34px',
              borderRadius: 20,
              background: fullscreen ? CPJ.sunny : CPJ.teal,
              color: fullscreen ? CPJ.charcoal : CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: CPJ.softShadow,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 26,
              fontWeight: 700,
              ...row,
              gap: 12,
            }}
          >
            <SjrToolbarIcon kind="fullscreen" size={26} />
            <span>{fullscreen ? 'Tutup Layar Penuh' : 'Coba Tombol Layar Penuh!'}</span>
          </button>
        </div>
      }
      descTitle="Cek Siap Tampil:"
      bullets={[
        <>
          Buka <InlineHighlight color={CPJ.skyLight}>Buku 3 Halaman</InlineHighlight>
        </>,
        <>
          Ketuk <InlineHighlight color={CPJ.sunnyBright}>Halaman 1</InlineHighlight> dulu
        </>,
        <>
          Klik <InlineHighlight color={CPJ.tealLight}>Layar Penuh</InlineHighlight>
        </>,
      ]}
      mascot="laptop"
    />
  );
};

// ============================================================================
// SLIDE 05 — Jurus Pendongeng Cilik: 3 Langkah Cerita Seru!
// ============================================================================
const Slide05JurusPendongeng: Page = () => {
  const steps = [
    {
      num: 'LANGKAH 1',
      title: 'Sapa & Senyum',
      quote: '"Halo Ayah, Bunda & Teman!"',
      bg: '#EFF6FF',
      border: CPJ.sky,
      badgeBg: CPJ.sky,
      badgeText: CPJ.white,
      visual: <TicCatSvg size={160} waving />,
    },
    {
      num: 'LANGKAH 2',
      title: 'Bendera Hijau',
      quote: 'Putar ceritamu!',
      bg: '#FEF9C3',
      border: CPJ.sunny,
      badgeBg: CPJ.sunny,
      badgeText: CPJ.charcoal,
      visual: <ScratchJrBlock kind="start-flag" scale={1.15} />,
    },
    {
      num: 'LANGKAH 3',
      title: 'Ceritakan',
      quote: 'Apa isi Halaman 1, 2, & 3?',
      bg: '#ECFDF5',
      border: CPJ.teal,
      badgeBg: CPJ.teal,
      badgeText: CPJ.white,
      visual: (
        <div style={{ ...row, gap: 6 }}>
          <TicCatSvg size={115} waving />
          <WhiteRabbitSvg size={105} />
        </div>
      ),
    },
  ];

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          <Highlight color={CPJ.lavenderLight}>3 Langkah</Highlight> Cerita Seru!
        </>
      }
      visual={
        <div style={{ display: 'flex', gap: 24, width: '100%', height: '100%', alignItems: 'center' }}>
          {steps.map((s) => (
            <div
              key={s.num}
              style={{
                flex: 1,
                height: 620,
                borderRadius: 28,
                background: s.bg,
                border: `3.5px solid ${s.border}`,
                padding: '28px 20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                textAlign: 'center',
              }}
            >
              <span
                style={{
                  padding: '8px 20px',
                  borderRadius: 99,
                  background: s.badgeBg,
                  color: s.badgeText,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                {s.num}
              </span>

              <div style={{ height: 180, ...centerCol }}>{s.visual}</div>

              <div>
                <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
                  {s.title}
                </div>
                <div style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted, marginTop: 8, lineHeight: 1.3 }}>
                  {s.quote}
                </div>
              </div>
            </div>
          ))}
        </div>
      }
      descTitle="Jurus Pendongeng:"
      bullets={[
        <>
          Sapa dengan <InlineHighlight color={CPJ.lavenderLight}>senyum</InlineHighlight>
        </>,
        <>
          Klik <InlineHighlight color={CPJ.tealLight}>Bendera Hijau</InlineHighlight>
        </>,
        <>Ceritakan halaman 1–3</>,
      ]}
      mascot="wave"
    />
  );
};

// ============================================================================
// SLIDE 06 — Pemanasan Seru: Mana Gaya Pendongeng Hebat?
// ============================================================================
const Slide06Pemanasan: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Mana Gaya <Highlight color={CPJ.pinkLight}>Pendongeng Hebat?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
          <div style={{ display: 'flex', gap: 28, flex: 1 }}>
            <button
              type="button"
              onClick={() => setPicked('A')}
              className="cpj-card-btn"
              style={{
                flex: 1,
                borderRadius: 28,
                background: picked === 'A' ? '#ECFDF5' : '#F8FAFC',
                border: `4px solid ${picked === 'A' ? CPJ.teal : CPJ.charcoal}`,
                boxShadow: CPJ.softShadow,
                padding: 24,
                ...centerCol,
                gap: 18,
              }}
            >
              <span
                style={{
                  padding: '6px 20px',
                  borderRadius: 99,
                  background: '#D1FAE5',
                  border: `2.5px solid ${CPJ.charcoal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 21,
                  fontWeight: 700,
                }}
              >
                PILIHAN A
              </span>
              <TicCatSvg size={185} waving />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Senyum &amp; Suara Jelas
              </div>
              {picked === 'A' && (
                <div style={{ ...row, gap: 10, padding: '8px 18px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontSize: 20, fontWeight: 800 }}>
                  <CheckBadgeSvg size={26} />
                  <span>Mantap! Percaya diri!</span>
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
                gap: 18,
                animation: picked === 'B' ? 'cpj22-shake 0.35s ease' : undefined,
              }}
            >
              <span
                style={{
                  padding: '6px 20px',
                  borderRadius: 99,
                  background: '#FFE4E6',
                  border: `2.5px solid ${CPJ.charcoal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 21,
                  fontWeight: 700,
                }}
              >
                PILIHAN B
              </span>
              <TicCatSvg size={185} shy />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Malu &amp; Berbisik
              </div>
              {picked === 'B' && (
                <div style={{ ...row, gap: 10, padding: '8px 18px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontSize: 20, fontWeight: 800 }}>
                  <CrossBadgeSvg size={26} />
                  <span>Suara jelas lebih seru!</span>
                </div>
              )}
            </button>
          </div>

          <div
            style={{
              padding: '18px 28px',
              borderRadius: 22,
              background: '#FEF9C3',
              border: `3px solid ${CPJ.sunny}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 28,
              fontWeight: 700,
              textAlign: 'center',
              color: CPJ.charcoal,
            }}
          >
            Ayo tunjukkan senyum terbaikmu sekarang!
          </div>
        </div>
      }
      descTitle="Pemanasan Seru:"
      bullets={[
        <>
          Pilih gaya <InlineHighlight color={CPJ.tealLight}>terbaik</InlineHighlight>
        </>,
        <>
          Bicara <InlineHighlight>suara jelas</InlineHighlight>
        </>,
      ]}
      mascot="thinking"
    />
  );
};

// ============================================================================
// SLIDE 07 — Tunjukkan Kode Ajaibmu!
// ============================================================================
const Slide07TunjukkanKode: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Tunjukkan <Highlight color={CPJ.tealLight}>Kode Ajaibmu!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', gap: 24 }}>
        <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
          Rangkaian Blok Kebanggaanku
        </div>

        <div
          style={{
            width: '100%',
            padding: '54px 28px',
            borderRadius: 28,
            background: '#FFFDF5',
            border: `3.5px solid ${CPJ.charcoal}`,
            ...row,
            justifyContent: 'center',
            alignItems: 'flex-start',
          }}
        >
          <ScratchJrBlock kind="start-flag" scale={1.25} />
          <div style={{ marginLeft: -16 }}>
            <ScratchJrBlock kind="move-right" num={5} scale={1.25} />
          </div>
          <div style={{ marginLeft: -16 }}>
            <ScratchJrBlock kind="sound-pop" scale={1.25} />
          </div>
          <div style={{ marginLeft: -16 }}>
            <ScratchJrBlock kind="say" sayText="Halo!" scale={1.25} />
          </div>
          <div style={{ marginLeft: -16 }}>
            <ScratchJrBlock kind="go-page-2" scale={1.25} />
          </div>
        </div>

        <div
          style={{
            width: '100%',
            padding: '24px 32px',
            borderRadius: 24,
            background: '#F3EEFF',
            border: `3px solid ${CPJ.lavender}`,
            ...row,
            justifyContent: 'center',
            gap: 24,
          }}
        >
          <TicCatSvg size={115} waving />
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal, lineHeight: 1.35 }}>
            Keluar dari Layar Penuh dan pamerkan rangkaian blokmu kepada Ayah &amp; Bunda!
          </div>
        </div>
      </div>
    }
    descTitle="Rahasia Kode:"
    bullets={[
      <>
        Pamerkan <InlineHighlight color={CPJ.lavenderLight}>blok warna</InlineHighlight>
      </>,
      <>
        Cerita <InlineHighlight color={CPJ.tealLight}>bagian favorit</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 08 — Jadilah Penonton Jempolan!
// ============================================================================
const Slide08PenontonJempolan: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Jadilah <Highlight>Penonton Jempolan!</Highlight>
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
            padding: 30,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 12 }}>
            <CheckBadgeSvg size={42} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: '#047857' }}>
              BOLEH
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div style={{ padding: '18px 22px', borderRadius: 20, background: CPJ.white, border: `2.5px solid ${CPJ.teal}`, fontSize: 26, fontWeight: 700 }}>
              <strong>Perhatikan</strong> teman bercerita
            </div>
            <div style={{ padding: '18px 22px', borderRadius: 20, background: CPJ.white, border: `2.5px solid ${CPJ.teal}`, fontSize: 26, fontWeight: 700 }}>
              <strong>Tepuk Tangan</strong> setelah selesai
            </div>
          </div>

          <div style={{ ...centerCol }}>
            <TicCatSvg size={150} waving />
          </div>
        </div>

        <div
          style={{
            flex: 1,
            height: 640,
            borderRadius: 28,
            background: '#FEF2F2',
            border: `3.5px solid ${CPJ.coral}`,
            padding: 30,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 12 }}>
            <CrossBadgeSvg size={42} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: '#B91C1C' }}>
              JANGAN
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div style={{ padding: '18px 22px', borderRadius: 20, background: CPJ.white, border: `2.5px solid ${CPJ.coral}`, fontSize: 26, fontWeight: 700 }}>
              <strong>Mengobrol</strong> saat teman cerita
            </div>
            <div style={{ padding: '18px 22px', borderRadius: 20, background: CPJ.white, border: `2.5px solid ${CPJ.coral}`, fontSize: 26, fontWeight: 700 }}>
              <strong>Berlari-lari</strong> di panggung
            </div>
          </div>

          <div
            style={{
              height: 150,
              borderRadius: 22,
              background: CPJ.white,
              border: `2.5px solid ${CPJ.coral}`,
              ...centerCol,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 26,
              fontWeight: 700,
              color: '#991B1B',
            }}
          >
            Jangan ramai sendiri ya!
          </div>
        </div>
      </div>
    }
    descTitle="Aturan Penonton:"
    bullets={[
      <>
        <InlineHighlight color={CPJ.tealLight}>Dengar</InlineHighlight> teman cerita
      </>,
      <>
        <InlineHighlight>Tepuk tangan</InlineHighlight> meriah
      </>,
      <>Jangan ramai sendiri</>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Waktunya Pameran: Giliranmu di Panggung Utama!
// ============================================================================
const Slide09WaktunyaPameran: Page = () => {
  const [page, setPage] = useState<1 | 2 | 3>(1);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (page === 1) {
      const t = setTimeout(() => setPage(2), 1300);
      return () => clearTimeout(t);
    }
    if (page === 2) {
      const t = setTimeout(() => setPage(3), 1300);
      return () => clearTimeout(t);
    }
    if (page === 3) {
      const t = setTimeout(() => setPlaying(false), 1500);
      return () => clearTimeout(t);
    }
  }, [playing, page]);

  const startDemo = () => {
    setPage(1);
    setPlaying(true);
  };

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Giliranmu di <Highlight>Panggung Utama!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', gap: 14 }}>
            {[
              { num: '1', label: 'Sapa Penonton', bg: '#EFF6FF', border: CPJ.sky },
              { num: '2', label: 'Putar Layar Penuh', bg: '#FEF9C3', border: CPJ.sunny },
              { num: '3', label: 'Tepuk Tangan!', bg: '#ECFDF5', border: CPJ.teal },
            ].map((step) => (
              <div
                key={step.num}
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  borderRadius: 18,
                  background: step.bg,
                  border: `3px solid ${step.border}`,
                  ...row,
                  gap: 12,
                }}
              >
                <span
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 12,
                    background: step.border,
                    color: step.num === '2' ? CPJ.charcoal : CPJ.white,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 22,
                    fontWeight: 700,
                    ...centerCol,
                    flexShrink: 0,
                  }}
                >
                  {step.num}
                </span>
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>{step.label}</span>
              </div>
            ))}
          </div>

          <div style={{ flex: 1, minHeight: 0 }}>
            <AuthenticScratchJrUI
              page={page}
              fullscreen
              onRunStory={startDemo}
              activeStoryStep={playing}
              width="100%"
              height="100%"
            />
          </div>

          <button
            type="button"
            onClick={startDemo}
            className="cpj-card-btn"
            style={{
              padding: '16px 28px',
              borderRadius: 20,
              background: CPJ.teal,
              color: CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: CPJ.softShadow,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 25,
              fontWeight: 700,
              ...row,
              justifyContent: 'center',
              gap: 12,
            }}
          >
            <SjrToolbarIcon kind="flag" size={26} />
            <span>{playing ? `Memutar Halaman ${page}...` : 'Putar Pameran Buku 3 Halaman!'}</span>
          </button>
        </div>
      }
      descTitle="Waktunya Pameran:"
      bullets={[
        <>
          Maju &amp; <InlineHighlight color={CPJ.skyLight}>sapa penonton</InlineHighlight>
        </>,
        <>
          Putar di <InlineHighlight>layar penuh</InlineHighlight>
        </>,
        <>Klik tombol di kiri!</>,
      ]}
      mascot="jump"
    />
  );
};

// ============================================================================
// SLIDE 10 — Wisuda Level 1!
// ============================================================================
const Slide10Wisuda: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Selamat! Kamu <Highlight>Pendongeng Cilik!</Highlight>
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
              <svg width={295} height={285} viewBox="0 0 260 250" fill="none">
                <path d="M90 165 L72 232 L104 212 L120 234 L124 170 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <path d="M170 165 L188 232 L156 212 L140 234 L136 170 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <circle cx="130" cy="112" r="88" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
                <circle cx="130" cy="112" r="73" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={3.5} />
                <path d="M96 76 H164 V108 C164 128, 149 140, 130 140 C111 140, 96 128, 96 108 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <path d="M96 84 C78 84, 76 110, 96 112" fill="none" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" />
                <path d="M164 84 C182 84, 184 110, 164 112" fill="none" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" />
                <rect x="122" y="138" width="16" height="18" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.2} />
                <rect x="104" y="155" width="52" height="14" rx="5" fill={CPJ.charcoal} />
                <path
                  d="M130 84 L134 95 L146 97 L137 104 L139 116 L130 110 L121 116 L123 104 L114 97 L126 95 Z"
                  fill={CPJ.white}
                  stroke={CPJ.charcoal}
                  strokeWidth={2.2}
                  strokeLinejoin="round"
                />
                <rect x="44" y="176" width="172" height="30" rx="12" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.2} />
                <text x="130" y="196" textAnchor="middle" fill={CPJ.white} fontSize="13.5" fontWeight="800" fontFamily="Fredoka, sans-serif">
                  CODEPOLITAN JUNIOR
                </text>
              </svg>
            </div>
            <TicCatSvg size={185} waving gradCap />
          </div>

          <div
            style={{
              padding: '16px 38px',
              borderRadius: 99,
              background: CPJ.sunny,
              border: `3.5px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 34,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Lencana Utama Code Explorer
          </div>

          <div
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 30,
              fontWeight: 700,
              lineHeight: 1.38,
              color: CPJ.charcoal,
            }}
          >
            Kamu hebat berani bercerita di depan <Highlight color="#D1FAE5">Ayah &amp; Bunda!</Highlight>
          </div>
        </div>
      }
      descTitle="Wisuda Level 1:"
      bullets={[
        <>
          Lulus <InlineHighlight>Code Explorer</InlineHighlight>
        </>,
        <>
          Berani tampil <InlineHighlight color={CPJ.tealLight}>hebat</InlineHighlight>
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
  `Selamat datang di Pertemuan 22 — Panggung Pendongeng Cilik! 🎤🎉
Hari ini adalah hari istimewa! Anak-anak akan memamerkan Buku Cerita Digital 3 Halaman mereka dan lulus Level 1 Code Explorer!`,

  `Dua misi spesial hari ini:
1. Memutar Buku Cerita Digital di mode Layar Penuh ScratchJr.
2. Menceritakan karya dengan percaya diri di depan Ayah, Bunda, dan teman-teman!`,

  `Jejak Perjalanan Hebatku:
Ajak anak-anak & orang tua melihat kembali pencapaian luar biasa sejak Pertemuan 1 (mengenal laptop & klik) hingga Pertemuan 21 (membuat buku cerita 3 halaman)!`,

  `Cek Siap Tampil:
Pastikan setiap anak membuka proyek Buku Cerita 3 Halaman, mengetuk Halaman 1 di panel kanan agar mulai dari awal, lalu klik ikon Layar Penuh di toolbar atas!`,

  `Jurus Pendongeng Cilik — 3 Langkah Cerita Seru:
1. Sapa & Senyum: "Halo Ayah, Bunda & Teman!"
2. Klik Bendera Hijau untuk memutar cerita.
3. Ceritakan isi Halaman 1, 2, dan 3 dengan suara ceria!`,

  `Pemanasan Seru! Ayo tebak bersama:
Mana gaya pendongeng hebat — Pilihan A (Senyum & Suara Jelas) atau Pilihan B (Malu & Berbisik)? Latih senyum bersama sebelum tampil!`,

  `Rahasia di Balik Layar:
Setelah selesai memutar cerita, keluar dari Layar Penuh dan pamerkan rangkaian blok kode warna-warni buatan sendiri kepada Ayah & Bunda!`,

  `Aturan Penonton Jempolan:
BOLEH perhatikan teman yang bercerita dan beri tepuk tangan meriah setelah selesai.
JANGAN mengobrol sendiri atau berlari-lari di depan panggung saat teman sedang presentasi!`,

  `Waktunya Pameran — Giliranmu di Panggung Utama!
Panggil anak-anak satu per satu ke panggung utama: 1. Sapa Penonton, 2. Putar Buku Digital di Layar Penuh, 3. Terima Tepuk Tangan Meriah!`,

  `Selamat Wisuda Level 1: Code Explorer! 🎓🏆🎉
Semua anak hebat resmi meraih Lencana Utama Code Explorer karena berani bercerita dan berkarya di depan Ayah & Bunda!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 22 — Panggung Pendongeng Cilik!',
  createdAt: '2026-11-16T14:04:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03JejakBelajar,
  Slide04CekSiapTampil,
  Slide05JurusPendongeng,
  Slide06Pemanasan,
  Slide07TunjukkanKode,
  Slide08PenontonJempolan,
  Slide09WaktunyaPameran,
  Slide10Wisuda,
] satisfies Page[];
