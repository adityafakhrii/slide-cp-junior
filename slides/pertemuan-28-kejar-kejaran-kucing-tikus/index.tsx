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

const SLIDE_ID = 'pertemuan-28-kejar-kejaran-kucing-tikus';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj28-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-3deg); }
  75% { transform: translateX(7px) rotate(3deg); }
}
@keyframes cpj28-pop-burst {
  0% { transform: scale(0.7) rotate(-8deg); opacity: 0.8; }
  60% { transform: scale(1.14) rotate(4deg); opacity: 1; }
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

/** Playful cartoon "POP!" chime when Kucing Tic catches Tikus */
function playPopChime() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(920, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.24, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.13);
    setTimeout(() => {
      void ctx.close();
    }, 260);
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
// Crisp Inline ScratchJr & Character SVGs
// ============================================================================
const SjrToolbarIcon = ({
  kind,
  size = 20,
}: {
  kind: 'house' | 'fullscreen' | 'grid' | 'landscape' | 'abc' | 'reset' | 'flag' | 'plus';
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
    {kind === 'plus' && (
      <>
        <circle cx="14" cy="14" r="10.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.2} />
        <path d="M14 9 V19 M9 14 H19" stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinecap="round" />
      </>
    )}
  </svg>
);

const ArrowDownSvg = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <path d="M15 6 H25 V22 H33 L20 35 L7 22 H15 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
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

const LittleMouseSvg = ({ size = 92, hidden = false }: { size?: number; hidden?: boolean }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 110 110"
    fill="none"
    style={{ opacity: hidden ? 0.25 : 1, transition: 'opacity 250ms ease' }}
  >
    <ellipse cx="56" cy="94" rx="30" ry="6" fill="rgba(30,30,44,0.14)" />
    <path d="M18 76 C6 68, 10 50, 24 54" fill="none" stroke="#F472B6" strokeWidth={4.5} strokeLinecap="round" />
    <circle cx="48" cy="36" r="14" fill="#CBD5E1" stroke={CPJ.charcoal} strokeWidth={3.8} />
    <circle cx="48" cy="36" r="7.5" fill="#F9A8D4" />
    <circle cx="72" cy="38" r="13" fill="#CBD5E1" stroke={CPJ.charcoal} strokeWidth={3.8} />
    <circle cx="72" cy="38" r="7" fill="#F9A8D4" />
    <path
      d="M22 76 C22 50, 48 44, 72 52 C88 57, 94 68, 92 77 C90 84, 72 86, 48 86 C30 86, 22 83, 22 76 Z"
      fill="#E2E8F0"
      stroke={CPJ.charcoal}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <circle cx="72" cy="63" r="4.2" fill={CPJ.charcoal} />
    <circle cx="73.2" cy="61.6" r="1.4" fill={CPJ.white} />
    <circle cx="92" cy="72" r="5" fill="#F43F5E" stroke={CPJ.charcoal} strokeWidth={2.5} />
    <line x1="78" y1="73" x2="96" y2="69" stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinecap="round" />
    <line x1="78" y1="77" x2="95" y2="80" stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinecap="round" />
  </svg>
);

const CozyRoomBackdropSvg = () => (
  <svg width="100%" height="100%" viewBox="0 0 520 260" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="520" height="172" fill="#FEF3C7" />
    <rect x="200" y="24" width="120" height="84" rx="10" fill="#DBEAFE" stroke={CPJ.charcoal} strokeWidth={3} />
    <line x1="260" y1="24" x2="260" y2="108" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <line x1="200" y1="66" x2="320" y2="66" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="24" y="102" width="134" height="72" rx="16" fill="#93C5FD" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <rect x="38" y="132" width="106" height="42" rx="10" fill="#60A5FA" stroke={CPJ.charcoal} strokeWidth={2.4} />
    <rect x="372" y="64" width="118" height="108" rx="8" fill="#FDBA74" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <line x1="372" y1="114" x2="490" y2="114" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="0" y="172" width="520" height="88" fill="#FDE68A" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <ellipse cx="260" cy="216" rx="176" ry="26" fill="#FCA5A5" fillOpacity={0.55} stroke={CPJ.charcoal} strokeWidth={2.4} />
  </svg>
);

const PopBurstBadge = ({ size = 84 }: { size?: number }) => (
  <div
    style={{
      width: size,
      height: size,
      position: 'relative',
      ...centerCol,
      animation: 'cpj28-pop-burst 0.55s ease-in-out infinite alternate',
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
        fontSize: Math.round(size * 0.27),
        fontWeight: 700,
        color: CPJ.coral,
      }}
    >
      POP!
    </span>
  </div>
);

type ChaseBlockKind =
  | 'start-flag'
  | 'start-bump'
  | 'move-right'
  | 'turn-right'
  | 'speed-fast'
  | 'speed-slow'
  | 'sound-pop'
  | 'hide';

const ScratchJrBlock = ({
  kind,
  num = 1,
  scale = 1,
  activeGlow = false,
}: {
  kind: ChaseBlockKind;
  num?: number;
  scale?: number;
  activeGlow?: boolean;
}) => {
  const isTrigger = kind === 'start-flag' || kind === 'start-bump';
  const fill = isTrigger
    ? CPJ.sunny
    : kind === 'move-right' || kind === 'turn-right'
      ? CPJ.sky
      : kind === 'sound-pop'
        ? CPJ.teal
        : kind === 'hide'
          ? CPJ.lavender
          : CPJ.orange;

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

        {kind === 'start-bump' && (
          <>
            <circle cx="48" cy="43" r="10" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} />
            <path d="M31 82 C31 61, 65 61, 65 82 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
            <circle cx="86" cy="43" r="10" fill="#EFF6FF" stroke={CPJ.charcoal} strokeWidth={2.8} />
            <path d="M69 82 C69 61, 103 61, 103 82 Z" fill="#EFF6FF" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
            <polygon points="67,54 73,63 61,63" fill={CPJ.coral} />
          </>
        )}

        {kind === 'move-right' && (
          <path d="M36 52 H72 V37 L102 60 L72 83 V68 H36 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
        )}

        {kind === 'turn-right' && (
          <path d="M46 65 A24 24 0 1 1 88 73 M88 86 V70 H72" fill="none" stroke={CPJ.white} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        )}

        {kind === 'speed-fast' && (
          <>
            <path d="M42 40 L94 40 M50 56 L100 56 M40 72 L88 72" stroke={CPJ.white} strokeWidth={5} strokeLinecap="round" />
            <circle cx="88" cy="56" r="13" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.8} />
          </>
        )}

        {kind === 'speed-slow' && (
          <>
            <ellipse cx="68" cy="64" rx="22" ry="14" fill="#ECFDF5" stroke={CPJ.charcoal} strokeWidth={3} />
            <circle cx="94" cy="58" r="8" fill="#ECFDF5" stroke={CPJ.charcoal} strokeWidth={3} />
            <line x1="56" y1="78" x2="56" y2="85" stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinecap="round" />
            <line x1="80" y1="78" x2="80" y2="85" stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinecap="round" />
          </>
        )}

        {kind === 'sound-pop' && (
          <>
            <path d="M32 52 H46 L66 35 V83 L46 66 H32 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
            <path d="M74 46 Q83 59 74 72" fill="none" stroke={CPJ.sunny} strokeWidth={4.5} strokeLinecap="round" />
            <path d="M84 37 Q98 59 84 81" fill="none" stroke={CPJ.white} strokeWidth={4} strokeLinecap="round" />
          </>
        )}

        {kind === 'hide' && (
          <>
            <circle cx="69" cy="43" r="11" fill="rgba(255,255,255,0.22)" stroke={CPJ.white} strokeWidth={4} strokeDasharray="6 4.5" />
            <path d="M47 84 C47 61, 91 61, 91 84 Z" fill="rgba(255,255,255,0.22)" stroke={CPJ.white} strokeWidth={4} strokeDasharray="7 5" strokeLinejoin="round" />
          </>
        )}
      </svg>

      {kind === 'move-right' && (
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

const AuthenticScratchJrChaseUI = ({
  chasePhase,
  selectedChar = 'mouse',
  onSelectChar,
  onRunChase,
  onReset,
  width = 880,
  height = 540,
}: {
  chasePhase: 'ready' | 'chasing' | 'caught';
  selectedChar?: 'cat' | 'mouse';
  onSelectChar?: (c: 'cat' | 'mouse') => void;
  onRunChase?: () => void;
  onReset?: () => void;
  width?: number | string;
  height?: number | string;
}) => {
  const catLeft = chasePhase === 'ready' ? '8%' : chasePhase === 'chasing' ? '38%' : '56%';
  const mouseLeft = chasePhase === 'ready' ? '48%' : chasePhase === 'chasing' ? '64%' : '69%';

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
              title="Reset Game"
              style={{ width: 38, height: 34, borderRadius: 10, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol, padding: 0 }}
            >
              <SjrToolbarIcon kind="reset" size={20} />
            </button>
          ) : (
            <div style={{ width: 38, height: 34, borderRadius: 10, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
              <SjrToolbarIcon kind="reset" size={20} />
            </div>
          )}
          {onRunChase ? (
            <button
              type="button"
              onClick={onRunChase}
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
          {chasePhase === 'caught' ? 'POP! Tertangkap!' : chasePhase === 'chasing' ? 'Mengejar!' : 'Siap Kejar'}
        </div>
      </div>

      {/* Middle 3-Column Row */}
      <div style={{ flex: 1, display: 'flex', gap: 10, minHeight: 0 }}>
        <div style={{ width: 92, borderRadius: 16, background: '#F1F5F9', border: `2.5px solid ${CPJ.charcoal}`, padding: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          {onSelectChar ? (
            <>
              <button
                type="button"
                onClick={() => onSelectChar('cat')}
                className="cpj-card-btn"
                style={{
                  width: '100%',
                  height: 52,
                  borderRadius: 12,
                  background: CPJ.white,
                  border: `${selectedChar === 'cat' ? 3 : 2}px solid ${selectedChar === 'cat' ? CPJ.sunny : CPJ.charcoal}`,
                  ...centerCol,
                  padding: 0,
                }}
              >
                <TicCatSvg size={42} />
              </button>
              <button
                type="button"
                onClick={() => onSelectChar('mouse')}
                className="cpj-card-btn"
                style={{
                  width: '100%',
                  height: 52,
                  borderRadius: 12,
                  background: CPJ.white,
                  border: `${selectedChar === 'mouse' ? 3 : 2}px solid ${selectedChar === 'mouse' ? CPJ.sunny : CPJ.charcoal}`,
                  ...centerCol,
                  padding: 0,
                }}
              >
                <LittleMouseSvg size={40} />
              </button>
            </>
          ) : (
            <>
              <div style={{ width: '100%', height: 52, borderRadius: 12, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
                <TicCatSvg size={42} />
              </div>
              <div style={{ width: '100%', height: 52, borderRadius: 12, background: CPJ.white, border: `3px solid ${CPJ.sunny}`, ...centerCol }}>
                <LittleMouseSvg size={40} />
              </div>
            </>
          )}
          <div style={{ marginTop: 'auto', opacity: 0.85 }}>
            <SjrToolbarIcon kind="plus" size={24} />
          </div>
        </div>

        <div style={{ flex: 1, borderRadius: 18, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
          <CozyRoomBackdropSvg />
          <div
            style={{
              position: 'absolute',
              left: catLeft,
              bottom: '8%',
              transition: 'left 450ms cubic-bezier(0.22, 1, 0.36, 1)',
              zIndex: 3,
            }}
          >
            <TicCatSvg size={108} waving={chasePhase === 'caught'} />
          </div>
          {chasePhase !== 'caught' && (
            <div
              style={{
                position: 'absolute',
                left: mouseLeft,
                bottom: '9%',
                transition: 'left 550ms ease',
                zIndex: 2,
              }}
            >
              <LittleMouseSvg size={78} />
            </div>
          )}
          {chasePhase === 'caught' && (
            <div style={{ position: 'absolute', left: '68%', bottom: '18%', zIndex: 4 }}>
              <PopBurstBadge size={78} />
            </div>
          )}
        </div>

        <div style={{ width: 88, borderRadius: 16, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, padding: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <div style={{ width: '100%', height: 56, borderRadius: 12, border: `2.5px solid ${CPJ.sunny}`, overflow: 'hidden', position: 'relative' }}>
            <CozyRoomBackdropSvg />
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
            {selectedChar === 'cat' ? 'Kode Kucing (Cepat)' : 'Kode Tikus (Pelan + Tabrakan)'}
          </span>
        </div>

        <div style={{ flex: 1, padding: '4px 12px', ...row, justifyContent: 'space-around', alignItems: 'flex-start', overflow: 'hidden' }}>
          {selectedChar === 'cat' ? (
            <div style={{ ...row, alignItems: 'flex-start' }}>
              <ScratchJrBlock kind="start-flag" scale={0.62} />
              <div style={{ marginLeft: -10 }}>
                <ScratchJrBlock kind="speed-fast" scale={0.62} activeGlow={chasePhase === 'chasing'} />
              </div>
              <div style={{ marginLeft: -10 }}>
                <ScratchJrBlock kind="move-right" num={8} scale={0.62} activeGlow={chasePhase === 'chasing'} />
              </div>
            </div>
          ) : (
            <>
              <div style={{ ...row, alignItems: 'flex-start' }}>
                <ScratchJrBlock kind="start-flag" scale={0.58} />
                <div style={{ marginLeft: -10 }}>
                  <ScratchJrBlock kind="speed-slow" scale={0.58} />
                </div>
                <div style={{ marginLeft: -10 }}>
                  <ScratchJrBlock kind="move-right" num={3} scale={0.58} />
                </div>
              </div>
              <div style={{ width: 2, height: '80%', background: '#CBD5E1' }} />
              <div style={{ ...row, alignItems: 'flex-start' }}>
                <ScratchJrBlock kind="start-bump" scale={0.58} activeGlow={chasePhase === 'caught'} />
                <div style={{ marginLeft: -10 }}>
                  <ScratchJrBlock kind="sound-pop" scale={0.58} activeGlow={chasePhase === 'caught'} />
                </div>
                <div style={{ marginLeft: -10 }}>
                  <ScratchJrBlock kind="hide" scale={0.58} activeGlow={chasePhase === 'caught'} />
                </div>
              </div>
            </>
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
  const live = useIsActivePage();
  const [phase, setPhase] = useState<'ready' | 'chasing' | 'caught'>('ready');

  useEffect(() => {
    if (!live) {
      setPhase('ready');
      return;
    }
    const t1 = setTimeout(() => setPhase('chasing'), 380);
    const t2 = setTimeout(() => setPhase('caught'), 1050);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [live]);

  const handleRunChase = () => {
    setPhase('chasing');
    setTimeout(() => {
      playPopChime();
      setPhase('caught');
    }, 550);
  };

  return (
    <CoverSlide
      title={
        <>
          <Highlight>Kejar-Kejaran</Highlight>
          <br />
          Kucing &amp; Tikus!
        </>
      }
      subtitle="Reaksi Suara & Sembunyi Saat Tabrakan"
      previews={[
        { label: 'Kucing Cepat', visual: <TicCatSvg size={82} waving />, borderColor: CPJ.orange },
        { label: 'Tikus Pelan', visual: <LittleMouseSvg size={76} />, borderColor: CPJ.sky },
        { label: 'Pop & Hilang', visual: <ScratchJrBlock kind="hide" scale={0.72} />, borderColor: CPJ.lavender },
      ]}
      heroVisual={
        <AuthenticScratchJrChaseUI
          chasePhase={phase}
          selectedChar="mouse"
          onRunChase={handleRunChase}
          onReset={() => setPhase('ready')}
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
          <div style={{ width: 265, height: 205, borderRadius: 28, background: CPJ.white, border: `3px solid ${CPJ.sky}`, ...row, justifyContent: 'center', gap: 4 }}>
            <ScratchJrBlock kind="start-bump" scale={0.78} />
            <ScratchJrBlock kind="sound-pop" scale={0.78} />
            <ScratchJrBlock kind="hide" scale={0.78} />
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>
            Pahami Sebab &amp; Akibat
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
          <div style={{ width: 265, height: 205, borderRadius: 28, background: CPJ.white, border: `3px solid ${CPJ.teal}`, ...row, justifyContent: 'center', gap: 10 }}>
            <TicCatSvg size={115} />
            <LittleMouseSvg size={92} />
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>
            Game Kucing &amp; Tikus!
          </div>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Pahami <InlineHighlight color={CPJ.skyLight}>sebab &amp; akibat</InlineHighlight>
      </>,
      <>
        Buat game <InlineHighlight color={CPJ.tealLight}>kejar-kejaran</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Mengenal Sebab & Akibat!
// ============================================================================
const Slide03SebabAkibat: Page = () => (
  <StandardSlide
    theme="sunnySky"
    title={
      <>
        Mengenal <Highlight>Sebab &amp; Akibat!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-around', gap: 18 }}>
        <div style={{ borderRadius: 26, background: '#FEF2F2', border: `3.5px solid ${CPJ.coral}`, padding: '22px 28px', ...row, justifyContent: 'space-between' }}>
          <div>
            <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700, marginBottom: 10 }}>
              SEBAB
            </span>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>
              Kucing Tic Menyentuh Tikus
            </div>
          </div>
          <div style={{ ...row, alignItems: 'center', gap: 8 }}>
            <TicCatSvg size={105} />
            <LittleMouseSvg size={82} />
          </div>
        </div>

        <div style={{ ...centerCol }}>
          <ArrowDownSvg size={44} />
        </div>

        <div style={{ borderRadius: 26, background: '#ECFDF5', border: `3.5px solid ${CPJ.teal}`, padding: '22px 28px', ...row, justifyContent: 'space-between' }}>
          <div>
            <span style={{ display: 'inline-block', padding: '5px 18px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700, marginBottom: 10 }}>
              AKIBAT
            </span>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>
              Bunyi &ldquo;POP!&rdquo; &amp; Tikus Hilang
            </div>
          </div>
          <div style={{ ...row, alignItems: 'center', gap: 10 }}>
            <PopBurstBadge size={82} />
            <LittleMouseSvg size={80} hidden />
          </div>
        </div>
      </div>
    }
    descTitle="Sebab & Akibat:"
    bullets={[
      <>
        Sebab: <InlineHighlight color={CPJ.pinkLight}>bersentuhan</InlineHighlight>
      </>,
      <>
        Akibat: <InlineHighlight color={CPJ.tealLight}>Pop! lalu hilang</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 04 — Siapkan Kucing & Tikus!
// ============================================================================
const Slide04SiapkanPanggung: Page = () => (
  <StandardSlide
    theme="mintSky"
    title={
      <>
        Siapkan <Highlight color={CPJ.tealLight}>Kucing &amp; Tikus!</Highlight>
      </>
    }
    visual={<AuthenticScratchJrChaseUI chasePhase="ready" selectedChar="mouse" width="100%" height={680} />}
    descTitle="Siapkan Panggung:"
    bullets={[
      <>
        Pasang latar <InlineHighlight>Kamar / Taman</InlineHighlight>
      </>,
      <>
        <InlineHighlight color={CPJ.skyLight}>Kucing</InlineHighlight> di kiri, <InlineHighlight color={CPJ.tealLight}>Tikus</InlineHighlight> di tengah
      </>,
      <>Taruh sejajar di lantai!</>,
    ]}
    mascot="laptop"
  />
);

// ============================================================================
// SLIDE 05 — Kode Kucing Tic Berlari Mengejar!
// ============================================================================
const Slide05KodeKucing: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Kucing Tic <Highlight color={CPJ.lavenderLight}>Berlari Mengejar!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', gap: 22 }}>
          <div style={{ width: '100%', height: 390, borderRadius: 26, border: `3.5px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
            <CozyRoomBackdropSvg />
            <div style={{ position: 'absolute', inset: 0, ...row, justifyContent: 'center', alignItems: 'flex-end', paddingBottom: 24, gap: 18 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 48 }}>
                <div style={{ width: 64, height: 8, borderRadius: 99, background: CPJ.white, border: `2px solid ${CPJ.charcoal}` }} />
                <div style={{ width: 88, height: 8, borderRadius: 99, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}` }} />
                <div style={{ width: 54, height: 8, borderRadius: 99, background: CPJ.white, border: `2px solid ${CPJ.charcoal}` }} />
              </div>
              <div style={{ animation: live ? 'cpj-hop 1.6s ease-in-out infinite' : undefined }}>
                <TicCatSvg size={195} waving />
              </div>
            </div>
          </div>

          <div style={{ ...row, alignItems: 'flex-start', justifyContent: 'center' }}>
            <ScratchJrBlock kind="start-flag" scale={1.32} />
            <div style={{ marginLeft: -18 }}>
              <ScratchJrBlock kind="speed-fast" scale={1.32} activeGlow />
            </div>
            <div style={{ marginLeft: -18 }}>
              <ScratchJrBlock kind="move-right" num={8} scale={1.32} />
            </div>
          </div>
        </div>
      }
      descTitle="Kode Kucing Tic:"
      bullets={[
        <>
          Pilih karakter <InlineHighlight>Kucing Tic</InlineHighlight>
        </>,
        <>
          Atur kecepatan <InlineHighlight color={CPJ.pinkLight}>Cepat</InlineHighlight>
        </>,
        <>
          Sambung <InlineHighlight color={CPJ.skyLight}>Maju 8</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 06 — Ayo Tebak: Blok Suara!
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Saat Tikus <Highlight color={CPJ.pinkLight}>Tertangkap,</Highlight> Blok Bunyi?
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
              justifyContent: 'center',
              gap: 12,
            }}
          >
            <ScratchJrBlock kind="start-bump" scale={0.76} />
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
              {picked === 'A' ? <ScratchJrBlock kind="sound-pop" scale={0.68} /> : '?'}
            </div>
            <ScratchJrBlock kind="hide" scale={0.76} />
          </div>

          <div style={{ display: 'flex', gap: 28, flex: 1 }}>
            <button
              type="button"
              onClick={() => {
                playPopChime();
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
              <ScratchJrBlock kind="sound-pop" scale={1.4} />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Blok Suara
              </div>
              {picked === 'A' && (
                <div style={{ ...row, gap: 10, padding: '8px 18px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontSize: 20, fontWeight: 800 }}>
                  <CheckBadgeSvg size={26} />
                  <span>Benar! Bunyi &ldquo;Pop!&rdquo;!</span>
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
                animation: picked === 'B' ? 'cpj28-shake 0.35s ease' : undefined,
              }}
            >
              <span style={{ padding: '6px 20px', borderRadius: 99, background: '#FFE4E6', border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
                PILIHAN B
              </span>
              <ScratchJrBlock kind="turn-right" scale={1.4} />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Blok Berputar
              </div>
              {picked === 'B' && (
                <div style={{ ...row, gap: 10, padding: '8px 18px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontSize: 20, fontWeight: 800 }}>
                  <CrossBadgeSvg size={26} />
                  <span>Itu untuk berputar!</span>
                </div>
              )}
            </button>
          </div>
        </div>
      }
      descTitle="Ayo Tebak:"
      bullets={[
        <>
          Cari blok warna <InlineHighlight color={CPJ.tealLight}>Hijau</InlineHighlight>
        </>,
        <>
          Untuk bunyi <InlineHighlight>Pop!</InlineHighlight>
        </>,
      ]}
      mascot="thinking"
    />
  );
};

// ============================================================================
// SLIDE 07 — 2 Kode pada Tikus!
// ============================================================================
const Slide07KodeTikus: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        <Highlight color={CPJ.tealLight}>2 Kode</Highlight> pada Tikus!
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 26, justifyContent: 'center' }}>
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
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ alignSelf: 'flex-start', padding: '6px 18px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
              LARI PELAN
            </span>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
              Biar bisa disusul Kucing!
            </div>
          </div>

          <div style={{ ...row, alignItems: 'flex-start' }}>
            <ScratchJrBlock kind="start-flag" scale={1.12} />
            <div style={{ marginLeft: -14 }}>
              <ScratchJrBlock kind="speed-slow" scale={1.12} />
            </div>
            <div style={{ marginLeft: -14 }}>
              <ScratchJrBlock kind="move-right" num={3} scale={1.12} />
            </div>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            borderRadius: 28,
            background: '#F3EEFF',
            border: `3.5px solid ${CPJ.lavender}`,
            padding: '22px 28px',
            ...row,
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ alignSelf: 'flex-start', padding: '6px 18px', borderRadius: 99, background: CPJ.sunny, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
              REAKSI TERTANGKAP
            </span>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
              Bunyi &ldquo;Pop!&rdquo; lalu Hilang!
            </div>
          </div>

          <div style={{ ...row, alignItems: 'flex-start' }}>
            <ScratchJrBlock kind="start-bump" scale={1.12} activeGlow />
            <div style={{ marginLeft: -14 }}>
              <ScratchJrBlock kind="sound-pop" scale={1.12} activeGlow />
            </div>
            <div style={{ marginLeft: -14 }}>
              <ScratchJrBlock kind="hide" scale={1.12} activeGlow />
            </div>
          </div>
        </div>
      </div>
    }
    descTitle="Kode Tikus:"
    bullets={[
      <>
        Baris 1: <InlineHighlight color={CPJ.tealLight}>lari pelan</InlineHighlight>
      </>,
      <>
        Baris 2: <InlineHighlight color={CPJ.lavenderLight}>Pop! &amp; Hide</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 08 — Tips Game Kejar-Kejaran (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsKejar: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia Tikus <Highlight>Bisa Tertangkap!</Highlight>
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
              <strong>Kucing Cepat</strong> &amp; <strong>Tikus Pelan</strong>
            </div>
            <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.teal}`, fontSize: 24, fontWeight: 700 }}>
              Blok <strong>Tabrakan</strong> di karakter Tikus
            </div>
          </div>

          <div style={{ height: 210, borderRadius: 20, border: `3px solid ${CPJ.teal}`, position: 'relative', overflow: 'hidden' }}>
            <CozyRoomBackdropSvg />
            <div style={{ position: 'absolute', inset: 0, ...row, justifyContent: 'space-around', alignItems: 'flex-end', paddingBottom: 14 }}>
              <TicCatSvg size={115} waving />
              <PopBurstBadge size={68} />
              <LittleMouseSvg size={80} />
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
              Kucing <strong>lebih pelan</strong> dari Tikus
            </div>
            <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.coral}`, fontSize: 24, fontWeight: 700 }}>
              Lupa blok <strong>Sembunyi (Hide)</strong>
            </div>
          </div>

          <div style={{ height: 210, borderRadius: 20, background: CPJ.white, border: `3px solid ${CPJ.coral}`, ...row, justifyContent: 'space-around', padding: '0 18px' }}>
            <TicCatSvg size={95} />
            <LittleMouseSvg size={80} />
            <CrossBadgeSvg size={50} />
          </div>
        </div>
      </div>
    }
    descTitle="Tips Kejaran:"
    bullets={[
      <>
        <InlineHighlight color={CPJ.tealLight}>Kucing cepat</InlineHighlight>, Tikus pelan
      </>,
      <>
        Pasang <InlineHighlight>Tabrakan</InlineHighlight> di Tikus
      </>,
      <>Jangan lupa Hide</>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Kejar-Kejaran Kucing & Tikus!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [phase, setPhase] = useState<'ready' | 'chasing' | 'caught'>('ready');
  const [charTab, setCharTab] = useState<'cat' | 'mouse'>('mouse');

  const handleRunChase = () => {
    setPhase('chasing');
    setTimeout(() => {
      playPopChime();
      setPhase('caught');
    }, 550);
  };

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Misi <Highlight>Kucing &amp; Tikus!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <AuthenticScratchJrChaseUI
            chasePhase={phase}
            selectedChar={charTab}
            onSelectChar={setCharTab}
            onRunChase={handleRunChase}
            onReset={() => setPhase('ready')}
            width="100%"
            height={595}
          />
          <button
            type="button"
            onClick={handleRunChase}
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
          Pasang <InlineHighlight>Kucing &amp; Tikus</InlineHighlight>
        </>,
        <>
          Klik ikon karakter untuk <InlineHighlight color={CPJ.skyLight}>lihat kode</InlineHighlight>
        </>,
        <>Klik Bendera Hijau!</>,
      ]}
      mascot="laptop"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 28
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight>Master Kejar-Kejaran!</Highlight>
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
                <path d="M156 152 L174 222 L142 202 L126 224 L122 160 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <circle cx="120" cy="108" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
                <circle cx="120" cy="108" r="68" fill="#EFF6FF" stroke={CPJ.charcoal} strokeWidth={3.5} />
                <path d="M82 98 L76 62 L100 78 L120 52 L140 78 L164 62 L158 98 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <rect x="82" y="96" width="76" height="14" rx="5" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={3.2} />
                <polygon points="124,116 106,138 119,138 114,160 138,132 124,132" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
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
            Lencana Perancang Sebab-Akibat
          </div>

          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Jago merancang <Highlight color="#D1FAE5">Suara &amp; Sembunyi!</Highlight>
          </div>
        </div>
      }
      descTitle="Misi Selesai:"
      bullets={[
        <>
          Paham <InlineHighlight>Sebab &amp; Akibat</InlineHighlight>
        </>,
        <>
          Game kejar <InlineHighlight color={CPJ.tealLight}>berhasil</InlineHighlight>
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
  `Selamat datang di Pertemuan 28 — Kejar-Kejaran Kucing & Tikus! 🐱🐭
Hari ini kita akan merancang game seru dengan reaksi Suara & Sembunyi saat bertabrakan!`,

  `Dua misi seru hari ini:
1. Memahami konsep Sebab & Akibat saat terjadi tabrakan.
2. Membuat game Kejar-Kejaran Kucing Tic dan Tikus!`,

  `Rahasia Pembuat Game: Sebab & Akibat!
Sebabnya adalah Kucing Tic menyentuh Tikus (Start on Bump). Akibatnya adalah Tikus berbunyi "Pop!" lalu menghilang (Hide)!`,

  `Persiapan Panggung ScratchJr:
Pilih latar Kamar atau Taman, lalu letakkan Kucing Tic di sisi kiri dan karakter Tikus di tengah panggung.`,

  `Kode #1 — Kucing Tic Berlari Mengejar!
Pilih karakter Kucing Tic, lalu rangkai Bendera Hijau -> Kecepatan Cepat -> Maju 8 supaya lincah mengejar Tikus.`,

  `Permainan Cepat! Ayo tebak bersama:
Saat Tikus tertangkap, di antara Start on Bump dan Sembunyi (Hide), blok apa yang dipakai untuk bunyi "Pop!" — Pilihan A (Blok Suara) atau Pilihan B (Blok Berputar)?`,

  `Kode #2 — 2 Kode Paralel pada Tikus!
Baris atas: Bendera Hijau -> Kecepatan Pelan -> Maju 3 (agar bisa tersusul).
Baris bawah: Blok Tabrakan -> Bunyi "Pop!" -> Sembunyi (Hide)!`,

  `Tips Jagoan Game Kejar-Kejaran:
BOLEH atur Kucing lebih Cepat & Tikus lebih Pelan, dan taruh blok Tabrakan di Tikus.
JANGAN bikin Kucing lebih pelan, atau lupa pasang blok Sembunyi (Hide) setelah bunyi!`,

  `Waktunya Misi Praktik Kejar-Kejaran Kucing & Tikus!
Klik ikon Kucing/Tikus di panel kiri untuk melihat kodenya, lalu klik Bendera Hijau untuk memainkan animasinya!`,

  `Hore! Kamu Master Game Kejar-Kejaran! 🎉
Selamat meraih Lencana Perancang Sebab-Akibat di Pertemuan 28!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 28 — Kejar-Kejaran Kucing & Tikus!',
  createdAt: '2026-11-16T14:32:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03SebabAkibat,
  Slide04SiapkanPanggung,
  Slide05KodeKucing,
  Slide06AyoTebak,
  Slide07KodeTikus,
  Slide08TipsKejar,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
