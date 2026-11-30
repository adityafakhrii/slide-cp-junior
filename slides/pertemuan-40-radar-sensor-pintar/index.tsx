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
const SLIDE_ID = 'pertemuan-40-radar-sensor-pintar';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj40-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-9px); }
}
@keyframes cpj40-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-2deg); }
  75% { transform: translateX(7px) rotate(2deg); }
}
@keyframes cpj40-radar {
  0% { transform: scale(0.8); opacity: 0.9; }
  100% { transform: scale(1.45); opacity: 0; }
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

/** Happy prize collect sound or playful rock boing sound via Web Audio API */
function playSensorSound(kind: 'star' | 'rock' | 'ping') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    if (kind === 'star') {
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
    } else if (kind === 'rock') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.22);
      gain.gain.setValueAtTime(0.22, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.26);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.18);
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

const DirArrowSvg = ({ dir, size = 24 }: { dir: 'up' | 'down' | 'left' | 'right'; size?: number }) => {
  const rot = dir === 'up' ? 0 : dir === 'right' ? 90 : dir === 'down' ? 180 : -90;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M12 19V5M6 11L12 5L18 11" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const ArrowDownSvg = ({ size = 36 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 4V19M6 13L12 19L18 13" stroke={SCRATCH_SENSING} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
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

const StarPrizeSvg = ({ size = 76 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 90 90" fill="none">
    <polygon
      points="45,7 55,30 80,33 62,50 67,75 45,63 23,75 28,50 10,33 35,30"
      fill={CPJ.sunny}
      stroke={CPJ.charcoal}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <circle cx="38" cy="42" r="3.1" fill={CPJ.charcoal} />
    <circle cx="52" cy="42" r="3.1" fill={CPJ.charcoal} />
    <path d="M40 50 Q45 55 50 50" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinecap="round" fill="none" />
  </svg>
);

const RockObstacleSvg = ({ size = 78 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 90 90" fill="none">
    <ellipse cx="45" cy="76" rx="30" ry="7" fill="rgba(30,30,44,0.16)" />
    <path
      d="M16 68 L22 36 L40 22 L62 28 L76 48 L72 68 Z"
      fill="#94A3B8"
      stroke={CPJ.charcoal}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <path d="M27 42 L40 28 L56 34 L45 48 Z" fill="#CBD5E1" />
    <path d="M32 52 L40 48 M52 52 L60 48" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" />
    <path d="M38 60 Q45 56 52 60" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinecap="round" fill="none" />
  </svg>
);

const RadarWaveRings = ({ color = SCRATCH_SENSING, active = true }: { color?: string; active?: boolean }) => (
  <svg
    width={140}
    height={140}
    viewBox="0 0 140 140"
    style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none' }}
  >
    <circle
      cx="70"
      cy="70"
      r="44"
      fill="none"
      stroke={color}
      strokeWidth={3.5}
      strokeDasharray="8 6"
      style={{ transformOrigin: '70px 70px', animation: active ? 'cpj40-radar 1.7s ease-out infinite' : undefined }}
    />
    <circle cx="70" cy="70" r="58" fill="none" stroke={color} strokeWidth={2.5} opacity={0.45} />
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

/** Light-blue Scratch 3.0 hexagonal Sensing block */
const Scratch3TouchingHexBlock = ({
  target = 'Star',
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
    <span
      style={{
        padding: `${Math.round(2 * scale)}px ${Math.round(10 * scale)}px`,
        borderRadius: 99,
        background: '#3D94B8',
        border: `2px solid ${CPJ.white}`,
        color: CPJ.white,
        fontSize: Math.round(16 * scale),
      }}
    >
      {target}
    </span>
    <span>?</span>
  </div>
);

/** Orange Scratch 3.0 Control C-block: if < condition > then */
const Scratch3IfThenCBlock = ({
  condition,
  emptySlot = false,
  glowSlot = false,
  scale = 1,
  children,
}: {
  condition?: ReactNode;
  emptySlot?: boolean;
  glowSlot?: boolean;
  scale?: number;
  children?: ReactNode;
}) => {
  const s = scale;
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      <div
        style={{
          ...row,
          gap: Math.round(10 * s),
          minHeight: Math.round(54 * s),
          padding: `${Math.round(6 * s)}px ${Math.round(16 * s)}px`,
          borderRadius: `${Math.round(14 * s)}px ${Math.round(14 * s)}px ${Math.round(14 * s)}px 4px`,
          background: SCRATCH_CTRL,
          border: `3px solid ${CPJ.charcoal}`,
          fontFamily: 'var(--osd-font-display)',
          fontSize: Math.round(20 * s),
          fontWeight: 700,
          color: CPJ.charcoal,
        }}
      >
        <span>if</span>
        {condition ? (
          condition
        ) : (
          <div
            style={{
              width: Math.round(115 * s),
              height: Math.round(38 * s),
              background: emptySlot && glowSlot ? CPJ.sunnyBright : '#A86E08',
              clipPath: 'polygon(14px 0%, calc(100% - 14px) 0%, 100% 50%, calc(100% - 14px) 100%, 14px 100%, 0% 50%)',
            }}
          />
        )}
        <span>then</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'stretch' }}>
        <div
          style={{
            width: Math.round(26 * s),
            background: SCRATCH_CTRL,
            borderLeft: `3px solid ${CPJ.charcoal}`,
            borderRight: `2px solid ${CPJ.charcoal}`,
          }}
        />
        <div style={{ padding: `${Math.round(8 * s)}px 0 ${Math.round(8 * s)}px ${Math.round(8 * s)}px`, minHeight: Math.round(44 * s), ...row }}>
          {children}
        </div>
      </div>

      <div
        style={{
          width: Math.round(170 * s),
          height: Math.round(26 * s),
          borderRadius: `4px ${Math.round(12 * s)}px ${Math.round(12 * s)}px ${Math.round(12 * s)}px`,
          background: SCRATCH_CTRL,
          border: `3px solid ${CPJ.charcoal}`,
        }}
      />
    </div>
  );
};

/** Scratch 3.0 Orange forever C-block wrapping children */
const Scratch3ForeverCBlock = ({ children, scale = 1 }: { children: ReactNode; scale?: number }) => {
  const s = scale;
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      <div
        style={{
          ...row,
          gap: Math.round(8 * s),
          height: Math.round(44 * s),
          padding: `0 ${Math.round(22 * s)}px`,
          borderRadius: `${Math.round(14 * s)}px ${Math.round(14 * s)}px ${Math.round(14 * s)}px 4px`,
          background: SCRATCH_CTRL,
          border: `2.8px solid ${CPJ.charcoal}`,
          fontFamily: 'var(--osd-font-display)',
          fontSize: Math.round(19 * s),
          fontWeight: 700,
          color: CPJ.charcoal,
        }}
      >
        <span>forever</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'stretch' }}>
        <div
          style={{
            width: Math.round(26 * s),
            background: SCRATCH_CTRL,
            borderLeft: `2.8px solid ${CPJ.charcoal}`,
            borderRight: `2px solid ${CPJ.charcoal}`,
          }}
        />
        <div style={{ padding: `${Math.round(8 * s)}px 0 ${Math.round(8 * s)}px ${Math.round(8 * s)}px`, display: 'flex', flexDirection: 'column', gap: Math.round(6 * s) }}>
          {children}
        </div>
      </div>
      <div
        style={{
          width: Math.round(215 * s),
          height: Math.round(28 * s),
          borderRadius: `4px ${Math.round(14 * s)}px ${Math.round(14 * s)}px ${Math.round(14 * s)}px`,
          background: SCRATCH_CTRL,
          border: `2.8px solid ${CPJ.charcoal}`,
        }}
      />
    </div>
  );
};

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

