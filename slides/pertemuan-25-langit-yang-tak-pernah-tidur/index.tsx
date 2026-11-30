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

const SLIDE_ID = 'pertemuan-25-langit-yang-tak-pernah-tidur';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj25-spin-slow {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
@keyframes cpj25-fly-loop {
  0% { transform: translateX(-80px) translateY(0px); opacity: 0; }
  12% { opacity: 1; }
  50% { transform: translateX(170px) translateY(-14px); opacity: 1; }
  88% { opacity: 1; }
  100% { transform: translateX(420px) translateY(0px); opacity: 0; }
}
@keyframes cpj25-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-3deg); }
  75% { transform: translateX(7px) rotate(3deg); }
}
@keyframes cpj25-pulse {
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
// Crisp Inline ScratchJr & Sky SVGs
// ============================================================================
const SjrToolbarIcon = ({
  kind,
  size = 20,
}: {
  kind: 'house' | 'fullscreen' | 'grid' | 'landscape' | 'abc' | 'stop' | 'flag' | 'paintbrush' | 'plus';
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
    {kind === 'stop' && (
      <polygon points="10,4 18,4 24,10 24,18 18,24 10,24 4,18 4,10" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinejoin="round" />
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

const SmilingSunSvg = ({ size = 110, spinning = false }: { size?: number; spinning?: boolean }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 140 140"
    fill="none"
    style={{ animation: spinning ? 'cpj25-spin-slow 7s linear infinite' : undefined }}
  >
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
      <polygon
        key={deg}
        points="70,6 62,24 78,24"
        fill={CPJ.sunny}
        stroke={CPJ.charcoal}
        strokeWidth={2.8}
        strokeLinejoin="round"
        transform={`rotate(${deg} 70 70)`}
      />
    ))}
    <circle cx="70" cy="70" r="40" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={4} />
    <circle cx="56" cy="64" r="4.2" fill={CPJ.charcoal} />
    <circle cx="84" cy="64" r="4.2" fill={CPJ.charcoal} />
    <circle cx="48" cy="74" r="5" fill="#FCA5A5" />
    <circle cx="92" cy="74" r="5" fill="#FCA5A5" />
    <path d="M56 76 Q70 88 84 76" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" fill="none" />
  </svg>
);

const FlyingBirdSvg = ({ size = 96, flying = false }: { size?: number; flying?: boolean }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 130 115"
    fill="none"
    style={{ animation: flying ? 'cpj25-fly-loop 4.5s linear infinite' : undefined }}
  >
    <path d="M26 58 L6 43 L15 60 L6 72 L30 67 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
    <ellipse cx="62" cy="58" rx="34" ry="27" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={4} />
    <ellipse cx="68" cy="65" rx="20" ry="15" fill="#E0F2FE" />
    <path d="M40 50 C30 34, 52 24, 62 46 C64 53, 56 64, 44 61 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.4} />
    <polygon points="94,48 117,56 94,63" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.4} strokeLinejoin="round" />
    <path d="M58 29 Q62 14 70 26" stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinecap="round" fill="none" />
    <circle cx="79" cy="46" r="4.5" fill={CPJ.charcoal} />
    <circle cx="80.5" cy="44.5" r="1.5" fill={CPJ.white} />
  </svg>
);

const SkyParkBackdropSvg = () => (
  <svg width="100%" height="100%" viewBox="0 0 480 260" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="480" height="260" fill="#BAE6FD" />
    <path d="M55 82 C42 82, 40 62, 54 58 C58 42, 82 38, 92 50 C104 42, 122 50, 118 64 C128 68, 125 82, 112 82 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <path d="M295 104 C284 104, 282 88, 294 84 C298 70, 318 68, 326 78 C336 70, 352 78, 348 90 C356 94, 353 104, 342 104 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <path d="M0 176 Q140 144 260 176 Q380 202 480 168 V260 H0 Z" fill="#86EFAC" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M0 206 Q190 186 480 204 V260 H0 Z" fill="#4ADE80" stroke={CPJ.charcoal} strokeWidth={2.6} />
  </svg>
);

type SkyBlockKind = 'start-flag' | 'turn-right' | 'move-right' | 'repeat-forever' | 'end-plain';

const ScratchJrBlock = ({
  kind,
  num = 1,
  scale = 1,
  activeGlow = false,
}: {
  kind: SkyBlockKind;
  num?: number;
  scale?: number;
  activeGlow?: boolean;
}) => {
  const isTrigger = kind === 'start-flag';
  const isEndCap = kind === 'repeat-forever' || kind === 'end-plain';
  const fill = kind === 'start-flag' ? CPJ.sunny : isEndCap ? CPJ.coral : CPJ.sky;
  const w = Math.round(134 * scale);
  const h = Math.round(118 * scale);

  const pathData = isTrigger
    ? 'M30 16 H110 C118 16 124 22 124 30 V48 C134 48 134 74 124 74 V92 C124 100 118 106 110 106 H24 C14 106 8 98 8 88 V38 C8 25 18 16 30 16 Z'
    : isEndCap
      ? 'M14 16 H104 C118 16 128 26 128 40 V82 C128 96 118 106 104 106 H14 V74 C24 74 24 48 14 48 V16 Z'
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

        {kind === 'turn-right' && (
          <path d="M46 66 A24 24 0 1 1 88 74 M80 62 L92 75 L76 80" fill="none" stroke={CPJ.white} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        )}

        {kind === 'repeat-forever' && (
          <>
            <path d="M44 55 A24 24 0 0 1 92 43 M92 33 V48 H77" fill="none" stroke={CPJ.white} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M96 65 A24 24 0 0 1 48 77 M48 87 V72 H63" fill="none" stroke="#FEF9C3" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}

        {kind === 'end-plain' && (
          <circle cx="70" cy="60" r="14" fill="rgba(255,255,255,0.28)" stroke={CPJ.white} strokeWidth={3.2} />
        )}
      </svg>

      {(kind === 'move-right' || kind === 'turn-right') && (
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

const AuthenticScratchJrUI = ({
  spotlight = 'none',
  selectedChar = 'sun',
  onSelectChar,
  playing = true,
  onTogglePlay,
  width = 880,
  height = 540,
}: {
  spotlight?: 'none' | 'red-category' | 'stop-btn';
  selectedChar?: 'sun' | 'bird';
  onSelectChar?: (c: 'sun' | 'bird') => void;
  playing?: boolean;
  onTogglePlay?: (next: boolean) => void;
  width?: number | string;
  height?: number | string;
}) => {
  const ringStyle = (on: boolean): CSSProperties =>
    on
      ? {
          outline: `5px solid ${CPJ.sunny}`,
          outlineOffset: 2,
          animation: 'cpj25-pulse 1.6s infinite',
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
          {(['fullscreen', 'grid', 'landscape', 'abc'] as const).map((k) => (
            <div key={k} style={{ width: 36, height: 34, borderRadius: 10, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
              <SjrToolbarIcon kind={k} size={20} />
            </div>
          ))}
          {onTogglePlay ? (
            <>
              <button
                type="button"
                onClick={() => onTogglePlay(false)}
                className="cpj-card-btn"
                title="Tombol Stop Merah"
                style={{
                  width: 38,
                  height: 34,
                  borderRadius: 10,
                  background: '#FEF2F2',
                  border: `2px solid ${CPJ.coral}`,
                  ...centerCol,
                  padding: 0,
                  ...ringStyle(spotlight === 'stop-btn'),
                }}
              >
                <SjrToolbarIcon kind="stop" size={20} />
              </button>
              <button
                type="button"
                onClick={() => onTogglePlay(true)}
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
            </>
          ) : (
            <>
              <div style={{ width: 38, height: 34, borderRadius: 10, background: '#FEF2F2', border: `2px solid ${CPJ.coral}`, ...centerCol }}>
                <SjrToolbarIcon kind="stop" size={20} />
              </div>
              <div style={{ width: 44, height: 34, borderRadius: 10, background: '#ECFDF5', border: `2.5px solid ${CPJ.teal}`, ...centerCol }}>
                <SjrToolbarIcon kind="flag" size={22} />
              </div>
            </>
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
          Langit Cerah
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
          {onSelectChar ? (
            <>
              <button
                type="button"
                onClick={() => onSelectChar('sun')}
                className="cpj-card-btn"
                style={{
                  width: '100%',
                  height: 60,
                  borderRadius: 12,
                  background: CPJ.white,
                  border: `3px solid ${selectedChar === 'sun' ? CPJ.sunny : CPJ.charcoal}`,
                  ...centerCol,
                  position: 'relative',
                  padding: 0,
                }}
              >
                <SmilingSunSvg size={44} />
                <div style={{ position: 'absolute', right: -4, top: -4, width: 20, height: 20, borderRadius: 99, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
                  <SjrToolbarIcon kind="paintbrush" size={11} />
                </div>
              </button>
              <button
                type="button"
                onClick={() => onSelectChar('bird')}
                className="cpj-card-btn"
                style={{
                  width: '100%',
                  height: 60,
                  borderRadius: 12,
                  background: CPJ.white,
                  border: `3px solid ${selectedChar === 'bird' ? CPJ.sunny : CPJ.charcoal}`,
                  ...centerCol,
                  padding: 0,
                }}
              >
                <FlyingBirdSvg size={44} />
              </button>
            </>
          ) : (
            <>
              <div style={{ width: '100%', height: 60, borderRadius: 12, background: CPJ.white, border: `3px solid ${CPJ.sunny}`, ...centerCol }}>
                <SmilingSunSvg size={44} />
              </div>
              <div style={{ width: '100%', height: 60, borderRadius: 12, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
                <FlyingBirdSvg size={44} />
              </div>
            </>
          )}
          <div style={{ marginTop: 'auto', opacity: 0.85 }}>
            <SjrToolbarIcon kind="plus" size={26} />
          </div>
        </div>

        <div style={{ flex: 1, borderRadius: 18, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
          <SkyParkBackdropSvg />
          <div style={{ position: 'absolute', right: 26, top: 16 }}>
            <SmilingSunSvg size={90} spinning={playing} />
          </div>
          <div style={{ position: 'absolute', left: 26, top: 64 }}>
            <FlyingBirdSvg size={78} flying={playing} />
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
            <SkyParkBackdropSvg />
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
              const isRed = idx === 5;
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
                    ...ringStyle(spotlight === 'red-category' && isRed),
                  }}
                />
              );
            })}
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 13, fontWeight: 700, color: CPJ.muted }}>
            Kode {selectedChar === 'sun' ? 'Matahari' : 'Burung'}: Tak Berhenti!
          </span>
        </div>

        <div style={{ flex: 1, padding: '4px 14px', ...row, alignItems: 'flex-start', overflow: 'hidden' }}>
          <ScratchJrBlock kind="start-flag" scale={0.68} />
          <div style={{ marginLeft: -12 }}>
            <ScratchJrBlock kind={selectedChar === 'sun' ? 'turn-right' : 'move-right'} num={1} scale={0.68} />
          </div>
          <div style={{ marginLeft: -12 }}>
            <ScratchJrBlock kind="repeat-forever" scale={0.68} activeGlow={playing} />
          </div>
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
          Langit yang
          <br />
          <Highlight>Tak Pernah Tidur!</Highlight>
        </>
      }
      subtitle="Matahari Berputar & Burung Terbang Selamanya"
      previews={[
        { label: 'Repeat Forever', visual: <ScratchJrBlock kind="repeat-forever" scale={0.74} />, borderColor: CPJ.coral },
        { label: 'Matahari', visual: <SmilingSunSvg size={82} spinning={live} />, borderColor: CPJ.sunny },
        { label: 'Burung', visual: <FlyingBirdSvg size={82} />, borderColor: CPJ.sky },
      ]}
      heroVisual={<AuthenticScratchJrUI playing={live} width={530} height={415} />}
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
              background: '#FEF2F2',
              border: `3.5px solid ${CPJ.coral}`,
              padding: '32px 24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
              MISI 1
            </span>
            <div style={{ width: 250, height: 205, borderRadius: 28, background: CPJ.white, border: `3px solid ${CPJ.coral}`, ...centerCol }}>
              <ScratchJrBlock kind="repeat-forever" scale={1.32} />
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>
              Kenali Blok Repeat Forever
            </div>
          </div>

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
              MISI 2
            </span>
            <div style={{ width: 265, height: 205, borderRadius: 28, background: CPJ.white, border: `3px solid ${CPJ.sky}`, ...row, justifyContent: 'center', gap: 10 }}>
              <SmilingSunSvg size={110} spinning={live} />
              <FlyingBirdSvg size={100} />
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>
              Animasi Langit Tanpa Henti!
            </div>
          </div>
        </div>
      }
      descTitle="Misi Hari Ini:"
      bullets={[
        <>
          Kenali <InlineHighlight color={CPJ.pinkLight}>Repeat Forever</InlineHighlight>
        </>,
        <>
          Buat animasi <InlineHighlight color={CPJ.skyLight}>langit hidup</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 03 — Kenalan Sama Blok Merah Repeat Forever!
// ============================================================================
const Slide03BlokRepeatForever: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Ini Namanya <Highlight>Repeat Forever!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', gap: 18 }}>
          <AuthenticScratchJrUI spotlight="red-category" playing={live} width="100%" height={495} />
          <div
            style={{
              width: '100%',
              padding: '16px 28px',
              borderRadius: 24,
              background: '#FEF2F2',
              border: `3px solid ${CPJ.coral}`,
              ...row,
              justifyContent: 'center',
              gap: 24,
            }}
          >
            <ScratchJrBlock kind="repeat-forever" scale={1.08} activeGlow />
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#991B1B' }}>
              Panah melingkar mengulang terus tanpa berhenti!
            </div>
          </div>
        </div>
      }
      descTitle="Blok Merah Baru:"
      bullets={[
        <>
          Ada di rak <InlineHighlight color={CPJ.pinkLight}>Blok Merah</InlineHighlight>
        </>,
        <>
          Ulang terus <InlineHighlight>selamanya</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 04 — Bedanya Repeat vs Repeat Forever!
// ============================================================================
const Slide04BedanyaRepeat: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Berhenti vs <Highlight color={CPJ.tealLight}>Selamanya!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 28, justifyContent: 'center' }}>
          <div
            style={{
              flex: 1,
              borderRadius: 28,
              background: '#FFF7ED',
              border: `3.5px solid ${CPJ.orange}`,
              padding: '24px 32px',
              ...row,
              justifyContent: 'space-between',
              gap: 20,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={{ padding: '8px 22px', borderRadius: 99, background: CPJ.orange, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, alignSelf: 'flex-start' }}>
                Repeat [ 4 ]
              </span>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
                Ulang 4 Kali lalu Berhenti
              </div>
            </div>
            <div style={{ ...row, gap: 12 }}>
              {[1, 2, 3, 4].map((n) => (
                <div key={n} style={{ width: 56, height: 56, borderRadius: 16, background: CPJ.white, border: `3px solid ${CPJ.orange}`, fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, ...centerCol }}>
                  {n}
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              flex: 1,
              borderRadius: 28,
              background: '#FEF2F2',
              border: `3.5px solid ${CPJ.coral}`,
              padding: '24px 32px',
              ...row,
              justifyContent: 'space-between',
              gap: 20,
            }}
          >
            <div style={{ ...row, gap: 22 }}>
              <ScratchJrBlock kind="repeat-forever" scale={1.1} />
              <div>
                <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#991B1B' }}>
                  Repeat Forever
                </div>
                <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal, marginTop: 4 }}>
                  Terus Selamanya Tanpa Berhenti!
                </div>
              </div>
            </div>
            <SmilingSunSvg size={95} spinning={live} />
          </div>
        </div>
      }
      descTitle="Perbedaan:"
      bullets={[
        <>
          Repeat [4]: <InlineHighlight>berhenti</InlineHighlight>
        </>,
        <>
          Repeat Forever: <InlineHighlight color={CPJ.pinkLight}>jalan terus</InlineHighlight>
        </>,
      ]}
      mascot="thinking"
    />
  );
};

// ============================================================================
// SLIDE 05 — Animasi #1: Matahari Berputar Terus!
// ============================================================================
const Slide05AnimasiMatahari: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Bikin <Highlight color={CPJ.lavenderLight}>Matahari Berputar!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', gap: 22 }}>
          <div style={{ width: '100%', height: 390, borderRadius: 26, border: `3.5px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden', ...centerCol }}>
            <SkyParkBackdropSvg />
            <div style={{ position: 'absolute', ...centerCol }}>
              <SmilingSunSvg size={235} spinning={live} />
            </div>
          </div>

          <div style={{ ...row, alignItems: 'flex-start', justifyContent: 'center' }}>
            <ScratchJrBlock kind="start-flag" scale={1.35} />
            <div style={{ marginLeft: -18 }}>
              <ScratchJrBlock kind="turn-right" num={1} scale={1.35} />
            </div>
            <div style={{ marginLeft: -18 }}>
              <ScratchJrBlock kind="repeat-forever" scale={1.35} activeGlow />
            </div>
          </div>
        </div>
      }
      descTitle="Kode Matahari:"
      bullets={[
        <>
          Pasang <InlineHighlight>Matahari</InlineHighlight> di langit
        </>,
        <>
          Sambung <InlineHighlight color={CPJ.skyLight}>Putar 1</InlineHighlight>
        </>,
        <>
          Akhiri <InlineHighlight color={CPJ.pinkLight}>Repeat Forever</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 06 — Ayo Tebak: Blok Terbang Selamanya!
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Blok Mana Biar Burung Terbang <Highlight color={CPJ.pinkLight}>Selamanya?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          <div
            style={{
              padding: '14px 24px',
              borderRadius: 24,
              background: '#FFFDF5',
              border: `3px solid ${CPJ.charcoal}`,
              ...row,
              justifyContent: 'center',
              gap: 10,
            }}
          >
            <ScratchJrBlock kind="start-flag" scale={0.78} />
            <div style={{ marginLeft: -12 }}>
              <ScratchJrBlock kind="move-right" num={1} scale={0.78} />
            </div>
            <div style={{ width: 98, height: 82, borderRadius: 18, background: '#FEF2F2', border: `3.5px dashed ${CPJ.coral}`, ...centerCol, fontFamily: 'var(--osd-font-display)', fontSize: 38, fontWeight: 700, color: CPJ.coral, marginLeft: 4 }}>
              ?
            </div>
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
              <ScratchJrBlock kind="repeat-forever" scale={1.4} />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Repeat Forever
              </div>
              {picked === 'A' && (
                <div style={{ ...row, gap: 10, padding: '8px 18px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontSize: 20, fontWeight: 800 }}>
                  <CheckBadgeSvg size={26} />
                  <span>Benar! Terbang selamanya!</span>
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
                animation: picked === 'B' ? 'cpj25-shake 0.35s ease' : undefined,
              }}
            >
              <span style={{ padding: '6px 20px', borderRadius: 99, background: '#FFE4E6', border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
                PILIHAN B
              </span>
              <ScratchJrBlock kind="end-plain" scale={1.4} />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Blok Selesai
              </div>
              {picked === 'B' && (
                <div style={{ ...row, gap: 10, padding: '8px 18px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontSize: 20, fontWeight: 800 }}>
                  <CrossBadgeSvg size={26} />
                  <span>Blok Selesai bikin berhenti!</span>
                </div>
              )}
            </button>
          </div>
        </div>
      }
      descTitle="Ayo Tebak:"
      bullets={[
        <>
          Pilih blok <InlineHighlight color={CPJ.tealLight}>panah melingkar</InlineHighlight>
        </>,
        <>
          Biar burung terbang <InlineHighlight>terus</InlineHighlight>
        </>,
      ]}
      mascot="thinking"
    />
  );
};

// ============================================================================
// SLIDE 07 — Animasi #2: Burung Terbang Selamanya!
// ============================================================================
const Slide07AnimasiBurung: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Burung <Highlight color={CPJ.tealLight}>Terbang Selamanya!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', gap: 22 }}>
          <div style={{ width: '100%', height: 390, borderRadius: 26, border: `3.5px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
            <SkyParkBackdropSvg />
            <div style={{ position: 'absolute', left: 100, top: 85 }}>
              <FlyingBirdSvg size={155} flying={live} />
            </div>
          </div>

          <div style={{ ...row, alignItems: 'flex-start', justifyContent: 'center' }}>
            <ScratchJrBlock kind="start-flag" scale={1.32} />
            <div style={{ marginLeft: -18 }}>
              <ScratchJrBlock kind="move-right" num={1} scale={1.32} />
            </div>
            <div style={{ marginLeft: -18 }}>
              <ScratchJrBlock kind="repeat-forever" scale={1.32} activeGlow />
            </div>
          </div>
        </div>
      }
      descTitle="Kode Burung:"
      bullets={[
        <>
          Pasang <InlineHighlight color={CPJ.skyLight}>Maju 1</InlineHighlight>
        </>,
        <>
          Akhiri <InlineHighlight color={CPJ.pinkLight}>Repeat Forever</InlineHighlight>
        </>,
        <>Keluar kanan, muncul di kiri!</>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Animasi Tanpa Henti (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsAnimasi: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia Langit <Highlight>Hidup Terus!</Highlight>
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
              Taruh Repeat Forever di <strong>paling ujung</strong>
            </div>
            <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.teal}`, fontSize: 24, fontWeight: 700 }}>
              Tekan <strong>Stop Merah</strong> untuk berhenti
            </div>
          </div>

          <div style={{ height: 210, borderRadius: 20, background: CPJ.white, border: `3px solid ${CPJ.teal}`, ...row, justifyContent: 'space-around', padding: '0 20px' }}>
            <div style={{ padding: '14px 20px', borderRadius: 18, background: '#DBEAFE', border: `3px solid ${CPJ.charcoal}`, ...row, gap: 14 }}>
              <div style={{ width: 58, height: 52, borderRadius: 14, background: '#FEF2F2', border: `3px solid ${CPJ.coral}`, ...centerCol }}>
                <SjrToolbarIcon kind="stop" size={32} />
              </div>
              <div style={{ width: 58, height: 52, borderRadius: 14, background: '#ECFDF5', border: `3px solid ${CPJ.teal}`, ...centerCol }}>
                <SjrToolbarIcon kind="flag" size={32} />
              </div>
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
              Sambung blok <strong>setelah</strong> Repeat Forever
            </div>
            <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.coral}`, fontSize: 24, fontWeight: 700 }}>
              Lupa menekan <strong>Bendera Hijau</strong>
            </div>
          </div>

          <div style={{ height: 210, borderRadius: 20, background: CPJ.white, border: `3px solid ${CPJ.coral}`, ...row, justifyContent: 'space-around', padding: '0 20px' }}>
            <ScratchJrBlock kind="repeat-forever" scale={0.95} />
            <CrossBadgeSvg size={50} />
          </div>
        </div>
      </div>
    }
    descTitle="Tips Animasi:"
    bullets={[
      <>
        Taruh di <InlineHighlight color={CPJ.tealLight}>paling ujung</InlineHighlight>
      </>,
      <>
        Tekan <InlineHighlight color={CPJ.pinkLight}>Stop Merah</InlineHighlight> untuk berhenti
      </>,
      <>Sisi kanan tidak disambung</>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Langit yang Tak Pernah Tidur!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [selectedChar, setSelectedChar] = useState<'sun' | 'bird'>('sun');
  const [playing, setPlaying] = useState(true);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Misi <Highlight>Langit Tak Pernah Tidur!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <AuthenticScratchJrUI
            selectedChar={selectedChar}
            onSelectChar={setSelectedChar}
            playing={playing}
            onTogglePlay={setPlaying}
            width="100%"
            height={595}
          />
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="cpj-card-btn"
            style={{
              padding: '16px 28px',
              borderRadius: 20,
              background: playing ? CPJ.coral : CPJ.teal,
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
            <SjrToolbarIcon kind={playing ? 'stop' : 'flag'} size={26} />
            <span>{playing ? 'Klik Stop Merah' : 'Klik Bendera Hijau!'}</span>
          </button>
        </div>
      }
      descTitle="Ayo Praktik:"
      bullets={[
        <>
          Pasang <InlineHighlight>Matahari</InlineHighlight> &amp; <InlineHighlight color={CPJ.skyLight}>Burung</InlineHighlight>
        </>,
        <>
          Akhiri <InlineHighlight color={CPJ.pinkLight}>Repeat Forever</InlineHighlight>
        </>,
        <>Klik Bendera &amp; Stop!</>,
      ]}
      mascot="laptop"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 25
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight>Animator Langit Hebat!</Highlight>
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
                <path d="M84 152 L66 222 L98 202 L114 224 L118 160 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <path d="M156 152 L174 222 L142 202 L126 224 L122 160 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <circle cx="120" cy="108" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
                <circle cx="120" cy="108" r="68" fill="#E0F2FE" stroke={CPJ.charcoal} strokeWidth={3.5} />
                <circle cx="144" cy="84" r="22" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.4} />
                <circle cx="138" cy="81" r="2.2" fill={CPJ.charcoal} />
                <circle cx="150" cy="81" r="2.2" fill={CPJ.charcoal} />
                <path d="M138 89 Q144 94 150 89" stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinecap="round" fill="none" />
                <ellipse cx="92" cy="104" rx="22" ry="16" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={3.2} />
                <polygon points="113,100 125,105 113,109" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinejoin="round" />
                <circle cx="104" cy="99" r="2.5" fill={CPJ.charcoal} />
                <path
                  d="M92 138 C92 128, 108 128, 120 138 C132 148, 148 148, 148 138 C148 128, 132 128, 120 138 C108 148, 92 148, 92 138 Z"
                  fill="none"
                  stroke={CPJ.coral}
                  strokeWidth={5.5}
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
              <SmilingSunSvg size={135} spinning={live} />
              <FlyingBirdSvg size={120} />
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
            Lencana Animator Repeat Forever
          </div>

          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Jago membuat animasi <Highlight color="#D1FAE5">Tanpa Henti!</Highlight>
          </div>
        </div>
      }
      descTitle="Misi Selesai:"
      bullets={[
        <>
          Paham <InlineHighlight color={CPJ.pinkLight}>Infinite Loop</InlineHighlight>
        </>,
        <>
          Langit hidup <InlineHighlight color={CPJ.tealLight}>selamanya</InlineHighlight>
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
  `Selamat datang di Pertemuan 25 — Langit yang Tak Pernah Tidur! 🌤️
Hari ini kita akan membuat langit yang terus hidup: Matahari berputar hangat dan Burung terbang tanpa henti menggunakan Blok Merah Repeat Forever!`,

  `Dua misi seru hari ini:
1. Mengenal Blok Merah Repeat Forever (mengulang selamanya).
2. Membuat animasi Matahari Berputar dan Burung Terbang tanpa henti!`,

  `Kenalan sama Blok Merah Repeat Forever:
Tunjukkan lingkaran kategori berwarna Merah paling ujung di ScratchJr, lalu tarik keluar blok merah bergambar dua panah melingkar!`,

  `Bedanya Repeat vs Repeat Forever:
- Blok Oranye Repeat [ 4 ] hanya mengulang 4 kali lalu berhenti.
- Blok Merah Repeat Forever mengulang terus-menerus selamanya tanpa berhenti!`,

  `Animasi #1 — Matahari Berputar Terus!
Pasang karakter Matahari di langit atas, lalu rangkai: Bendera Hijau -> Putar 1 -> Blok Merah Repeat Forever!`,

  `Permainan Cepat! Ayo tebak bersama:
Blok mana biar Burung terbang selamanya — Pilihan A (Repeat Forever panah melingkar) atau Pilihan B (Blok Selesai polos)?`,

  `Animasi #2 — Burung Terbang Selamanya!
Rangkai Bendera Hijau -> Maju 1 -> Repeat Forever pada Burung! Saat burung terbang keluar di kanan layar, burung akan muncul kembali di kiri terus-menerus!`,

  `Tips Jagoan Animasi Tanpa Henti:
BOLEH taruh Repeat Forever di paling ujung dan tekan Tombol Stop Merah di toolbar atas saat ingin menghentikan animasi.
JANGAN mencoba menempelkan blok lain setelah Repeat Forever atau lupa menekan Bendera Hijau!`,

  `Waktunya Misi Praktik Langit Tak Pernah Tidur:
1. Pasang latar Langit + karakter Matahari & Burung. 2. Rangkai Bendera + Gerak + Repeat Forever di keduanya. 3. Klik Bendera Hijau & tombol Stop Merah untuk mengujinya!`,

  `Selamat untuk semua Animator Langit Hebat! 🎉
Kalian berhasil menguasai Infinite Loop dasar dan meraih Lencana Animator Repeat Forever di Pertemuan 25!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 25 — Langit yang Tak Pernah Tidur!',
  createdAt: '2026-11-16T14:17:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03BlokRepeatForever,
  Slide04BedanyaRepeat,
  Slide05AnimasiMatahari,
  Slide06AyoTebak,
  Slide07AnimasiBurung,
  Slide08TipsAnimasi,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
