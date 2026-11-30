import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import type { Page, SlideMeta } from '@open-slide/core';
import { useIsActivePage } from '@open-slide/core';
import {
  CoverSlide,
  StandardSlide,
  Highlight,
  InlineHighlight,
  CLEAN_DESIGN,
  CLEAN_TRANSITION,
  CPJ,
} from '../../components/CleanSlideKit';

// ============================================================================
// Scoped Keyframes (animations only; .cpj-card-btn comes from CleanSlideKit)
// ============================================================================
const SLIDE_ID = 'pertemuan-41-misi-terbang-tinggi-flyer-game';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj41-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-9px); }
}
@keyframes cpj41-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-2deg); }
  75% { transform: translateX(7px) rotate(2deg); }
}
@keyframes cpj41-cloud-drift {
  0%, 100% { transform: translateX(0px); }
  50% { transform: translateX(-18px); }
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

/** Playful flyer feedback sound via Web Audio API */
function playFlyerSound(kind: 'flap' | 'boing' | 'win') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    if (kind === 'flap') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(480, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(760, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.16);
    } else if (kind === 'boing') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.22);
      gain.gain.setValueAtTime(0.22, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.27);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.08);
      osc.frequency.exponentialRampToValueAtTime(1046.5, ctx.currentTime + 0.22);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    }
    setTimeout(() => {
      void ctx.close();
    }, 360);
  } catch {
    // Ignore audio blocks
  }
}

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const SCRATCH_BLUE = '#4D97FF';
const SCRATCH_EVENT = '#FFBF00';
const SCRATCH_CTRL = '#FFAB19';
const SCRATCH_SENSING = '#5CB1D6';
const SCRATCH_LOOKS = '#9966FF';
const SCRATCH_SOUND = '#CF63CF';

const row: CSSProperties = { display: 'flex', alignItems: 'center' };
const centerCol: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
};

// ============================================================================
// Clean Inline SVG Helpers
// ============================================================================
const GreenFlagSvg = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M5 3V21" stroke={CPJ.teal} strokeWidth={2.8} strokeLinecap="round" />
    <path d="M5 4C9 2.5 13 6 19 4V13C13 15 9 11.5 5 13V4Z" fill={CPJ.teal} stroke="#047857" strokeWidth={1.6} strokeLinejoin="round" />
  </svg>
);

const RedStopSvg = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <polygon points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8" fill={CPJ.coral} stroke="#B91C1C" strokeWidth={1.8} strokeLinejoin="round" />
  </svg>
);

const SunSvg = ({ size = 48 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="12" fill={CPJ.sunnyBright} stroke={CPJ.sunny} strokeWidth={3} />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <line key={a} x1="24" y1="3" x2="24" y2="8" stroke={CPJ.sunny} strokeWidth={3} strokeLinecap="round" transform={`rotate(${a} 24 24)`} />
    ))}
  </svg>
);

const DirArrowSvg = ({ dir, size = 26, color = CPJ.charcoal }: { dir: 'up' | 'down'; size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ transform: dir === 'down' ? 'rotate(180deg)' : undefined }}>
    <path d="M12 19V5M6 11L12 5L18 11" stroke={color} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ParrotSpriteSvg = ({
  size = 112,
  wingsUp = true,
  pilotGoggles = false,
}: {
  size?: number;
  wingsUp?: boolean;
  pilotGoggles?: boolean;
}) => (
  <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
    <path d="M18 82 L44 74 L38 96 Z" fill={SCRATCH_BLUE} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M12 72 L40 68 L36 86 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
    <path
      d={wingsUp ? 'M54 58 C42 22, 72 14, 86 44 Z' : 'M54 74 C44 106, 74 114, 84 82 Z'}
      fill={CPJ.teal}
      stroke={CPJ.charcoal}
      strokeWidth={3.5}
      strokeLinejoin="round"
    />
    <ellipse cx="70" cy="74" rx="31" ry="23" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="76" cy="80" rx="18" ry="12" fill={CPJ.sunny} />
    <circle cx="92" cy="52" r="22" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <path d="M84 31 C80 18, 92 16, 96 30 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
    <circle cx="97" cy="49" r="9" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <circle cx="99" cy="49" r="4.2" fill={CPJ.charcoal} />
    {pilotGoggles && (
      <g>
        <rect x="85" y="39" width="22" height="17" rx="8" fill="#BAE6FD" fillOpacity={0.7} stroke={CPJ.charcoal} strokeWidth={3} />
        <line x1="70" y1="47" x2="85" y2="47" stroke={CPJ.charcoal} strokeWidth={3.2} />
      </g>
    )}
    <path d="M111 49 C128 49, 130 66, 114 68 L108 58 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
    <path
      d={wingsUp ? 'M52 68 C32 34, 72 28, 80 62 Z' : 'M52 72 C34 104, 72 108, 78 76 Z'}
      fill={CPJ.sky}
      stroke={CPJ.charcoal}
      strokeWidth={3.8}
      strokeLinejoin="round"
    />
  </svg>
);

const CloudObstacleSvg = ({
  width = 132,
  alertGlow = false,
}: {
  width?: number;
  alertGlow?: boolean;
}) => (
  <svg width={width} height={Math.round(width * 0.64)} viewBox="0 0 140 90" fill="none">
    <path
      d="M28 74 C13 74, 7 60, 16 48 C15 32, 31 23, 46 30 C54 11, 84 10, 95 28 C113 24, 131 36, 126 54 C134 64, 124 74, 110 74 Z"
      fill={alertGlow ? '#FEE2E2' : CPJ.white}
      stroke={alertGlow ? CPJ.coral : CPJ.charcoal}
      strokeWidth={4.2}
      strokeLinejoin="round"
    />
    <circle cx="56" cy="50" r="3.6" fill={CPJ.charcoal} />
    <circle cx="84" cy="50" r="3.6" fill={CPJ.charcoal} />
    <path d="M62 59 Q70 54 78 59" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
  </svg>
);

