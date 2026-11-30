import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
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

const SLIDE_ID = 'pertemuan-24-pesta-dansa-berulang';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj24-dance {
  0%, 100% { transform: translateX(0px) rotate(0deg); }
  25% { transform: translateX(-10px) rotate(-6deg); }
  75% { transform: translateX(10px) rotate(6deg); }
}
@keyframes cpj24-spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
@keyframes cpj24-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-3deg); }
  75% { transform: translateX(7px) rotate(3deg); }
}
@keyframes cpj24-pulse {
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
// Crisp Inline ScratchJr & Character SVGs
// ============================================================================
const SjrToolbarIcon = ({
  kind,
  size = 20,
}: {
  kind: 'house' | 'fullscreen' | 'grid' | 'landscape' | 'abc' | 'reset' | 'flag' | 'paintbrush' | 'plus';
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

const RepeatArrowSvg = ({ size = 26, color = CPJ.white }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <path d="M21 11 A7.5 7.5 0 1 0 21 18" stroke={color} strokeWidth={3} strokeLinecap="round" />
    <polygon points="23,6 23,14 16,11" fill={color} />
  </svg>
);

const MusicNoteSvg = ({ size = 36 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" style={{ display: 'block' }}>
    <path d="M14 25 V9 L28 6 V22" stroke={CPJ.sunny} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="10.5" cy="25.5" r="4.5" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2} />
    <circle cx="24.5" cy="22.5" r="4.5" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2} />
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

const StarBadgeSvg = ({ size = 48 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M24 4 L29.5 16.5 L43 18 L33 27.5 L35.5 41 L24 34.5 L12.5 41 L15 27.5 L5 18 L18.5 16.5 Z"
      fill={CPJ.sunny}
      stroke={CPJ.charcoal}
      strokeWidth={3}
      strokeLinejoin="round"
    />
  </svg>
);

const TicCatSvg = ({
  size = 120,
  waving = false,
  dancing = false,
  spinning = false,
}: {
  size?: number;
  waving?: boolean;
  dancing?: boolean;
  spinning?: boolean;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 140 140"
    fill="none"
    style={{
      animation: spinning
        ? 'cpj24-spin 1.4s ease-in-out infinite'
        : dancing
          ? 'cpj24-dance 1.3s ease-in-out infinite'
          : undefined,
    }}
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
    <ellipse cx="70" cy="97" rx="16" ry="15" fill="#FEF9C3" />
    <path
      d={waving ? 'M44 82 C26 74, 22 58, 30 52 C37 47, 45 58, 46 72' : 'M45 86 C32 90, 32 104, 42 104 C48 104, 50 96, 48 88'}
      fill={CPJ.orange}
      stroke={CPJ.charcoal}
      strokeWidth={3.8}
      strokeLinecap="round"
    />
    <path
      d={waving ? 'M96 82 C114 74, 118 58, 110 52 C103 47, 95 58, 94 72' : 'M94 86 C107 90, 107 104, 97 104 C91 104, 89 96, 91 88'}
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
);

const WhiteRabbitSvg = ({ size = 100, dancing = false }: { size?: number; dancing?: boolean }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 150 160"
    fill="none"
    style={{ animation: dancing ? 'cpj-hop 1.2s ease-in-out infinite' : undefined }}
  >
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

const DiscoStageBackdropSvg = () => (
  <svg width="100%" height="100%" viewBox="0 0 480 260" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="480" height="260" fill="#312E81" />
    <polygon points="90,0 185,205 15,205" fill="rgba(251,191,36,0.22)" />
    <polygon points="240,0 360,205 120,205" fill="rgba(167,139,250,0.28)" />
    <polygon points="390,0 465,205 315,205" fill="rgba(96,165,250,0.22)" />
    <line x1="240" y1="0" x2="240" y2="22" stroke={CPJ.white} strokeWidth={3} />
    <circle cx="240" cy="46" r="24" fill={CPJ.lavender} stroke={CPJ.white} strokeWidth={2.8} />
    <path d="M217 46 H263 M240 22 V70 M222 33 H258 M222 59 H258" stroke={CPJ.white} strokeWidth={1.6} opacity={0.85} />
    <circle cx="231" cy="39" r="3" fill={CPJ.sunny} />
    <circle cx="249" cy="53" r="3" fill={CPJ.teal} />
    <rect x="0" y="184" width="480" height="76" fill="#4338CA" stroke={CPJ.charcoal} strokeWidth={3} />
    {[0, 80, 160, 240, 320, 400].map((x, idx) => (
      <rect
        key={x}
        x={x + 4}
        y="192"
        width="72"
        height="28"
        rx="6"
        fill={[CPJ.sunny, CPJ.teal, CPJ.coral, CPJ.sky, CPJ.lavender, CPJ.sunny][idx]}
        opacity={0.78}
      />
    ))}
    <circle cx="65" cy="64" r="5" fill={CPJ.sunny} />
    <circle cx="415" cy="70" r="5" fill={CPJ.teal} />
  </svg>
);

type DanceBlockKind = 'start-flag' | 'move-left' | 'move-right' | 'jump' | 'turn-right' | 'sound-pop';

const ScratchJrBlock = ({
  kind,
  num = 1,
  scale = 1,
  activeGlow = false,
}: {
  kind: DanceBlockKind;
  num?: number;
  scale?: number;
  activeGlow?: boolean;
}) => {
  const isTrigger = kind === 'start-flag';
  const fill = kind === 'start-flag' ? CPJ.sunny : kind === 'sound-pop' ? CPJ.teal : CPJ.sky;
  const w = Math.round(134 * scale);
  const h = Math.round(118 * scale);

  const pathData = isTrigger
    ? 'M30 16 H110 C118 16 124 22 124 30 V48 C134 48 134 74 124 74 V92 C124 100 118 106 110 106 H24 C14 106 8 98 8 88 V38 C8 25 18 16 30 16 Z'
    : 'M14 16 H110 C118 16 124 22 124 30 V48 C134 48 134 74 124 74 V92 C124 100 118 106 110 106 H14 V74 C24 74 24 48 14 48 V16 Z';

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        filter: activeGlow ? 'drop-shadow(0 0 12px rgba(251, 191, 36, 0.95))' : undefined,
        transform: activeGlow ? 'scale(1.06)' : 'scale(1)',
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

        {kind === 'move-right' && (
          <path d="M36 53 H72 V38 L104 60 L72 82 V67 H36 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
        )}

        {kind === 'move-left' && (
          <path d="M104 53 H68 V38 L36 60 L68 82 V67 H104 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
        )}

        {kind === 'jump' && (
          <path d="M38 78 C38 38, 100 38, 100 78 M89 68 L100 79 L110 66" fill="none" stroke={CPJ.white} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        )}

        {kind === 'turn-right' && (
          <path d="M46 66 A24 24 0 1 1 88 74 M80 62 L92 75 L76 80" fill="none" stroke={CPJ.white} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        )}

        {kind === 'sound-pop' && (
          <>
            <path d="M34 52 H48 L68 35 V83 L48 66 H34 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
            <path d="M76 46 Q85 59 76 72" fill="none" stroke={CPJ.sunny} strokeWidth={4.5} strokeLinecap="round" />
            <path d="M86 37 Q100 59 86 81" fill="none" stroke={CPJ.white} strokeWidth={4} strokeLinecap="round" />
          </>
        )}
      </svg>

      {kind !== 'start-flag' && kind !== 'sound-pop' && (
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

const RepeatLoopBlock = ({
  count = 4,
  scale = 1,
  activeGlow = false,
  children,
}: {
  count?: number;
  scale?: number;
  activeGlow?: boolean;
  children?: ReactNode;
}) => (
  <div
    style={{
      display: 'inline-flex',
      flexDirection: 'column',
      alignItems: 'center',
      position: 'relative',
      filter: activeGlow ? 'drop-shadow(0 0 12px rgba(251, 191, 36, 0.95))' : undefined,
    }}
  >
    <div
      style={{
        padding: `${Math.round(14 * scale)}px ${Math.round(22 * scale)}px ${Math.round(16 * scale)}px`,
        borderRadius: Math.round(22 * scale),
        background: CPJ.orange,
        border: `${Math.max(3, Math.round(4 * scale))}px solid ${CPJ.charcoal}`,
        display: 'flex',
        flexDirection: 'column',
        gap: Math.round(8 * scale),
      }}
    >
      <div style={{ ...row, justifyContent: 'space-between', gap: 14 }}>
        <div style={{ ...row, gap: 8, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: Math.round(20 * scale), fontWeight: 700 }}>
          <RepeatArrowSvg size={Math.round(26 * scale)} />
          <span>Ulangi</span>
        </div>
        <div
          style={{
            minWidth: Math.round(42 * scale),
            height: Math.round(30 * scale),
            borderRadius: Math.round(10 * scale),
            background: CPJ.white,
            border: `2.8px solid ${CPJ.charcoal}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: Math.round(19 * scale),
            fontWeight: 700,
            color: CPJ.charcoal,
            ...centerCol,
            padding: '0 8px',
          }}
        >
          {count}
        </div>
      </div>

      <div
        style={{
          padding: `${Math.round(10 * scale)}px ${Math.round(14 * scale)}px`,
          borderRadius: Math.round(16 * scale),
          background: '#FFFDF5',
          border: `3px solid ${CPJ.charcoal}`,
          ...row,
          alignItems: 'flex-start',
          justifyContent: 'center',
          minWidth: Math.round(150 * scale),
        }}
      >
        {children}
      </div>
    </div>
  </div>
);

const AuthenticScratchJrUI = ({
  spotlight = 'none',
  dancing = false,
  repeatCount = 4,
  width = 880,
  height = 540,
  onRunDance,
}: {
  spotlight?: 'none' | 'orange-category';
  dancing?: boolean;
  repeatCount?: number;
  width?: number | string;
  height?: number | string;
  onRunDance?: () => void;
}) => {
  const ringStyle = (on: boolean): CSSProperties =>
    on
      ? {
          outline: `5px solid ${CPJ.sunny}`,
          outlineOffset: 2,
          animation: 'cpj24-pulse 1.6s infinite',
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
          {(['fullscreen', 'grid', 'landscape', 'abc', 'reset'] as const).map((k) => (
            <div key={k} style={{ width: 36, height: 34, borderRadius: 10, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
              <SjrToolbarIcon kind={k} size={20} />
            </div>
          ))}
          {onRunDance ? (
            <button
              type="button"
              onClick={onRunDance}
              className="cpj-card-btn"
              title="Bendera Hijau"
              style={{
                width: 44,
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
            <div style={{ width: 44, height: 34, borderRadius: 10, background: '#ECFDF5', border: `2.5px solid ${CPJ.teal}`, ...centerCol }}>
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
          Pesta Dansa
        </div>
      </div>

      {/* Middle 3-Column Row */}
      <div style={{ flex: 1, display: 'flex', gap: 10, minHeight: 0 }}>
        <div
          style={{
            width: 96,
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
          <div style={{ width: '100%', height: 60, borderRadius: 12, background: CPJ.white, border: `3px solid ${CPJ.sunny}`, ...centerCol, position: 'relative' }}>
            <TicCatSvg size={44} />
            <div style={{ position: 'absolute', right: -4, top: -4, width: 20, height: 20, borderRadius: 99, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
              <SjrToolbarIcon kind="paintbrush" size={11} />
            </div>
          </div>
          <div style={{ width: '100%', height: 54, borderRadius: 12, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
            <WhiteRabbitSvg size={40} />
          </div>
          <div style={{ marginTop: 'auto', opacity: 0.85 }}>
            <SjrToolbarIcon kind="plus" size={26} />
          </div>
        </div>

        <div style={{ flex: 1, borderRadius: 18, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
          <DiscoStageBackdropSvg />
          <div style={{ position: 'absolute', left: 72, bottom: 16 }}>
            <TicCatSvg size={108} waving dancing={dancing} />
          </div>
          <div style={{ position: 'absolute', right: 68, bottom: 18 }}>
            <WhiteRabbitSvg size={102} dancing={dancing} />
          </div>
          <div style={{ position: 'absolute', left: 26, top: 22 }}>
            <MusicNoteSvg size={32} />
          </div>
          <div style={{ position: 'absolute', right: 26, top: 22 }}>
            <MusicNoteSvg size={32} />
          </div>
        </div>

        <div
          style={{
            width: 90,
            borderRadius: 16,
            background: CPJ.white,
            border: `2.5px solid ${CPJ.charcoal}`,
            padding: 8,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div style={{ width: '100%', height: 58, borderRadius: 12, border: `2.5px solid ${CPJ.sunny}`, overflow: 'hidden', position: 'relative' }}>
            <DiscoStageBackdropSvg />
            <span style={{ position: 'absolute', right: 3, top: 3, width: 20, height: 20, borderRadius: 99, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 12, fontWeight: 700, ...centerCol }}>
              1
            </span>
          </div>
          <SjrToolbarIcon kind="plus" size={26} />
        </div>
      </div>

      {/* Bottom Coding Palette & Script Area */}
      <div
        style={{
          height: 142,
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
            height: 34,
            background: '#E0F2FE',
            borderBottom: `2px solid ${CPJ.charcoal}`,
            padding: '0 12px',
            ...row,
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 8 }}>
            {[CPJ.sunny, CPJ.sky, CPJ.lavender, CPJ.teal, CPJ.orange, CPJ.coral].map((c, idx) => {
              const isOrange = idx === 4;
              return (
                <span
                  key={c}
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 99,
                    background: c,
                    border: `2px solid ${CPJ.charcoal}`,
                    display: 'inline-block',
                    ...ringStyle(spotlight === 'orange-category' && isOrange),
                  }}
                />
              );
            })}
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 13, fontWeight: 700, color: CPJ.muted }}>
            Blok Repeat ({repeatCount})
          </span>
        </div>

        <div style={{ flex: 1, padding: '4px 12px', ...row, alignItems: 'center', gap: 6, overflow: 'hidden' }}>
          <ScratchJrBlock kind="start-flag" scale={0.58} />
          <RepeatLoopBlock count={repeatCount} scale={0.58} activeGlow={dancing}>
            <ScratchJrBlock kind="move-left" num={1} scale={0.52} />
            <div style={{ marginLeft: -8 }}>
              <ScratchJrBlock kind="move-right" num={1} scale={0.52} />
            </div>
            <div style={{ marginLeft: -8 }}>
              <ScratchJrBlock kind="jump" num={2} scale={0.52} />
            </div>
          </RepeatLoopBlock>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// SLIDE 01 — Cover
// ============================================================================
const Slide01Cover: Page = () => {
  const live = useIsActivePage();

  return (
    <CoverSlide
      title={
        <>
          Pesta
          <br />
          <Highlight>Dansa Berulang!</Highlight>
        </>
      }
      subtitle="Menari Lincah dengan Blok Repeat"
      previews={[
        {
          label: 'Blok Repeat',
          visual: (
            <RepeatLoopBlock count={4} scale={0.55}>
              <RepeatArrowSvg size={24} color={CPJ.orange} />
            </RepeatLoopBlock>
          ),
          borderColor: CPJ.orange,
        },
        { label: 'Goyang', visual: <TicCatSvg size={82} waving dancing={live} />, borderColor: CPJ.lavender },
        { label: 'Lompat', visual: <WhiteRabbitSvg size={82} dancing={live} />, borderColor: CPJ.teal },
      ]}
      heroVisual={<AuthenticScratchJrUI dancing={live} width={530} height={425} />}
      mascot="wave"
    />
  );
};

// ============================================================================
// SLIDE 02 — Misi Hari Ini
// ============================================================================
const Slide02Misi: Page = () => {
  const live = useIsActivePage();

  return (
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
              background: '#FEF9C3',
              border: `3.5px solid ${CPJ.sunny}`,
              padding: '32px 24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.sunny, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
              MISI 1
            </span>
            <div style={{ width: 260, height: 210, borderRadius: 28, background: CPJ.white, border: `3px solid ${CPJ.sunny}`, ...centerCol }}>
              <RepeatLoopBlock count={4} scale={0.95}>
                <RepeatArrowSvg size={44} color={CPJ.orange} />
              </RepeatLoopBlock>
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>
              Kenali Blok Repeat (Ulangi)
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
            <div style={{ width: 260, height: 210, borderRadius: 28, background: CPJ.white, border: `3px solid ${CPJ.teal}`, ...row, justifyContent: 'center', gap: 12 }}>
              <TicCatSvg size={135} waving dancing={live} />
              <MusicNoteSvg size={48} />
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>
              Bikin Pesta Dansa Lincah!
            </div>
          </div>
        </div>
      }
      descTitle="Misi Hari Ini:"
      bullets={[
        <>
          Kenali <InlineHighlight>Blok Repeat</InlineHighlight>
        </>,
        <>
          Buat <InlineHighlight color={CPJ.tealLight}>pesta dansa</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 03 — Kenalan Sama Blok Oranye Repeat!
// ============================================================================
const Slide03BlokRepeat: Page = () => (
  <StandardSlide
    theme="sunnySky"
    title={
      <>
        Ini Namanya Blok <Highlight>Repeat!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', gap: 18 }}>
        <AuthenticScratchJrUI spotlight="orange-category" width="100%" height={495} />
        <div
          style={{
            width: '100%',
            padding: '16px 28px',
            borderRadius: 24,
            background: '#FFF7ED',
            border: `3px solid ${CPJ.orange}`,
            ...row,
            justifyContent: 'center',
            gap: 24,
          }}
        >
          <RepeatLoopBlock count={4} scale={0.75} activeGlow>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 18, fontWeight: 700, color: CPJ.muted }}>
              Ulangi 4x!
            </span>
          </RepeatLoopBlock>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 27, fontWeight: 700, color: '#C2410C' }}>
            Melengkung seperti pelukan untuk membungkus blok!
          </div>
        </div>
      </div>
    }
    descTitle="Blok Oranye Repeat:"
    bullets={[
      <>
        Ada di rak <InlineHighlight>Blok Oranye</InlineHighlight>
      </>,
      <>
        <InlineHighlight color={CPJ.skyLight}>Mengulang</InlineHighlight> gerakan di dalamnya
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 04 — Peluk Gerakan Dansamu!
// ============================================================================
const Slide04PelukGerakan: Page = () => {
  const [count, setCount] = useState(4);

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          <Highlight color={CPJ.tealLight}>Peluk</Highlight> Gerakan Dansamu!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', gap: 22 }}>
          <div style={{ marginTop: 18 }}>
            <RepeatLoopBlock count={count} scale={1.32} activeGlow>
              <ScratchJrBlock kind="move-left" num={1} scale={1.18} />
              <div style={{ marginLeft: -14 }}>
                <ScratchJrBlock kind="move-right" num={1} scale={1.18} />
              </div>
            </RepeatLoopBlock>
          </div>

          <div
            style={{
              width: '100%',
              padding: '22px 28px',
              borderRadius: 24,
              background: '#FEF9C3',
              border: `3px solid ${CPJ.sunny}`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: CPJ.charcoal }}>
              Coba Pilih Angka Pengulangan (Diulang {count} kali):
            </span>
            <div style={{ ...row, gap: 16 }}>
              {[2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setCount(n)}
                  className="cpj-card-btn"
                  style={{
                    width: 78,
                    height: 62,
                    borderRadius: 16,
                    background: count === n ? CPJ.orange : CPJ.white,
                    color: count === n ? CPJ.white : CPJ.charcoal,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 30,
                    fontWeight: 700,
                  }}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>
      }
      descTitle="Cara Pakai Repeat:"
      bullets={[
        <>
          Taruh gerak <InlineHighlight color={CPJ.tealLight}>di dalam</InlineHighlight> Repeat
        </>,
        <>
          Atur <InlineHighlight>angka ulang</InlineHighlight>
        </>,
        <>Klik angka di kiri!</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 05 — Jurus Gerakan Dansa Lincah!
// ============================================================================
const Slide05GerakanDansa: Page = () => {
  const live = useIsActivePage();

  const moves = [
    {
      num: 'GERAK 1',
      title: 'Goyang Kiri & Kanan',
      bg: '#EFF6FF',
      border: CPJ.sky,
      badgeBg: CPJ.sky,
      badgeText: CPJ.white,
      blocks: (
        <div style={{ ...row, alignItems: 'flex-start' }}>
          <ScratchJrBlock kind="move-left" num={1} scale={0.86} />
          <div style={{ marginLeft: -10 }}>
            <ScratchJrBlock kind="move-right" num={1} scale={0.86} />
          </div>
        </div>
      ),
      cat: <TicCatSvg size={125} dancing={live} />,
    },
    {
      num: 'GERAK 2',
      title: 'Lompat Ceria',
      bg: '#FEF9C3',
      border: CPJ.sunny,
      badgeBg: CPJ.sunny,
      badgeText: CPJ.charcoal,
      blocks: <ScratchJrBlock kind="jump" num={2} scale={0.95} />,
      cat: <TicCatSvg size={125} waving />,
    },
    {
      num: 'GERAK 3',
      title: 'Berputar Seru',
      bg: '#ECFDF5',
      border: CPJ.teal,
      badgeBg: CPJ.teal,
      badgeText: CPJ.white,
      blocks: <ScratchJrBlock kind="turn-right" num={12} scale={0.95} />,
      cat: <TicCatSvg size={125} waving spinning={live} />,
    },
  ];

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Rangkai <Highlight color={CPJ.lavenderLight}>Gerakan Dansa!</Highlight>
        </>
      }
      visual={
        <div style={{ display: 'flex', gap: 22, width: '100%', height: '100%', alignItems: 'center' }}>
          {moves.map((m) => (
            <div
              key={m.num}
              style={{
                flex: 1,
                height: 620,
                borderRadius: 28,
                background: m.bg,
                border: `3.5px solid ${m.border}`,
                padding: '24px 18px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                textAlign: 'center',
              }}
            >
              <span style={{ padding: '7px 20px', borderRadius: 99, background: m.badgeBg, color: m.badgeText, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
                {m.num}
              </span>
              <div style={{ width: '100%', height: 170, borderRadius: 22, background: CPJ.white, border: `3px solid ${m.border}`, ...centerCol }}>
                {m.cat}
              </div>
              <div>{m.blocks}</div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 27, fontWeight: 700, color: CPJ.charcoal }}>
                {m.title}
              </div>
            </div>
          ))}
        </div>
      }
      descTitle="Jurus Dansa:"
      bullets={[
        <>
          <InlineHighlight color={CPJ.skyLight}>Goyang</InlineHighlight> kiri &amp; kanan
        </>,
        <>
          <InlineHighlight>Lompat</InlineHighlight> ceria
        </>,
        <>
          <InlineHighlight color={CPJ.tealLight}>Berputar</InlineHighlight> ikuti irama
        </>,
      ]}
      mascot="wave"
    />
  );
};

// ============================================================================
// SLIDE 06 — Ayo Tebak: Berapa Kali Melompat?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Kucing Tic Melompat <Highlight color={CPJ.pinkLight}>Berapa Kali?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          <div
            style={{
              padding: '16px 24px',
              borderRadius: 24,
              background: '#FFFDF5',
              border: `3px solid ${CPJ.charcoal}`,
              ...row,
              justifyContent: 'center',
              gap: 14,
            }}
          >
            <ScratchJrBlock kind="start-flag" scale={0.78} />
            <RepeatLoopBlock count={3} scale={0.72}>
              <ScratchJrBlock kind="jump" num={2} scale={0.68} />
            </RepeatLoopBlock>
          </div>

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
                gap: 16,
              }}
            >
              <span style={{ padding: '6px 20px', borderRadius: 99, background: '#D1FAE5', border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
                PILIHAN A
              </span>
              <div style={{ ...row, gap: 12 }}>
                {[1, 2, 3].map((i) => (
                  <StarBadgeSvg key={i} size={46} />
                ))}
              </div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 48, fontWeight: 700, color: CPJ.charcoal }}>
                3 Kali
              </div>
              {picked === 'A' && (
                <div style={{ ...row, gap: 10, padding: '8px 18px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontSize: 20, fontWeight: 800 }}>
                  <CheckBadgeSvg size={26} />
                  <span>Benar! Repeat angka 3!</span>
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
                animation: picked === 'B' ? 'cpj24-shake 0.35s ease' : undefined,
              }}
            >
              <span style={{ padding: '6px 20px', borderRadius: 99, background: '#FFE4E6', border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
                PILIHAN B
              </span>
              <StarBadgeSvg size={46} />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 48, fontWeight: 700, color: CPJ.charcoal }}>
                1 Kali
              </div>
              {picked === 'B' && (
                <div style={{ ...row, gap: 10, padding: '8px 18px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontSize: 20, fontWeight: 800 }}>
                  <CrossBadgeSvg size={26} />
                  <span>Lihat angka di pojok Repeat!</span>
                </div>
              )}
            </button>
          </div>
        </div>
      }
      descTitle="Ayo Tebak:"
      bullets={[
        <>
          Lihat angka <InlineHighlight>Repeat</InlineHighlight>
        </>,
        <>
          Hitung jumlah <InlineHighlight color={CPJ.tealLight}>lompatannya</InlineHighlight>
        </>,
      ]}
      mascot="thinking"
    />
  );
};

// ============================================================================
// SLIDE 07 — Kode Jadi Super Rapi!
// ============================================================================
const Slide07KodeRapi: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Kode Jadi <Highlight color={CPJ.tealLight}>Super Rapi!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 26, justifyContent: 'center' }}>
        <div
          style={{
            flex: 1,
            borderRadius: 28,
            background: '#FEF2F2',
            border: `3.5px solid ${CPJ.coral}`,
            padding: '22px 28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, justifyContent: 'space-between' }}>
            <span style={{ padding: '6px 20px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
              Tanpa Repeat (Panjang)
            </span>
            <span style={{ fontSize: 22, fontWeight: 800, color: '#991B1B' }}>6 Blok Panjang!</span>
          </div>

          <div style={{ ...row, justifyContent: 'center', alignItems: 'flex-start' }}>
            {(['move-left', 'move-right', 'move-left', 'move-right', 'move-left', 'move-right'] as DanceBlockKind[]).map((k, idx) => (
              <div key={idx} style={{ marginLeft: idx > 0 ? -12 : 0 }}>
                <ScratchJrBlock kind={k} num={1} scale={0.86} />
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            flex: 1,
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3.5px solid ${CPJ.teal}`,
            padding: '22px 28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, justifyContent: 'space-between' }}>
            <span style={{ padding: '6px 20px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
              Pakai Repeat (Ringkas!)
            </span>
            <span style={{ fontSize: 22, fontWeight: 800, color: '#065F46' }}>Hemat &amp; Rapi!</span>
          </div>

          <div style={{ ...row, justifyContent: 'center', alignItems: 'center' }}>
            <RepeatLoopBlock count={3} scale={0.88} activeGlow>
              <ScratchJrBlock kind="move-left" num={1} scale={0.84} />
              <div style={{ marginLeft: -10 }}>
                <ScratchJrBlock kind="move-right" num={1} scale={0.84} />
              </div>
            </RepeatLoopBlock>
          </div>
        </div>
      </div>
    }
    descTitle="Rahasia Coder:"
    bullets={[
      <>
        Tanpa Repeat: <InlineHighlight color={CPJ.pinkLight}>panjang</InlineHighlight>
      </>,
      <>
        Pakai Repeat: <InlineHighlight color={CPJ.tealLight}>hemat &amp; rapi</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 08 — Tips Pesta Dansa (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsDansa: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Rahasia Dansa <Highlight>Makin Lincah!</Highlight>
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
                Taruh gerak <strong>di dalam</strong> Repeat
              </div>
              <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.teal}`, fontSize: 24, fontWeight: 700 }}>
                Tambah bunyi <strong>Pop!</strong> biar meriah
              </div>
            </div>

            <div style={{ height: 210, borderRadius: 20, background: CPJ.white, border: `3px solid ${CPJ.teal}`, ...row, justifyContent: 'space-around', padding: '0 14px' }}>
              <TicCatSvg size={115} waving dancing={live} />
              <RepeatLoopBlock count={4} scale={0.64}>
                <ScratchJrBlock kind="move-left" num={1} scale={0.58} />
                <div style={{ marginLeft: -8 }}>
                  <ScratchJrBlock kind="sound-pop" scale={0.58} />
                </div>
              </RepeatLoopBlock>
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
                Taruh gerak <strong>di luar</strong> Repeat
              </div>
              <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.coral}`, fontSize: 24, fontWeight: 700 }}>
                Isi angka pengulangan <strong>Nol (0)</strong>
              </div>
            </div>

            <div style={{ height: 210, borderRadius: 20, background: CPJ.white, border: `3px solid ${CPJ.coral}`, ...row, justifyContent: 'space-around', padding: '0 14px' }}>
              <div style={{ ...row, alignItems: 'center', gap: 10 }}>
                <RepeatLoopBlock count={0} scale={0.6}>
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 15, fontWeight: 700, color: CPJ.coral }}>
                    Kosong
                  </span>
                </RepeatLoopBlock>
                <ScratchJrBlock kind="move-right" num={1} scale={0.72} />
              </div>
              <CrossBadgeSvg size={46} />
            </div>
          </div>
        </div>
      }
      descTitle="Tips Dansa:"
      bullets={[
        <>
          Gerakan <InlineHighlight color={CPJ.tealLight}>masuk ke dalam</InlineHighlight>
        </>,
        <>
          Tambah bunyi <InlineHighlight>Pop!</InlineHighlight>
        </>,
        <>Jangan isi angka 0</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 09 — Misi Praktik: Pesta Dansa Berulang!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [dancing, setDancing] = useState(false);

  useEffect(() => {
    if (!dancing) return;
    const t = setTimeout(() => setDancing(false), 3800);
    return () => clearTimeout(t);
  }, [dancing]);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Misi <Highlight>Pesta Dansa Berulang!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <AuthenticScratchJrUI
            dancing={dancing}
            repeatCount={4}
            onRunDance={() => setDancing(true)}
            width="100%"
            height={595}
          />
          <button
            type="button"
            onClick={() => setDancing(true)}
            className="cpj-card-btn"
            style={{
              padding: '16px 28px',
              borderRadius: 20,
              background: CPJ.orange,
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
            <SjrToolbarIcon kind="flag" size={26} />
            <span>{dancing ? 'Sedang Menari...' : 'Mulai Pesta Dansa!'}</span>
          </button>
        </div>
      }
      descTitle="Ayo Praktik:"
      bullets={[
        <>
          Pilih latar <InlineHighlight color={CPJ.lavenderLight}>Pesta</InlineHighlight>
        </>,
        <>
          Pasang <InlineHighlight>Repeat (4)</InlineHighlight>
        </>,
        <>Klik Bendera Hijau!</>,
      ]}
      mascot="laptop"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 24
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight>Bintang Pesta Dansa!</Highlight>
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
                <path d="M84 152 L66 222 L98 202 L114 224 L118 160 Z" fill={CPJ.lavender} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <path d="M156 152 L174 222 L142 202 L126 224 L122 160 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <circle cx="120" cy="108" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
                <circle cx="120" cy="108" r="68" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={3.5} />
                <line x1="120" y1="42" x2="120" y2="66" stroke={CPJ.charcoal} strokeWidth={4} />
                <circle cx="120" cy="104" r="38" fill={CPJ.lavender} stroke={CPJ.charcoal} strokeWidth={3.8} />
                <path d="M82 104 H158 M120 66 V142 M89 84 H151 M89 124 H151" stroke={CPJ.white} strokeWidth={2.2} />
                <circle cx="105" cy="94" r="5" fill={CPJ.sunny} />
                <circle cx="135" cy="114" r="5" fill={CPJ.teal} />
                <path d="M74 104 A46 46 0 0 1 154 73" fill="none" stroke={CPJ.orange} strokeWidth={6} strokeLinecap="round" />
                <polygon points="159,66 158,82 144,76" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={1.8} />
              </svg>
            </div>
            <TicCatSvg size={185} waving dancing={live} />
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
            Lencana Koreografer Blok Repeat
          </div>

          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Jago mengulang gerak dengan <Highlight color="#D1FAE5">Blok Repeat!</Highlight>
          </div>
        </div>
      }
      descTitle="Misi Selesai:"
      bullets={[
        <>
          Paham <InlineHighlight>Looping</InlineHighlight> dasar
        </>,
        <>
          Kode jadi <InlineHighlight color={CPJ.tealLight}>hemat &amp; rapi</InlineHighlight>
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
  `Selamat datang di Pertemuan 24 — Pesta Dansa Berulang! 🪩🎉
Hari ini kita akan membuat Kucing Tic dan teman-teman menari lincah di pesta disko ScratchJr memakai Blok Oranye Repeat!`,

  `Dua misi seru hari ini:
1. Mengenal Blok Oranye melengkung bernama Repeat (Ulangi Gerak).
2. Membuat gerakan Pesta Dansa yang lincah dan ringkas!`,

  `Kenalan sama Blok Oranye Repeat:
Tunjukkan lingkaran kategori berwarna Oranye (Kontrol). Tarik keluar blok melengkung bertanda panah melingkar dengan angka 4 di bawahnya!`,

  `Cara Pakai — Peluk Gerakan Dansamu!
Blok Repeat bekerja seperti pelukan: masukkan blok gerak (misalnya Kiri & Kanan) ke dalam pelukan Repeat, lalu atur angkanya berapa kali mau diulang!`,

  `Jurus Gerakan Dansa Lincah:
Ajak anak-anak meniru gerakan lucu bersama: 1. Goyang Kiri & Kanan, 2. Lompat Ceria di tempat, 3. Berputar ikuti irama!`,

  `Permainan Cepat! Ayo tebak bersama:
Kalau Bendera Hijau menyambung Repeat [ 3 ] yang memeluk Lompat 2, Kucing Tic akan melompat berapa kali — Pilihan A (3 Kali) atau Pilihan B (1 Kali)?`,

  `Sulap Kode — Panjang vs Ringkas:
Daripada menempel 6 blok Kiri-Kanan secara panjang, cukup bungkus 1 pasang Kiri-Kanan ke dalam Repeat [ 3 ] agar kodenya super rapi!`,

  `Tips Jagoan Pesta Dansa:
BOLEH masukkan blok gerakan ke dalam blok Repeat dan tambahkan efek suara "Pop!" biar makin meriah.
JANGAN menaruh blok gerak di luar Repeat atau mengisi angka pengulangan dengan Nol (0)!`,

  `Waktunya Misi Praktik Pesta Dansa Berulang:
1. Pilih latar Panggung/Pesta & penari. 2. Pasang Blok Repeat (4) berisi gerakan dansa. 3. Klik Bendera Hijau dan menari bersama!`,

  `Selamat untuk semua Bintang Pesta Dansa! 🎉
Kalian berhasil menguasai Looping dasar dan meraih Lencana Koreografer Blok Repeat di Pertemuan 24!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 24 — Pesta Dansa Berulang!',
  createdAt: '2026-11-16T14:12:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03BlokRepeat,
  Slide04PelukGerakan,
  Slide05GerakanDansa,
  Slide06AyoTebak,
  Slide07KodeRapi,
  Slide08TipsDansa,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
