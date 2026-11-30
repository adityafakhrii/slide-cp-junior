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

const SLIDE_ID = 'pertemuan-26-pop-tangkap-gelembung-sabun';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj26-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-3deg); }
  75% { transform: translateX(7px) rotate(3deg); }
}
@keyframes cpj26-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.85); }
  50% { box-shadow: 0 0 0 12px rgba(251, 191, 36, 0); }
}
@keyframes cpj26-bubble-rise {
  0% { transform: translateY(22px) scale(0.96); }
  50% { transform: translateY(-14px) scale(1.03); }
  100% { transform: translateY(22px) scale(0.96); }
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

/** Gentle synthesized bubble pop sound for interactive slides */
function playPopChime() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(920, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.22, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.11);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.12);
    setTimeout(() => {
      void ctx.close();
    }, 250);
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
// Crisp Inline ScratchJr & Game SVGs
// ============================================================================
const SjrToolbarIcon = ({
  kind,
  size = 20,
}: {
  kind: 'house' | 'fullscreen' | 'grid' | 'landscape' | 'abc' | 'reset' | 'flag' | 'paintbrush' | 'plus' | 'pencil';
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
    {kind === 'pencil' && (
      <path d="M6 22 L8 15 L19 4 L24 9 L13 20 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinejoin="round" />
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

const SoapBubbleSvg = ({
  size = 95,
  color = CPJ.sky,
  popped = false,
}: {
  size?: number;
  color?: string;
  popped?: boolean;
}) => {
  if (popped) {
    return (
      <div
        style={{
          width: size,
          height: size,
          ...centerCol,
          fontFamily: 'var(--osd-font-display)',
          fontSize: Math.round(size * 0.28),
          fontWeight: 700,
          color: CPJ.coral,
        }}
      >
        POP!
      </div>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 110 110" fill="none">
      <circle cx="55" cy="55" r="44" fill={color} fillOpacity={0.32} stroke={CPJ.charcoal} strokeWidth={3.8} />
      <circle cx="55" cy="55" r="38" stroke={CPJ.white} strokeWidth={2.5} opacity={0.85} />
      <path d="M32 38 Q42 22 60 25" fill="none" stroke={CPJ.white} strokeWidth={6} strokeLinecap="round" />
      <circle cx="29" cy="48" r="4" fill={CPJ.white} />
      <circle cx="77" cy="76" r="5" fill="#FEF9C3" opacity={0.85} />
    </svg>
  );
};

const ParkGardenBackdropSvg = () => (
  <svg width="100%" height="100%" viewBox="0 0 480 260" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="480" height="260" fill="#DBEAFE" />
    <circle cx="422" cy="40" r="22" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M56 54 C56 44, 72 40, 80 48 C88 38, 110 42, 110 54 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M0 170 Q150 135 290 170 Q395 195 480 158 V260 H0 Z" fill="#86EFAC" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M0 200 Q180 182 480 198 V260 H0 Z" fill="#4ADE80" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="52" y="114" width="18" height="68" rx="4" fill="#92400E" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <circle cx="61" cy="96" r="34" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
  </svg>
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

type GameBlockKind = 'start-flag' | 'start-tap' | 'move-up' | 'sound-pop' | 'hide' | 'repeat-forever';

const ScratchJrBlock = ({
  kind,
  num = 1,
  scale = 1,
  activeGlow = false,
}: {
  kind: GameBlockKind;
  num?: number;
  scale?: number;
  activeGlow?: boolean;
}) => {
  const isTrigger = kind === 'start-flag' || kind === 'start-tap';
  const isEndCap = kind === 'repeat-forever';
  const fill = isTrigger
    ? CPJ.sunny
    : kind === 'move-up'
      ? CPJ.sky
      : kind === 'sound-pop'
        ? CPJ.teal
        : kind === 'hide'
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

        {kind === 'start-tap' && (
          <>
            <circle cx="56" cy="44" r="10.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
            <path d="M38 80 C38 60, 74 60, 74 80 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinejoin="round" />
            <path d="M72 58 L92 73 L85 77 L95 90 L87 94 L77 81 L71 86 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinejoin="round" />
          </>
        )}

        {kind === 'move-up' && (
          <path d="M62 88 V52 H47 L69 22 L91 52 H76 V88 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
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

        {kind === 'repeat-forever' && (
          <>
            <path d="M44 55 A24 24 0 0 1 92 43 M92 33 V48 H77" fill="none" stroke={CPJ.white} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M96 65 A24 24 0 0 1 48 77 M48 87 V72 H63" fill="none" stroke="#FEF9C3" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
      </svg>

      {kind === 'move-up' && (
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

const AuthenticScratchJrGameUI = ({
  poppedIds,
  onPopBubble,
  onResetGame,
  rising = true,
  width = 880,
  height = 540,
}: {
  poppedIds: number[];
  onPopBubble: (id: number) => void;
  onResetGame: () => void;
  rising?: boolean;
  width?: number | string;
  height?: number | string;
}) => {
  const bubbles = [
    { id: 1, left: '16%', top: '34%', size: 84, color: CPJ.sky },
    { id: 2, left: '46%', top: '22%', size: 92, color: CPJ.lavender },
    { id: 3, left: '72%', top: '38%', size: 80, color: CPJ.sunny },
  ];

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
            onClick={onResetGame}
            className="cpj-card-btn"
            title="Reset Gelembung"
            style={{ width: 38, height: 34, borderRadius: 10, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol, padding: 0 }}
          >
            <SjrToolbarIcon kind="reset" size={20} />
          </button>
          <button
            type="button"
            onClick={onResetGame}
            className="cpj-card-btn"
            title="Bendera Hijau"
            style={{ width: 44, height: 34, borderRadius: 10, background: '#ECFDF5', border: `2.5px solid ${CPJ.teal}`, ...centerCol, padding: 0 }}
          >
            <SjrToolbarIcon kind="flag" size={22} />
          </button>
        </div>

        <div style={{ padding: '4px 12px', borderRadius: 10, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 14, fontWeight: 700 }}>
          Skor: {poppedIds.length}/3
        </div>
      </div>

      {/* Middle 3-Column Row */}
      <div style={{ flex: 1, display: 'flex', gap: 10, minHeight: 0 }}>
        <div style={{ width: 92, borderRadius: 16, background: '#F1F5F9', border: `2.5px solid ${CPJ.charcoal}`, padding: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          {bubbles.map((b, i) => (
            <div key={b.id} style={{ width: '100%', height: 50, borderRadius: 12, background: CPJ.white, border: `${i === 0 ? 3 : 2}px solid ${i === 0 ? CPJ.sunny : CPJ.charcoal}`, ...centerCol, position: 'relative' }}>
              <SoapBubbleSvg size={38} color={b.color} />
              {i === 0 && (
                <div style={{ position: 'absolute', right: -4, top: -4, width: 18, height: 18, borderRadius: 99, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
                  <SjrToolbarIcon kind="paintbrush" size={10} />
                </div>
              )}
            </div>
          ))}
          <div style={{ marginTop: 'auto', opacity: 0.85 }}>
            <SjrToolbarIcon kind="plus" size={24} />
          </div>
        </div>

        <div style={{ flex: 1, borderRadius: 18, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
          <ParkGardenBackdropSvg />
          {bubbles.map((b, idx) => {
            const isPopped = poppedIds.includes(b.id);
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => onPopBubble(b.id)}
                className="cpj-card-btn"
                style={{
                  position: 'absolute',
                  left: b.left,
                  top: b.top,
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  animation: rising && !isPopped ? `cpj26-bubble-rise ${2.8 + idx * 0.4}s ease-in-out infinite` : undefined,
                }}
              >
                <SoapBubbleSvg size={b.size} color={b.color} popped={isPopped} />
              </button>
            );
          })}
        </div>

        <div style={{ width: 88, borderRadius: 16, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, padding: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <div style={{ width: '100%', height: 56, borderRadius: 12, border: `2.5px solid ${CPJ.sunny}`, overflow: 'hidden', position: 'relative' }}>
            <ParkGardenBackdropSvg />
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
          height: 122,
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
            2 Kode Paralel dalam 1 Gelembung!
          </span>
        </div>

        <div style={{ flex: 1, padding: '4px 12px', ...row, justifyContent: 'space-around', alignItems: 'flex-start', overflow: 'hidden' }}>
          <div style={{ ...row, alignItems: 'flex-start' }}>
            <ScratchJrBlock kind="start-flag" scale={0.62} />
            <div style={{ marginLeft: -10 }}>
              <ScratchJrBlock kind="move-up" num={1} scale={0.62} />
            </div>
            <div style={{ marginLeft: -10 }}>
              <ScratchJrBlock kind="repeat-forever" scale={0.62} />
            </div>
          </div>

          <div style={{ width: 2.5, height: '80%', background: '#CBD5E1' }} />

          <div style={{ ...row, alignItems: 'flex-start' }}>
            <ScratchJrBlock kind="start-tap" scale={0.62} />
            <div style={{ marginLeft: -10 }}>
              <ScratchJrBlock kind="sound-pop" scale={0.62} />
            </div>
            <div style={{ marginLeft: -10 }}>
              <ScratchJrBlock kind="hide" scale={0.62} />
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
  const [popped, setPopped] = useState<number[]>([]);

  const handlePop = (id: number) => {
    playPopChime();
    setPopped((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <CoverSlide
      title={
        <>
          <Highlight>Pop!</Highlight> Tangkap
          <br />
          <Highlight color={CPJ.skyLight}>Gelembung Sabun!</Highlight>
        </>
      }
      subtitle="Game Ketangkasan Klik Pertamaku"
      previews={[
        { label: 'Gelembung', visual: <SoapBubbleSvg size={82} color={CPJ.sky} />, borderColor: CPJ.sky },
        { label: 'Sentuh', visual: <ScratchJrBlock kind="start-tap" scale={0.72} />, borderColor: CPJ.sunny },
        { label: 'Pop & Hilang', visual: <ScratchJrBlock kind="sound-pop" scale={0.72} />, borderColor: CPJ.teal },
      ]}
      heroVisual={
        <AuthenticScratchJrGameUI
          poppedIds={popped}
          onPopBubble={handlePop}
          onResetGame={() => setPopped([])}
          rising={live}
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
          <div style={{ width: 250, height: 205, borderRadius: 28, background: CPJ.white, border: `3px solid ${CPJ.sky}`, ...centerCol }}>
            <SoapBubbleSvg size={135} color={CPJ.sky} />
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>
            Gelembung Terbang Terus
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
          <div style={{ width: 250, height: 205, borderRadius: 28, background: CPJ.white, border: `3px solid ${CPJ.teal}`, ...row, justifyContent: 'center', gap: 12 }}>
            <ScratchJrBlock kind="start-tap" scale={0.92} />
            <div style={{ padding: '10px 18px', borderRadius: 99, background: CPJ.sunny, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              POP!
            </div>
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>
            Tangkap Pakai Klik!
          </div>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Gelembung <InlineHighlight color={CPJ.skyLight}>melayang terus</InlineHighlight>
      </>,
      <>
        Klik biar berbunyi <InlineHighlight color={CPJ.tealLight}>POP!</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Gambar Gelembung Sabun!
// ============================================================================
const Slide03GambarGelembung: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Gambar <Highlight>Gelembung Sabun!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', gap: 22 }}>
          <div style={{ width: 108, borderRadius: 22, background: '#FFFDF5', border: `3px solid ${CPJ.charcoal}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-around', padding: '18px 0' }}>
            <div style={{ width: 68, height: 68, borderRadius: 16, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, ...centerCol }}>
              <SjrToolbarIcon kind="pencil" size={32} />
            </div>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 16,
                background: CPJ.sunny,
                border: `3.5px solid ${CPJ.charcoal}`,
                ...centerCol,
                animation: live ? 'cpj26-pulse 1.7s infinite' : undefined,
              }}
            >
              <div style={{ width: 36, height: 36, borderRadius: 99, border: `4px solid ${CPJ.charcoal}` }} />
            </div>
            <div style={{ width: 68, height: 68, borderRadius: 16, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, ...centerCol }}>
              <div style={{ width: 32, height: 32, borderRadius: 6, border: `3.5px solid ${CPJ.charcoal}` }} />
            </div>
          </div>

          <div
            style={{
              flex: 1,
              borderRadius: 26,
              background: '#F8FAFC',
              border: `3.5px solid ${CPJ.charcoal}`,
              ...centerCol,
              position: 'relative',
            }}
          >
            <SoapBubbleSvg size={295} color={CPJ.sky} />
            <div style={{ position: 'absolute', right: 20, top: 20 }}>
              <CheckBadgeSvg size={58} />
            </div>
            <div style={{ position: 'absolute', bottom: 22, padding: '10px 24px', borderRadius: 99, background: '#EFF6FF', border: `2.5px solid ${CPJ.sky}`, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: '#1D4ED8' }}>
              Paint Editor — Pilih Lingkaran &amp; Biru Muda
            </div>
          </div>
        </div>
      }
      descTitle="Persiapan Game:"
      bullets={[
        <>
          Buka <InlineHighlight>Paint Editor</InlineHighlight>
        </>,
        <>
          Gambar bentuk <InlineHighlight color={CPJ.skyLight}>Lingkaran</InlineHighlight>
        </>,
        <>
          Klik <InlineHighlight color={CPJ.tealLight}>Centang Hijau</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 04 — 2 Kode dalam 1 Gelembung!
// ============================================================================
const Slide04DuaKode: Page = () => (
  <StandardSlide
    theme="mintSky"
    title={
      <>
        <Highlight color={CPJ.tealLight}>2 Kode</Highlight> dalam 1 Gelembung!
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
            padding: '28px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 22px', borderRadius: 99, background: CPJ.sky, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
            KODE TERBANG
          </span>
          <ScratchJrBlock kind="start-flag" scale={1.45} />
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, lineHeight: 1.25 }}>
            Bikin gelembung melayang terus
          </div>
        </div>

        <div
          style={{
            flex: 1,
            height: 620,
            borderRadius: 28,
            background: '#FEF9C3',
            border: `3.5px solid ${CPJ.sunny}`,
            padding: '28px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 22px', borderRadius: 99, background: CPJ.sunny, color: CPJ.charcoal, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
            KODE PECAH
          </span>
          <ScratchJrBlock kind="start-tap" scale={1.45} />
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, lineHeight: 1.25 }}>
            Pecah saat diklik jari!
          </div>
        </div>
      </div>
    }
    descTitle="Kode Paralel:"
    bullets={[
      <>
        1 karakter punya <InlineHighlight color={CPJ.tealLight}>2 tugas</InlineHighlight>
      </>,
      <>
        Ditaruh <InlineHighlight>sejajar</InlineHighlight> bersama
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 05 — Kode #1: Terbang Selamanya!
// ============================================================================
const Slide05KodeTerbang: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Bikin <Highlight color={CPJ.lavenderLight}>Terbang Selamanya!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', gap: 22 }}>
          <div style={{ width: '100%', height: 390, borderRadius: 26, border: `3.5px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden', ...centerCol }}>
            <ParkGardenBackdropSvg />
            <div style={{ position: 'absolute', animation: live ? 'cpj26-bubble-rise 3s ease-in-out infinite' : undefined }}>
              <SoapBubbleSvg size={165} color={CPJ.sky} />
            </div>
          </div>

          <div style={{ ...row, alignItems: 'flex-start', justifyContent: 'center' }}>
            <ScratchJrBlock kind="start-flag" scale={1.32} />
            <div style={{ marginLeft: -18 }}>
              <ScratchJrBlock kind="move-up" num={1} scale={1.32} />
            </div>
            <div style={{ marginLeft: -18 }}>
              <ScratchJrBlock kind="repeat-forever" scale={1.32} activeGlow />
            </div>
          </div>
        </div>
      }
      descTitle="Kode Terbang:"
      bullets={[
        <>
          Pasang <InlineHighlight color={CPJ.skyLight}>Naik 1</InlineHighlight>
        </>,
        <>
          Akhiri <InlineHighlight color={CPJ.pinkLight}>Repeat Forever</InlineHighlight>
        </>,
        <>Muncul lagi dari bawah!</>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 06 — Ayo Tebak: Blok Pecah saat Diklik!
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Blok Mana Biar Pecah saat <Highlight color={CPJ.pinkLight}>Diklik?</Highlight>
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
              <ScratchJrBlock kind="start-tap" scale={1.5} />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Sentuh Karakter
              </div>
              {picked === 'A' && (
                <div style={{ ...row, gap: 10, padding: '8px 18px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontSize: 20, fontWeight: 800 }}>
                  <CheckBadgeSvg size={26} />
                  <span>Benar! Jalan saat diklik!</span>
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
                animation: picked === 'B' ? 'cpj26-shake 0.35s ease' : undefined,
              }}
            >
              <span style={{ padding: '6px 20px', borderRadius: 99, background: '#FFE4E6', border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
                PILIHAN B
              </span>
              <ScratchJrBlock kind="start-flag" scale={1.5} />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Bendera Hijau
              </div>
              {picked === 'B' && (
                <div style={{ ...row, gap: 10, padding: '8px 18px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontSize: 20, fontWeight: 800 }}>
                  <CrossBadgeSvg size={26} />
                  <span>Tidak menunggu klik jari!</span>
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
            Tunjuk blok yang benar di layarmu ya!
          </div>
        </div>
      }
      descTitle="Ayo Tebak:"
      bullets={[
        <>
          Pilih blok <InlineHighlight color={CPJ.tealLight}>sentuhan jari</InlineHighlight>
        </>,
        <>
          Menunggu gelembung <InlineHighlight>diklik</InlineHighlight>
        </>,
      ]}
      mascot="thinking"
    />
  );
};

// ============================================================================
// SLIDE 07 — Kode #2: Tangkap & "Pop!" saat Diklik!
// ============================================================================
const Slide07KodePecah: Page = () => {
  const [poppedDemo, setPoppedDemo] = useState(false);

  const handlePopDemo = () => {
    playPopChime();
    setPoppedDemo(true);
    setTimeout(() => setPoppedDemo(false), 1200);
  };

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Tangkap &amp; <Highlight color={CPJ.tealLight}>&ldquo;Pop!&rdquo;</Highlight> saat Diklik!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
          <div style={{ display: 'flex', gap: 18 }}>
            {[
              { num: '1', text: 'Sentuh Karakter', bg: '#FEF9C3', border: CPJ.sunny },
              { num: '2', text: 'Bunyi "Pop!"', bg: '#ECFDF5', border: CPJ.teal },
              { num: '3', text: 'Sembunyi (Hide)', bg: '#F3EEFF', border: CPJ.lavender },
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
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>{step.text}</span>
              </div>
            ))}
          </div>

          <div style={{ flex: 1, borderRadius: 26, background: '#FFFDF5', border: `3px solid ${CPJ.charcoal}`, padding: '22px 28px', ...row, justifyContent: 'space-around', gap: 24 }}>
            <div style={{ ...row, alignItems: 'flex-start' }}>
              <ScratchJrBlock kind="start-tap" scale={1.25} />
              <div style={{ marginLeft: -16 }}>
                <ScratchJrBlock kind="sound-pop" scale={1.25} activeGlow={poppedDemo} />
              </div>
              <div style={{ marginLeft: -16 }}>
                <ScratchJrBlock kind="hide" scale={1.25} activeGlow={poppedDemo} />
              </div>
            </div>

            <button
              type="button"
              onClick={handlePopDemo}
              className="cpj-card-btn"
              style={{
                width: 240,
                height: 255,
                borderRadius: 28,
                background: '#EFF6FF',
                border: `3.5px solid ${CPJ.sky}`,
                boxShadow: CPJ.softShadow,
                ...centerCol,
                gap: 10,
              }}
            >
              <SoapBubbleSvg size={150} color={CPJ.sky} popped={poppedDemo} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: CPJ.charcoal }}>
                Klik Gelembung!
              </span>
            </button>
          </div>
        </div>
      }
      descTitle="Kode Pecah:"
      bullets={[
        <>
          <InlineHighlight>Sentuh</InlineHighlight> karakter
        </>,
        <>
          Bunyi <InlineHighlight color={CPJ.tealLight}>Pop!</InlineHighlight>
        </>,
        <>
          <InlineHighlight color={CPJ.lavenderLight}>Sembunyi</InlineHighlight> lalu hilang
        </>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Pembuat Game (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsGame: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia Gamemu <Highlight>Makin Seru!</Highlight>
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
              Buat <strong>2–3 gelembung</strong> warna-warni
            </div>
            <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.teal}`, fontSize: 24, fontWeight: 700 }}>
              Kecepatan <strong>Pelan / Sedang</strong>
            </div>
          </div>

          <div style={{ height: 210, borderRadius: 20, border: `3px solid ${CPJ.teal}`, position: 'relative', overflow: 'hidden' }}>
            <ParkGardenBackdropSvg />
            <div style={{ position: 'absolute', inset: 0, ...row, justifyContent: 'space-around', alignItems: 'center' }}>
              <SoapBubbleSvg size={90} color={CPJ.sky} />
              <SoapBubbleSvg size={98} color={CPJ.lavender} />
              <SoapBubbleSvg size={86} color={CPJ.sunny} />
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
              Gerak <strong>terlalu cepat</strong>
            </div>
            <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.coral}`, fontSize: 24, fontWeight: 700 }}>
              Lupa blok <strong>Sembunyi (Hide)</strong>
            </div>
          </div>

          <div style={{ height: 210, borderRadius: 20, background: CPJ.white, border: `3px solid ${CPJ.coral}`, ...row, justifyContent: 'space-around', padding: '0 20px' }}>
            <SoapBubbleSvg size={105} color={CPJ.coral} />
            <CrossBadgeSvg size={52} />
          </div>
        </div>
      </div>
    }
    descTitle="Tips Game:"
    bullets={[
      <>
        Buat <InlineHighlight color={CPJ.tealLight}>2–3 gelembung</InlineHighlight>
      </>,
      <>
        Pakai gerak <InlineHighlight>pelan/sedang</InlineHighlight>
      </>,
      <>Jangan lupa Hide</>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Game Tangkap Gelembung!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const live = useIsActivePage();
  const [poppedIds, setPoppedIds] = useState<number[]>([]);

  const handlePop = (id: number) => {
    playPopChime();
    setPoppedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Misi <Highlight>Game Tangkap Gelembung!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <AuthenticScratchJrGameUI
            poppedIds={poppedIds}
            onPopBubble={handlePop}
            onResetGame={() => setPoppedIds([])}
            rising={live}
            width="100%"
            height={595}
          />
          <button
            type="button"
            onClick={() => setPoppedIds([])}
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
            <span>{poppedIds.length === 3 ? 'Menang Semua! Main Lagi' : `Main Lagi! (Skor: ${poppedIds.length}/3)`}</span>
          </button>
        </div>
      }
      descTitle="Ayo Praktik:"
      bullets={[
        <>
          Gambar <InlineHighlight color={CPJ.skyLight}>gelembung</InlineHighlight>
        </>,
        <>
          Pasang <InlineHighlight>2 kode sejajar</InlineHighlight>
        </>,
        <>Klik gelembung di kiri!</>,
      ]}
      mascot="laptop"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 26
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight>Pembuat Game Cilik!</Highlight>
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
                <circle cx="88" cy="76" r="16" fill={CPJ.sky} fillOpacity={0.45} stroke={CPJ.charcoal} strokeWidth={3} />
                <circle cx="152" cy="76" r="14" fill={CPJ.lavender} fillOpacity={0.45} stroke={CPJ.charcoal} strokeWidth={3} />
                <rect x="74" y="96" width="92" height="48" rx="22" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4} />
                <path d="M96 112 V128 M88 120 H104" stroke={CPJ.charcoal} strokeWidth={4.5} strokeLinecap="round" />
                <circle cx="142" cy="114" r="5" fill={CPJ.coral} />
                <circle cx="152" cy="124" r="5" fill={CPJ.teal} />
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
            Lencana Pembuat Game Pertama
          </div>

          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Gabungkan <Highlight color="#D1FAE5">Loop &amp; Sentuh Karakter!</Highlight>
          </div>
        </div>
      }
      descTitle="Misi Selesai:"
      bullets={[
        <>
          Buat game <InlineHighlight color={CPJ.skyLight}>interaktif</InlineHighlight>
        </>,
        <>
          Pakai <InlineHighlight color={CPJ.tealLight}>2 kode paralel</InlineHighlight>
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
  `Selamat datang di Pertemuan 26 — Pop! Tangkap Gelembung Sabun! 🫧
Hari ini anak-anak akan membuat Game Ketangkasan Klik Pertama mereka di ScratchJr!`,

  `Dua misi seru hari ini:
1. Membuat Gelembung Sabun melayang naik terus-menerus.
2. Menangkap dan meletuskan gelembung pakai klik jari hingga berbunyi "POP!"`,

  `Langkah #1 — Gambar Gelembung Sabun:
Buka Paint Editor, pilih alat Lingkaran (Circle), isi warna Biru Muda berkilau dengan Ember Cat, lalu klik Centang Hijau!`,

  `Rahasia Game — 2 Kode dalam 1 Gelembung!
Jelaskan bahwa 1 gelembung punya 2 tugas paralel yang ditaruh sejajar: Kode Terbang (Bendera Hijau) dan Kode Pecah (Sentuh Karakter)!`,

  `Kode #1 — Gelembung Terbang Selamanya:
Rangkai Bendera Hijau -> Naik 1 -> Blok Merah Repeat Forever agar gelembung terus melayang ke atas!`,

  `Permainan Cepat! Ayo tebak bersama:
Blok mana biar gelembung pecah saat diklik — Pilihan A (Sentuh Karakter) atau Pilihan B (Bendera Hijau)?`,

  `Kode #2 — Tangkap & "Pop!" saat Diklik!
Rangkai 1. Sentuh Karakter (Kuning) -> 2. Bunyi "Pop!" (Hijau) -> 3. Sembunyi/Hide (Ungu)! Ajak anak mengklik gelembung demo di layar!`,

  `Tips Jagoan Pembuat Game:
BOLEH buat 2–3 gelembung warna-warni dengan kecepatan Pelan/Sedang.
JANGAN gerak terlalu cepat sampai susah diklik, atau lupa pasang blok Sembunyi (Hide) setelah "Pop!"`,

  `Waktunya Misi Praktik Game Tangkap Gelembung:
1. Gambar gelembung sabun di taman. 2. Pasang Kode Terbang & Kode Klik "Pop!" sejajar. 3. Klik Bendera Hijau dan mainkan gamemu!`,

  `Hebat sekali untuk semua Pembuat Game Cilik! 🎉
Kalian berhasil membuat game interaktif pertama dan meraih Lencana Pembuat Game Pertama di Pertemuan 26!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 26 — Pop! Tangkap Gelembung Sabun!',
  createdAt: '2026-11-16T14:22:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03GambarGelembung,
  Slide04DuaKode,
  Slide05KodeTerbang,
  Slide06AyoTebak,
  Slide07KodePecah,
  Slide08TipsGame,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