const ScratchCatSvg = ({ size = 115, waving = false }: { size?: number; waving?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
    <ellipse cx="70" cy="128" rx="34" ry="7" fill="rgba(30,30,44,0.14)" />
    <path d="M40 100 C20 96, 14 78, 25 69 C32 63, 38 71, 35 78 C33 83, 38 90, 46 90" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinecap="round" />
    <ellipse cx="56" cy="120" rx="11" ry="7" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="84" cy="120" rx="11" ry="7" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="70" cy="96" rx="25" ry="23" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="70" cy="98" rx="14" ry="14" fill={CPJ.white} />
    <path d="M46 86 C35 90, 35 103, 45 103" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
    <path d={waving ? 'M94 82 C112 72, 114 54, 105 50 C98 46, 92 58, 92 72' : 'M94 86 C105 90, 105 103, 95 103'} fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
    <path d="M36 52 L34 16 L60 35 Z" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
    <path d="M104 52 L106 16 L80 35 Z" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
    <ellipse cx="70" cy="56" rx="38" ry="29" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="70" cy="65" rx="25" ry="16" fill={CPJ.white} />
    <ellipse cx="56" cy="50" rx="7" ry="9" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <ellipse cx="84" cy="50" rx="7" ry="9" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <circle cx="58" cy="50" r="3.4" fill={CPJ.charcoal} />
    <circle cx="82" cy="50" r="3.4" fill={CPJ.charcoal} />
    <polygon points="66,58 74,58 70,63" fill={CPJ.charcoal} />
    <path d="M62 67 Q70 74 78 67" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
  </svg>
);

const Scratch3HatFlagBlock = ({ scale = 1 }: { scale?: number }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(8 * scale),
      height: Math.round(48 * scale),
      padding: `0 ${Math.round(18 * scale)}px`,
      borderRadius: `${Math.round(28 * scale)}px ${Math.round(28 * scale)}px ${Math.round(10 * scale)}px ${Math.round(10 * scale)}px`,
      background: SCRATCH_EVENT,
      border: `2.8px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(18 * scale),
      fontWeight: 700,
      color: CPJ.charcoal,
    }}
  >
    <span>when</span>
    <GreenFlagSvg size={Math.round(20 * scale)} />
    <span>clicked</span>
  </div>
);

const Scratch3HatKeyBlock = ({ keyLabel, scale = 1 }: { keyLabel: string; scale?: number }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(8 * scale),
      height: Math.round(50 * scale),
      padding: `0 ${Math.round(18 * scale)}px`,
      borderRadius: `${Math.round(28 * scale)}px ${Math.round(28 * scale)}px ${Math.round(10 * scale)}px ${Math.round(10 * scale)}px`,
      background: SCRATCH_EVENT,
      border: `2.8px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(18 * scale),
      fontWeight: 700,
      color: CPJ.charcoal,
      whiteSpace: 'nowrap',
    }}
  >
    <span>when</span>
    <span style={{ padding: `${Math.round(3 * scale)}px ${Math.round(12 * scale)}px`, borderRadius: 99, background: '#D99B00', color: CPJ.white, fontSize: Math.round(16 * scale) }}>
      {keyLabel}
    </span>
    <span>key pressed</span>
  </div>
);

const Scratch3StatementBlock = ({
  color,
  textColor = CPJ.white,
  scale = 1,
  children,
}: {
  color: string;
  textColor?: string;
  scale?: number;
  children: ReactNode;
}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(8 * scale),
      height: Math.round(44 * scale),
      padding: `0 ${Math.round(16 * scale)}px`,
      borderRadius: Math.round(10 * scale),
      background: color,
      border: `2.6px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(17 * scale),
      fontWeight: 700,
      color: textColor,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </div>
);

const Scratch3TouchingHexBlock = ({
  target = 'Clouds',
  scale = 1,
  highlightHex = false,
}: {
  target?: string;
  scale?: number;
  highlightHex?: boolean;
}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(8 * scale),
      height: Math.round(44 * scale),
      padding: `0 ${Math.round(20 * scale)}px`,
      background: SCRATCH_SENSING,
      color: CPJ.white,
      clipPath: 'polygon(14px 0%, calc(100% - 14px) 0%, 100% 50%, calc(100% - 14px) 100%, 14px 100%, 0% 50%)',
      filter: highlightHex ? `drop-shadow(0 0 12px ${CPJ.sunny})` : undefined,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(18 * scale),
      fontWeight: 700,
      whiteSpace: 'nowrap',
    }}
  >
    <span>touching</span>
    <span style={{ padding: `${Math.round(2 * scale)}px ${Math.round(10 * scale)}px`, borderRadius: 99, background: '#3D94B8', border: `2px solid ${CPJ.white}`, color: CPJ.white, fontSize: Math.round(16 * scale) }}>
      {target}
    </span>
    <span>?</span>
  </div>
);

const Scratch3IfThenCBlock = ({ condition, scale = 1, children }: { condition: ReactNode; scale?: number; children?: ReactNode }) => {
  const s = scale;
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      <div style={{ ...row, gap: Math.round(10 * s), minHeight: Math.round(50 * s), padding: `${Math.round(6 * s)}px ${Math.round(16 * s)}px`, borderRadius: `${Math.round(14 * s)}px ${Math.round(14 * s)}px ${Math.round(14 * s)}px 4px`, background: SCRATCH_CTRL, border: `2.8px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: Math.round(19 * s), fontWeight: 700, color: CPJ.charcoal }}>
        <span>if</span>
        {condition}
        <span>then</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'stretch' }}>
        <div style={{ width: Math.round(24 * s), background: SCRATCH_CTRL, borderLeft: `2.8px solid ${CPJ.charcoal}`, borderRight: `2px solid ${CPJ.charcoal}` }} />
        <div style={{ padding: `${Math.round(6 * s)}px 0 ${Math.round(6 * s)}px ${Math.round(8 * s)}px`, display: 'flex', flexDirection: 'column', gap: Math.round(5 * s) }}>{children}</div>
      </div>
      <div style={{ width: Math.round(165 * s), height: Math.round(26 * s), borderRadius: `4px ${Math.round(12 * s)}px ${Math.round(12 * s)}px ${Math.round(12 * s)}px`, background: SCRATCH_CTRL, border: `2.8px solid ${CPJ.charcoal}` }} />
    </div>
  );
};