// ============================================================================
// Interactive Authentic Scratch 3.0 Radar Sensor Simulator (Slide 09)
// ============================================================================
const AuthenticScratch3SensorUI = ({
  catPos,
  onMove,
  onReset,
  hitStatus,
  score,
  width = '100%',
  height = '100%',
}: {
  catPos: { x: number; y: number };
  onMove: (dx: number, dy: number) => void;
  onReset: () => void;
  hitStatus: 'none' | 'star' | 'rock';
  score: number;
  width?: number | string;
  height?: number | string;
}) => {
  const starPos = { x: 80, y: 24 };
  const rockPos = { x: 74, y: 74 };

  return (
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
        <span>Scratch 3.0 • Radar Sensor Aktif</span>
        <span style={{ padding: '3px 14px', borderRadius: 99, background: CPJ.sunnyBright, color: CPJ.charcoal, fontSize: 14 }}>
          Bintang: {score}
        </span>
      </div>

      <div style={{ flex: 1, display: 'flex', minHeight: 0, padding: 10, gap: 10 }}>
        {/* Left Code Workspace */}
        <div
          style={{
            flex: 1.05,
            borderRadius: 16,
            backgroundColor: CPJ.white,
            backgroundImage: 'radial-gradient(#D5DEED 1.5px, transparent 1.5px)',
            backgroundSize: '18px 18px',
            border: '2px solid #CBD5E1',
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            overflow: 'hidden',
          }}
        >
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 13, fontWeight: 700, color: CPJ.muted, marginBottom: 4 }}>
            Skrip Radar Sensor
          </div>
          <Scratch3HatFlagBlock scale={0.68} />
          <Scratch3ForeverCBlock scale={0.66}>
            <div style={{ borderRadius: 10, boxShadow: hitStatus === 'star' ? `0 0 0 3px ${CPJ.teal}` : undefined }}>
              <Scratch3IfThenCBlock scale={0.64} condition={<Scratch3TouchingHexBlock target="Star" scale={0.64} />}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <Scratch3StatementBlock color={SCRATCH_SOUND} scale={0.64}>
                    <span>start sound [Collect]</span>
                  </Scratch3StatementBlock>
                  <Scratch3StatementBlock color={SCRATCH_LOOKS} scale={0.64}>
                    <span>say &quot;Hore, bintang!&quot;</span>
                  </Scratch3StatementBlock>
                </div>
              </Scratch3IfThenCBlock>
            </div>
            <div style={{ borderRadius: 10, boxShadow: hitStatus === 'rock' ? `0 0 0 3px ${CPJ.coral}` : undefined }}>
              <Scratch3IfThenCBlock scale={0.64} condition={<Scratch3TouchingHexBlock target="Rocks" scale={0.64} />}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <Scratch3StatementBlock color={SCRATCH_SOUND} scale={0.64}>
                    <span>start sound [Boing]</span>
                  </Scratch3StatementBlock>
                  <Scratch3StatementBlock color={SCRATCH_LOOKS} scale={0.64}>
                    <span>say &quot;Ups, awas batu!&quot;</span>
                  </Scratch3StatementBlock>
                </div>
              </Scratch3IfThenCBlock>
            </div>
          </Scratch3ForeverCBlock>
        </div>

        {/* Right Interactive Stage */}
        <div style={{ flex: 1.1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ ...row, justifyContent: 'space-between', gap: 6 }}>
            <button
              type="button"
              onClick={onReset}
              className="cpj-card-btn"
              style={{
                padding: '6px 12px',
                borderRadius: 99,
                background: CPJ.white,
                border: `2px solid ${CPJ.teal}`,
                ...row,
                gap: 6,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              <GreenFlagSvg size={16} />
              <span>Reset</span>
            </button>
            <div style={{ ...row, gap: 6 }}>
              {(['star', 'rock'] as const).map((kind) => (
                <button
                  key={kind}
                  type="button"
                  onClick={() => onMove(kind === 'star' ? 999 : -999, 0)}
                  className="cpj-card-btn"
                  style={{
                    padding: '6px 12px',
                    borderRadius: 99,
                    border: `2px solid ${kind === 'star' ? CPJ.sunny : CPJ.coralLight}`,
                    background: kind === 'star' ? '#FEF9C3' : '#FEF2F2',
                    fontSize: 12,
                    fontWeight: 800,
                  }}
                >
                  {kind === 'star' ? 'Sentuh Bintang' : 'Sentuh Batu'}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              flex: 1,
              position: 'relative',
              borderRadius: 16,
              border: '2px solid #CBD5E1',
              background: 'linear-gradient(180deg, #DCFCE7 0%, #FEF9C3 100%)',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 70, background: '#86EFAC' }} />

            <div style={{ position: 'absolute', left: `${starPos.x}%`, top: `${starPos.y}%`, transform: 'translate(-50%, -50%)', filter: hitStatus === 'star' ? `drop-shadow(0 0 18px ${CPJ.sunny})` : undefined }}>
              <StarPrizeSvg size={76} />
            </div>

            <div style={{ position: 'absolute', left: `${rockPos.x}%`, top: `${rockPos.y}%`, transform: 'translate(-50%, -50%)', filter: hitStatus === 'rock' ? `drop-shadow(0 0 14px ${CPJ.coral})` : undefined }}>
              <RockObstacleSvg size={78} />
            </div>

            <div
              style={{
                position: 'absolute',
                left: `${catPos.x}%`,
                top: `${catPos.y}%`,
                transform: 'translate(-50%, -50%)',
                transition: 'left 130ms ease-out, top 130ms ease-out',
              }}
            >
              <RadarWaveRings color={hitStatus === 'star' ? CPJ.teal : hitStatus === 'rock' ? CPJ.coral : SCRATCH_SENSING} active />
              {hitStatus !== 'none' && (
                <div
                  style={{
                    position: 'absolute',
                    left: '50%',
                    bottom: 92,
                    transform: 'translateX(-50%)',
                    padding: '6px 12px',
                    borderRadius: 14,
                    background: hitStatus === 'star' ? '#ECFDF5' : '#FEF2F2',
                    border: `2px solid ${hitStatus === 'star' ? CPJ.teal : CPJ.coral}`,
                    color: CPJ.charcoal,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 15,
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                    zIndex: 4,
                  }}
                >
                  {hitStatus === 'star' ? 'Hore, dapat bintang!' : 'Ups, awas batu!'}
                </div>
              )}
              <ScratchCatSvg size={94} waving={hitStatus === 'star'} />
            </div>
          </div>

          <div style={{ ...row, justifyContent: 'center', gap: 12 }}>
            {[
              { dir: 'left' as const, dx: -10, dy: 0 },
              { dir: 'up' as const, dx: 0, dy: -12 },
              { dir: 'down' as const, dx: 0, dy: 12 },
              { dir: 'right' as const, dx: 10, dy: 0 },
            ].map((btn) => (
              <button
                key={btn.dir}
                type="button"
                onClick={() => onMove(btn.dx, btn.dy)}
                className="cpj-card-btn"
                style={{
                  width: 56,
                  height: 44,
                  borderRadius: 12,
                  background: CPJ.white,
                  border: `2.5px solid ${CPJ.skyLight}`,
                  boxShadow: CPJ.softShadow,
                  ...centerCol,
                }}
              >
                <DirArrowSvg dir={btn.dir} size={22} />
              </button>
            ))}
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
          <Highlight color={CPJ.sunnyBright}>Radar Sensor</Highlight>
          <br />
          Pintar!
        </>
      }
      subtitle="Logika Sebab-Akibat Sentuh Hadiah & Rintangan"
      previews={[
        {
          label: 'Kondisi',
          borderColor: CPJ.orange,
          visual: <Scratch3IfThenCBlock scale={0.55} emptySlot glowSlot />,
        },
        {
          label: 'Sensor',
          borderColor: CPJ.sky,
          visual: <Scratch3TouchingHexBlock target="Star" scale={0.62} />,
        },
        {
          label: 'Hadiah',
          borderColor: CPJ.sunny,
          visual: (
            <div style={{ ...row, gap: 6 }}>
              <StarPrizeSvg size={54} />
              <RockObstacleSvg size={54} />
            </div>
          ),
        },
      ]}
      heroVisual={
        <div
          style={{
            width: '100%',
            height: 520,
            borderRadius: 28,
            background: 'linear-gradient(180deg, #E0F2FE 0%, #FEF9C3 100%)',
            border: `4px solid ${CPJ.skyLight}`,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', right: 44, top: 48, animation: live ? 'cpj40-float 2.8s ease-in-out infinite' : undefined }}>
            <StarPrizeSvg size={120} />
          </div>
          <div style={{ position: 'absolute', right: 44, bottom: 48 }}>
            <RockObstacleSvg size={120} />
          </div>
          <div style={{ position: 'absolute', left: 56, top: '50%', transform: 'translateY(-50%)', width: 200, height: 200, ...centerCol }}>
            <RadarWaveRings color={SCRATCH_SENSING} active={live} />
            <ScratchCatSvg size={175} waving />
          </div>
        </div>
      }
      mascot="detective"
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
        Apa <Highlight color={CPJ.skyLight}>Misi Kita</Highlight> Hari Ini?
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
            background: '#FFF7ED',
            border: `4px solid ${CPJ.orangeLight}`,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.orange, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 1
          </span>
          <Scratch3IfThenCBlock scale={1.0} emptySlot glowSlot />
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Blok Kondisi if ... then
          </span>
        </div>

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
          <span style={{ padding: '8px 24px', borderRadius: 99, background: SCRATCH_SENSING, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 2
          </span>
          <div style={{ ...centerCol, gap: 18 }}>
            <Scratch3TouchingHexBlock target="Star" scale={1.1} />
            <div style={{ ...row, gap: 22 }}>
              <StarPrizeSvg size={82} />
              <RockObstacleSvg size={82} />
            </div>
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Sensor Hadiah &amp; Batu
          </span>
        </div>
      </div>
    }
    descTitle="Misi Sensor:"
    bullets={[
      <>
        Kenali blok <InlineHighlight color={CPJ.orangeLight}>if ... then</InlineHighlight>
      </>,
      <>
        Pasang sensor <InlineHighlight color={CPJ.skyLight}>touching</InlineHighlight>
      </>,
      <>Deteksi bintang &amp; batu!</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Blok Oranye if ... then (Jika ... Maka)
// ============================================================================
const Slide03BlokIf: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Blok Oranye: <Highlight color={CPJ.orangeLight}>if ... then</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: '#FFF7ED',
            border: `4px solid ${CPJ.orangeLight}`,
            ...centerCol,
            gap: 28,
          }}
        >
          <span style={{ padding: '10px 26px', borderRadius: 99, background: SCRATCH_CTRL, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
            Mulut Blok Kondisi (Jika ... Maka)
          </span>

          <div style={{ animation: live ? 'cpj40-float 2.8s ease-in-out infinite' : undefined }}>
            <Scratch3IfThenCBlock scale={1.5} emptySlot glowSlot>
              <div style={{ padding: '10px 22px', borderRadius: 12, background: '#FEF3C7', border: `2.5px dashed ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: CPJ.muted }}>
                Aksi di dalam sini!
              </div>
            </Scratch3IfThenCBlock>
          </div>
        </div>
      }
      descTitle="Blok Control:"
      bullets={[
        <>
          <InlineHighlight color={CPJ.orangeLight}>if (Jika)</InlineHighlight>: syarat segi enam
        </>,
        <>
          <InlineHighlight>then (Maka)</InlineHighlight>: aksi di dalam
        </>,
        <>Seperti aturan sebab-akibat</>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 04 — Blok Biru Muda touching [Objek] (Sensing)
// ============================================================================
const Slide04BlokTouching: Page = () => {
  const [selectedTarget, setSelectedTarget] = useState<'Star' | 'Rocks'>('Star');

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Blok Biru Muda: <Highlight color={CPJ.skyLight}>touching [Objek]?</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: '#EFF6FF',
            border: `4px solid ${CPJ.skyLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-around',
          }}
        >
          <div style={{ ...row, gap: 16 }}>
            {(['Star', 'Rocks'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  playSensorSound('ping');
                  setSelectedTarget(t);
                }}
                className="cpj-card-btn"
                style={{
                  padding: '12px 26px',
                  borderRadius: 16,
                  border: `3px solid ${selectedTarget === t ? CPJ.charcoal : CPJ.skyLight}`,
                  boxShadow: CPJ.softShadow,
                  background: selectedTarget === t ? SCRATCH_SENSING : CPJ.white,
                  color: selectedTarget === t ? CPJ.white : CPJ.charcoal,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 24,
                  fontWeight: 700,
                }}
              >
                {t === 'Star' ? 'Star (Bintang)' : 'Rocks (Batu)'}
              </button>
            ))}
          </div>

          <Scratch3TouchingHexBlock target={selectedTarget} scale={1.36} highlightHex />
          <ArrowDownSvg size={44} />

          <Scratch3IfThenCBlock scale={1.12} condition={<Scratch3TouchingHexBlock target={selectedTarget} scale={1.12} />}>
            <Scratch3StatementBlock color={selectedTarget === 'Star' ? SCRATCH_LOOKS : CPJ.coral} scale={1.08}>
              <span>{selectedTarget === 'Star' ? 'say "Hore!"' : 'say "Awas!"'}</span>
            </Scratch3StatementBlock>
          </Scratch3IfThenCBlock>
        </div>
      }
      descTitle="Blok Sensing:"
      bullets={[
        <>
          Bentuk <InlineHighlight color={CPJ.skyLight}>segi enam runcing</InlineHighlight>
        </>,
        <>
          Mendeteksi <InlineHighlight color={CPJ.tealLight}>sentuhan</InlineHighlight> objek
        </>,
        <>Klik untuk pilih Star / Rocks</>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 05 — Rahasia Radar Aktif Terus-Menerus (forever)
// ============================================================================
const Slide05BungkusForever: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Bungkus Pakai <Highlight color={CPJ.orangeLight}>forever!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: '#FFF7ED',
            border: `4px solid ${CPJ.orangeLight}`,
            ...centerCol,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4, animation: live ? 'cpj40-float 3s ease-in-out infinite' : undefined }}>
            <Scratch3HatFlagBlock scale={1.15} />
            <Scratch3ForeverCBlock scale={1.12}>
              <Scratch3IfThenCBlock scale={1.08} condition={<Scratch3TouchingHexBlock target="Star" scale={1.08} />}>
                <Scratch3StatementBlock color={SCRATCH_SOUND} scale={1.08}>
                  <span>start sound [Collect]</span>
                </Scratch3StatementBlock>
              </Scratch3IfThenCBlock>
            </Scratch3ForeverCBlock>
          </div>
        </div>
      }
      descTitle="Radar Aktif:"
      bullets={[
        <>
          Taruh <InlineHighlight color={CPJ.orangeLight}>forever</InlineHighlight> di paling luar
        </>,
        <>
          Radar terus <InlineHighlight color={CPJ.tealLight}>berjaga</InlineHighlight>
        </>,
        <>Tanpa forever radar langsung mati</>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Bentuk Blok Sensor Mana yang Pas?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Bentuk Mana Pas di Lubang <Highlight color={CPJ.sunnyBright}>if &lt; &gt; then?</Highlight>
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
              playSensorSound('star');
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

            <Scratch3TouchingHexBlock target="Star" scale={1.32} highlightHex={picked === 'A'} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
              Segi Enam (Sensing)
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              playSensorSound('rock');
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
              animation: picked === 'B' ? 'cpj40-shake 320ms ease' : undefined,
            }}
          >
            <span style={{ padding: '8px 22px', borderRadius: 99, background: '#FECACA', fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
              PILIHAN B
            </span>

            <Scratch3StatementBlock color={SCRATCH_BLUE} scale={1.35}>
              <span>move (10) steps</span>
            </Scratch3StatementBlock>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
              Balok Biasa (Motion)
            </span>
          </button>
        </div>
      }
      descTitle={
        picked === 'A' ? (
          <>
            Hebat! <Highlight color={CPJ.tealLight}>Benar!</Highlight>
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
          Pilih bentuk <InlineHighlight color={CPJ.tealLight}>A</InlineHighlight> atau{' '}
          <InlineHighlight color={CPJ.pinkLight}>B</InlineHighlight>
        </>,
        picked === 'A' ? (
          <>
            <InlineHighlight color={CPJ.tealLight}>Segi enam</InlineHighlight> jodoh lubang if
          </>
        ) : picked === 'B' ? (
          <>
            <InlineHighlight color="#FECACA">Balok rata</InlineHighlight> tidak bisa masuk
          </>
        ) : (
          <>Cari bentuk segi enam runcing</>
        ),
      ]}
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Dua Contoh Seru: Hadiah vs Rintangan
// ============================================================================
const Slide07HadiahRintangan: Page = () => {
  const [tested, setTested] = useState<'none' | 'star' | 'rock'>('none');

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Sentuh <Highlight color={CPJ.tealLight}>Hadiah</Highlight> vs{' '}
          <Highlight color={CPJ.pinkLight}>Rintangan</Highlight>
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
              playSensorSound('star');
              setTested('star');
            }}
            className="cpj-card-btn"
            style={{
              borderRadius: 28,
              background: '#ECFDF5',
              border: `4px solid ${CPJ.tealLight}`,
              boxShadow: CPJ.softShadow,
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <div style={{ ...row, gap: 12 }}>
              <StarPrizeSvg size={70} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#047857' }}>
                Sentuh Hadiah
              </span>
            </div>

            <Scratch3IfThenCBlock scale={0.78} condition={<Scratch3TouchingHexBlock target="Star" scale={0.78} />}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <Scratch3StatementBlock color={SCRATCH_SOUND} scale={0.76}>
                  <span>start sound [Pop]</span>
                </Scratch3StatementBlock>
                <Scratch3StatementBlock color={SCRATCH_LOOKS} scale={0.76}>
                  <span>say &quot;Hore, bintang!&quot;</span>
                </Scratch3StatementBlock>
              </div>
            </Scratch3IfThenCBlock>

            <span style={{ padding: '8px 18px', borderRadius: 99, background: CPJ.white, fontSize: 20, fontWeight: 800, color: CPJ.charcoal }}>
              {tested === 'star' ? 'Pop! Dapat bintang!' : 'Klik untuk tes bunyi!'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              playSensorSound('rock');
              setTested('rock');
            }}
            className="cpj-card-btn"
            style={{
              borderRadius: 28,
              background: '#FEF2F2',
              border: `4px solid ${CPJ.coralLight}`,
              boxShadow: CPJ.softShadow,
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <div style={{ ...row, gap: 12 }}>
              <RockObstacleSvg size={70} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#B91C1C' }}>
                Sentuh Batu
              </span>
            </div>

            <Scratch3IfThenCBlock scale={0.78} condition={<Scratch3TouchingHexBlock target="Rocks" scale={0.78} />}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <Scratch3StatementBlock color={SCRATCH_SOUND} scale={0.76}>
                  <span>start sound [Boing]</span>
                </Scratch3StatementBlock>
                <Scratch3StatementBlock color={SCRATCH_LOOKS} scale={0.76}>
                  <span>say &quot;Ups, awas batu!&quot;</span>
                </Scratch3StatementBlock>
              </div>
            </Scratch3IfThenCBlock>

            <span style={{ padding: '8px 18px', borderRadius: 99, background: CPJ.white, fontSize: 20, fontWeight: 800, color: CPJ.charcoal }}>
              {tested === 'rock' ? 'Boing! Awas batu!' : 'Klik untuk tes bunyi!'}
            </span>
          </button>
        </div>
      }
      descTitle="Sebab & Akibat:"
      bullets={[
        <>
          Sentuh <InlineHighlight color={CPJ.tealLight}>Star</InlineHighlight>: bunyi &amp; pujian
        </>,
        <>
          Sentuh <InlineHighlight color="#FECACA">Rocks</InlineHighlight>: bunyi peringatan
        </>,
        <>Klik kartu untuk dengar!</>,
      ]}
      mascot={tested === 'star' ? 'jump' : tested === 'rock' ? 'detective' : 'thumbs-up'}
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Jagoan Radar Sensor Pintar (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsSensor: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Tips Jagoan <Highlight color={CPJ.tealLight}>Radar Sensor Pintar!</Highlight>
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

          <Scratch3TouchingHexBlock target="Star" scale={1.18} />

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#047857' }}>
            Pilih Star/Rocks di dalam forever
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

          <Scratch3TouchingHexBlock target="mouse-pointer" scale={1.06} />

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#B91C1C' }}>
            Jangan lupa ganti mouse-pointer
          </span>
        </div>
      </div>
    }
    descTitle="Tips Sensor:"
    bullets={[
      <>
        Taruh if di dalam <InlineHighlight color={CPJ.tealLight}>forever</InlineHighlight>
      </>,
      <>
        Pilih nama <InlineHighlight>Star / Rocks</InlineHighlight>
      </>,
      <>
        Jangan biarkan <InlineHighlight color="#FECACA">mouse-pointer</InlineHighlight>
      </>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Game Tangkap Bintang & Hindari Batu!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const live = useIsActivePage();
  const [catPos, setCatPos] = useState({ x: 24, y: 54 });
  const [hitStatus, setHitStatus] = useState<'none' | 'star' | 'rock'>('none');
  const [score, setScore] = useState(0);

  const moveCat = (dx: number, dy: number) => {
    setCatPos((prev) => {
      let nx: number;
      let ny: number;
      if (dx === 999) {
        nx = 72;
        ny = 26;
      } else if (dx === -999) {
        nx = 66;
        ny = 70;
      } else {
        nx = Math.max(12, Math.min(86, prev.x + dx));
        ny = Math.max(18, Math.min(82, prev.y + dy));
      }

      const distStar = Math.hypot(nx - 80, ny - 24);
      const distRock = Math.hypot(nx - 74, ny - 74);

      if (distStar < 18) {
        playSensorSound('star');
        setHitStatus('star');
        setScore((s) => s + 1);
      } else if (distRock < 18) {
        playSensorSound('rock');
        setHitStatus('rock');
      } else {
        setHitStatus('none');
      }

      return { x: nx, y: ny };
    });
  };

  useEffect(() => {
    if (!live) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); moveCat(9, 0); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); moveCat(-9, 0); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); moveCat(0, -10); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); moveCat(0, 10); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [live]);

  const handleReset = () => {
    playSensorSound('ping');
    setCatPos({ x: 24, y: 54 });
    setHitStatus('none');
  };

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight color={CPJ.tealLight}>Tangkap Bintang &amp; Hindari Batu!</Highlight>
        </>
      }
      visual={
        <AuthenticScratch3SensorUI
          catPos={catPos}
          onMove={moveCat}
          onReset={handleReset}
          hitStatus={hitStatus}
          score={score}
          width="100%"
          height="100%"
        />
      }
      descTitle="3 Langkah Praktik:"
      bullets={[
        <>
          1. Siapkan <InlineHighlight color={CPJ.skyLight}>Kucing, Bintang, Batu</InlineHighlight>
        </>,
        <>
          2. Pasang <InlineHighlight color={CPJ.orangeLight}>forever + if touching</InlineHighlight>
        </>,
        <>
          3. Gerakkan pakai <InlineHighlight color={CPJ.tealLight}>tombol panah</InlineHighlight>
        </>,
      ]}
      mascot={hitStatus === 'star' ? 'jump' : hitStatus === 'rock' ? 'thinking' : 'thumbs-up'}
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 40
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu Master <Highlight color={CPJ.sunnyBright}>Sensor Pintar!</Highlight>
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
          <div style={{ ...row, gap: 40, animation: live ? 'cpj40-float 2.6s ease-in-out infinite' : undefined }}>
            <svg width={250} height={250} viewBox="0 0 210 210">
              <path d="M72 128 L52 195 L82 180 L96 198 L106 135 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <path d="M138 128 L158 195 L128 180 L114 198 L104 135 Z" fill={SCRATCH_SENSING} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="105" cy="96" r="72" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
              <circle cx="105" cy="96" r="56" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={3.2} />
              <circle cx="105" cy="96" r="42" fill="none" stroke={SCRATCH_SENSING} strokeWidth={3.5} strokeDasharray="7 5" />
              <polygon points="74,96 86,74 124,74 136,96 124,118 86,118" fill={SCRATCH_SENSING} stroke={CPJ.charcoal} strokeWidth={3.5} />
              <polygon points="105,81 109,90 119,91 112,98 114,108 105,103 96,108 98,98 91,91 101,90" fill={CPJ.sunny} stroke={CPJ.white} strokeWidth={2} />
            </svg>

            <ScratchCatSvg size={220} waving />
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
            Lencana Ahli Radar Sensor &amp; Kondisi
          </div>
        </div>
      }
      descTitle="Master Sensor!"
      bullets={[
        <>
          Pakai <InlineHighlight color={CPJ.orangeLight}>if ... then</InlineHighlight>
        </>,
        <>
          Pasang <InlineHighlight color={CPJ.skyLight}>touching [Objek]</InlineHighlight>
        </>,
        <>Siap bikin game seru!</>,
      ]}
      mascot="jump"
    />
  );
};

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 40 — Radar Sensor Pintar! 📡⭐
Hari ini anak-anak belajar logika sebab-akibat di Scratch 3.0 saat karakter menyentuh Hadiah atau Rintangan!`,

  `Dua misi seru hari ini:
1. Mengenal Blok Kondisi oranye "if ... then" (Jika ... Maka).
2. Memakai Sensor biru muda "touching" untuk mendeteksi Hadiah & Rintangan!`,

  `Blok Oranye Ajaib — if ... then:
- "if" (Jika): Syarat yang harus terjadi dulu di lubang segi enam atas.
- "then" (Maka): Aksi yang langsung dijalankan di dalam mulutnya!`,

  `Blok Biru Muda — touching [Objek]?:
- Berbentuk Segi Enam Runcing agar pas masuk ke lubang blok "if".
- Mendeteksi saat karakter menyentuh hadiah (Star) atau rintangan (Rocks)!`,

  `Rahasia supaya radar aktif terus:
Bungkus blok "if ... then" DI DALAM blok oranye "forever"! Tanpa forever, radar hanya mengecek 1 kali di awal lalu mati.`,

  `Permainan Cepat! Ayo tebak bersama:
Bentuk blok mana yang pas masuk ke lubang if < > then — Pilihan A (Segi Enam touching [Star]?) atau Pilihan B (Balok Biasa move (10) steps)?`,

  `Dua Contoh Seru Sebab-Akibat:
- Sentuh Hadiah (Star): Bunyi "Pop!" + katakan "Hore, dapat bintang!"
- Sentuh Rintangan (Rocks): Bunyi "Boing!" + katakan "Ups, awas batu!"`,

  `Tips Jagoan Radar Sensor Pintar:
BOLEH taruh if di dalam forever & pilih nama sprite tujuan (Star/Rocks).
JANGAN pasang if tanpa forever, atau lupa mengganti "mouse-pointer"!`,

  `Misi Praktik Tangkap Bintang & Hindari Batu!
Ajak anak-anak menggerakkan Kucing Scratch pakai tombol panah di keyboard atau D-Pad di panggung slide untuk mencoba menyentuh Bintang & Batu!`,

  `Hore! Kamu Master Logika Sensor Pintar! 🎉🏅
Selamat meraih Lencana Ahli Radar Sensor & Kondisi di Pertemuan 40!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 40 — Radar Sensor Pintar!',
  createdAt: '2026-11-16T15:44:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03BlokIf,
  Slide04BlokTouching,
  Slide05BungkusForever,
  Slide06AyoTebak,
  Slide07HadiahRintangan,
  Slide08TipsSensor,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
