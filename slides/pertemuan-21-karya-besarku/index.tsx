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

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const SLIDE_ID = 'pertemuan-21-karya-besarku';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const ANIM_CSS = `
@keyframes cpj21-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-2deg); }
  75% { transform: translateX(7px) rotate(2deg); }
}
@keyframes cpj21-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.07); }
}
@keyframes cpj21-spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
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
const IconCheck = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="13" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M10 16.5 L14.2 20.5 L22.5 12" stroke={CPJ.white} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconCross = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="13" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M11 11 L21 21 M21 11 L11 21" stroke={CPJ.white} strokeWidth={3.2} strokeLinecap="round" />
  </svg>
);

const IconFlag = ({ size = 26 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path d="M7 4 V24" stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinecap="round" />
    <path d="M8 5 H22 L19 10 L22 15 H8 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinejoin="round" />
  </svg>
);

const IconArrowRight = ({ size = 34 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path d="M5 16 H25 M18 9 L26 16 L18 23" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconBookOpen = ({ size = 56 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path d="M6 12 C14 10, 21 12, 24 16 V38 C21 34, 14 32, 6 34 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
    <path d="M42 12 C34 10, 27 12, 24 16 V38 C27 34, 34 32, 42 34 Z" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
    <line x1="11" y1="20" x2="19" y2="21" stroke={CPJ.lavender} strokeWidth={2.6} strokeLinecap="round" />
    <line x1="11" y1="26" x2="18" y2="27" stroke={CPJ.teal} strokeWidth={2.6} strokeLinecap="round" />
    <line x1="29" y1="21" x2="37" y2="20" stroke={CPJ.coral} strokeWidth={2.6} strokeLinecap="round" />
    <line x1="30" y1="27" x2="37" y2="26" stroke={CPJ.sky} strokeWidth={2.6} strokeLinecap="round" />
  </svg>
);

const IconSpeaker = ({ size = 48 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <path d="M6 14 H12 L20 8 V28 L12 22 H6 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinejoin="round" />
    <path d="M25 13 C28 16, 28 20, 25 23" stroke={CPJ.white} strokeWidth={2.8} strokeLinecap="round" />
    <path d="M29 10 C33 14, 33 22, 29 26" stroke={CPJ.white} strokeWidth={2.8} strokeLinecap="round" />
  </svg>
);

const IconSayBubble = ({ size = 48 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <path d="M6 8 H30 C32 8 33 9 33 11 V23 C33 25 32 26 30 26 H16 L10 31 V26 H6 C4 26 3 25 3 23 V11 C3 9 4 8 6 8 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinejoin="round" />
    <circle cx="12" cy="17" r="2" fill={CPJ.lavender} />
    <circle cx="18" cy="17" r="2" fill={CPJ.lavender} />
    <circle cx="24" cy="17" r="2" fill={CPJ.lavender} />
  </svg>
);

const IconDoorPage = ({ size = 48 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <rect x="7" y="6" width="22" height="24" rx="4" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <rect x="10" y="9" width="16" height="9" rx="2" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={1.6} />
    <circle cx="24" cy="24" r="5.5" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={1.8} />
    <text x="24" y="26.5" textAnchor="middle" fill={CPJ.charcoal} fontSize="8" fontWeight="800" fontFamily="Fredoka, sans-serif">2</text>
  </svg>
);

const IconFullscreen = ({ size = 26 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path d="M4 10 V5 H9 M19 5 H24 V10 M24 18 V23 H19 M9 23 H4 V18" stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
    <rect x="8.5" y="9" width="11" height="10" rx="2" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={2} />
  </svg>
);

const IconGridTool = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="3" y="3" width="18" height="18" rx="3" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2} />
    <path d="M9 3 V21 M15 3 V21 M3 9 H21 M3 15 H21" stroke={CPJ.sky} strokeWidth={1.8} />
  </svg>
);

const IconHouseMini = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M4 12 L12 5 L20 12 V20 H4 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2} strokeLinejoin="round" />
    <rect x="10" y="14" width="4" height="6" fill={CPJ.orange} />
  </svg>
);

const IconPlusMini = ({ size = 26 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <circle cx="14" cy="14" r="11" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={2.2} />
    <path d="M14 9 V19 M9 14 H19" stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinecap="round" />
  </svg>
);

const IconPaintbrushMini = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
    <path d="M13 3 L17 7 L8 16 L4 12 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={1.6} />
    <circle cx="5" cy="15" r="2.2" fill={CPJ.lavender} />
  </svg>
);

const TicCatSvg = ({
  size = 120,
  waving = false,
  sayCaption,
  spinning = false,
}: {
  size?: number;
  waving?: boolean;
  sayCaption?: string;
  spinning?: boolean;
}) => (
  <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
    {sayCaption && (
      <div
        style={{
          marginBottom: 4,
          padding: '5px 14px',
          borderRadius: 16,
          background: CPJ.white,
          border: `2.5px solid ${CPJ.charcoal}`,
          fontFamily: 'var(--osd-font-display)',
          fontSize: 17,
          fontWeight: 700,
          color: CPJ.charcoal,
          whiteSpace: 'nowrap',
        }}
      >
        {sayCaption}
      </div>
    )}
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      fill="none"
      style={{ animation: spinning ? 'cpj21-spin 1.1s ease-in-out' : undefined }}
    >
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
      <ellipse cx="70" cy="97" rx="16" ry="15" fill={CPJ.sunnyLight} />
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
      <circle cx="57" cy="53" r="5" fill={CPJ.charcoal} />
      <circle cx="83" cy="53" r="5" fill={CPJ.charcoal} />
      <circle cx="58.5" cy="51.2" r="1.8" fill={CPJ.white} />
      <circle cx="84.5" cy="51.2" r="1.8" fill={CPJ.white} />
      <polygon points="66,60 74,60 70,65" fill={CPJ.coral} />
      <path d="M62 67 Q70 74 78 67" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" fill="none" />
    </svg>
  </div>
);

const WhiteRabbitSvg = ({ size = 110 }: { size?: number }) => (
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
    <rect x="65" y="96" width="120" height="78" rx="6" fill={CPJ.sunnyLight} stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M54 100 L125 48 L196 100 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
    <rect x="110" y="126" width="30" height="48" rx="4" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="78" y="114" width="22" height="22" rx="4" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <rect x="275" y="114" width="16" height="52" rx="4" fill="#92400E" stroke={CPJ.charcoal} strokeWidth={2.5} />
    <circle cx="283" cy="96" r="28" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.8} />
  </svg>
);

const ParkForestBackdropSvg = () => (
  <svg width="100%" height="100%" viewBox="0 0 360 220" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="360" height="220" fill="#E0F2FE" />
    <circle cx="54" cy="38" r="18" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M0 152 Q120 120 240 150 Q310 166 360 140 V220 H0 Z" fill="#86EFAC" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="52" y="98" width="16" height="62" rx="4" fill="#92400E" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <circle cx="60" cy="80" r="32" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <rect x="278" y="90" width="18" height="68" rx="4" fill="#92400E" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <circle cx="287" cy="72" r="34" fill="#22C55E" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <circle cx="148" cy="190" r="5" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2} />
    <circle cx="212" cy="196" r="5" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2} />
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
    <circle cx="80" cy="88" r="6" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={1.8} />
    <circle cx="285" cy="92" r="6" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={1.8} />
  </svg>
);

type StoryBlockKind =
  | 'start-flag'
  | 'sound-rec-1'
  | 'move-right'
  | 'jump'
  | 'turn-right'
  | 'say'
  | 'go-page-1'
  | 'go-page-2'
  | 'go-page-3';

const ScratchJrBlock = ({
  kind,
  num = 5,
  sayText = 'Hai!',
  scale = 1,
  activeGlow = false,
}: {
  kind: StoryBlockKind;
  num?: number;
  sayText?: string;
  scale?: number;
  activeGlow?: boolean;
}) => {
  const isTrigger = kind === 'start-flag';
  const isEndCap = kind === 'go-page-1' || kind === 'go-page-2' || kind === 'go-page-3';
  const fill =
    kind === 'start-flag'
      ? CPJ.sunny
      : kind === 'sound-rec-1'
        ? CPJ.teal
        : kind === 'move-right' || kind === 'jump' || kind === 'turn-right'
          ? CPJ.sky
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

  const pageNum = kind === 'go-page-1' ? '1' : kind === 'go-page-2' ? '2' : kind === 'go-page-3' ? '3' : '';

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
        <path d={pathData} fill={fill} stroke={CPJ.charcoal} strokeWidth={5} strokeLinejoin="round" />

        {kind === 'start-flag' && (
          <>
            <line x1="48" y1="30" x2="48" y2="90" stroke={CPJ.charcoal} strokeWidth={5.5} strokeLinecap="round" />
            <path d="M50 33 C68 27, 84 40, 98 35 V62 C84 68, 68 54, 50 61 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
          </>
        )}

        {kind === 'sound-rec-1' && (
          <>
            <rect x="46" y="31" width="24" height="36" rx="12" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} />
            <path d="M38 56 C38 71, 78 71, 78 56" fill="none" stroke={CPJ.white} strokeWidth={4} strokeLinecap="round" />
            <line x1="58" y1="68" x2="58" y2="83" stroke={CPJ.white} strokeWidth={4} strokeLinecap="round" />
            <circle cx="96" cy="48" r="16" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} />
            <text x="96" y="55" textAnchor="middle" fill={CPJ.charcoal} fontSize="19" fontWeight="800" fontFamily="Fredoka, sans-serif">
              1
            </text>
          </>
        )}

        {kind === 'move-right' && (
          <path d="M36 53 H72 V38 L104 60 L72 82 V67 H36 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
        )}

        {kind === 'jump' && (
          <path d="M38 78 C38 38, 100 38, 100 78 M89 68 L100 79 L110 66" fill="none" stroke={CPJ.white} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        )}

        {kind === 'turn-right' && (
          <path d="M46 66 A24 24 0 1 1 88 74 M80 62 L92 75 L76 80" fill="none" stroke={CPJ.white} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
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
            <text x="69" y="61" textAnchor="middle" fill={CPJ.charcoal} fontSize="13" fontWeight="800" fontFamily="Fredoka, sans-serif">
              {sayText.length > 7 ? `${sayText.slice(0, 6)}..` : sayText}
            </text>
          </>
        )}

        {isEndCap && (
          <>
            <rect x="40" y="30" width="60" height="58" rx="9" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} />
            <rect x="46" y="36" width="48" height="22" rx="4" fill="#E0F2FE" stroke={CPJ.charcoal} strokeWidth={2} />
            <circle cx="88" cy="76" r="14" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.5} />
            <text x="88" y="82" textAnchor="middle" fill={CPJ.charcoal} fontSize="17" fontWeight="800" fontFamily="Fredoka, sans-serif">
              {pageNum}
            </text>
          </>
        )}
      </svg>

      {(kind === 'move-right' || kind === 'jump' || kind === 'turn-right') && (
        <div
          style={{
            marginTop: Math.round(-16 * scale),
            minWidth: Math.round(44 * scale),
            height: Math.round(30 * scale),
            borderRadius: Math.round(10 * scale),
            background: CPJ.white,
            border: `2.8px solid ${CPJ.charcoal}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: Math.round(18 * scale),
            fontWeight: 700,
            color: CPJ.charcoal,
            ...centerCol,
            padding: '0 8px',
            zIndex: 2,
          }}
        >
          {num}
        </div>
      )}

      {kind === 'say' && (
        <div
          style={{
            marginTop: Math.round(-16 * scale),
            minWidth: Math.round(74 * scale),
            height: Math.round(30 * scale),
            borderRadius: Math.round(10 * scale),
            background: CPJ.white,
            border: `2.8px solid ${CPJ.charcoal}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: Math.round(14 * scale),
            fontWeight: 700,
            color: CPJ.charcoal,
            ...centerCol,
            padding: '0 8px',
            zIndex: 2,
          }}
        >
          {sayText}
        </div>
      )}
    </div>
  );
};

const AuthenticScratchJrWorkspace = ({
  page,
  onSelectPage,
  spotlight = 'none',
  fullscreen = false,
  onToggleFullscreen,
  showGrid = false,
  onToggleGrid,
  onRunStory,
  activeStoryStep = false,
  width = '100%',
  height = '100%',
}: {
  page: 1 | 2 | 3;
  onSelectPage?: (p: 1 | 2 | 3) => void;
  spotlight?: 'none' | 'fullscreen';
  fullscreen?: boolean;
  onToggleFullscreen?: () => void;
  showGrid?: boolean;
  onToggleGrid?: () => void;
  onRunStory?: () => void;
  activeStoryStep?: boolean;
  width?: number | string;
  height?: number | string;
}) => {
  const ringStyle = (on: boolean): CSSProperties =>
    on
      ? {
          outline: `4px solid ${CPJ.sunny}`,
          outlineOffset: 2,
          animation: 'cpj21-pulse 1.6s infinite',
        }
      : {};

  const stageTitle = page === 1 ? 'Halaman 1: Rumah' : page === 2 ? 'Halaman 2: Taman' : 'Halaman 3: Pesta Bintang';
  const paletteColors = [CPJ.sunny, CPJ.sky, CPJ.lavender, CPJ.teal, CPJ.orange, CPJ.coral];

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 22,
        background: '#E2E8F0',
        border: `3px solid ${CPJ.charcoal}`,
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
          height: 50,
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
          <div style={{ width: 38, height: 34, borderRadius: 10, background: '#93C5FD', border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
            <IconHouseMini size={22} />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 17, fontWeight: 700, color: '#1E3A8A' }}>
            ScratchJr
          </span>
        </div>

        <div style={{ ...row, gap: 8 }}>
          {onToggleFullscreen ? (
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="cpj-card-btn"
              title="Layar Penuh"
              style={{
                width: 44,
                height: 36,
                borderRadius: 10,
                background: fullscreen || spotlight === 'fullscreen' ? CPJ.sunny : CPJ.white,
                border: `2.5px solid ${CPJ.charcoal}`,
                ...centerCol,
                padding: 0,
                ...ringStyle(spotlight === 'fullscreen'),
              }}
            >
              <IconFullscreen size={24} />
            </button>
          ) : (
            <div style={{ width: 44, height: 36, borderRadius: 10, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
              <IconFullscreen size={24} />
            </div>
          )}

          {onToggleGrid ? (
            <button
              type="button"
              onClick={onToggleGrid}
              className="cpj-card-btn"
              title="Grid Panggung"
              style={{
                width: 40,
                height: 36,
                borderRadius: 10,
                background: showGrid ? CPJ.sunnyLight : CPJ.white,
                border: `2px solid ${CPJ.charcoal}`,
                ...centerCol,
                padding: 0,
              }}
            >
              <IconGridTool size={22} />
            </button>
          ) : (
            <div style={{ width: 40, height: 36, borderRadius: 10, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
              <IconGridTool size={22} />
            </div>
          )}

          {onRunStory ? (
            <button
              type="button"
              onClick={onRunStory}
              className="cpj-card-btn"
              title="Jalankan Bendera Hijau"
              style={{
                width: 48,
                height: 36,
                borderRadius: 10,
                background: CPJ.tealLight,
                border: `2.5px solid ${CPJ.teal}`,
                ...centerCol,
                padding: 0,
              }}
            >
              <IconFlag size={24} />
            </button>
          ) : (
            <div style={{ width: 48, height: 36, borderRadius: 10, background: CPJ.tealLight, border: `2px solid ${CPJ.teal}`, ...centerCol }}>
              <IconFlag size={24} />
            </div>
          )}
        </div>

        <div style={{ padding: '4px 12px', borderRadius: 10, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 15, fontWeight: 700, color: CPJ.charcoal }}>
          {stageTitle}
        </div>
      </div>

      {/* Middle 3-Column Row */}
      <div style={{ flex: 1, display: 'flex', gap: 10, minHeight: 0 }}>
        {!fullscreen && (
          <div style={{ width: 106, borderRadius: 16, background: '#F1F5F9', border: `2.5px solid ${CPJ.charcoal}`, padding: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <div style={{ width: '100%', height: 70, borderRadius: 12, background: CPJ.white, border: `3px solid ${CPJ.sky}`, ...centerCol, position: 'relative' }}>
              <TicCatSvg size={48} />
              <div style={{ position: 'absolute', right: -4, top: -4, width: 22, height: 22, borderRadius: 99, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
                <IconPaintbrushMini size={13} />
              </div>
            </div>
            {(page === 2 || page === 3) && (
              <div style={{ width: '100%', height: 62, borderRadius: 12, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
                <WhiteRabbitSvg size={44} />
              </div>
            )}
            <div style={{ marginTop: 'auto' }}>
              <IconPlusMini size={28} />
            </div>
          </div>
        )}

        {/* Center Stage */}
        <div style={{ flex: 1, borderRadius: 18, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
          {page === 1 && <HomeBackdropSvg />}
          {page === 2 && <ParkForestBackdropSvg />}
          {page === 3 && <StarPartyBackdropSvg />}

          {showGrid && (
            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
              {[20, 40, 60, 80].map((pos) => (
                <g key={pos}>
                  <line x1={pos} y1="0" x2={pos} y2="100" stroke="rgba(30,30,44,0.22)" strokeWidth="0.4" />
                  <line x1="0" y1={pos} x2="100" y2={pos} stroke="rgba(30,30,44,0.22)" strokeWidth="0.4" />
                </g>
              ))}
            </svg>
          )}

          <div
            style={{
              position: 'absolute',
              left: page === 1 ? (activeStoryStep ? 235 : 80) : page === 2 ? 120 : 145,
              bottom: page === 2 && activeStoryStep ? 44 : 16,
              transition: 'all 450ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <TicCatSvg
              size={fullscreen ? 145 : 108}
              waving={page === 3 || activeStoryStep}
              spinning={page === 3 && activeStoryStep}
              sayCaption={
                page === 1 && activeStoryStep
                  ? 'Halo!'
                  : page === 2
                    ? 'Ayo main!'
                    : page === 3
                      ? 'Hore, berhasil!'
                      : undefined
              }
            />
          </div>

          {(page === 2 || page === 3) && (
            <div style={{ position: 'absolute', right: 85, bottom: 16 }}>
              <WhiteRabbitSvg size={fullscreen ? 132 : 104} />
            </div>
          )}
        </div>

        {!fullscreen && (
          <div style={{ width: 112, borderRadius: 16, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, padding: 8, display: 'flex', flexDirection: 'column', gap: 6, justifyContent: 'space-around' }}>
            {([1, 2, 3] as const).map((p) => {
              const active = page === p;
              const inner = (
                <>
                  {p === 1 && <HomeBackdropSvg />}
                  {p === 2 && <ParkForestBackdropSvg />}
                  {p === 3 && <StarPartyBackdropSvg />}
                  <span style={{ position: 'absolute', right: 4, top: 4, width: 22, height: 22, borderRadius: 99, background: active ? CPJ.sunny : CPJ.white, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 13, fontWeight: 700, ...centerCol }}>
                    {p}
                  </span>
                </>
              );
              return onSelectPage ? (
                <button
                  key={p}
                  type="button"
                  onClick={() => onSelectPage(p)}
                  className="cpj-card-btn"
                  style={{
                    height: 66,
                    borderRadius: 12,
                    border: `2.5px solid ${active ? CPJ.sunny : CPJ.charcoal}`,
                    position: 'relative',
                    overflow: 'hidden',
                    padding: 0,
                  }}
                >
                  {inner}
                </button>
              ) : (
                <div
                  key={p}
                  style={{
                    height: 66,
                    borderRadius: 12,
                    border: `2.5px solid ${active ? CPJ.sunny : CPJ.charcoal}`,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {inner}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Coding Area */}
      {!fullscreen && (
        <div style={{ height: 142, borderRadius: 16, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, display: 'flex', flexDirection: 'column', overflow: 'hidden', flexShrink: 0 }}>
          <div style={{ height: 34, background: '#E0F2FE', borderBottom: `2px solid ${CPJ.charcoal}`, padding: '0 12px', ...row, justifyContent: 'space-between' }}>
            <div style={{ ...row, gap: 8 }}>
              {paletteColors.map((col, idx) => (
                <div key={col} style={{ width: 20, height: 20, borderRadius: 99, background: col, border: `2px solid ${idx === 1 ? CPJ.charcoal : 'rgba(30,30,44,0.4)'}` }} />
              ))}
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 13, fontWeight: 700, color: CPJ.muted }}>
              Area Balok Kode: Halaman {page}
            </span>
          </div>

          <div style={{ flex: 1, padding: '6px 14px', ...row, alignItems: 'flex-start', overflow: 'hidden' }}>
            {page === 1 && (
              <>
                <ScratchJrBlock kind="start-flag" scale={0.74} />
                <div style={{ marginLeft: -12 }}>
                  <ScratchJrBlock kind="sound-rec-1" scale={0.74} />
                </div>
                <div style={{ marginLeft: -12 }}>
                  <ScratchJrBlock kind="move-right" num={5} scale={0.74} />
                </div>
                <div style={{ marginLeft: -12 }}>
                  <ScratchJrBlock kind="go-page-2" scale={0.74} />
                </div>
              </>
            )}
            {page === 2 && (
              <>
                <ScratchJrBlock kind="start-flag" scale={0.74} />
                <div style={{ marginLeft: -12 }}>
                  <ScratchJrBlock kind="say" sayText="Ayo main!" scale={0.74} />
                </div>
                <div style={{ marginLeft: -12 }}>
                  <ScratchJrBlock kind="jump" num={2} scale={0.74} />
                </div>
                <div style={{ marginLeft: -12 }}>
                  <ScratchJrBlock kind="go-page-3" scale={0.74} />
                </div>
              </>
            )}
            {page === 3 && (
              <>
                <ScratchJrBlock kind="start-flag" scale={0.74} />
                <div style={{ marginLeft: -12 }}>
                  <ScratchJrBlock kind="say" sayText="Berhasil!" scale={0.74} />
                </div>
                <div style={{ marginLeft: -12 }}>
                  <ScratchJrBlock kind="turn-right" num={12} scale={0.74} />
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// SLIDE 01 — Sampul Pertemuan (Cover)
// ============================================================================
const Slide01Cover: Page = () => (
  <CoverSlide
    title={
      <>
        <Highlight>Karya Besarku:</Highlight>
        <br />
        Buku Cerita <Highlight color="#D1FAE5">3 Halaman!</Highlight>
      </>
    }
    subtitle="Gabungkan Gerak, Suara, Dialog, dan Pindah Halaman!"
    previews={[
      {
        label: 'Hal. 1: Rumah',
        borderColor: CPJ.sky,
        visual: <ScratchJrBlock kind="sound-rec-1" scale={0.62} />,
      },
      {
        label: 'Hal. 2: Taman',
        borderColor: CPJ.sunny,
        visual: <ScratchJrBlock kind="say" sayText="Main!" scale={0.62} />,
      },
      {
        label: 'Hal. 3: Pesta',
        borderColor: CPJ.teal,
        visual: <ScratchJrBlock kind="go-page-3" scale={0.62} />,
      },
    ]}
    heroVisual={<AuthenticScratchJrWorkspace page={2} width={545} height={415} />}
    mascot="wave"
  />
);

// ============================================================================
// SLIDE 02 — Misi Hari Ini
// ============================================================================
const Slide02Misi: Page = () => (
  <StandardSlide
    theme="skyMint"
    title={
      <>
        Apa Misi Besar Kita <Highlight>Hari Ini?</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', gap: 28, alignItems: 'stretch' }}>
        <div style={{ flex: 1, borderRadius: 24, background: CPJ.skyLight, border: `3.5px solid ${CPJ.sky}`, padding: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', textAlign: 'center' }}>
          <div style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.sky, color: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 1
          </div>

          <div style={{ width: 295, height: 195, borderRadius: 28, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, ...row, justifyContent: 'center', gap: 14 }}>
            <IconBookOpen size={76} />
            <div style={{ ...row, gap: 8 }}>
              {[1, 2, 3].map((n) => (
                <span key={n} style={{ width: 42, height: 50, borderRadius: 10, background: CPJ.sunnyLight, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, ...centerCol }}>
                  {n}
                </span>
              ))}
            </div>
          </div>

          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: CPJ.charcoal, lineHeight: 1.25 }}>
            Buat <InlineHighlight color={CPJ.white}>Buku 3 Halaman</InlineHighlight>
          </div>
        </div>

        <div style={{ flex: 1, borderRadius: 24, background: CPJ.tealLight, border: `3.5px solid ${CPJ.teal}`, padding: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', textAlign: 'center' }}>
          <div style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 2
          </div>

          <div style={{ width: 325, height: 195, borderRadius: 28, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, ...row, justifyContent: 'center' }}>
            <ScratchJrBlock kind="move-right" num={5} scale={0.78} />
            <div style={{ marginLeft: -12 }}>
              <ScratchJrBlock kind="sound-rec-1" scale={0.78} />
            </div>
            <div style={{ marginLeft: -12 }}>
              <ScratchJrBlock kind="say" sayText="Hai!" scale={0.78} />
            </div>
            <div style={{ marginLeft: -12 }}>
              <ScratchJrBlock kind="go-page-2" scale={0.78} />
            </div>
          </div>

          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal, lineHeight: 1.25 }}>
            Gabung <InlineHighlight color={CPJ.sunnyLight}>Semua Jurus!</InlineHighlight>
          </div>
        </div>
      </div>
    }
    descTitle="Proyek Karya Besarku"
    bullets={['Buat buku 3 halaman', 'Gabung gerak suara dialog', 'Tampilkan di layar penuh']}
    bulletColor={CPJ.sky}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Bekal Kreator: 4 Kekuatan Ajaib! (Grid 2x2)
// ============================================================================
const Slide03BekalKreator: Page = () => {
  const powers = [
    { title: 'Gerak', desc: 'Jalan, Lompat, Putar', bg: CPJ.skyLight, border: CPJ.sky, badgeBg: CPJ.sky, icon: <IconArrowRight size={52} /> },
    { title: 'Suara', desc: 'Pop dan Rekam Suara', bg: CPJ.tealLight, border: CPJ.teal, badgeBg: CPJ.teal, icon: <IconSpeaker size={52} /> },
    { title: 'Dialog', desc: 'Balon Kata dan Jeda', bg: CPJ.lavenderLight, border: CPJ.lavender, badgeBg: CPJ.lavender, icon: <IconSayBubble size={52} /> },
    { title: 'Pindah Halaman', desc: 'Halaman 1 ke 2 ke 3', bg: CPJ.coralLight, border: CPJ.coral, badgeBg: CPJ.coral, icon: <IconDoorPage size={52} /> },
  ];

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Pakai <Highlight>4 Kekuatan</Highlight> Ajaibmu!
        </>
      }
      visual={
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 26, width: '100%', height: '100%' }}>
          {powers.map((p) => (
            <div key={p.title} style={{ borderRadius: 24, background: p.bg, border: `3.5px solid ${p.border}`, padding: '24px 28px', ...row, gap: 22 }}>
              <div style={{ width: 92, height: 92, borderRadius: 24, background: p.badgeBg, border: `3px solid ${CPJ.charcoal}`, ...centerCol, flexShrink: 0 }}>
                {p.icon}
              </div>
              <div>
                <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 36, fontWeight: 700, color: CPJ.charcoal }}>
                  {p.title}
                </div>
                <div style={{ fontSize: 24, fontWeight: 700, color: CPJ.muted, marginTop: 4 }}>{p.desc}</div>
              </div>
            </div>
          ))}
        </div>
      }
      descTitle="Bekal Kreator"
      bullets={['Blok Biru untuk gerak', 'Blok Hijau untuk suara', 'Blok Ungu dan Merah']}
      bulletColor={CPJ.sunny}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 04 — Peta Buku Cerita 3 Halaman (1 -> 2 -> 3)
// ============================================================================
const Slide04PetaCerita: Page = () => {
  const pages = [
    { num: 'Halaman 1', label: 'Awal', desc: 'Menyapa di rumah', bg: CPJ.skyLight, badgeBg: CPJ.sky, textCol: CPJ.white },
    { num: 'Halaman 2', label: 'Tengah', desc: 'Main di taman', bg: CPJ.sunnyLight, badgeBg: CPJ.sunny, textCol: CPJ.charcoal },
    { num: 'Halaman 3', label: 'Akhir', desc: 'Pesta gembira!', bg: CPJ.tealLight, badgeBg: CPJ.teal, textCol: CPJ.white },
  ];

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Peta <Highlight>3 Halaman</Highlight> Petualangan!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: 14 }}>
          {pages.map((p, idx) => (
            <div key={p.num} style={{ display: 'flex', alignItems: 'center', flex: 1, height: '100%', gap: 12 }}>
              <div style={{ flex: 1, height: '100%', borderRadius: 24, background: p.bg, border: `3.5px solid ${CPJ.charcoal}`, padding: 18, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', textAlign: 'center' }}>
                <div style={{ padding: '6px 18px', borderRadius: 99, background: p.badgeBg, color: p.textCol, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                  {p.num}
                </div>

                <div style={{ width: '100%', height: 290, borderRadius: 18, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
                  {idx === 0 && <HomeBackdropSvg />}
                  {idx === 1 && <ParkForestBackdropSvg />}
                  {idx === 2 && <StarPartyBackdropSvg />}
                  <div style={{ position: 'absolute', left: idx === 0 ? 85 : 22, bottom: 10 }}>
                    <TicCatSvg size={105} waving={idx === 2} sayCaption={idx === 0 ? 'Halo!' : idx === 2 ? 'Hore!' : undefined} />
                  </div>
                  {idx > 0 && (
                    <div style={{ position: 'absolute', right: 20, bottom: 10 }}>
                      <WhiteRabbitSvg size={95} />
                    </div>
                  )}
                </div>

                <div>
                  <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>{p.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted, marginTop: 4 }}>{p.desc}</div>
                </div>
              </div>

              {idx < 2 && <IconArrowRight size={28} />}
            </div>
          ))}
        </div>
      }
      descTitle="Urutan Cerita"
      bullets={['Hal. 1 pembuka cerita', 'Hal. 2 ketemu teman', 'Hal. 3 penutup seru']}
      bulletColor={CPJ.teal}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 05 — Resep Halaman 1 & Halaman 2
// ============================================================================
const Slide05ResepHal12: Page = () => (
  <StandardSlide
    theme="lavenderPeach"
    title={
      <>
        Rangkai <Highlight>Halaman 1 &amp; 2!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ flex: 1, borderRadius: 24, background: CPJ.skyLight, border: `3.5px solid ${CPJ.sky}`, padding: '20px 26px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ ...row, justifyContent: 'space-between' }}>
            <span style={{ padding: '6px 20px', borderRadius: 99, background: CPJ.sky, color: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700 }}>
              Halaman 1: Awal Cerita
            </span>
            <span style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>Sapa, Jalan, Pindah ke 2!</span>
          </div>

          <div style={{ ...row, alignItems: 'flex-start', justifyContent: 'center' }}>
            <ScratchJrBlock kind="start-flag" scale={1.18} />
            <div style={{ marginLeft: -16 }}>
              <ScratchJrBlock kind="sound-rec-1" scale={1.18} />
            </div>
            <div style={{ marginLeft: -16 }}>
              <ScratchJrBlock kind="move-right" num={5} scale={1.18} />
            </div>
            <div style={{ marginLeft: -16 }}>
              <ScratchJrBlock kind="go-page-2" scale={1.18} activeGlow />
            </div>
          </div>
        </div>

        <div style={{ flex: 1, borderRadius: 24, background: CPJ.sunnyLight, border: `3.5px solid ${CPJ.sunny}`, padding: '20px 26px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ ...row, justifyContent: 'space-between' }}>
            <span style={{ padding: '6px 20px', borderRadius: 99, background: CPJ.sunny, color: CPJ.charcoal, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700 }}>
              Halaman 2: Petualangan
            </span>
            <span style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>Ngobrol, Lompat, Pindah ke 3!</span>
          </div>

          <div style={{ ...row, alignItems: 'flex-start', justifyContent: 'center' }}>
            <ScratchJrBlock kind="start-flag" scale={1.18} />
            <div style={{ marginLeft: -16 }}>
              <ScratchJrBlock kind="say" sayText="Ayo main!" scale={1.18} />
            </div>
            <div style={{ marginLeft: -16 }}>
              <ScratchJrBlock kind="jump" num={2} scale={1.18} />
            </div>
            <div style={{ marginLeft: -16 }}>
              <ScratchJrBlock kind="go-page-3" scale={1.18} activeGlow />
            </div>
          </div>
        </div>
      </div>
    }
    descTitle="Resep Blok Cerita"
    bullets={['Hal. 1 rekam suara lalu jalan', 'Hal. 2 sapa teman lalu lompat', 'Sambung Blok Merah di ujung']}
    bulletColor={CPJ.lavender}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 06 — Permainan Cepat: Pindah ke Halaman Berapa?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Setelah <Highlight>Halaman 2,</Highlight> Pindah ke Mana?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 26 }}>
          <div style={{ padding: '18px 24px', borderRadius: 22, background: CPJ.sunnyLight, border: `3px solid ${CPJ.charcoal}`, ...row, justifyContent: 'center', gap: 20 }}>
            <div style={{ padding: '10px 22px', borderRadius: 16, background: CPJ.skyLight, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
              1. Awal
            </div>
            <IconArrowRight size={30} />
            <div style={{ padding: '10px 22px', borderRadius: 16, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
              2. Tengah
            </div>
            <IconArrowRight size={30} />
            <div style={{ padding: '10px 24px', borderRadius: 16, background: CPJ.coralLight, border: `3.5px dashed ${CPJ.coral}`, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.coral }}>
              Blok Merah ?
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', gap: 28 }}>
            <button
              type="button"
              onClick={() => setPicked('A')}
              className="cpj-card-btn"
              style={{
                flex: 1,
                borderRadius: 28,
                background: picked === 'A' ? CPJ.tealLight : CPJ.white,
                border: `4px solid ${picked === 'A' ? CPJ.teal : CPJ.charcoal}`,
                boxShadow: `0 8px 0 ${picked === 'A' ? CPJ.teal : CPJ.charcoal}`,
                padding: 24,
                ...centerCol,
                gap: 16,
                position: 'relative',
              }}
            >
              <div style={{ ...abs(20, 20), padding: '6px 16px', borderRadius: 99, background: CPJ.tealLight, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
                PILIHAN A
              </div>
              <div style={{ marginTop: 18 }}>
                <ScratchJrBlock kind="go-page-3" scale={1.35} />
              </div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Pindah Halaman 3
              </div>
              {picked === 'A' && (
                <div style={{ ...row, gap: 8, padding: '8px 18px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontSize: 19, fontWeight: 800 }}>
                  <IconCheck size={22} />
                  <span>Benar! Lanjut ke Akhir Cerita!</span>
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
                background: picked === 'B' ? CPJ.coralLight : CPJ.white,
                border: `4px solid ${picked === 'B' ? CPJ.coral : CPJ.charcoal}`,
                boxShadow: `0 8px 0 ${picked === 'B' ? CPJ.coral : CPJ.charcoal}`,
                padding: 24,
                ...centerCol,
                gap: 16,
                position: 'relative',
                animation: picked === 'B' ? 'cpj21-shake 0.35s ease' : undefined,
              }}
            >
              <div style={{ ...abs(20, 20), padding: '6px 16px', borderRadius: 99, background: CPJ.coralLight, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
                PILIHAN B
              </div>
              <div style={{ marginTop: 18 }}>
                <ScratchJrBlock kind="go-page-1" scale={1.35} />
              </div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Pindah Halaman 1
              </div>
              {picked === 'B' && (
                <div style={{ ...row, gap: 8, padding: '8px 18px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontSize: 19, fontWeight: 800 }}>
                  <IconCross size={22} />
                  <span>Nanti balik ke awal!</span>
                </div>
              )}
            </button>
          </div>
        </div>
      }
      descTitle="Ayo Tebak!"
      bullets={['Setelah Halaman 2 ke mana', 'Pilih blok angka tujuan', 'Klik kartu jawabanmu']}
      bulletColor={CPJ.coral}
      mascot="thinking"
    />
  );
};

// ============================================================================
// SLIDE 07 — Resep Halaman 3 & Mode Layar Penuh!
// ============================================================================
const Slide07Hal3LayarPenuh: Page = () => {
  const [fullscreen, setFullscreen] = useState(false);

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          <Highlight>Akhir Bahagia</Highlight> &amp; Layar Penuh!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ flex: 1, minHeight: 0 }}>
            <AuthenticScratchJrWorkspace
              page={3}
              spotlight="fullscreen"
              fullscreen={fullscreen}
              onToggleFullscreen={() => setFullscreen((f) => !f)}
              activeStoryStep
              width="100%"
              height="100%"
            />
          </div>

          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            className="cpj-card-btn"
            style={{
              padding: '16px 26px',
              borderRadius: 20,
              background: fullscreen ? CPJ.sunny : CPJ.teal,
              color: fullscreen ? CPJ.charcoal : CPJ.white,
              border: `3.5px solid ${CPJ.charcoal}`,
              boxShadow: `0 6px 0 ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 26,
              fontWeight: 700,
              ...row,
              justifyContent: 'center',
              gap: 12,
              flexShrink: 0,
            }}
          >
            <IconFullscreen size={28} />
            <span>{fullscreen ? 'Keluar Mode Layar Penuh' : 'Coba Klik Ikon Layar Penuh!'}</span>
          </button>
        </div>
      }
      descTitle="Akhir Cerita & Tayang"
      bullets={['Hal. 3 sapa lalu berputar', 'Klik ikon Layar Penuh', 'Tonton bukumu seperti film']}
      bulletColor={CPJ.teal}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Kreator Buku Cerita Hebat (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsKreator: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Rahasia Buku Ceritamu <Highlight>Keren!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', gap: 26 }}>
        <div style={{ flex: 1, borderRadius: 26, background: CPJ.tealLight, border: `3.5px solid ${CPJ.teal}`, padding: 26, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ alignSelf: 'flex-start', padding: '8px 24px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, ...row, gap: 10 }}>
            <IconCheck size={26} />
            <span>BOLEH</span>
          </div>

          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal, lineHeight: 1.35 }}>
            Buat 3 Halaman dulu lalu tes cerita dari Halaman 1!
          </div>

          <div style={{ borderRadius: 20, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, padding: 20, ...row, justifyContent: 'center', gap: 12 }}>
            {[1, 2, 3].map((p, idx) => (
              <div key={p} style={{ ...row, gap: 10 }}>
                <div style={{ width: 72, height: 88, borderRadius: 16, background: CPJ.tealLight, border: `3px solid ${CPJ.teal}`, ...centerCol, fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: CPJ.charcoal }}>
                  {p}
                </div>
                {idx < 2 && <IconArrowRight size={24} />}
              </div>
            ))}
          </div>
        </div>

        <div style={{ flex: 1, borderRadius: 26, background: CPJ.coralLight, border: `3.5px solid ${CPJ.coral}`, padding: 26, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ alignSelf: 'flex-start', padding: '8px 24px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, ...row, gap: 10 }}>
            <IconCross size={26} />
            <span>JANGAN</span>
          </div>

          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal, lineHeight: 1.35 }}>
            Salah angka halaman tujuan atau lupa Jeda saat ngobrol!
          </div>

          <div style={{ borderRadius: 20, background: CPJ.white, border: `3px dashed ${CPJ.coral}`, padding: 20, ...centerCol, gap: 10 }}>
            <div style={{ ...row, gap: 14 }}>
              <span style={{ padding: '10px 18px', borderRadius: 14, background: CPJ.coralLight, border: `2.5px solid ${CPJ.coral}`, fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>1</span>
              <IconCross size={36} />
              <span style={{ padding: '10px 18px', borderRadius: 14, background: CPJ.coralLight, border: `2.5px solid ${CPJ.coral}`, fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>3?</span>
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: '#991B1B' }}>
              Nanti halaman 2 terlewat!
            </div>
          </div>
        </div>
      </div>
    }
    descTitle="Tips Kreator Hebat"
    bullets={['Buat 3 halaman berurutan', 'Beri jeda saat berdialog', 'Jalankan dari Halaman 1']}
    bulletColor={CPJ.teal}
    mascot="detective"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Buat Karya Besarku!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [page, setPage] = useState<1 | 2 | 3>(1);
  const [fullscreen, setFullscreen] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (page === 1) {
      const t = setTimeout(() => setPage(2), 1400);
      return () => clearTimeout(t);
    }
    if (page === 2) {
      const t = setTimeout(() => setPage(3), 1400);
      return () => clearTimeout(t);
    }
    if (page === 3) {
      const t = setTimeout(() => setRunning(false), 1600);
      return () => clearTimeout(t);
    }
  }, [running, page]);

  const startStoryRun = () => {
    setPage(1);
    setRunning(true);
  };

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight>Buku Cerita 3 Halaman!</Highlight>
        </>
      }
      visual={
        <AuthenticScratchJrWorkspace
          page={page}
          onSelectPage={(p) => {
            setRunning(false);
            setPage(p);
          }}
          fullscreen={fullscreen}
          onToggleFullscreen={() => setFullscreen((f) => !f)}
          showGrid={showGrid}
          onToggleGrid={() => setShowGrid((g) => !g)}
          onRunStory={startStoryRun}
          activeStoryStep={running}
          width="100%"
          height="100%"
        />
      }
      descTitle="Saatnya Berkarya!"
      bullets={['Siapkan 3 halaman cerita', 'Susun gerak suara dialog', 'Klik Bendera dan Layar Penuh']}
      bulletColor={CPJ.sunny}
      mascot="laptop"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 21
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Luar Biasa! Kamu <Highlight>Kreator Buku Digital!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', ...centerCol, gap: 26, textAlign: 'center' }}>
          <div style={{ animation: live ? 'cpj-hop 2.4s ease-in-out infinite' : undefined }}>
            <svg width={275} height={265} viewBox="0 0 250 240" fill="none">
              <path d="M88 152 L70 222 L102 202 L118 224 L122 160 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <path d="M162 152 L180 222 L148 202 L132 224 L128 160 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="125" cy="108" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
              <circle cx="125" cy="108" r="68" fill={CPJ.sunnyLight} stroke={CPJ.charcoal} strokeWidth={3.5} />
              <path d="M72 86 C90 80, 112 86, 125 96 V142 C112 132, 90 126, 72 132 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.4} strokeLinejoin="round" />
              <path d="M178 86 C160 80, 138 86, 125 96 V142 C138 132, 160 126, 178 132 Z" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={3.4} strokeLinejoin="round" />
              <line x1="84" y1="104" x2="112" y2="108" stroke={CPJ.lavender} strokeWidth={3.4} strokeLinecap="round" />
              <line x1="84" y1="116" x2="108" y2="119" stroke={CPJ.teal} strokeWidth={3.4} strokeLinecap="round" />
              <line x1="138" y1="108" x2="164" y2="104" stroke={CPJ.coral} strokeWidth={3.4} strokeLinecap="round" />
              <line x1="142" y1="119" x2="164" y2="116" stroke={CPJ.sky} strokeWidth={3.4} strokeLinecap="round" />
              <path
                d="M125 46 L130 58 L143 60 L133 68 L136 81 L125 74 L114 81 L117 68 L107 60 L120 58 Z"
                fill={CPJ.sunny}
                stroke={CPJ.charcoal}
                strokeWidth={2.8}
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div style={{ padding: '14px 36px', borderRadius: 99, background: CPJ.sunny, border: `3.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 33, fontWeight: 700, color: CPJ.charcoal }}>
            Lencana Kreator Buku Cerita Interaktif
          </div>

          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, lineHeight: 1.35, color: CPJ.charcoal }}>
            Berhasil gabung <InlineHighlight color={CPJ.tealLight}>Gerak, Suara, Dialog &amp; Pindah Halaman!</InlineHighlight>
          </div>
        </div>
      }
      descTitle="Karya Besarmu Jadi!"
      bullets={['Menuntaskan Level 1', 'Jadi Kreator Buku Cerita', 'Siap berkarya lebih seru']}
      bulletColor={CPJ.sunny}
      mascot="jump"
    />
  );
};

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 21 — Karya Besarku: Buku Cerita 3 Halaman! 📖
Hari ini adalah proyek puncak seru untuk menggabungkan semua ilmu ScratchJr menjadi buku cerita interaktif 3 halaman!`,

  `Dua misi besar hari ini:
1. Membuat Buku Cerita 3 Halaman di ScratchJr.
2. Menggabungkan Gerak, Suara, Dialog, dan Pindah Halaman!`,

  `Bekal Kreator — 4 Kekuatan Ajaib:
Review cepat bersama anak-anak: Blok Biru (Gerak), Blok Hijau (Suara), Blok Ungu/Oranye (Dialog & Jeda), dan Blok Merah (Pindah Halaman 1 -> 2 -> 3)!`,

  `Peta Buku Cerita 3 Halaman:
- Halaman 1 (Awal): Karakter menyapa & berangkat dari rumah.
- Halaman 2 (Tengah): Ketemu teman & ngobrol seru di taman.
- Halaman 3 (Akhir): Sampai di pesta bintang & merayakan keberhasilan!`,

  `Resep Halaman 1 & Halaman 2:
- Halaman 1: Bendera Hijau -> Suara Sapaan 1 -> Maju 5 -> Pindah Halaman 2.
- Halaman 2: Bendera Hijau -> Say "Ayo main!" -> Lompat -> Pindah Halaman 3.`,

  `Permainan Cepat! Ayo tebak bersama:
Setelah Halaman 2 (Tengah), blok merah mana yang dipilih agar cerita lanjut ke akhir — Pilihan A (Pindah Halaman 3) atau Pilihan B (Pindah Halaman 1)?`,

  `Resep Halaman 3 & Mode Layar Penuh:
Di Halaman 3, pasang Bendera Hijau + Say "Hore, berhasil!" + Berputar! Lalu klik ikon Layar Penuh di toolbar atas panggung ScratchJr untuk menonton bukunya!`,

  `Tips Kreator Buku Cerita Hebat:
BOLEH buat 3 halaman dulu sebelum pasang blok pindah, dan tes cerita dari Halaman 1.
JANGAN salah pilih angka halaman tujuan atau lupa memberi Jeda (Wait) saat 2 karakter ngobrol!`,

  `Waktunya Proyek Karya Besarku:
1. Siapkan 3 halaman latar & karakter. 2. Rangkai Gerak, Suara, Dialog & Pindah Halaman. 3. Klik Layar Penuh & klik Bendera Hijau di simulasi maupun laptop anak!`,

  `Luar biasa untuk semua Kreator Buku Digital! 🏆
Kalian berhasil menuntaskan Proyek Karya Besarku dan meraih Lencana Kreator Buku Cerita Interaktif di Pertemuan 21!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 21 — Karya Besarku: Buku Cerita 3 Halaman!',
  createdAt: '2026-11-16T13:55:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03BekalKreator,
  Slide04PetaCerita,
  Slide05ResepHal12,
  Slide06AyoTebak,
  Slide07Hal3LayarPenuh,
  Slide08TipsKreator,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