const Scratch3ForeverCBlock = ({ children, scale = 1 }: { children: ReactNode; scale?: number }) => {
  const s = scale;
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      <div style={{ ...row, gap: Math.round(8 * s), height: Math.round(44 * s), padding: `0 ${Math.round(22 * s)}px`, borderRadius: `${Math.round(14 * s)}px ${Math.round(14 * s)}px ${Math.round(14 * s)}px 4px`, background: SCRATCH_CTRL, border: `2.8px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: Math.round(19 * s), fontWeight: 700, color: CPJ.charcoal }}>
        <span>forever</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'stretch' }}>
        <div style={{ width: Math.round(24 * s), background: SCRATCH_CTRL, borderLeft: `2.8px solid ${CPJ.charcoal}`, borderRight: `2px solid ${CPJ.charcoal}` }} />
        <div style={{ padding: `${Math.round(8 * s)}px 0 ${Math.round(8 * s)}px ${Math.round(8 * s)}px`, display: 'flex', flexDirection: 'column', gap: Math.round(6 * s) }}>{children}</div>
      </div>
      <div style={{ width: Math.round(210 * s), height: Math.round(28 * s), borderRadius: `4px ${Math.round(14 * s)}px ${Math.round(14 * s)}px ${Math.round(14 * s)}px`, background: SCRATCH_CTRL, border: `2.8px solid ${CPJ.charcoal}` }} />
    </div>
  );
};

// ============================================================================
// Interactive Authentic Scratch 3.0 Flyer Game Simulator (Slide 09)
// ============================================================================
const AuthenticScratch3FlyerUI = ({
  birdY,
  wingsUp,
  cloudPos,
  hitCloud,
  running,
  onMoveY,
  onToggleRun,
  width = '100%',
  height = '100%',
}: {
  birdY: number;
  wingsUp: boolean;
  cloudPos: { x: number; y: number };
  hitCloud: boolean;
  running: boolean;
  onMoveY: (dy: number) => void;
  onToggleRun: () => void;
  width?: number | string;
  height?: number | string;
}) => (
  <div
    style={{
      width,
      height,
      borderRadius: 24,
      border: `3px solid ${CPJ.skyLight}`,
      boxShadow: CPJ.softShadow,
      background: '#E5F0FF',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
    }}
  >
    <div
      style={{
        height: 42,
        background: SCRATCH_BLUE,
        padding: '0 16px',
        ...row,
        justifyContent: 'space-between',
        color: CPJ.white,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 16,
        fontWeight: 700,
        flexShrink: 0,
      }}
    >
      <span>Scratch 3.0 • Flyer Game Burung Terbang</span>
      <span style={{ padding: '3px 14px', borderRadius: 99, background: CPJ.sunnyBright, color: CPJ.charcoal, fontSize: 14 }}>
        Size Parrot: 50
      </span>
    </div>

    <div style={{ flex: 1, display: 'flex', minHeight: 0, padding: 10, gap: 10 }}>
      {/* Code Pane */}
      <div
        style={{
          flex: 1.05,
          borderRadius: 16,
          backgroundColor: CPJ.white,
          backgroundImage: 'radial-gradient(#D5DEED 1.5px, transparent 1.5px)',
          backgroundSize: '18px 18px',
          border: '2px solid #CBD5E1',
          padding: 10,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Scratch3HatKeyBlock keyLabel="up arrow" scale={0.58} />
            <Scratch3StatementBlock color={SCRATCH_BLUE} scale={0.58}><span>change y by (20)</span></Scratch3StatementBlock>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Scratch3HatKeyBlock keyLabel="down arrow" scale={0.58} />
            <Scratch3StatementBlock color={SCRATCH_BLUE} scale={0.58}><span>change y by (-20)</span></Scratch3StatementBlock>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Scratch3HatFlagBlock scale={0.62} />
          <Scratch3ForeverCBlock scale={0.6}>
            <div style={{ borderRadius: 10, boxShadow: hitCloud ? `0 0 0 3px ${CPJ.coral}` : undefined }}>
              <Scratch3IfThenCBlock scale={0.58} condition={<Scratch3TouchingHexBlock target="Clouds" scale={0.58} />}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Scratch3StatementBlock color={SCRATCH_SOUND} scale={0.58}><span>start sound [Boing]</span></Scratch3StatementBlock>
                  <Scratch3StatementBlock color={SCRATCH_LOOKS} scale={0.58}><span>say &quot;Awas awan!&quot; for (1)s</span></Scratch3StatementBlock>
                </div>
              </Scratch3IfThenCBlock>
            </div>
          </Scratch3ForeverCBlock>
        </div>
      </div>

      {/* Sky Stage */}
      <div style={{ flex: 1.1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ ...row, justifyContent: 'space-between' }}>
          <button
            type="button"
            onClick={onToggleRun}
            className="cpj-card-btn"
            style={{
              padding: '6px 14px',
              borderRadius: 99,
              background: running ? '#ECFDF5' : '#FEF9C3',
              border: `2px solid ${running ? CPJ.teal : CPJ.sunny}`,
              ...row,
              gap: 8,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            {running ? <RedStopSvg size={18} /> : <GreenFlagSvg size={18} />}
            <span>{running ? 'Jeda Awan' : 'Jalankan Awan!'}</span>
          </button>

          <span style={{ fontSize: 13, fontWeight: 700, color: CPJ.muted }}>
            Pakai Panah Atas/Bawah!
          </span>
        </div>

        <div
          style={{
            flex: 1,
            position: 'relative',
            borderRadius: 16,
            border: '2px solid #CBD5E1',
            background: 'linear-gradient(180deg, #60A5FA 0%, #BAE6FD 68%, #DCFCE7 100%)',
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', left: 20, top: 16 }}>
            <SunSvg size={44} />
          </div>

          <div
            style={{
              position: 'absolute',
              left: `${cloudPos.x}%`,
              top: `${cloudPos.y}%`,
              transform: 'translate(-50%, -50%)',
              transition: 'left 700ms linear, top 700ms linear',
            }}
          >
            <CloudObstacleSvg width={128} alertGlow={hitCloud} />
          </div>

          <div
            style={{
              position: 'absolute',
              left: '26%',
              top: `${birdY}%`,
              transform: 'translate(-50%, -50%)',
              transition: 'top 140ms ease-out',
            }}
          >
            {hitCloud && (
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  bottom: 84,
                  transform: 'translateX(-50%)',
                  padding: '5px 12px',
                  borderRadius: 14,
                  background: '#FEF2F2',
                  border: `2px solid ${CPJ.coral}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 15,
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  zIndex: 4,
                }}
              >
                Awas awan!
              </div>
            )}
            <ParrotSpriteSvg size={90} wingsUp={wingsUp} pilotGoggles />
          </div>
        </div>

        <div style={{ ...row, justifyContent: 'center', gap: 16 }}>
          <button
            type="button"
            onClick={() => onMoveY(-12)}
            className="cpj-card-btn"
            style={{
              padding: '8px 22px',
              borderRadius: 14,
              background: CPJ.white,
              border: `2.5px solid ${CPJ.skyLight}`,
              boxShadow: CPJ.softShadow,
              ...row,
              gap: 8,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 17,
              fontWeight: 700,
            }}
          >
            <DirArrowSvg dir="up" size={20} color={SCRATCH_BLUE} />
            <span>Terbang Naik</span>
          </button>
          <button
            type="button"
            onClick={() => onMoveY(12)}
            className="cpj-card-btn"
            style={{
              padding: '8px 22px',
              borderRadius: 14,
              background: CPJ.white,
              border: `2.5px solid ${CPJ.tealLight}`,
              boxShadow: CPJ.softShadow,
              ...row,
              gap: 8,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 17,
              fontWeight: 700,
            }}
          >
            <DirArrowSvg dir="down" size={20} color={CPJ.teal} />
            <span>Terbang Turun</span>
          </button>
        </div>
      </div>
    </div>
  </div>
);

