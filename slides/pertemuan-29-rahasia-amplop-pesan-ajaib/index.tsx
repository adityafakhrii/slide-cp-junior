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

const SLIDE_ID = 'pertemuan-29-rahasia-amplop-pesan-ajaib';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj29-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-3deg); }
  75% { transform: translateX(7px) rotate(3deg); }
}
@keyframes cpj29-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(251, 146, 60, 0.85); }
  50% { box-shadow: 0 0 0 12px rgba(251, 146, 60, 0); }
}
@keyframes cpj29-fly-mail {
  0% { transform: translate(0px, 0px) scale(0.85); opacity: 0.4; }
  45% { transform: translate(95px, -48px) scale(1.15); opacity: 1; }
  100% { transform: translate(190px, -18px) scale(0.95); opacity: 0; }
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

/** Gentle magic chime when an envelope message is sent & received */
function playEnvelopeChime() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + i * 0.08;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.2, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.24);
    });
    setTimeout(() => {
      void ctx.close();
    }, 500);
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
// Crisp Inline ScratchJr & Remote Control SVGs
// ============================================================================
const SjrToolbarIcon = ({
  kind,
  size = 20,
}: {
  kind: 'house' | 'fullscreen' | 'grid' | 'landscape' | 'abc' | 'reset' | 'flag' | 'plus' | 'pencil' | 'bucket';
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
    {kind === 'pencil' && (
      <path d="M6 22 L8 15 L19 4 L24 9 L13 20 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinejoin="round" />
    )}
    {kind === 'bucket' && (
      <>
        <path d="M7 13 L15 5 L23 13 L15 21 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinejoin="round" />
        <path d="M5 20 C5 17, 9 17, 9 20 C9 22, 5 22, 5 20 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={1.8} />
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

const MailEnvelopeSvg = ({ size = 40, color = CPJ.orange }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 44 36" fill="none">
    <rect x="3" y="4" width="38" height="28" rx="6" fill={color} stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M4 6 L22 20 L40 6" fill="none" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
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

const ArrowControlBtnSvg = ({ size = 76 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 90 90" fill="none">
    <circle cx="45" cy="45" r="39" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4.5} />
    <circle cx="45" cy="45" r="31" fill="none" stroke={CPJ.white} strokeWidth={2.5} opacity={0.45} />
    <path
      d="M25 39 H48 V27 L67 45 L48 63 V51 H25 Z"
      fill={CPJ.white}
      stroke={CPJ.charcoal}
      strokeWidth={3.5}
      strokeLinejoin="round"
    />
  </svg>
);

const ParkGardenBackdropSvg = () => (
  <svg width="100%" height="100%" viewBox="0 0 520 260" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="520" height="260" fill="#DBEAFE" />
    <circle cx="456" cy="40" r="22" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M56 54 C56 44, 72 40, 80 48 C88 38, 110 42, 110 54 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M0 166 Q160 132 310 168 Q420 192 520 154 V260 H0 Z" fill="#86EFAC" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M0 198 Q195 178 520 196 V260 H0 Z" fill="#4ADE80" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="40" y="106" width="18" height="68" rx="4" fill="#92400E" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <circle cx="49" cy="88" r="34" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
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

type EnvelopeColor = 'orange' | 'blue' | 'red' | 'green';

const ENV_HEX: Record<EnvelopeColor, string> = {
  orange: CPJ.orange,
  blue: CPJ.sky,
  red: CPJ.coral,
  green: CPJ.teal,
};

type MailBlockKind = 'start-tap' | 'send-msg' | 'recv-msg' | 'move-right';

const ScratchJrBlock = ({
  kind,
  envColor = 'orange',
  num = 2,
  scale = 1,
  activeGlow = false,
}: {
  kind: MailBlockKind;
  envColor?: EnvelopeColor;
  num?: number;
  scale?: number;
  activeGlow?: boolean;
}) => {
  const isTrigger = kind === 'start-tap' || kind === 'recv-msg';
  const fill = isTrigger ? CPJ.sunny : kind === 'send-msg' ? CPJ.sunny : CPJ.sky;
  const w = Math.round(134 * scale);
  const h = Math.round(118 * scale);

  const pathData = isTrigger
    ? 'M30 16 H110 C118 16 124 22 124 30 V48 C134 48 134 74 124 74 V92 C124 100 118 106 110 106 H24 C14 106 8 98 8 88 V38 C8 25 18 16 30 16 Z'
    : 'M14 16 H110 C118 16 124 22 124 30 V48 C134 48 134 74 124 74 V92 C124 100 118 106 110 106 H14 V74 C24 74 24 48 14 48 V16 Z';

  const mailHex = ENV_HEX[envColor];

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        filter: activeGlow ? 'drop-shadow(0 0 12px rgba(251, 146, 60, 0.95))' : undefined,
        transform: activeGlow ? 'scale(1.06)' : 'scale(1)',
        transition: 'transform 180ms ease, filter 180ms ease',
      }}
    >
      <svg width={w} height={h} viewBox="0 0 140 120">
        <path d={pathData} fill={fill} stroke={CPJ.charcoal} strokeWidth={5} strokeLinejoin="round" />

        {kind === 'start-tap' && (
          <>
            <circle cx="56" cy="44" r="10.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
            <path d="M38 80 C38 60, 74 60, 74 80 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinejoin="round" />
            <path d="M72 58 L92 73 L85 77 L95 90 L87 94 L77 81 L71 86 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinejoin="round" />
          </>
        )}

        {kind === 'send-msg' && (
          <>
            <rect x="30" y="38" width="76" height="48" rx="8" fill={mailHex} stroke={CPJ.charcoal} strokeWidth={3.5} />
            <path d="M32 41 L68 65 L104 41" fill="none" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
          </>
        )}

        {kind === 'recv-msg' && (
          <>
            <path d="M32 50 L68 25 L104 50 V88 H32 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
            <rect x="46" y="38" width="44" height="28" rx="4" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={2.5} />
            <path d="M32 50 L68 72 L104 50 V88 H32 Z" fill={mailHex} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
          </>
        )}

        {kind === 'move-right' && (
          <path d="M36 52 H72 V37 L102 60 L72 83 V68 H36 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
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

const AuthenticScratchJrRemoteUI = ({
  stepIndex,
  flyingMail,
  selectedChar = 'button',
  onSelectChar,
  onPressRemote,
  onReset,
  width = 880,
  height = 540,
}: {
  stepIndex: number;
  flyingMail: boolean;
  selectedChar?: 'button' | 'cat';
  onSelectChar?: (c: 'button' | 'cat') => void;
  onPressRemote?: () => void;
  onReset?: () => void;
  width?: number | string;
  height?: number | string;
}) => {
  const catLeft = `${Math.min(72, 22 + stepIndex * 14)}%`;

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
              title="Reset Posisi"
              style={{ width: 38, height: 34, borderRadius: 10, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol, padding: 0 }}
            >
              <SjrToolbarIcon kind="reset" size={20} />
            </button>
          ) : (
            <div style={{ width: 38, height: 34, borderRadius: 10, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
              <SjrToolbarIcon kind="reset" size={20} />
            </div>
          )}
          <div style={{ width: 44, height: 34, borderRadius: 10, background: '#ECFDF5', border: `2px solid ${CPJ.teal}`, ...centerCol }}>
            <SjrToolbarIcon kind="flag" size={22} />
          </div>
        </div>

        <div style={{ padding: '4px 12px', borderRadius: 10, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 13, fontWeight: 700 }}>
          Langkah: {stepIndex}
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
                onClick={() => onSelectChar('button')}
                className="cpj-card-btn"
                style={{
                  width: '100%',
                  height: 52,
                  borderRadius: 12,
                  background: CPJ.white,
                  border: `${selectedChar === 'button' ? 3 : 2}px solid ${selectedChar === 'button' ? CPJ.sunny : CPJ.charcoal}`,
                  ...centerCol,
                  padding: 0,
                }}
              >
                <ArrowControlBtnSvg size={36} />
              </button>
            </>
          ) : (
            <>
              <div style={{ width: '100%', height: 52, borderRadius: 12, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, ...centerCol }}>
                <TicCatSvg size={42} />
              </div>
              <div style={{ width: '100%', height: 52, borderRadius: 12, background: CPJ.white, border: `3px solid ${CPJ.sunny}`, ...centerCol }}>
                <ArrowControlBtnSvg size={36} />
              </div>
            </>
          )}
          <div style={{ marginTop: 'auto', opacity: 0.85 }}>
            <SjrToolbarIcon kind="plus" size={24} />
          </div>
        </div>

        <div style={{ flex: 1, borderRadius: 18, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
          <ParkGardenBackdropSvg />
          <div
            style={{
              position: 'absolute',
              left: catLeft,
              bottom: '18%',
              transition: 'left 350ms cubic-bezier(0.22, 1, 0.36, 1)',
              zIndex: 3,
            }}
          >
            <TicCatSvg size={108} waving={flyingMail} />
          </div>

          {flyingMail && (
            <div style={{ position: 'absolute', left: '16%', bottom: '20%', zIndex: 4, animation: 'cpj29-fly-mail 0.65s ease-out forwards' }}>
              <MailEnvelopeSvg size={42} color={CPJ.orange} />
            </div>
          )}

          <button
            type="button"
            onClick={onPressRemote}
            className="cpj-card-btn"
            title="Klik Tombol Panah!"
            style={{
              position: 'absolute',
              left: '5%',
              bottom: '7%',
              background: 'transparent',
              border: 'none',
              padding: 0,
              borderRadius: 99,
              animation: 'cpj29-pulse 2s infinite',
              zIndex: 5,
            }}
          >
            <ArrowControlBtnSvg size={68} />
          </button>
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
            {selectedChar === 'button' ? 'Kode Tombol (Pengirim)' : 'Kode Kucing Tic (Penerima)'}
          </span>
        </div>

        <div style={{ flex: 1, padding: '4px 12px', ...row, justifyContent: 'center', alignItems: 'flex-start', overflow: 'hidden' }}>
          {selectedChar === 'button' ? (
            <div style={{ ...row, alignItems: 'flex-start' }}>
              <ScratchJrBlock kind="start-tap" scale={0.64} activeGlow={flyingMail} />
              <div style={{ marginLeft: -10 }}>
                <ScratchJrBlock kind="send-msg" envColor="orange" scale={0.64} activeGlow={flyingMail} />
              </div>
            </div>
          ) : (
            <div style={{ ...row, alignItems: 'flex-start' }}>
              <ScratchJrBlock kind="recv-msg" envColor="orange" scale={0.64} activeGlow={flyingMail} />
              <div style={{ marginLeft: -10 }}>
                <ScratchJrBlock kind="move-right" num={2} scale={0.64} activeGlow={flyingMail} />
              </div>
            </div>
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
  const [stepIndex, setStepIndex] = useState(0);
  const [flyingMail, setFlyingMail] = useState(false);

  const handlePressRemote = () => {
    playEnvelopeChime();
    setFlyingMail(true);
    setStepIndex((s) => (s >= 3 ? 0 : s + 1));
    setTimeout(() => setFlyingMail(false), 650);
  };

  return (
    <CoverSlide
      title={
        <>
          Rahasia <Highlight>Amplop</Highlight>
          <br />
          <Highlight color="#FFEDD5">Pesan Ajaib!</Highlight>
        </>
      }
      subtitle="Membuat Tombol Kemudi Visual di Layar"
      previews={[
        { label: 'Kirim Pesan', visual: <ScratchJrBlock kind="send-msg" envColor="orange" scale={0.72} />, borderColor: CPJ.orange },
        { label: 'Terima Pesan', visual: <ScratchJrBlock kind="recv-msg" envColor="orange" scale={0.72} />, borderColor: CPJ.teal },
        { label: 'Tombol Panah', visual: <ArrowControlBtnSvg size={68} />, borderColor: CPJ.sky },
      ]}
      heroVisual={
        <AuthenticScratchJrRemoteUI
          stepIndex={stepIndex}
          flyingMail={flyingMail}
          selectedChar="button"
          onPressRemote={handlePressRemote}
          onReset={() => setStepIndex(0)}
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
          <div style={{ width: 265, height: 205, borderRadius: 28, background: CPJ.white, border: `3px solid ${CPJ.sunny}`, ...row, justifyContent: 'center', gap: 10 }}>
            <ScratchJrBlock kind="send-msg" envColor="orange" scale={0.9} />
            <ScratchJrBlock kind="recv-msg" envColor="orange" scale={0.9} />
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>
            Kenali Blok Amplop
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
            <ArrowControlBtnSvg size={76} />
            <TicCatSvg size={105} waving />
          </div>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>
            Bikin Tombol Kemudi!
          </div>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Kenali <InlineHighlight>Kirim &amp; Terima</InlineHighlight>
      </>,
      <>
        Buat <InlineHighlight color={CPJ.tealLight}>tombol kemudi</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Kenalan Sama 2 Blok Amplop Kuning!
// ============================================================================
const Slide03BlokAmplop: Page = () => (
  <StandardSlide
    theme="sunnySky"
    title={
      <>
        Ini Namanya <Highlight>Blok Amplop!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', gap: 28, alignItems: 'center' }}>
        <div
          style={{
            flex: 1,
            height: 620,
            borderRadius: 28,
            background: '#FFF7ED',
            border: `3.5px solid ${CPJ.orange}`,
            padding: '32px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 22px', borderRadius: 99, background: CPJ.orange, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
            PENGIRIM
          </span>
          <ScratchJrBlock kind="send-msg" envColor="orange" scale={1.5} activeGlow />
          <div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>Amplop Tertutup</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#C2410C', marginTop: 6 }}>Kirim Pesan (Send)</div>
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
          <span style={{ padding: '8px 22px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
            PENERIMA
          </span>
          <ScratchJrBlock kind="recv-msg" envColor="orange" scale={1.5} activeGlow />
          <div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>Amplop Terbuka</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#047857', marginTop: 6 }}>Terima Pesan (Start)</div>
          </div>
        </div>
      </div>
    }
    descTitle="Blok Amplop Kuning:"
    bullets={[
      <>
        Tertutup: <InlineHighlight>Kirim Pesan</InlineHighlight>
      </>,
      <>
        Terbuka: <InlineHighlight color={CPJ.tealLight}>Terima Pesan</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 04 — Seperti Remote Control Ajaib!
// ============================================================================
const Slide04CaraKerja: Page = () => (
  <StandardSlide
    theme="mintSky"
    title={
      <>
        Seperti <Highlight color={CPJ.tealLight}>Remote Control</Highlight> Ajaib!
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
        <div style={{ display: 'flex', gap: 18 }}>
          {[
            { num: '1', text: 'Klik Tombol di Layar', bg: '#EFF6FF', border: CPJ.sky },
            { num: '2', text: 'Kirim Amplop Pesan', bg: '#FEF9C3', border: CPJ.sunny },
            { num: '3', text: 'Tic Terima & Jalan!', bg: '#ECFDF5', border: CPJ.teal },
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
              <span style={{ width: 40, height: 40, borderRadius: 12, background: step.border, color: step.num === '2' ? CPJ.charcoal : CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, ...centerCol, flexShrink: 0 }}>
                {step.num}
              </span>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>{step.text}</span>
            </div>
          ))}
        </div>

        <div style={{ flex: 1, borderRadius: 26, background: '#FFFDF5', border: `3px solid ${CPJ.charcoal}`, position: 'relative', ...row, justifyContent: 'space-around', padding: '0 32px' }}>
          <div style={{ ...centerCol, gap: 10 }}>
            <ArrowControlBtnSvg size={120} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>Tombol</span>
          </div>

          <div style={{ flex: 1, height: 220, position: 'relative', ...centerCol }}>
            <svg width="100%" height="180" viewBox="0 0 420 180" fill="none">
              <path d="M20 130 Q210 15 390 115" stroke={CPJ.sunny} strokeWidth={8} strokeDasharray="16 12" strokeLinecap="round" />
              <polygon points="382,96 405,120 374,126" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.5} />
            </svg>
            <div style={{ position: 'absolute', top: 14, padding: '8px 18px', borderRadius: 99, background: '#FFF7ED', border: `2.5px solid ${CPJ.orange}`, ...row, gap: 10 }}>
              <MailEnvelopeSvg size={30} color={CPJ.orange} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>Pesan Terbang!</span>
            </div>
          </div>

          <div style={{ ...centerCol, gap: 10 }}>
            <TicCatSvg size={145} waving />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>Kucing Tic</span>
          </div>
        </div>
      </div>
    }
    descTitle="Cara Kerja:"
    bullets={[
      <>
        Klik tombol <InlineHighlight color={CPJ.skyLight}>pengirim</InlineHighlight>
      </>,
      <>
        Kucing terima &amp; <InlineHighlight color={CPJ.tealLight}>jalan</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 05 — Buat Tombol Kemudi Sendiri!
// ============================================================================
const Slide05GambarTombol: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Buat <Highlight color={CPJ.lavenderLight}>Tombol Kemudi</Highlight> Sendiri!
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
                animation: live ? 'cpj29-pulse 1.8s infinite' : undefined,
              }}
            >
              <div style={{ width: 36, height: 36, borderRadius: 99, border: `4px solid ${CPJ.charcoal}` }} />
            </div>
            <div style={{ width: 68, height: 68, borderRadius: 16, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, ...centerCol }}>
              <SjrToolbarIcon kind="bucket" size={32} />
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
            <ArrowControlBtnSvg size={235} />
            <div style={{ position: 'absolute', right: 20, top: 20 }}>
              <CheckBadgeSvg size={58} />
            </div>
            <div style={{ position: 'absolute', bottom: 22, padding: '10px 24px', borderRadius: 99, background: '#ECFDF5', border: `2.5px solid ${CPJ.teal}`, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: '#047857' }}>
              Taruh rapi di Pojok Bawah Panggung!
            </div>
          </div>
        </div>
      }
      descTitle="Persiapan Tombol:"
      bullets={[
        <>
          Buka <InlineHighlight>Paint Editor</InlineHighlight>
        </>,
        <>
          Gambar <InlineHighlight color={CPJ.tealLight}>Lingkaran &amp; Panah</InlineHighlight>
        </>,
        <>Taruh di pojok bawah!</>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 06 — Ayo Tebak: Amplop Mana yang Cocok?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Tombol Kirim <Highlight color={CPJ.skyLight}>Biru.</Highlight> Tic Pasang Amplop Apa?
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
              gap: 18,
            }}
          >
            <ArrowControlBtnSvg size={64} />
            <ScratchJrBlock kind="send-msg" envColor="blue" scale={0.76} />
            <TicCatSvg size={72} />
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
              {picked === 'A' ? <ScratchJrBlock kind="recv-msg" envColor="blue" scale={0.68} /> : '?'}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 28, flex: 1 }}>
            <button
              type="button"
              onClick={() => {
                playEnvelopeChime();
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
              <ScratchJrBlock kind="recv-msg" envColor="blue" scale={1.4} />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Amplop Biru
              </div>
              {picked === 'A' && (
                <div style={{ ...row, gap: 10, padding: '8px 18px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontSize: 20, fontWeight: 800 }}>
                  <CheckBadgeSvg size={26} />
                  <span>Benar! Warnanya sama Biru!</span>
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
                animation: picked === 'B' ? 'cpj29-shake 0.35s ease' : undefined,
              }}
            >
              <span style={{ padding: '6px 20px', borderRadius: 99, background: '#FFE4E6', border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
                PILIHAN B
              </span>
              <ScratchJrBlock kind="recv-msg" envColor="red" scale={1.4} />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Amplop Merah
              </div>
              {picked === 'B' && (
                <div style={{ ...row, gap: 10, padding: '8px 18px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontSize: 20, fontWeight: 800 }}>
                  <CrossBadgeSvg size={26} />
                  <span>Tidak cocok dengan Biru!</span>
                </div>
              )}
            </button>
          </div>
        </div>
      }
      descTitle="Ayo Tebak:"
      bullets={[
        <>
          Pengirim warna <InlineHighlight color={CPJ.skyLight}>Biru</InlineHighlight>
        </>,
        <>
          Penerima harus <InlineHighlight color={CPJ.tealLight}>sama warna</InlineHighlight>
        </>,
      ]}
      mascot="thinking"
    />
  );
};

// ============================================================================
// SLIDE 07 — Resep Kode Pengirim & Penerima!
// ============================================================================
const Slide07ResepKode: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Rangkai <Highlight color={CPJ.tealLight}>Kode Pengirim &amp; Penerima!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 26, justifyContent: 'center' }}>
        <div
          style={{
            flex: 1,
            borderRadius: 28,
            background: '#FFF7ED',
            border: `3.5px solid ${CPJ.orange}`,
            padding: '22px 28px',
            ...row,
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 16 }}>
            <ArrowControlBtnSvg size={82} />
            <div>
              <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: 99, background: CPJ.orange, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 19, fontWeight: 700, marginBottom: 8 }}>
                KODE TOMBOL
              </span>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
                Sentuh -&gt; Kirim Oranye
              </div>
            </div>
          </div>

          <div style={{ ...row, alignItems: 'flex-start' }}>
            <ScratchJrBlock kind="start-tap" scale={1.12} />
            <div style={{ marginLeft: -14 }}>
              <ScratchJrBlock kind="send-msg" envColor="orange" scale={1.12} activeGlow />
            </div>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            borderRadius: 28,
            background: '#EFF6FF',
            border: `3.5px solid ${CPJ.sky}`,
            padding: '22px 28px',
            ...row,
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 16 }}>
            <TicCatSvg size={95} waving />
            <div>
              <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: 99, background: CPJ.sky, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 19, fontWeight: 700, marginBottom: 8 }}>
                KODE KUCING TIC
              </span>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
                Terima Oranye -&gt; Maju 2
              </div>
            </div>
          </div>

          <div style={{ ...row, alignItems: 'flex-start' }}>
            <ScratchJrBlock kind="recv-msg" envColor="orange" scale={1.12} activeGlow />
            <div style={{ marginLeft: -14 }}>
              <ScratchJrBlock kind="move-right" num={2} scale={1.12} />
            </div>
          </div>
        </div>
      </div>
    }
    descTitle="Resep Remote:"
    bullets={[
      <>
        Tombol: <InlineHighlight>Kirim Oranye</InlineHighlight>
      </>,
      <>
        Kucing: <InlineHighlight color={CPJ.skyLight}>Terima Oranye</InlineHighlight>
      </>,
      <>Warna harus sama!</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 08 — Tips Amplop Pesan Ajaib (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsAmplop: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia Tombolmu <Highlight>Berfungsi!</Highlight>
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
              <strong>Samakan warna</strong> amplop pengirim &amp; penerima
            </div>
            <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.teal}`, fontSize: 24, fontWeight: 700 }}>
              Taruh tombol di <strong>pojok bawah</strong>
            </div>
          </div>

          <div style={{ height: 210, borderRadius: 20, border: `3px solid ${CPJ.teal}`, position: 'relative', overflow: 'hidden' }}>
            <ParkGardenBackdropSvg />
            <div style={{ position: 'absolute', inset: 0, ...row, justifyContent: 'space-around', alignItems: 'center', padding: '0 16px' }}>
              <ScratchJrBlock kind="send-msg" envColor="orange" scale={0.85} />
              <ScratchJrBlock kind="recv-msg" envColor="orange" scale={0.85} />
              <CheckBadgeSvg size={48} />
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
              <strong>Warna amplop berbeda</strong> (Merah vs Hijau)
            </div>
            <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.coral}`, fontSize: 24, fontWeight: 700 }}>
              Tumpuk tombol di atas <strong>Kucing Tic</strong>
            </div>
          </div>

          <div style={{ height: 210, borderRadius: 20, background: CPJ.white, border: `3px solid ${CPJ.coral}`, ...row, justifyContent: 'space-around', padding: '0 16px' }}>
            <ScratchJrBlock kind="send-msg" envColor="red" scale={0.85} />
            <CrossBadgeSvg size={48} />
            <ScratchJrBlock kind="recv-msg" envColor="green" scale={0.85} />
          </div>
        </div>
      </div>
    }
    descTitle="Tips Amplop:"
    bullets={[
      <>
        <InlineHighlight color={CPJ.tealLight}>Samakan warna</InlineHighlight> amplop
      </>,
      <>
        Taruh tombol di <InlineHighlight>pojok bawah</InlineHighlight>
      </>,
      <>Jangan beda warna</>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Tombol Kemudi Layar!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [stepIndex, setStepIndex] = useState(0);
  const [flyingMail, setFlyingMail] = useState(false);
  const [charTab, setCharTab] = useState<'button' | 'cat'>('button');

  const handlePressRemote = () => {
    playEnvelopeChime();
    setFlyingMail(true);
    setStepIndex((s) => (s >= 3 ? 0 : s + 1));
    setTimeout(() => setFlyingMail(false), 650);
  };

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Misi <Highlight>Tombol Kemudi Layar!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <AuthenticScratchJrRemoteUI
            stepIndex={stepIndex}
            flyingMail={flyingMail}
            selectedChar={charTab}
            onSelectChar={setCharTab}
            onPressRemote={handlePressRemote}
            onReset={() => setStepIndex(0)}
            width="100%"
            height={595}
          />
          <button
            type="button"
            onClick={handlePressRemote}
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
            <ArrowControlBtnSvg size={30} />
            <span>Tekan Tombol Maju!</span>
          </button>
        </div>
      }
      descTitle="Ayo Praktik:"
      bullets={[
        <>
          Gambar <InlineHighlight color={CPJ.tealLight}>Tombol Panah</InlineHighlight>
        </>,
        <>
          Pasang <InlineHighlight>Kirim &amp; Terima</InlineHighlight>
        </>,
        <>Klik tombol di kiri!</>,
      ]}
      mascot="laptop"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 29
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight>Insinyur Remote Control!</Highlight>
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
                <circle cx="120" cy="108" r="68" fill="#FFF7ED" stroke={CPJ.charcoal} strokeWidth={3.5} />
                <rect x="78" y="82" width="84" height="54" rx="10" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} />
                <path d="M81 86 L120 114 L159 86" fill="none" stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
                <circle cx="152" cy="76" r="20" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.5} />
                <path d="M142 74 H153 V68 L163 76 L153 84 V78 H142 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2} strokeLinejoin="round" />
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
            Lencana Master Amplop Pesan Ajaib
          </div>

          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Jago memakai <Highlight color="#D1FAE5">Send &amp; Receive Message!</Highlight>
          </div>
        </div>
      }
      descTitle="Misi Selesai:"
      bullets={[
        <>
          Paham <InlineHighlight>Amplop Pesan</InlineHighlight>
        </>,
        <>
          Tombol kemudi <InlineHighlight color={CPJ.tealLight}>berhasil</InlineHighlight>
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
  `Selamat datang di Pertemuan 29 — Rahasia Amplop Pesan Ajaib! ✉️📩
Hari ini kita akan membuat Tombol Kemudi Visual di layar memakai Send & Receive Message!`,

  `Dua misi seru hari ini:
1. Mengenal Blok Amplop (Kirim & Terima Pesan).
2. Membuat Tombol Kemudi panah di layar untuk menggerakkan Kucing Tic!`,

  `Kenalan sama 2 Blok Amplop Kuning:
- Amplop Tertutup = Kirim Pesan (Send Message)
- Amplop Terbuka = Terima Pesan (Start on Message)`,

  `Cara kerja amplop seperti Remote Control TV!
1. Klik Tombol di layar -> 2. Tombol mengirim Amplop -> 3. Kucing Tic menerima Amplop dan langsung berjalan!`,

  `Langkah #1 — Gambar Tombol Kemudi Panah!
Buka Paint Editor, buat Lingkaran warna cerah lalu gambar panah kanan di dalamnya, dan letakkan rapi di pojok bawah panggung!`,

  `Permainan Cepat! Ayo tebak bersama:
Jika Tombol mengirim Amplop BIRU, maka Kucing Tic harus memasang Amplop Terbuka BIRU (Pilihan A) atau MERAH (Pilihan B)?`,

  `Resep Kode Tombol Kemudi:
- Kode Tombol Panah: Sentuh Karakter -> Kirim Amplop Oranye.
- Kode Kucing Tic: Terima Amplop Oranye -> Maju 2!`,

  `Tips Jagoan Amplop Pesan Ajaib:
BOLEH samakan warna amplop pengirim & penerima, serta taruh tombol rapi di pojok bawah.
JANGAN pasang warna amplop berbeda, atau menumpuk tombol di atas badan Kucing Tic!`,

  `Waktunya Misi Praktik Tombol Kemudi Layar!
Klik karakter Tombol atau Kucing Tic di panel kiri untuk melihat kodenya, lalu tekan tombol panah hijau di panggung untuk menggerakkan Tic!`,

  `Hore! Kamu Insinyur Remote Control! 🎉
Selamat meraih Lencana Master Amplop Pesan Ajaib di Pertemuan 29!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 29 — Rahasia Amplop Pesan Ajaib!',
  createdAt: '2026-11-16T14:42:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03BlokAmplop,
  Slide04CaraKerja,
  Slide05GambarTombol,
  Slide06AyoTebak,
  Slide07ResepKode,
  Slide08TipsAmplop,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
