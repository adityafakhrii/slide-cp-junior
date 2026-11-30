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

void CleanCanvas;
void SlideHeading;
void WhiteBox;
void BulletList;
void BikoCorner;
void abs;

const SLIDE_ID = 'pertemuan-23-balapan-seru-kelinci-vs-kura-kura';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj23-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-3deg); }
  75% { transform: translateX(7px) rotate(3deg); }
}
@keyframes cpj23-pulse {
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

const WhiteRabbitSvg = ({
  size = 115,
  zoomLines = false,
}: {
  size?: number;
  zoomLines?: boolean;
}) => (
  <svg width={size} height={size} viewBox="0 0 160 160" fill="none">
    {zoomLines && (
      <>
        <line x1="6" y1="62" x2="28" y2="62" stroke={CPJ.coral} strokeWidth={5} strokeLinecap="round" />
        <line x1="2" y1="82" x2="26" y2="82" stroke={CPJ.sunny} strokeWidth={5} strokeLinecap="round" />
        <line x1="10" y1="102" x2="32" y2="102" stroke={CPJ.sky} strokeWidth={5} strokeLinecap="round" />
      </>
    )}
    <ellipse cx="82" cy="148" rx="40" ry="7" fill="rgba(30,30,44,0.16)" />
    <ellipse cx="62" cy="34" rx="13" ry="30" transform="rotate(-10 62 34)" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4} />
    <ellipse cx="104" cy="34" rx="13" ry="30" transform="rotate(10 104 34)" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4} />
    <ellipse cx="62" cy="35" rx="6.5" ry="20" transform="rotate(-10 62 35)" fill="#FBCFE8" />
    <ellipse cx="104" cy="35" rx="6.5" ry="20" transform="rotate(10 104 35)" fill="#FBCFE8" />
    <ellipse cx="83" cy="115" rx="30" ry="28" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4} />
    <ellipse cx="83" cy="117" rx="17" ry="18" fill="#FCE7F3" />
    <ellipse cx="64" cy="141" rx="13" ry="7" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="102" cy="141" rx="13" ry="7" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="83" cy="74" rx="34" ry="28" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4} />
    <circle cx="59" cy="79" r="6" fill="#FBCFE8" />
    <circle cx="107" cy="79" r="6" fill="#FBCFE8" />
    <circle cx="70" cy="69" r="4.5" fill={CPJ.charcoal} />
    <circle cx="96" cy="69" r="4.5" fill={CPJ.charcoal} />
    <polygon points="79,76 87,76 83,81" fill={CPJ.coral} />
    <path d="M76 83 Q83 89 90 83" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
  </svg>
);

const CuteTurtleSvg = ({ size = 115 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 160 150" fill="none">
    <ellipse cx="78" cy="136" rx="46" ry="8" fill="rgba(30,30,44,0.16)" />
    <ellipse cx="48" cy="122" rx="14" ry="10" fill="#86EFAC" stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="98" cy="122" rx="14" ry="10" fill="#86EFAC" stroke={CPJ.charcoal} strokeWidth={3.8} />
    <polygon points="28,108 12,102 26,95" fill="#86EFAC" stroke={CPJ.charcoal} strokeWidth={3.4} strokeLinejoin="round" />
    <path d="M26 108 C26 52, 118 52, 118 108 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4.2} strokeLinejoin="round" />
    <ellipse cx="72" cy="108" rx="48" ry="8" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <polygon points="72,62 56,76 62,94 82,94 88,76" fill="#34D399" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
    <circle cx="128" cy="86" r="22" fill="#86EFAC" stroke={CPJ.charcoal} strokeWidth={4} />
    <circle cx="135" cy="80" r="4.5" fill={CPJ.charcoal} />
    <circle cx="136.5" cy="78.5" r="1.5" fill={CPJ.white} />
    <circle cx="136" cy="91" r="4.5" fill="#FBCFE8" />
    <path d="M123 93 Q131 99 139 93" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
  </svg>
);

const RaceParkBackdropSvg = () => (
  <svg width="100%" height="100%" viewBox="0 0 480 260" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="480" height="260" fill="#DBEAFE" />
    <circle cx="426" cy="40" r="22" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M0 116 Q160 94 320 118 Q410 130 480 108 V260 H0 Z" fill="#86EFAC" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <rect x="0" y="136" width="480" height="52" fill="#FEF3C7" stroke={CPJ.charcoal} strokeWidth={2.4} />
    <rect x="0" y="196" width="480" height="52" fill="#FEF3C7" stroke={CPJ.charcoal} strokeWidth={2.4} />
    <line x1="66" y1="136" x2="66" y2="248" stroke={CPJ.teal} strokeWidth={5} strokeDasharray="7 5" />
    <rect x="424" y="128" width="14" height="122" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.5} />
    {[0, 20, 40, 60, 80, 100].map((y) => (
      <rect key={y} x="424" y={128 + y} width="14" height="10" fill={CPJ.charcoal} />
    ))}
    <line x1="431" y1="78" x2="431" y2="128" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" />
    <rect x="431" y="78" width="34" height="24" rx="3" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.4} />
  </svg>
);