// ============================================================================
// SLIDE 01 — Cover
// ============================================================================
const Slide01Cover: Page = () => {
  const live = useIsActivePage();
  const [wingsUp, setWingsUp] = useState(true);

  useEffect(() => {
    if (!live) return;
    const t = setInterval(() => setWingsUp((w) => !w), 260);
    return () => clearInterval(t);
  }, [live]);

  return (
    <CoverSlide
      title={
        <>
          Misi <Highlight color={CPJ.sunnyBright}>Terbang</Highlight>
          <br />
          <Highlight color={CPJ.skyLight}>Tinggi!</Highlight>
        </>
      }
      subtitle="Proyek Flyer Game: Kendali Burung & Hindari Awan"
      previews={[
        {
          label: 'Burung',
          borderColor: CPJ.coralLight,
          visual: <ParrotSpriteSvg size={78} wingsUp pilotGoggles />,
        },
        {
          label: 'Awan',
          borderColor: CPJ.sky,
          visual: <CloudObstacleSvg width={92} />,
        },
        {
          label: 'Sensor',
          borderColor: CPJ.teal,
          visual: <Scratch3TouchingHexBlock target="Clouds" scale={0.55} />,
        },
      ]}
      heroVisual={
        <div
          style={{
            width: '100%',
            height: 520,
            borderRadius: 28,
            background: 'linear-gradient(180deg, #60A5FA 0%, #BAE6FD 66%, #DCFCE7 100%)',
            border: `4px solid ${CPJ.skyLight}`,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', left: 28, top: 24 }}>
            <SunSvg size={58} />
          </div>
          <div style={{ position: 'absolute', right: 32, top: 56, animation: live ? 'cpj41-cloud-drift 4.2s ease-in-out infinite' : undefined }}>
            <CloudObstacleSvg width={175} />
          </div>
          <div style={{ position: 'absolute', right: 48, bottom: 56, animation: live ? 'cpj41-cloud-drift 3.4s ease-in-out infinite' : undefined }}>
            <CloudObstacleSvg width={145} />
          </div>
          <div style={{ position: 'absolute', left: 48, top: 155, animation: live ? 'cpj41-float 2.2s ease-in-out infinite' : undefined }}>
            <ParrotSpriteSvg size={190} wingsUp={wingsUp} pilotGoggles />
          </div>
        </div>
      }
      mascot="thumbs-up"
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
        Apa Misi <Highlight color={CPJ.skyLight}>Game Kita</Highlight> Hari Ini?
      </>
    }
    visual={
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 32,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            height: 520,
            borderRadius: 28,
            background: '#EFF6FF',
            border: `4px solid ${CPJ.skyLight}`,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.sky, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 1
          </span>
          <div style={{ ...row, gap: 16 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <DirArrowSvg dir="up" size={44} color={SCRATCH_BLUE} />
              <DirArrowSvg dir="down" size={44} color={CPJ.teal} />
            </div>
            <ParrotSpriteSvg size={150} wingsUp />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Terbang Naik &amp; Turun
          </span>
        </div>

        <div
          style={{
            height: 520,
            borderRadius: 28,
            background: '#FEF2F2',
            border: `4px solid ${CPJ.coralLight}`,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 2
          </span>
          <div style={{ ...centerCol, gap: 18 }}>
            <CloudObstacleSvg width={155} alertGlow />
            <Scratch3TouchingHexBlock target="Clouds" scale={0.98} />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Hindari Rintangan Awan
          </span>
        </div>
      </div>
    }
    descTitle="Misi Flyer Game:"
    bullets={[
      <>
        Kendalikan <InlineHighlight color={CPJ.skyLight}>burung</InlineHighlight> naik-turun
      </>,
      <>
        Awan <InlineHighlight>meluncur</InlineHighlight> otomatis
      </>,
      <>
        Pasang <InlineHighlight color="#FECACA">sensor awan</InlineHighlight>!
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Langkah #1: Siapkan 3 Bahan Utama Game!
// ============================================================================
const Slide03BahanUtama: Page = () => (
  <StandardSlide
    theme="sunnySky"
    title={
      <>
        Siapkan <Highlight color={CPJ.sunnyBright}>3 Bahan Utama</Highlight> Game!
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div
          style={{
            flex: 1,
            borderRadius: 24,
            border: `4px solid ${CPJ.skyLight}`,
            background: 'linear-gradient(180deg, #60A5FA 0%, #BAE6FD 72%, #DCFCE7 100%)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', left: 26, top: 20 }}>
            <SunSvg size={54} />
          </div>
          <div style={{ position: 'absolute', left: 130, top: 140 }}>
            <ParrotSpriteSvg size={135} wingsUp />
          </div>
          <div style={{ position: 'absolute', right: 90, top: 110 }}>
            <CloudObstacleSvg width={190} />
          </div>
        </div>

        <div
          style={{
            height: 100,
            borderRadius: 22,
            background: '#F8FAFC',
            border: `3px solid ${CPJ.skyLight}`,
            padding: '0 28px',
            ...row,
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
            Sprite: Parrot
          </span>
          <span style={{ padding: '10px 28px', borderRadius: 16, background: CPJ.sunnyBright, fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
            Size: 50
          </span>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.muted }}>
            Clouds
          </span>
        </div>
      </div>
    }
    descTitle="3 Bahan Utama:"
    bullets={[
      <>
        Latar <InlineHighlight color={CPJ.skyLight}>Blue Sky</InlineHighlight>
      </>,
      <>
        Burung <InlineHighlight>Parrot (Size 50)</InlineHighlight>
      </>,
      <>
        Rintangan <InlineHighlight color={CPJ.tealLight}>Clouds</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 04 — Jurus #1: Kemudi Terbang Naik & Turun!
// ============================================================================
const Slide04KemudiNaikTurun: Page = () => {
  const [birdOffset, setBirdOffset] = useState<'idle' | 'up' | 'down'>('idle');

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Atur <Highlight color={CPJ.skyLight}>Terbang Naik &amp; Turun!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 28,
            alignItems: 'stretch',
          }}
        >
          <button
            type="button"
            onClick={() => {
              playFlyerSound('flap');
              setBirdOffset('up');
            }}
            className="cpj-card-btn"
            style={{
              borderRadius: 28,
              background: '#EFF6FF',
              border: `4px solid ${birdOffset === 'up' ? SCRATCH_BLUE : CPJ.skyLight}`,
              boxShadow: CPJ.softShadow,
              padding: 28,
              ...centerCol,
              justifyContent: 'space-between',
            }}
          >
            <div style={{ ...row, gap: 12 }}>
              <DirArrowSvg dir="up" size={44} color={SCRATCH_BLUE} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#1D4ED8' }}>
                Terbang Naik
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
              <Scratch3HatKeyBlock keyLabel="up arrow" scale={1.0} />
              <Scratch3StatementBlock color={SCRATCH_BLUE} scale={1.0}>
                <span>change y by (20)</span>
              </Scratch3StatementBlock>
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
              Klik untuk tes naik (+20)
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              playFlyerSound('flap');
              setBirdOffset('down');
            }}
            className="cpj-card-btn"
            style={{
              borderRadius: 28,
              background: '#ECFDF5',
              border: `4px solid ${birdOffset === 'down' ? CPJ.teal : CPJ.tealLight}`,
              boxShadow: CPJ.softShadow,
              padding: 28,
              ...centerCol,
              justifyContent: 'space-between',
            }}
          >
            <div style={{ ...row, gap: 12 }}>
              <DirArrowSvg dir="down" size={44} color={CPJ.teal} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#047857' }}>
                Terbang Turun
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
              <Scratch3HatKeyBlock keyLabel="down arrow" scale={1.0} />
              <Scratch3StatementBlock color={SCRATCH_BLUE} scale={1.0}>
                <span>change y by (-20)</span>
              </Scratch3StatementBlock>
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
              Klik untuk tes turun (-20)
            </span>
          </button>
        </div>
      }
      descTitle={birdOffset === 'up' ? 'Naik +20!' : birdOffset === 'down' ? 'Turun -20!' : 'Kemudi Burung:'}
      bullets={[
        <>
          Panah Atas: <InlineHighlight color={CPJ.skyLight}>change y by 20</InlineHighlight>
        </>,
        <>
          Panah Bawah: <InlineHighlight color={CPJ.tealLight}>change y by -20</InlineHighlight>
        </>,
        <>Klik kartu untuk coba terbang</>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 05 — Jurus #2: Awan Meluncur Otomatis di Langit!
// ============================================================================
const Slide05AwanMeluncur: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Bikin <Highlight color={CPJ.orangeLight}>Awan Meluncur</Highlight> Terus!
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-around',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <div
            style={{
              width: '100%',
              height: 270,
              borderRadius: 24,
              border: `4px solid ${CPJ.skyLight}`,
              background: 'linear-gradient(180deg, #60A5FA 0%, #BAE6FD 100%)',
              position: 'relative',
              overflow: 'hidden',
              ...row,
              justifyContent: 'center',
            }}
          >
            <svg width="86%" height="44" viewBox="0 0 600 44" style={{ position: 'absolute' }}>
              <path d="M40 22 Q200 4 360 24 T560 22" fill="none" stroke={CPJ.white} strokeWidth={5} strokeDasharray="12 10" strokeLinecap="round" />
            </svg>
            <div style={{ animation: live ? 'cpj41-cloud-drift 3.4s ease-in-out infinite' : undefined }}>
              <CloudObstacleSvg width={185} />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
            <Scratch3HatFlagBlock scale={1.15} />
            <Scratch3ForeverCBlock scale={1.12}>
              <Scratch3StatementBlock color={SCRATCH_BLUE} scale={1.12}>
                <span>glide (2) secs to [random position]</span>
              </Scratch3StatementBlock>
            </Scratch3ForeverCBlock>
          </div>
        </div>
      }
      descTitle="Kode Awan:"
      bullets={[
        <>
          Pilih Sprite <InlineHighlight color={CPJ.skyLight}>Clouds</InlineHighlight>
        </>,
        <>
          Pakai <InlineHighlight color={CPJ.orangeLight}>forever</InlineHighlight> + glide (2) secs
        </>,
        <>Meluncur acak tanpa henti</>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Blok Apa untuk Radar Awan?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Blok Mana Untuk <Highlight color={CPJ.sunnyBright}>Deteksi Awan?</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 32,
            alignItems: 'stretch',
          }}
        >
          <button
            type="button"
            onClick={() => {
              playFlyerSound('win');
              setPicked('A');
            }}
            className="cpj-card-btn"
            style={{
              borderRadius: 28,
              background: picked === 'A' ? '#ECFDF5' : '#F8FAFC',
              border: `4px solid ${picked === 'A' ? CPJ.teal : CPJ.skyLight}`,
              boxShadow: CPJ.softShadow,
              padding: 28,
              ...centerCol,
              justifyContent: 'space-between',
            }}
          >
            <span style={{ padding: '8px 22px', borderRadius: 99, background: CPJ.tealLight, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
              PILIHAN A
            </span>

            <div style={{ ...centerCol, gap: 16 }}>
              <CloudObstacleSvg width={120} />
              <Scratch3TouchingHexBlock target="Clouds" scale={1.18} highlightHex={picked === 'A'} />
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
              Sensor Touching
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              playFlyerSound('boing');
              setPicked('B');
            }}
            className="cpj-card-btn"
            style={{
              borderRadius: 28,
              background: picked === 'B' ? '#FEF2F2' : '#F8FAFC',
              border: `4px solid ${picked === 'B' ? CPJ.coral : CPJ.skyLight}`,
              boxShadow: CPJ.softShadow,
              padding: 28,
              ...centerCol,
              justifyContent: 'space-between',
              animation: picked === 'B' ? 'cpj41-shake 320ms ease' : undefined,
            }}
          >
            <span style={{ padding: '8px 22px', borderRadius: 99, background: '#FECACA', fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
              PILIHAN B
            </span>

            <Scratch3StatementBlock color={SCRATCH_BLUE} scale={0.96}>
              <span>glide (2) secs to [random position]</span>
            </Scratch3StatementBlock>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
              Blok Glide
            </span>
          </button>
        </div>
      }
      descTitle={
        picked === 'A' ? (
          <>
            Tepat <Highlight color={CPJ.tealLight}>Sekali!</Highlight>
          </>
        ) : picked === 'B' ? (
          <>
            Coba <Highlight color={CPJ.pinkLight}>Lagi Ya!</Highlight>
          </>
        ) : (
          'Ayo Tebak!'
        )
      }
      bullets={[
        <>
          Pilih blok <InlineHighlight color={CPJ.tealLight}>A</InlineHighlight> atau{' '}
          <InlineHighlight color={CPJ.pinkLight}>B</InlineHighlight>
        </>,
        picked === 'A' ? (
          <>
            <InlineHighlight color={CPJ.tealLight}>touching [Clouds]</InlineHighlight> radar sentuhan
          </>
        ) : picked === 'B' ? (
          <>
            <InlineHighlight color="#FECACA">glide</InlineHighlight> untuk meluncur
          </>
        ) : (
          <>Cari blok segi enam radar</>
        ),
      ]}
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Jurus #3: Radar Sensor & Kepakan Sayap Burung!
// ============================================================================
const Slide07SayapDanSensor: Page = () => {
  const live = useIsActivePage();
  const [wingsUp, setWingsUp] = useState(true);

  useEffect(() => {
    if (!live) return;
    const t = setInterval(() => setWingsUp((w) => !w), 280);
    return () => clearInterval(t);
  }, [live]);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Pasang <Highlight color={CPJ.lavenderLight}>Sayap</Highlight> &amp;{' '}
          <Highlight color={CPJ.pinkLight}>Radar Sensor!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 28,
            alignItems: 'stretch',
          }}
        >
          <div
            style={{
              borderRadius: 28,
              background: '#F3EEFF',
              border: `4px solid ${CPJ.lavenderLight}`,
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <div style={{ ...row, gap: 12 }}>
              <ParrotSpriteSvg size={72} wingsUp={wingsUp} />
              <span style={{ padding: '6px 18px', borderRadius: 99, background: CPJ.lavender, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                Kepakan Sayap
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
              <Scratch3HatFlagBlock scale={0.85} />
              <Scratch3ForeverCBlock scale={0.85}>
                <Scratch3StatementBlock color={SCRATCH_LOOKS} scale={0.85}>
                  <span>next costume</span>
                </Scratch3StatementBlock>
                <Scratch3StatementBlock color={SCRATCH_CTRL} textColor={CPJ.charcoal} scale={0.85}>
                  <span>wait (0.2) seconds</span>
                </Scratch3StatementBlock>
              </Scratch3ForeverCBlock>
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
              Sayap mengepak terus
            </span>
          </div>

          <div
            style={{
              borderRadius: 28,
              background: '#FEF2F2',
              border: `4px solid ${CPJ.coralLight}`,
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '6px 18px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
              Radar Awan
            </span>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
              <Scratch3HatFlagBlock scale={0.78} />
              <Scratch3ForeverCBlock scale={0.76}>
                <Scratch3IfThenCBlock scale={0.74} condition={<Scratch3TouchingHexBlock target="Clouds" scale={0.74} />}>
                  <Scratch3StatementBlock color={SCRATCH_SOUND} scale={0.74}>
                    <span>start sound [Boing]</span>
                  </Scratch3StatementBlock>
                  <Scratch3StatementBlock color={SCRATCH_LOOKS} scale={0.74}>
                    <span>say [Awas awan!] for (1)s</span>
                  </Scratch3StatementBlock>
                </Scratch3IfThenCBlock>
              </Scratch3ForeverCBlock>
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: '#B91C1C' }}>
              Kena awan bunyi &amp; bicara
            </span>
          </div>
        </div>
      }
      descTitle="Kode Parrot:"
      bullets={[
        <>
          Sayap: <InlineHighlight color={CPJ.lavenderLight}>next costume</InlineHighlight> + wait
        </>,
        <>
          Radar: <InlineHighlight color="#FECACA">if touching Clouds</InlineHighlight>
        </>,
        <>Kena awan ada peringatan!</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Jagoan Pembuat Flyer Game (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsFlyer: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Rahasia Game Terbangmu <Highlight color={CPJ.tealLight}>Makin Asyik!</Highlight>
      </>
    }
    visual={
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 32,
          alignItems: 'stretch',
        }}
      >
        <div
          style={{
            borderRadius: 28,
            background: '#ECFDF5',
            border: `4px solid ${CPJ.tealLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 26px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
            BOLEH
          </span>

          <div style={{ width: '100%', height: 260, borderRadius: 24, background: 'linear-gradient(180deg, #93C5FD 0%, #E0F2FE 100%)', ...row, justifyContent: 'space-around' }}>
            <ParrotSpriteSvg size={98} wingsUp />
            <CloudObstacleSvg width={140} />
          </div>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#047857' }}>
            Size Burung 50 + touching Clouds
          </span>
        </div>

        <div
          style={{
            borderRadius: 28,
            background: '#FEF2F2',
            border: `4px solid ${CPJ.coralLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 26px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
            JANGAN
          </span>

          <ParrotSpriteSvg size={220} wingsUp={false} />

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#B91C1C' }}>
            Jangan burung terlalu besar
          </span>
        </div>
      </div>
    }
    descTitle="Tips Flyer Game:"
    bullets={[
      <>
        Kecilkan burung (<InlineHighlight color={CPJ.tealLight}>Size: 50</InlineHighlight>)
      </>,
      <>
        Pilih <InlineHighlight color={CPJ.skyLight}>Clouds</InlineHighlight> di sensor
      </>,
      <>
        Bungkus if di dalam <InlineHighlight color="#FECACA">forever</InlineHighlight>
      </>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Mainkan Game Terbang Tinggi!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const live = useIsActivePage();
  const [birdY, setBirdY] = useState(50);
  const [wingsUp, setWingsUp] = useState(true);
  const [running, setRunning] = useState(true);
  const [cloudPos, setCloudPos] = useState({ x: 76, y: 42 });

  const hitCloud = Math.hypot(26 - cloudPos.x, birdY - cloudPos.y) < 19;

  useEffect(() => {
    if (!live || !running) return;
    const flapTimer = setInterval(() => setWingsUp((w) => !w), 240);
    const cloudTargets = [
      { x: 78, y: 26 },
      { x: 30, y: 36 },
      { x: 72, y: 72 },
      { x: 28, y: 66 },
    ];
    let idx = 0;
    const glideTimer = setInterval(() => {
      idx = (idx + 1) % cloudTargets.length;
      setCloudPos(cloudTargets[idx]);
    }, 1700);
    return () => {
      clearInterval(flapTimer);
      clearInterval(glideTimer);
    };
  }, [live, running]);

  useEffect(() => {
    if (live && hitCloud) {
      playFlyerSound('boing');
    }
  }, [live, hitCloud]);

  const moveBirdY = (dy: number) => {
    playFlyerSound('flap');
    setBirdY((prev) => Math.max(16, Math.min(84, prev + dy)));
  };

  useEffect(() => {
    if (!live) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') { e.preventDefault(); moveBirdY(-12); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); moveBirdY(12); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [live]);

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight color={CPJ.tealLight}>Game Burung Terbang!</Highlight>
        </>
      }
      visual={
        <AuthenticScratch3FlyerUI
          birdY={birdY}
          wingsUp={wingsUp}
          cloudPos={cloudPos}
          hitCloud={hitCloud}
          running={live && running}
          onMoveY={moveBirdY}
          onToggleRun={() => setRunning((r) => !r)}
          width="100%"
          height="100%"
        />
      }
      descTitle="3 Langkah Praktik:"
      bullets={[
        <>
          1. Siapkan <InlineHighlight color={CPJ.skyLight}>Parrot (50) &amp; Clouds</InlineHighlight>
        </>,
        <>
          2. Pasang <InlineHighlight>kemudi, glide, sensor</InlineHighlight>
        </>,
        <>
          3. Tekan <InlineHighlight color={CPJ.tealLight}>Panah Atas/Bawah</InlineHighlight>
        </>,
      ]}
      mascot={hitCloud ? 'thinking' : 'thumbs-up'}
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 41
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu Pembuat <Highlight color={CPJ.sunnyBright}>Flyer Game Hebat!</Highlight>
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
            justifyContent: 'center',
            gap: 28,
            textAlign: 'center',
          }}
        >
          <div style={{ ...row, gap: 34, animation: live ? 'cpj41-float 2.6s ease-in-out infinite' : undefined }}>
            <svg width={240} height={230} viewBox="0 0 220 210">
              <path d="M40 90 L8 72 L22 104 L46 112 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
              <path d="M180 90 L212 72 L198 104 L174 112 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
              <path d="M77 128 L57 195 L87 180 L101 198 L111 135 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <path d="M143 128 L163 195 L133 180 L119 198 L109 135 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="110" cy="96" r="70" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
              <circle cx="110" cy="96" r="54" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={3.2} />
              <path
                d="M78 112 C69 112, 65 103, 71 96 C70 86, 80 81, 89 85 C94 74, 112 73, 118 84 C129 82, 139 89, 136 100 C141 106, 135 112, 126 112 Z"
                fill={CPJ.white}
                stroke={CPJ.charcoal}
                strokeWidth={3.2}
                strokeLinejoin="round"
              />
              <polygon points="146,56 150,65 160,67 153,74 155,84 146,79 137,84 139,74 132,67 142,65" fill={CPJ.coral} stroke={CPJ.white} strokeWidth={2} />
            </svg>

            <ParrotSpriteSvg size={185} wingsUp pilotGoggles />
            <ScratchCatSvg size={175} waving />
          </div>

          <div
            style={{
              padding: '16px 38px',
              borderRadius: 99,
              background: CPJ.sunnyBright,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 34,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Lencana Master Flyer Game Scratch 3.0
          </div>
        </div>
      }
      descTitle="Pilot Juara!"
      bullets={[
        <>
          Gabungkan <InlineHighlight color={CPJ.skyLight}>Keyboard</InlineHighlight>
        </>,
        <>
          Gerak <InlineHighlight>otomatis</InlineHighlight> awan
        </>,
        <>
          Pasang <InlineHighlight color="#FECACA">sensor sentuhan!</InlineHighlight>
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
  `Selamat datang di Pertemuan 41 — Misi Terbang Tinggi (Flyer Game)! 🦜☁️
Hari ini anak-anak membuat game Flyer pertama di Scratch 3.0: mengendalikan Burung Kakaktua terbang naik-turun menghindari rintangan Awan!`,

  `Dua misi seru hari ini:
1. Mengendalikan Burung terbang naik & turun memakai panah keyboard.
2. Menghindari rintangan Awan yang meluncur otomatis memakai sensor sentuhan!`,

  `Langkah 1 — Siapkan 3 Bahan Utama Game:
- Latar panggung: Langit Biru (Blue Sky)
- Sprite Parrot: ubah Size jadi 50 biar mungil dan lincah!
- Sprite Clouds sebagai rintangan awan.`,

  `Jurus 1 — Kemudi Terbang Naik & Turun:
- when [up arrow] key pressed -> change y by (20) untuk Terbang Naik!
- when [down arrow] key pressed -> change y by (-20) untuk Terbang Turun!`,

  `Jurus 2 — Awan Meluncur Otomatis:
Ketuk Sprite Clouds, lalu rangkai: when Bendera clicked -> forever memeluk glide (2) secs to [random position]!`,

  `Permainan Cepat! Ayo tebak bersama:
Blok mana yang memberi tahu Burung kalau menyentuh Awan — Pilihan A (Sensor Segi Enam touching [Clouds]?) atau Pilihan B (Blok Meluncur glide)?`,

  `Jurus 3 — Pasang Sayap & Radar Sensor pada Parrot:
- Kepakan Sayap: forever -> next costume + wait (0.2) seconds.
- Radar Awan: forever -> if <touching [Clouds]?> then -> start sound [Boing] + say [Awas awan!] for (1) seconds.`,

  `Tips Jagoan Pembuat Flyer Game:
BOLEH mengecilkan Burung jadi Size 50 dan pilih nama Clouds di blok touching.
JANGAN biarkan Burung terlalu besar memenuhi layar, dan jangan lupa membungkus if di dalam forever!`,

  `Misi Praktik Game Burung Terbang!
Gunakan tombol Panah Atas & Panah Bawah di keyboard (atau tombol klik di layar) untuk menerbangkan Parrot dan menghindari Awan yang meluncur otomatis!`,

  `Hore! Kamu Pilot & Pembuat Flyer Game Hebat! 🎉🏅
Selamat meraih Lencana Master Flyer Game Scratch 3.0 karena berhasil menggabungkan Keyboard, Gerak Otomatis, & Sensor!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 41 — Misi Terbang Tinggi (Flyer Game)!',
  createdAt: '2026-11-16T15:50:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03BahanUtama,
  Slide04KemudiNaikTurun,
  Slide05AwanMeluncur,
  Slide06AyoTebak,
  Slide07SayapDanSensor,
  Slide08TipsFlyer,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
