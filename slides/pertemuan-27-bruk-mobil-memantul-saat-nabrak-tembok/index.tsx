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

const SLIDE_ID = 'pertemuan-27-bruk-mobil-memantul-saat-nabrak-tembok';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj27-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-3deg); }
  75% { transform: translateX(7px) rotate(3deg); }
}
@keyframes cpj27-bump-burst {
  0% { transform: scale(0.75) rotate(-8deg); opacity: 0.8; }
  50% { transform: scale(1.12) rotate(4deg); opacity: 1; }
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

/** Gentle synthesized cartoon "BRUK!" bump thud for interactive bumper car demos */
function playBumpSound() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(195, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(68, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.32, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.17);
    setTimeout(() => {
      void ctx.close();
    }, 300);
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
// Crisp Inline ScratchJr & Bumper Car SVGs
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

const RedCarSvg = ({ width = 140 }: { width?: number }) => (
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

const BrickWallSvg = ({ width = 84, height = 112, ghost = false }: { width?: number; height?: number; ghost?: boolean }) => (
  <svg width={width} height={height} viewBox="0 0 90 120" fill="none" style={{ opacity: ghost ? 0.55 : 1 }}>
    <rect
      x="6"
      y="8"
      width="78"
      height="104"
      rx="10"
      fill={ghost ? '#FDA4AF' : '#DC2626'}
      stroke={CPJ.charcoal}
      strokeWidth={4}
      strokeDasharray={ghost ? '7 5' : undefined}
    />
    <line x1="6" y1="34" x2="84" y2="34" stroke={CPJ.white} strokeWidth={3.2} />
    <line x1="6" y1="60" x2="84" y2="60" stroke={CPJ.white} strokeWidth={3.2} />
    <line x1="6" y1="86" x2="84" y2="86" stroke={CPJ.white} strokeWidth={3.2} />
    <line x1="45" y1="8" x2="45" y2="34" stroke={CPJ.white} strokeWidth={3.2} />
    <line x1="28" y1="34" x2="28" y2="60" stroke={CPJ.white} strokeWidth={3.2} />
    <line x1="62" y1="34" x2="62" y2="60" stroke={CPJ.white} strokeWidth={3.2} />
    <line x1="45" y1="60" x2="45" y2="86" stroke={CPJ.white} strokeWidth={3.2} />
    <line x1="28" y1="86" x2="28" y2="112" stroke={CPJ.white} strokeWidth={3.2} />
    <line x1="62" y1="86" x2="62" y2="112" stroke={CPJ.white} strokeWidth={3.2} />
  </svg>
);

const CityRoadBackdropSvg = () => (
  <svg width="100%" height="100%" viewBox="0 0 520 260" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="520" height="260" fill="#DBEAFE" />
    <circle cx="465" cy="38" r="22" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M62 46 C62 36, 78 32, 86 40 C94 30, 114 34, 114 46 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <rect x="26" y="76" width="56" height="90" fill="#93C5FD" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="94" y="56" width="64" height="110" fill="#A5B4FC" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="170" y="88" width="52" height="78" fill="#FDE68A" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="332" y="70" width="62" height="96" fill="#A7F3D0" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="0" y="156" width="520" height="26" fill="#86EFAC" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="0" y="182" width="520" height="78" fill="#64748B" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <line x1="16" y1="221" x2="504" y2="221" stroke={CPJ.sunny} strokeWidth={5} strokeDasharray="24 18" strokeLinecap="round" />
  </svg>
);

const BumpBurstBadge = ({ label = 'BRUK!', size = 86 }: { label?: string; size?: number }) => (
  <div
    style={{
      width: size,
      height: size,
      position: 'relative',
      ...centerCol,
      animation: 'cpj27-bump-burst 0.55s ease-in-out infinite alternate',
    }}
  >
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: 'absolute', inset: 0 }}>
      <path
        d="M50 4 L60 26 L84 14 L74 38 L96 48 L74 60 L86 84 L62 74 L50 96 L38 74 L14 84 L26 60 L4 48 L26 38 L16 14 L40 26 Z"
        fill={CPJ.sunny}
        stroke={CPJ.charcoal}
        strokeWidth={4}
        strokeLinejoin="round"
      />
    </svg>
    <span
      style={{
        position: 'relative',
        zIndex: 2,
        fontFamily: 'var(--osd-font-display)',
        fontSize: Math.round(size * 0.24),
        fontWeight: 700,
        color: CPJ.coral,
      }}
    >
      {label}
    </span>
  </div>
);

const TicCatSvg = ({ size = 135, waving = false }: { size?: number; waving?: boolean }) => (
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

type BumpBlockKind =
  | 'start-flag'
  | 'start-bump'
  | 'start-tap'
  | 'move-right'
  | 'move-left'
  | 'sound-bruk'
  | 'repeat-forever';

const ScratchJrBlock = ({
  kind,
  num = 1,
  scale = 1,
  activeGlow = false,
}: {
  kind: BumpBlockKind;
  num?: number;
  scale?: number;
  activeGlow?: boolean;
}) => {
  const isTrigger = kind === 'start-flag' || kind === 'start-bump' || kind === 'start-tap';
  const isEndCap = kind === 'repeat-forever';
  const fill = isTrigger
    ? CPJ.sunny
    : kind === 'move-right' || kind === 'move-left'
      ? CPJ.sky
      : kind === 'sound-bruk'
        ? CPJ.teal
        : CPJ.coral;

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

        {kind === 'start-bump' && (
          <>
            <circle cx="48" cy="43" r="10" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} />
            <path d="M31 82 C31 61, 65 61, 65 82 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
            <circle cx="86" cy="43" r="10" fill="#EFF6FF" stroke={CPJ.charcoal} strokeWidth={2.8} />
            <path d="M69 82 C69 61, 103 61, 103 82 Z" fill="#EFF6FF" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
            <polygon points="67,54 73,63 61,63" fill={CPJ.coral} />
          </>
        )}

        {kind === 'start-tap' && (
          <>
            <circle cx="56" cy="44" r="10.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
            <path d="M38 80 C38 60, 74 60, 74 80 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinejoin="round" />
            <path d="M72 58 L92 73 L85 77 L95 90 L87 94 L77 81 L71 86 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinejoin="round" />
          </>
        )}

        {kind === 'move-right' && (
          <path d="M36 52 H72 V37 L102 60 L72 83 V68 H36 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
        )}

        {kind === 'move-left' && (
          <path d="M102 52 H66 V37 L36 60 L66 83 V68 H102 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
        )}

        {kind === 'sound-bruk' && (
          <>
            <path d="M32 52 H46 L66 35 V83 L46 66 H32 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
            <path d="M74 46 Q83 59 74 72" fill="none" stroke={CPJ.sunny} strokeWidth={4.5} strokeLinecap="round" />
            <path d="M84 37 Q98 59 84 81" fill="none" stroke={CPJ.white} strokeWidth={4} strokeLinecap="round" />
          </>
        )}

        {kind === 'repeat-forever' && (
          <>
            <path d="M44 55 A24 24 0 0 1 92 43 M92 33 V48 H77" fill="none" stroke={CPJ.white} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M96 65 A24 24 0 0 1 48 77 M48 87 V72 H63" fill="none" stroke="#FEF9C3" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
      </svg>

      {(kind === 'move-right' || kind === 'move-left') && (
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

const AuthenticScratchJrBumpUI = ({
  carPhase,
  onTriggerRun,
  onReset,
  highlightAdd = false,
  width = 880,
  height = 540,
}: {
  carPhase: 'idle' | 'driving' | 'bumped' | 'bounced';
  onTriggerRun?: () => void;
  onReset?: () => void;
  highlightAdd?: boolean;
  width?: number | string;
  height?: number | string;
}) => {
  const carLeft =
    carPhase === 'idle'
      ? '12%'
      : carPhase === 'driving' || carPhase === 'bumped'
        ? '49%'
        : '26%';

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
          {onReset ? (
            <button
              type="button"
              onClick={onReset}
              className="cpj-card-btn"
              title="Reset Mobil"
              style={{ width: 38, height: 34, borderRadius: 10, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol, padding: 0 }}
            >
              <SjrToolbarIcon kind="reset" size={20} />
            </button>
          ) : (
            <div style={{ width: 38, height: 34, borderRadius: 10, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
              <SjrToolbarIcon kind="reset" size={20} />
            </div>
          )}
          {onTriggerRun ? (
            <button
              type="button"
              onClick={onTriggerRun}
              className="cpj-card-btn"
              title="Bendera Hijau"
              style={{ width: 44, height: 34, borderRadius: 10, background: '#ECFDF5', border: `2.5px solid ${CPJ.teal}`, ...centerCol, padding: 0 }}
            >
              <SjrToolbarIcon kind="flag" size={22} />
            </button>
          ) : (
            <div style={{ width: 44, height: 34, borderRadius: 10, background: '#ECFDF5', border: `2.5px solid ${CPJ.teal}`, ...centerCol }}>
              <SjrToolbarIcon kind="flag" size={22} />
            </div>
          )}
        </div>

        <div style={{ padding: '4px 12px', borderRadius: 10, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 13, fontWeight: 700 }}>
          {carPhase === 'bumped' ? 'BRUK!' : carPhase === 'bounced' ? 'Memantul!' : 'Siap Jalan'}
        </div>
      </div>

      {/* Middle 3-Column Row */}
      <div style={{ flex: 1, display: 'flex', gap: 10, minHeight: 0 }}>
        <div style={{ width: 92, borderRadius: 16, background: '#F1F5F9', border: `2.5px solid ${CPJ.charcoal}`, padding: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <div style={{ width: '100%', height: 52, borderRadius: 12, background: CPJ.white, border: `3px solid ${CPJ.sunny}`, ...centerCol, position: 'relative' }}>
            <RedCarSvg width={62} />
            <div style={{ position: 'absolute', right: -4, top: -4, width: 18, height: 18, borderRadius: 99, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
              <SjrToolbarIcon kind="paintbrush" size={10} />
            </div>
          </div>
          <div style={{ width: '100%', height: 52, borderRadius: 12, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
            <BrickWallSvg width={34} height={40} />
          </div>
          <div
            style={{
              marginTop: 'auto',
              padding: 4,
              borderRadius: 99,
              background: highlightAdd ? CPJ.sunny : 'transparent',
              border: highlightAdd ? `2.5px solid ${CPJ.charcoal}` : 'none',
            }}
          >
            <SjrToolbarIcon kind="plus" size={24} />
          </div>
        </div>

        <div style={{ flex: 1, borderRadius: 18, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
          <CityRoadBackdropSvg />
          <div
            style={{
              position: 'absolute',
              left: carLeft,
              bottom: '10%',
              transition: 'left 480ms cubic-bezier(0.22, 1, 0.36, 1)',
              zIndex: 3,
            }}
          >
            <RedCarSvg width={120} />
          </div>
          {carPhase === 'bumped' && (
            <div style={{ position: 'absolute', left: '66%', bottom: '20%', zIndex: 4 }}>
              <BumpBurstBadge label="BRUK!" size={76} />
            </div>
          )}
          <div style={{ position: 'absolute', right: '8%', bottom: '9%', zIndex: 2 }}>
            <BrickWallSvg width={68} height={90} />
          </div>
        </div>

        <div style={{ width: 88, borderRadius: 16, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, padding: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <div style={{ width: '100%', height: 56, borderRadius: 12, border: `2.5px solid ${CPJ.sunny}`, overflow: 'hidden', position: 'relative' }}>
            <CityRoadBackdropSvg />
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
            Maju Terus + Memantul saat Nabrak!
          </span>
        </div>

        <div style={{ flex: 1, padding: '4px 12px', ...row, justifyContent: 'space-around', alignItems: 'flex-start', overflow: 'hidden' }}>
          <div style={{ ...row, alignItems: 'flex-start' }}>
            <ScratchJrBlock kind="start-flag" scale={0.62} activeGlow={carPhase === 'driving'} />
            <div style={{ marginLeft: -10 }}>
              <ScratchJrBlock kind="move-right" num={1} scale={0.62} activeGlow={carPhase === 'driving'} />
            </div>
            <div style={{ marginLeft: -10 }}>
              <ScratchJrBlock kind="repeat-forever" scale={0.62} activeGlow={carPhase === 'driving'} />
            </div>
          </div>

          <div style={{ width: 2.5, height: '80%', background: '#CBD5E1' }} />

          <div style={{ ...row, alignItems: 'flex-start' }}>
            <ScratchJrBlock kind="start-bump" scale={0.62} activeGlow={carPhase === 'bumped'} />
            <div style={{ marginLeft: -10 }}>
              <ScratchJrBlock kind="move-left" num={3} scale={0.62} activeGlow={carPhase === 'bounced'} />
            </div>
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
  const [phase, setPhase] = useState<'idle' | 'driving' | 'bumped' | 'bounced'>('idle');

  useEffect(() => {
    if (!live) {
      setPhase('idle');
      return;
    }
    const t1 = setTimeout(() => setPhase('driving'), 350);
    const t2 = setTimeout(() => setPhase('bumped'), 900);
    const t3 = setTimeout(() => setPhase('bounced'), 1450);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [live]);

  const handleReplay = () => {
    setPhase('driving');
    setTimeout(() => {
      playBumpSound();
      setPhase('bumped');
    }, 450);
    setTimeout(() => setPhase('bounced'), 950);
  };

  return (
    <CoverSlide
      title={
        <>
          <Highlight>Bruk!</Highlight> Mobil Memantul
          <br />
          <Highlight color="#FDE68A">Nabrak Tembok!</Highlight>
        </>
      }
      subtitle="Mengenal Pemicu Tabrakan (Start on Bump)"
      previews={[
        { label: 'Start on Bump', visual: <ScratchJrBlock kind="start-bump" scale={0.72} />, borderColor: CPJ.sunny },
        { label: 'Mobil Merah', visual: <RedCarSvg width={98} />, borderColor: CPJ.coral },
        { label: 'Tembok', visual: <BrickWallSvg width={52} height={68} />, borderColor: CPJ.sky },
      ]}
      heroVisual={
        <AuthenticScratchJrBumpUI
          carPhase={phase}
          onTriggerRun={handleReplay}
          onReset={() => setPhase('idle')}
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
            <ScratchJrBlock kind="start-bump" scale={1.35} />
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>
            Kenali Blok Tabrakan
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
          <div style={{ width: 265, height: 205, borderRadius: 28, background: CPJ.white, border: `3px solid ${CPJ.teal}`, ...row, justifyContent: 'center', gap: 12 }}>
            <RedCarSvg width={120} />
            <BrickWallSvg width={56} height={74} />
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>
            Mobil Memantul Saat Nabrak!
          </div>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Kenali blok <InlineHighlight>Start on Bump</InlineHighlight>
      </>,
      <>
        Mobil <InlineHighlight color={CPJ.tealLight}>memantul mundur</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Kenalan Sama Blok Kuning Tabrakan!
// ============================================================================
const Slide03BlokTabrakan: Page = () => (
  <StandardSlide
    theme="sunnySky"
    title={
      <>
        Ini Namanya Blok <Highlight>Tabrakan!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-around' }}>
        <div
          style={{
            width: 560,
            height: 410,
            borderRadius: 34,
            background: '#FFFDF5',
            border: `3.5px solid ${CPJ.sunny}`,
            ...centerCol,
            position: 'relative',
          }}
        >
          <ScratchJrBlock kind="start-bump" scale={2.45} activeGlow />
          <span
            style={{
              position: 'absolute',
              right: 22,
              top: 20,
              padding: '7px 18px',
              borderRadius: 99,
              background: CPJ.coral,
              color: CPJ.white,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            Titik Sentuh!
          </span>
        </div>

        <div
          style={{
            padding: '16px 32px',
            borderRadius: 22,
            background: '#EFF6FF',
            border: `3px solid ${CPJ.sky}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 28,
            fontWeight: 700,
            color: '#1D4ED8',
          }}
        >
          Aktif otomatis saat 2 karakter saling menyentuh!
        </div>
      </div>
    }
    descTitle="Blok Kuning Baru:"
    bullets={[
      <>
        Namanya <InlineHighlight>Start on Bump</InlineHighlight>
      </>,
      <>
        Jalan saat <InlineHighlight color={CPJ.pinkLight}>bersentuhan</InlineHighlight>
      </>,
      <>Seperti mobil senggol!</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 04 — Siapkan Mobil & Karakter Tembok!
// ============================================================================
const Slide04SiapkanPanggung: Page = () => (
  <StandardSlide
    theme="mintSky"
    title={
      <>
        Siapkan <Highlight color={CPJ.tealLight}>Mobil &amp; Tembok!</Highlight>
      </>
    }
    visual={<AuthenticScratchJrBumpUI carPhase="idle" highlightAdd width="100%" height={680} />}
    descTitle="Siapkan Panggung:"
    bullets={[
      <>
        Karakter 1: <InlineHighlight color={CPJ.pinkLight}>Mobil</InlineHighlight> di kiri
      </>,
      <>
        Karakter 2: <InlineHighlight>Tembok</InlineHighlight> lewat +
      </>,
      <>Taruh sejajar di jalan!</>,
    ]}
    mascot="laptop"
  />
);

// ============================================================================
// SLIDE 05 — 2 Kode dalam 1 Mobil!
// ============================================================================
const Slide05DuaKodeMobil: Page = () => (
  <StandardSlide
    theme="lavenderPeach"
    title={
      <>
        <Highlight color={CPJ.lavenderLight}>2 Kode</Highlight> dalam 1 Mobil!
      </>
    }
    visual={
      <div style={{ display: 'flex', gap: 28, width: '100%', height: '100%', alignItems: 'center' }}>
        <div
          style={{
            flex: 1,
            height: 620,
            borderRadius: 28,
            background: '#EFF6FF',
            border: `3.5px solid ${CPJ.sky}`,
            padding: '28px 22px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 22px', borderRadius: 99, background: CPJ.sky, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
            KODE MELAJU
          </span>
          <div style={{ ...row, alignItems: 'flex-start', justifyContent: 'center' }}>
            <ScratchJrBlock kind="start-flag" scale={1.0} />
            <div style={{ marginLeft: -12 }}>
              <ScratchJrBlock kind="move-right" num={1} scale={1.0} />
            </div>
            <div style={{ marginLeft: -12 }}>
              <ScratchJrBlock kind="repeat-forever" scale={1.0} />
            </div>
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
            Mobil melaju terus ke kanan
          </div>
        </div>

        <div
          style={{
            flex: 1,
            height: 620,
            borderRadius: 28,
            background: '#FEF9C3',
            border: `3.5px solid ${CPJ.sunny}`,
            padding: '28px 22px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 22px', borderRadius: 99, background: CPJ.sunny, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
            KODE MEMANTUL
          </span>
          <div style={{ ...row, alignItems: 'flex-start', justifyContent: 'center' }}>
            <ScratchJrBlock kind="start-bump" scale={1.12} activeGlow />
            <div style={{ marginLeft: -14 }}>
              <ScratchJrBlock kind="move-left" num={3} scale={1.12} />
            </div>
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
            Nabrak tembok langsung memantul!
          </div>
        </div>
      </div>
    }
    descTitle="Kode Mobil:"
    bullets={[
      <>
        Kode 1: <InlineHighlight color={CPJ.skyLight}>melaju terus</InlineHighlight>
      </>,
      <>
        Kode 2: <InlineHighlight>memantul mundur</InlineHighlight>
      </>,
      <>Keduanya di karakter Mobil!</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 06 — Ayo Tebak: Blok Memantul Saat Nabrak!
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Blok Mana Biar Mobil <Highlight color={CPJ.pinkLight}>Memantul?</Highlight>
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
            <div style={{ ...row, gap: 10 }}>
              <RedCarSvg width={96} />
              <BumpBurstBadge label="BRUK!" size={64} />
              <BrickWallSvg width={46} height={60} />
            </div>
            <div style={{ ...row, alignItems: 'flex-start', gap: 8 }}>
              <div
                style={{
                  width: 96,
                  height: 80,
                  borderRadius: 18,
                  background: picked === 'A' ? '#ECFDF5' : '#FEF9C3',
                  border: `3px dashed ${picked === 'A' ? CPJ.teal : CPJ.charcoal}`,
                  ...centerCol,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 36,
                  fontWeight: 700,
                }}
              >
                {picked === 'A' ? <ScratchJrBlock kind="start-bump" scale={0.68} /> : '?'}
              </div>
              <ScratchJrBlock kind="move-left" num={3} scale={0.72} />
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
              <ScratchJrBlock kind="start-bump" scale={1.4} />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Blok Tabrakan
              </div>
              {picked === 'A' && (
                <div style={{ ...row, gap: 10, padding: '8px 18px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontSize: 20, fontWeight: 800 }}>
                  <CheckBadgeSvg size={26} />
                  <span>Benar! Aktif saat nabrak!</span>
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
                animation: picked === 'B' ? 'cpj27-shake 0.35s ease' : undefined,
              }}
            >
              <span style={{ padding: '6px 20px', borderRadius: 99, background: '#FFE4E6', border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
                PILIHAN B
              </span>
              <ScratchJrBlock kind="start-tap" scale={1.4} />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Sentuh Karakter
              </div>
              {picked === 'B' && (
                <div style={{ ...row, gap: 10, padding: '8px 18px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontSize: 20, fontWeight: 800 }}>
                  <CrossBadgeSvg size={26} />
                  <span>Itu menunggu klik jari!</span>
                </div>
              )}
            </button>
          </div>
        </div>
      }
      descTitle="Ayo Tebak:"
      bullets={[
        <>
          Mobil menabrak <InlineHighlight color={CPJ.pinkLight}>tembok</InlineHighlight>
        </>,
        <>
          Pilih blok <InlineHighlight color={CPJ.tealLight}>bersentuhan</InlineHighlight>
        </>,
      ]}
      mascot="thinking"
    />
  );
};

// ============================================================================
// SLIDE 07 — Tambah Suara Saat Tabrakan!
// ============================================================================
const Slide07EfekSuara: Page = () => {
  const [bumpDemo, setBumpDemo] = useState(false);

  const handleTestBump = () => {
    playBumpSound();
    setBumpDemo(true);
    setTimeout(() => setBumpDemo(false), 1100);
  };

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Tambah <Highlight color={CPJ.tealLight}>Suara</Highlight> Saat Tabrakan!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
          <div style={{ display: 'flex', gap: 18 }}>
            {[
              { num: '1', text: 'Blok Tabrakan', bg: '#FEF9C3', border: CPJ.sunny },
              { num: '2', text: 'Suara "Bruk!"', bg: '#ECFDF5', border: CPJ.teal },
              { num: '3', text: 'Mundur 3', bg: '#EFF6FF', border: CPJ.sky },
            ].map((step) => (
              <div
                key={step.num}
                style={{
                  flex: 1,
                  padding: '14px 16px',
                  borderRadius: 20,
                  background: step.bg,
                  border: `3px solid ${step.border}`,
                  ...row,
                  gap: 12,
                }}
              >
                <span style={{ width: 40, height: 40, borderRadius: 12, background: step.border, color: step.num === '1' ? CPJ.charcoal : CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, ...centerCol, flexShrink: 0 }}>
                  {step.num}
                </span>
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700 }}>{step.text}</span>
              </div>
            ))}
          </div>

          <div style={{ flex: 1, borderRadius: 26, background: '#FFFDF5', border: `3px solid ${CPJ.charcoal}`, padding: '22px 26px', ...row, justifyContent: 'space-around', gap: 20 }}>
            <div style={{ ...row, alignItems: 'flex-start' }}>
              <ScratchJrBlock kind="start-bump" scale={1.25} activeGlow={bumpDemo} />
              <div style={{ marginLeft: -16 }}>
                <ScratchJrBlock kind="sound-bruk" scale={1.25} activeGlow={bumpDemo} />
              </div>
              <div style={{ marginLeft: -16 }}>
                <ScratchJrBlock kind="move-left" num={3} scale={1.25} activeGlow={bumpDemo} />
              </div>
            </div>

            <button
              type="button"
              onClick={handleTestBump}
              className="cpj-card-btn"
              style={{
                width: 270,
                height: 260,
                borderRadius: 28,
                background: '#FEF9C3',
                border: `3.5px solid ${CPJ.sunny}`,
                boxShadow: CPJ.softShadow,
                ...centerCol,
                gap: 14,
                position: 'relative',
              }}
            >
              <div style={{ ...row, alignItems: 'center', gap: 8 }}>
                <div style={{ transform: bumpDemo ? 'translateX(-18px)' : 'translateX(10px)', transition: 'transform 260ms ease' }}>
                  <RedCarSvg width={118} />
                </div>
                <BrickWallSvg width={56} height={74} />
              </div>
              {bumpDemo && (
                <div style={{ position: 'absolute', top: 14, right: 16 }}>
                  <BumpBurstBadge label="BRUK!" size={72} />
                </div>
              )}
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: CPJ.charcoal }}>
                Klik Bunyi &ldquo;BRUK!&rdquo;
              </span>
            </button>
          </div>
        </div>
      }
      descTitle="Efek Tabrakan:"
      bullets={[
        <>
          <InlineHighlight>Blok Tabrakan</InlineHighlight> di depan
        </>,
        <>
          Tambah suara <InlineHighlight color={CPJ.tealLight}>Bruk!</InlineHighlight>
        </>,
        <>
          <InlineHighlight color={CPJ.skyLight}>Mundur 3</InlineHighlight> langkah
        </>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Pemicu Tabrakan (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsTabrakan: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia Mobil <Highlight>Bisa Memantul!</Highlight>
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
              Tembok jadi <strong>Karakter (+)</strong>
            </div>
            <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.teal}`, fontSize: 24, fontWeight: 700 }}>
              Sejajarkan tinggi <strong>Mobil &amp; Tembok</strong>
            </div>
          </div>

          <div style={{ height: 210, borderRadius: 20, border: `3px solid ${CPJ.teal}`, position: 'relative', overflow: 'hidden' }}>
            <CityRoadBackdropSvg />
            <div style={{ position: 'absolute', inset: 0, ...row, justifyContent: 'space-around', alignItems: 'flex-end', paddingBottom: 14 }}>
              <RedCarSvg width={125} />
              <BumpBurstBadge label="BRUK!" size={64} />
              <BrickWallSvg width={62} height={82} />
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
              Gambar tembok di <strong>latar</strong> saja
            </div>
            <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.coral}`, fontSize: 24, fontWeight: 700 }}>
              Tembok terlalu tinggi tidak <strong>tersentuh</strong>
            </div>
          </div>

          <div style={{ height: 210, borderRadius: 20, background: CPJ.white, border: `3px solid ${CPJ.coral}`, ...row, justifyContent: 'space-around', padding: '0 20px' }}>
            <div style={{ ...row, alignItems: 'flex-end' }}>
              <RedCarSvg width={125} />
              <div style={{ marginLeft: -35 }}>
                <BrickWallSvg width={62} height={82} ghost />
              </div>
            </div>
            <CrossBadgeSvg size={50} />
          </div>
        </div>
      </div>
    }
    descTitle="Tips Tabrakan:"
    bullets={[
      <>
        Tembok jadi <InlineHighlight color={CPJ.tealLight}>Karakter (+)</InlineHighlight>
      </>,
      <>
        Tinggi <InlineHighlight>harus sejajar</InlineHighlight>
      </>,
      <>Bukan gambar latar!</>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Mobil Bumper Car!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [phase, setPhase] = useState<'idle' | 'driving' | 'bumped' | 'bounced'>('idle');

  const handleRunBumperCar = () => {
    setPhase('driving');
    setTimeout(() => {
      playBumpSound();
      setPhase('bumped');
    }, 450);
    setTimeout(() => {
      setPhase('bounced');
    }, 950);
  };

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Misi <Highlight>Mobil Memantul!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <AuthenticScratchJrBumpUI
            carPhase={phase}
            onTriggerRun={handleRunBumperCar}
            onReset={() => setPhase('idle')}
            width="100%"
            height={595}
          />
          <button
            type="button"
            onClick={handleRunBumperCar}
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
            <span>Klik Bendera Hijau!</span>
          </button>
        </div>
      }
      descTitle="Ayo Praktik:"
      bullets={[
        <>
          Tambah <InlineHighlight color={CPJ.pinkLight}>Mobil &amp; Tembok</InlineHighlight>
        </>,
        <>
          Pasang <InlineHighlight>2 kode sejajar</InlineHighlight>
        </>,
        <>Klik Bendera Hijau!</>,
      ]}
      mascot="laptop"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 27
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight>Master Tabrakan!</Highlight>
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
                <path d="M84 152 L66 222 L98 202 L114 224 L118 160 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <path d="M156 152 L174 222 L142 202 L126 224 L122 160 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <circle cx="120" cy="108" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
                <circle cx="120" cy="108" r="68" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={3.5} />
                <polygon points="88,68 94,80 107,82 97,91 100,104 88,98 76,104 79,91 69,82 82,80" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.5} />
                <polygon points="152,68 158,80 171,82 161,91 164,104 152,98 140,104 143,91 133,82 146,80" fill="#EFF6FF" stroke={CPJ.charcoal} strokeWidth={2.5} />
                <rect x="74" y="108" width="92" height="28" rx="12" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.8} />
                <path d="M90 108 L100 90 H138 L148 108 Z" fill="#EFF6FF" stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
                <circle cx="94" cy="138" r="10" fill="#334155" stroke={CPJ.charcoal} strokeWidth={3} />
                <circle cx="146" cy="138" r="10" fill="#334155" stroke={CPJ.charcoal} strokeWidth={3} />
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
            Lencana Jagoan Start on Bump
          </div>

          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Jago membuat interaksi <Highlight color="#D1FAE5">Tabrakan Karakter!</Highlight>
          </div>
        </div>
      }
      descTitle="Misi Selesai:"
      bullets={[
        <>
          Paham <InlineHighlight>Start on Bump</InlineHighlight>
        </>,
        <>
          Mobil memantul <InlineHighlight color={CPJ.tealLight}>otomatis</InlineHighlight>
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
  `Selamat datang di Pertemuan 27 — Bruk! Mobil Memantul Saat Nabrak Tembok! 🚗🧱
Hari ini anak-anak mengenal pemicu tabrakan Start on Bump seperti permainan mobil senggol!`,

  `Dua misi seru hari ini:
1. Mengenal blok kuning Tabrakan (Start on Bump).
2. Membuat Mobil melaju lalu memantul mundur otomatis saat menyentuh Tembok!`,

  `Kenalan sama Blok Kuning Tabrakan (Start on Bump)!
Blok bergambar dua karakter bersentuhan ini membuat kode langsung aktif saat dua karakter di panggung saling bertabrakan!`,

  `Persiapan Panggung ScratchJr:
Pilih latar jalan raya kota, lalu siapkan Karakter 1 (Mobil) dan tambah Karakter 2 (Tembok Bata) lewat tombol +. Pastikan sejajar di atas jalan!`,

  `Rahasia Mobil — 2 Kode dalam 1 Mobil:
Kode Melaju: Bendera Hijau -> Maju 1 -> Repeat Forever.
Kode Memantul: Blok Tabrakan (Start on Bump) -> Mundur 3! Keduanya dipasang sejajar di area kode Mobil.`,

  `Permainan Cepat! Ayo tebak bersama:
Blok mana biar Mobil memantul saat nabrak Tembok — Pilihan A (Blok Tabrakan) atau Pilihan B (Sentuh Karakter)?`,

  `Tambah Jurus Efek Seru!
Sambungkan Blok Tabrakan -> Suara "Bruk!" (atau Pop) -> Mundur 3! Klik demo mobil di slide untuk mendengar bunyi "BRUK!"`,

  `Tips Jagoan Pemicu Tabrakan:
BOLEH: Buat tembok sebagai Karakter (+), dan sejajarkan tingginya dengan Mobil.
JANGAN: Menggambar tembok hanya di Latar Belakang, atau menaruh tembok terlalu tinggi sehingga tidak tersentuh Mobil.`,

  `Misi Praktik Mobil Bumper Car!
1. Tambah Mobil & Tembok di jalan raya.
2. Pasang Kode Maju Terus & Kode Tabrakan sejajar.
3. Klik Bendera Hijau di layar atau di ScratchJr untuk melihat mobil memantul bolak-balik!`,

  `Hore! Kamu Master Pemicu Tabrakan! 🎉
Selamat meraih Lencana Jagoan Start on Bump di Pertemuan 27!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 27 — Bruk! Mobil Memantul Saat Nabrak Tembok!',
  createdAt: '2026-11-16T14:27:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03BlokTabrakan,
  Slide04SiapkanPanggung,
  Slide05DuaKodeMobil,
  Slide06AyoTebak,
  Slide07EfekSuara,
  Slide08TipsTabrakan,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