type SpeedBlockKind = 'start-flag' | 'speed-slow' | 'speed-med' | 'speed-fast' | 'move-right';

const ScratchJrBlock = ({
  kind,
  num = 8,
  scale = 1,
  activeGlow = false,
}: {
  kind: SpeedBlockKind;
  num?: number;
  scale?: number;
  activeGlow?: boolean;
}) => {
  const isTrigger = kind === 'start-flag';
  const fill = kind === 'start-flag' ? CPJ.sunny : kind === 'move-right' ? CPJ.sky : CPJ.orange;
  const w = Math.round(134 * scale);
  const h = Math.round(118 * scale);

  const pathData = isTrigger
    ? 'M30 16 H110 C118 16 124 22 124 30 V48 C134 48 134 74 124 74 V92 C124 100 118 106 110 106 H24 C14 106 8 98 8 88 V38 C8 25 18 16 30 16 Z'
    : 'M14 16 H110 C118 16 124 22 124 30 V48 C134 48 134 74 124 74 V92 C124 100 118 106 110 106 H14 V74 C24 74 24 48 14 48 V16 Z';

  const windLines = kind === 'speed-slow' ? 1 : kind === 'speed-med' ? 2 : 3;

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

        {(kind === 'speed-slow' || kind === 'speed-med' || kind === 'speed-fast') && (
          <>
            <circle cx={kind === 'speed-fast' ? '82' : '76'} cy="38" r="9.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
            <path
              d={
                kind === 'speed-fast'
                  ? 'M68 52 L84 58 L76 74 M60 88 L76 72 L95 86'
                  : kind === 'speed-med'
                    ? 'M72 50 V72 M60 88 L72 72 L86 88 M58 60 L72 56 L86 64'
                    : 'M74 50 V74 M65 89 L74 74 L83 89 M64 62 L74 58 L84 64'
              }
              fill="none"
              stroke={CPJ.white}
              strokeWidth={7}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {windLines >= 1 && <line x1="28" y1="45" x2="48" y2="45" stroke="#FEF9C3" strokeWidth={5} strokeLinecap="round" />}
            {windLines >= 2 && <line x1="24" y1="60" x2="46" y2="60" stroke="#FEF9C3" strokeWidth={5} strokeLinecap="round" />}
            {windLines >= 3 && <line x1="28" y1="75" x2="50" y2="75" stroke="#FEF9C3" strokeWidth={5} strokeLinecap="round" />}
          </>
        )}
      </svg>

      {kind === 'move-right' && (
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

const AuthenticScratchJrUI = ({
  spotlight = 'none',
  selectedChar = 'rabbit',
  onSelectChar,
  rabbitProgress = 0,
  turtleProgress = 0,
  onRunRace,
  width = 880,
  height = 540,
}: {
  spotlight?: 'none' | 'orange-category';
  selectedChar?: 'rabbit' | 'turtle';
  onSelectChar?: (c: 'rabbit' | 'turtle') => void;
  rabbitProgress?: number;
  turtleProgress?: number;
  onRunRace?: () => void;
  width?: number | string;
  height?: number | string;
}) => {
  const ringStyle = (on: boolean): CSSProperties =>
    on
      ? {
          outline: `5px solid ${CPJ.sunny}`,
          outlineOffset: 2,
          animation: 'cpj23-pulse 1.6s infinite',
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
          {onRunRace ? (
            <button
              type="button"
              onClick={onRunRace}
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
            <div
              style={{
                width: 44,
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
          Balapan Taman
        </div>
      </div>

      {/* Middle 3-Column Row */}
      <div style={{ flex: 1, display: 'flex', gap: 10, minHeight: 0 }}>
        {/* Left Characters Sidebar */}
        <div
          style={{
            width: 98,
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
          {onSelectChar ? (
            <>
              <button
                type="button"
                onClick={() => onSelectChar('rabbit')}
                className="cpj-card-btn"
                style={{
                  width: '100%',
                  height: 62,
                  borderRadius: 12,
                  background: CPJ.white,
                  border: `3px solid ${selectedChar === 'rabbit' ? CPJ.sunny : CPJ.charcoal}`,
                  ...centerCol,
                  position: 'relative',
                  padding: 0,
                }}
              >
                <WhiteRabbitSvg size={46} />
                <div style={{ position: 'absolute', right: -4, top: -4, width: 20, height: 20, borderRadius: 99, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
                  <SjrToolbarIcon kind="paintbrush" size={11} />
                </div>
              </button>
              <button
                type="button"
                onClick={() => onSelectChar('turtle')}
                className="cpj-card-btn"
                style={{
                  width: '100%',
                  height: 62,
                  borderRadius: 12,
                  background: CPJ.white,
                  border: `3px solid ${selectedChar === 'turtle' ? CPJ.sunny : CPJ.charcoal}`,
                  ...centerCol,
                  padding: 0,
                }}
              >
                <CuteTurtleSvg size={48} />
              </button>
            </>
          ) : (
            <>
              <div style={{ width: '100%', height: 62, borderRadius: 12, background: CPJ.white, border: `3px solid ${CPJ.sunny}`, ...centerCol }}>
                <WhiteRabbitSvg size={46} />
              </div>
              <div style={{ width: '100%', height: 62, borderRadius: 12, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
                <CuteTurtleSvg size={48} />
              </div>
            </>
          )}
          <div style={{ marginTop: 'auto', opacity: 0.85 }}>
            <SjrToolbarIcon kind="plus" size={26} />
          </div>
        </div>

        {/* Center Race Stage */}
        <div style={{ flex: 1, borderRadius: 18, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
          <RaceParkBackdropSvg />

          <div
            style={{
              position: 'absolute',
              left: `${8 + rabbitProgress * 68}%`,
              bottom: 62,
              transition: rabbitProgress > 0 ? 'left 650ms cubic-bezier(0.22, 1, 0.36, 1)' : 'left 260ms ease',
            }}
          >
            <WhiteRabbitSvg size={90} zoomLines={rabbitProgress > 0} />
          </div>

          <div
            style={{
              position: 'absolute',
              left: `${8 + turtleProgress * 68}%`,
              bottom: 6,
              transition: turtleProgress > 0 ? 'left 2400ms linear' : 'left 260ms ease',
            }}
          >
            <CuteTurtleSvg size={88} />
          </div>
        </div>

        {/* Right Page Thumbnail */}
        <div
          style={{
            width: 92,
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
            <RaceParkBackdropSvg />
            <span style={{ position: 'absolute', right: 3, top: 3, width: 20, height: 20, borderRadius: 99, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 12, fontWeight: 700, ...centerCol }}>
              1
            </span>
          </div>
          <SjrToolbarIcon kind="plus" size={28} />
        </div>
      </div>

      {/* Bottom Coding Palette & Script Area */}
      <div
        style={{
          height: 118,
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
            Kode: {selectedChar === 'rabbit' ? 'Kelinci (Cepat)' : 'Kura-Kura (Pelan)'}
          </span>
        </div>

        <div style={{ flex: 1, padding: '4px 14px', ...row, alignItems: 'flex-start', overflow: 'hidden' }}>
          <ScratchJrBlock kind="start-flag" scale={0.68} />
          <div style={{ marginLeft: -12 }}>
            <ScratchJrBlock kind={selectedChar === 'rabbit' ? 'speed-fast' : 'speed-slow'} scale={0.68} />
          </div>
          <div style={{ marginLeft: -12 }}>
            <ScratchJrBlock kind="move-right" num={8} scale={0.68} />
          </div>
        </div>
      </div>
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
        Balapan Seru
        <br />
        <Highlight>Kelinci vs Kura!</Highlight>
      </>
    }
    subtitle="Mengatur Kecepatan Pelan, Sedang & Cepat"
    previews={[
      { label: 'Pelan', visual: <ScratchJrBlock kind="speed-slow" scale={0.76} />, borderColor: CPJ.sky },
      { label: 'Sedang', visual: <ScratchJrBlock kind="speed-med" scale={0.76} />, borderColor: CPJ.sunny },
      { label: 'Cepat', visual: <ScratchJrBlock kind="speed-fast" scale={0.76} />, borderColor: CPJ.coral },
    ]}
    heroVisual={<AuthenticScratchJrUI rabbitProgress={0.72} turtleProgress={0.22} width={530} height={410} />}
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
          <div style={{ width: 250, height: 205, borderRadius: 28, background: CPJ.white, border: `3px solid ${CPJ.sunny}`, ...centerCol }}>
            <ScratchJrBlock kind="speed-fast" scale={1.35} />
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>
            Kenali Blok Atur Kecepatan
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
            <WhiteRabbitSvg size={115} zoomLines />
            <CuteTurtleSvg size={110} />
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>
            Buat Balapan di Taman!
          </div>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Kenali blok <InlineHighlight color={CPJ.sunnyBright}>kecepatan</InlineHighlight>
      </>,
      <>
        Buat balapan <InlineHighlight color={CPJ.tealLight}>seru</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Kenalan Sama Blok Oranye Kecepatan!
// ============================================================================
const Slide03BlokKecepatan: Page = () => (
  <StandardSlide
    theme="sunnySky"
    title={
      <>
        Ini Namanya Blok <Highlight>Kecepatan!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', gap: 18 }}>
        <AuthenticScratchJrUI spotlight="orange-category" width="100%" height={495} />
        <div
          style={{
            width: '100%',
            padding: '18px 28px',
            borderRadius: 24,
            background: '#FFF7ED',
            border: `3px solid ${CPJ.orange}`,
            ...row,
            justifyContent: 'center',
            gap: 28,
          }}
        >
          <ScratchJrBlock kind="speed-med" scale={1.1} activeGlow />
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#C2410C' }}>
            Ketuk blok orang berlari untuk pilih 3 kecepatan!
          </div>
        </div>
      </div>
    }
    descTitle="Blok Oranye Baru:"
    bullets={[
      <>
        Ada di rak <InlineHighlight>Blok Oranye</InlineHighlight>
      </>,
      <>
        Atur <InlineHighlight color={CPJ.skyLight}>pelan, sedang, cepat</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 04 — 3 Pilihan Kecepatan Gerak!
// ============================================================================
const Slide04TigaPilihan: Page = () => {
  const choices = [
    {
      title: 'Pelan',
      desc: 'Jalan santai (1 garis angin)',
      block: 'speed-slow' as SpeedBlockKind,
      bg: '#EFF6FF',
      border: CPJ.sky,
      badgeBg: CPJ.sky,
      badgeText: CPJ.white,
    },
    {
      title: 'Sedang',
      desc: 'Lari biasa (2 garis angin)',
      block: 'speed-med' as SpeedBlockKind,
      bg: '#FEF9C3',
      border: CPJ.sunny,
      badgeBg: CPJ.sunny,
      badgeText: CPJ.charcoal,
    },
    {
      title: 'Cepat',
      desc: 'Lari kencang (3 garis angin)',
      block: 'speed-fast' as SpeedBlockKind,
      bg: '#FEF2F2',
      border: CPJ.coral,
      badgeBg: CPJ.coral,
      badgeText: CPJ.white,
    },
  ];

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Pilih <Highlight color={CPJ.tealLight}>Gaya Larinya!</Highlight>
        </>
      }
      visual={
        <div style={{ display: 'flex', gap: 24, width: '100%', height: '100%', alignItems: 'center' }}>
          {choices.map((c) => (
            <div
              key={c.title}
              style={{
                flex: 1,
                height: 620,
                borderRadius: 28,
                background: c.bg,
                border: `3.5px solid ${c.border}`,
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
                  padding: '8px 24px',
                  borderRadius: 99,
                  background: c.badgeBg,
                  color: c.badgeText,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 26,
                  fontWeight: 700,
                }}
              >
                {c.title}
              </span>

              <div
                style={{
                  width: 220,
                  height: 205,
                  borderRadius: 26,
                  background: CPJ.white,
                  border: `3px solid ${c.border}`,
                  ...centerCol,
                }}
              >
                <ScratchJrBlock kind={c.block} scale={1.35} />
              </div>

              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.charcoal, lineHeight: 1.3 }}>
                {c.desc}
              </div>
            </div>
          ))}
        </div>
      }
      descTitle="3 Kecepatan:"
      bullets={[
        <>
          1 garis: <InlineHighlight color={CPJ.skyLight}>Pelan</InlineHighlight>
        </>,
        <>
          2 garis: <InlineHighlight>Sedang</InlineHighlight>
        </>,
        <>
          3 garis: <InlineHighlight color={CPJ.pinkLight}>Cepat</InlineHighlight>
        </>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 05 — Pasang Sebelum Jalan!
// ============================================================================
const Slide05PasangSebelumJalan: Page = () => (
  <StandardSlide
    theme="lavenderPeach"
    title={
      <>
        Pasang <Highlight color={CPJ.lavenderLight}>Sebelum Jalan!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', gap: 24 }}>
        <div
          style={{
            padding: '14px 30px',
            borderRadius: 99,
            background: '#FEF9C3',
            border: `3px solid ${CPJ.sunny}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          Pasang di TENGAH — Sebelum Panah Jalan!
        </div>

        <div
          style={{
            width: '100%',
            padding: '54px 24px',
            borderRadius: 28,
            background: '#FFFDF5',
            border: `3.5px solid ${CPJ.charcoal}`,
            ...row,
            justifyContent: 'center',
            alignItems: 'flex-start',
          }}
        >
          <ScratchJrBlock kind="start-flag" scale={1.45} />
          <div style={{ marginLeft: -20 }}>
            <ScratchJrBlock kind="speed-fast" scale={1.45} activeGlow />
          </div>
          <div style={{ marginLeft: -20 }}>
            <ScratchJrBlock kind="move-right" num={8} scale={1.45} />
          </div>
        </div>

        <div
          style={{
            width: '100%',
            padding: '22px 28px',
            borderRadius: 24,
            background: '#FFF7ED',
            border: `3px solid ${CPJ.orange}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 28,
            fontWeight: 700,
            color: '#C2410C',
            textAlign: 'center',
          }}
        >
          Ubah kecepatan dulu, baru karakter melesat!
        </div>
      </div>
    }
    descTitle="Urutan Kode:"
    bullets={[
      <>
        1. <InlineHighlight>Bendera Hijau</InlineHighlight>
      </>,
      <>
        2. <InlineHighlight color={CPJ.lavenderLight}>Blok Kecepatan</InlineHighlight>
      </>,
      <>
        3. <InlineHighlight color={CPJ.skyLight}>Blok Jalan</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 06 — Ayo Tebak: Mana Gerak Pelan?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Mana untuk Gerak <Highlight color={CPJ.pinkLight}>Pelan</Highlight> Kura-Kura?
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
              <span style={{ padding: '6px 20px', borderRadius: 99, background: '#D1FAE5', border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
                PILIHAN A
              </span>
              <ScratchJrBlock kind="speed-slow" scale={1.5} />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
                Pelan (1 Garis)
              </div>
              {picked === 'A' && (
                <div style={{ ...row, gap: 10, padding: '8px 18px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontSize: 20, fontWeight: 800 }}>
                  <CheckBadgeSvg size={26} />
                  <span>Benar! 1 garis jalan santai!</span>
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
                animation: picked === 'B' ? 'cpj23-shake 0.35s ease' : undefined,
              }}
            >
              <span style={{ padding: '6px 20px', borderRadius: 99, background: '#FFE4E6', border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
                PILIHAN B
              </span>
              <ScratchJrBlock kind="speed-fast" scale={1.5} />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
                Cepat (3 Garis)
              </div>
              {picked === 'B' && (
                <div style={{ ...row, gap: 10, padding: '8px 18px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontSize: 20, fontWeight: 800 }}>
                  <CrossBadgeSvg size={26} />
                  <span>Ups! Itu untuk lari cepat!</span>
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
            Tunjuk ikon yang benar di layarmu ya!
          </div>
        </div>
      }
      descTitle="Ayo Tebak:"
      bullets={[
        <>
          Pilih ikon <InlineHighlight color={CPJ.tealLight}>kura-kura</InlineHighlight>
        </>,
        <>
          Hitung jumlah <InlineHighlight>garis angin</InlineHighlight>
        </>,
      ]}
      mascot="thinking"
    />
  );
};

// ============================================================================
// SLIDE 07 — Resep Balapan Kelinci vs Kura-Kura!
// ============================================================================
const Slide07ResepBalapan: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Rangkai <Highlight color={CPJ.tealLight}>Kode Dua Pelari!</Highlight>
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
            ...row,
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 18 }}>
            <div style={{ width: 120, height: 135, borderRadius: 22, background: CPJ.white, border: `3px solid ${CPJ.coral}`, ...centerCol }}>
              <WhiteRabbitSvg size={100} zoomLines />
            </div>
            <div>
              <span style={{ padding: '5px 16px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 18, fontWeight: 700, display: 'inline-block', marginBottom: 8 }}>
                PELARI CEPAT
              </span>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>Kode Kelinci</div>
            </div>
          </div>

          <div style={{ ...row, alignItems: 'flex-start' }}>
            <ScratchJrBlock kind="start-flag" scale={1.12} />
            <div style={{ marginLeft: -14 }}>
              <ScratchJrBlock kind="speed-fast" scale={1.12} activeGlow />
            </div>
            <div style={{ marginLeft: -14 }}>
              <ScratchJrBlock kind="move-right" num={8} scale={1.12} />
            </div>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3.5px solid ${CPJ.teal}`,
            padding: '22px 28px',
            ...row,
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 18 }}>
            <div style={{ width: 120, height: 135, borderRadius: 22, background: CPJ.white, border: `3px solid ${CPJ.teal}`, ...centerCol }}>
              <CuteTurtleSvg size={100} />
            </div>
            <div>
              <span style={{ padding: '5px 16px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 18, fontWeight: 700, display: 'inline-block', marginBottom: 8 }}>
                PELARI PELAN
              </span>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>Kode Kura-Kura</div>
            </div>
          </div>

          <div style={{ ...row, alignItems: 'flex-start' }}>
            <ScratchJrBlock kind="start-flag" scale={1.12} />
            <div style={{ marginLeft: -14 }}>
              <ScratchJrBlock kind="speed-slow" scale={1.12} activeGlow />
            </div>
            <div style={{ marginLeft: -14 }}>
              <ScratchJrBlock kind="move-right" num={8} scale={1.12} />
            </div>
          </div>
        </div>
      </div>
    }
    descTitle="Resep Balapan:"
    bullets={[
      <>
        Kelinci: pilih <InlineHighlight color={CPJ.pinkLight}>Cepat</InlineHighlight>
      </>,
      <>
        Kura-Kura: pilih <InlineHighlight color={CPJ.tealLight}>Pelan</InlineHighlight>
      </>,
      <>
        Langkah sama: <InlineHighlight>8</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 08 — Tips Jagoan Balapan (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsBalapan: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia Balapan <Highlight>Makin Seru!</Highlight>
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
              Kecepatan <strong>sebelum</strong> blok jalan
            </div>
            <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.teal}`, fontSize: 24, fontWeight: 700 }}>
              Jumlah langkah <strong>sama (8)</strong> biar adil
            </div>
          </div>

          <div style={{ height: 210, borderRadius: 20, border: `3px solid ${CPJ.teal}`, position: 'relative', overflow: 'hidden' }}>
            <RaceParkBackdropSvg />
            <div style={{ position: 'absolute', right: 48, bottom: 56 }}>
              <WhiteRabbitSvg size={90} zoomLines />
            </div>
            <div style={{ position: 'absolute', left: 65, bottom: 8 }}>
              <CuteTurtleSvg size={88} />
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
              Taruh kecepatan <strong>di akhir</strong>
            </div>
            <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.coral}`, fontSize: 24, fontWeight: 700 }}>
              Lupa pasang <strong>Bendera Hijau</strong>
            </div>
          </div>

          <div style={{ height: 210, borderRadius: 20, background: CPJ.white, border: `3px solid ${CPJ.coral}`, ...row, justifyContent: 'space-around', padding: '0 16px' }}>
            <div style={{ ...row, alignItems: 'flex-start' }}>
              <ScratchJrBlock kind="start-flag" scale={0.85} />
              <div style={{ marginLeft: -10 }}>
                <ScratchJrBlock kind="move-right" num={8} scale={0.85} />
              </div>
              <div style={{ marginLeft: -10 }}>
                <ScratchJrBlock kind="speed-fast" scale={0.85} />
              </div>
            </div>
            <CrossBadgeSvg size={50} />
          </div>
        </div>
      </div>
    }
    descTitle="Tips Balapan:"
    bullets={[
      <>
        Pasang <InlineHighlight color={CPJ.tealLight}>sebelum jalan</InlineHighlight>
      </>,
      <>
        Langkah <InlineHighlight>sama adil</InlineHighlight>
      </>,
      <>Jangan taruh di akhir</>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Balapan Kelinci vs Kura-Kura!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [selectedChar, setSelectedChar] = useState<'rabbit' | 'turtle'>('rabbit');
  const [racing, setRacing] = useState(false);

  useEffect(() => {
    if (!racing) return;
    const t = setTimeout(() => setRacing(false), 3200);
    return () => clearTimeout(t);
  }, [racing]);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Misi <Highlight>Balapan Kelinci vs Kura!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <AuthenticScratchJrUI
            selectedChar={selectedChar}
            onSelectChar={setSelectedChar}
            rabbitProgress={racing ? 1 : 0}
            turtleProgress={racing ? 1 : 0}
            onRunRace={() => setRacing(true)}
            width="100%"
            height={595}
          />
          <button
            type="button"
            onClick={() => setRacing(true)}
            className="cpj-card-btn"
            style={{
              padding: '16px 28px',
              borderRadius: 20,
              background: CPJ.teal,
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
            <span>{racing ? 'Balapan Berlangsung...' : 'Mulai Balapan!'}</span>
          </button>
        </div>
      }
      descTitle="Ayo Praktik:"
      bullets={[
        <>
          Pilih latar <InlineHighlight color={CPJ.tealLight}>Taman</InlineHighlight>
        </>,
        <>
          Atur <InlineHighlight>Cepat &amp; Pelan</InlineHighlight>
        </>,
        <>Klik Bendera Hijau!</>,
      ]}
      mascot="laptop"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 23
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight>Jagoan Kecepatan!</Highlight>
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
                <path d="M84 152 L66 222 L98 202 L114 224 L118 160 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <path d="M156 152 L174 222 L142 202 L126 224 L122 160 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <circle cx="120" cy="108" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
                <circle cx="120" cy="108" r="68" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={3.5} />
                <path d="M88 74 H152 V102 C152 121, 138 132, 120 132 C102 132, 88 121, 88 102 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <path d="M88 82 C72 82, 70 105, 88 107" fill="none" stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinecap="round" />
                <path d="M152 82 C168 82, 170 105, 152 107" fill="none" stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinecap="round" />
                <rect x="113" y="130" width="14" height="16" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} />
                <rect x="96" y="145" width="48" height="12" rx="5" fill={CPJ.charcoal} />
                <polygon points="124,78 109,102 120,102 115,123 134,97 122,97" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinejoin="round" />
              </svg>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <WhiteRabbitSvg size={135} zoomLines />
              <CuteTurtleSvg size={130} />
            </div>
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
            Lencana Master Pengatur Kecepatan
          </div>

          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Jago mengatur <Highlight color="#D1FAE5">Pelan, Sedang, &amp; Cepat!</Highlight>
          </div>
        </div>
      }
      descTitle="Misi Selesai:"
      bullets={[
        <>
          Paham <InlineHighlight>blok kecepatan</InlineHighlight>
        </>,
        <>
          Berhasil buat <InlineHighlight color={CPJ.tealLight}>balapan</InlineHighlight>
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
  `Selamat datang di Pertemuan 23 — Balapan Seru Kelinci vs Kura-Kura! 🐇🐢
Hari ini kita akan menggelar balapan di taman ScratchJr dan belajar mengatur kecepatan gerak Pelan, Sedang, dan Cepat!`,

  `Dua misi seru hari ini:
1. Mengenal blok Oranye baru: Atur Kecepatan (Set Speed).
2. Membuat balapan seru antara Kelinci yang cepat dan Kura-Kura yang berjalan pelan!`,

  `Kenalan sama Blok Oranye Kecepatan:
Ajak anak-anak mengetuk lingkaran kategori berwarna Oranye (Kontrol) dan menarik keluar blok bergambar Orang Berlari!`,

  `3 Pilihan Kecepatan Gerak:
Lihat jumlah garis angin di belakang pelari: 1 garis = Pelan (santai), 2 garis = Sedang (biasa), 3 garis = Cepat (melesat kencang)!`,

  `Rahasia Kode — Pasang Sebelum Jalan!
Pastikan urutan blok selalu: 1. Bendera Hijau -> 2. Blok Kecepatan -> 3. Blok Jalan (Maju 8). Kalau dipasang setelah jalan, kecepatannya tidak berubah!`,

  `Permainan Cepat! Ayo tebak bersama:
Ikon mana untuk gerak Pelan Kura-Kura — Pilihan A (1 Garis) atau Pilihan B (3 Garis)?`,

  `Resep Balapan Kelinci vs Kura-Kura:
- Kelinci: Bendera Hijau -> Kecepatan Cepat -> Maju 8.
- Kura-Kura: Bendera Hijau -> Kecepatan Pelan -> Maju 8.`,

  `Tips Jagoan Balapan:
BOLEH pasang blok kecepatan sebelum blok jalan dan gunakan jumlah langkah yang sama (8) biar adil.
JANGAN taruh blok kecepatan di akhir setelah jalan, atau lupa pasang Bendera Hijau di salah satu pelari!`,

  `Waktunya Misi Praktik Balapan Kelinci vs Kura-Kura:
1. Pasang latar Taman + Kelinci & Kura-Kura. 2. Atur Cepat di Kelinci & Pelan di Kura-Kura. 3. Klik Bendera Hijau dan lihat siapa yang sampai finis duluan!`,

  `Selamat untuk semua Jagoan Pengatur Kecepatan! 🎉
Kalian berhasil meraih Lencana Master Pengatur Kecepatan di Pertemuan 23!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 23 — Balapan Seru Kelinci vs Kura-Kura!',
  createdAt: '2026-11-16T14:09:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03BlokKecepatan,
  Slide04TigaPilihan,
  Slide05PasangSebelumJalan,
  Slide06AyoTebak,
  Slide07ResepBalapan,
  Slide08TipsBalapan,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
