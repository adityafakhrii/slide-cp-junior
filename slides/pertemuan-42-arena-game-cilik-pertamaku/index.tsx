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
const SLIDE_ID = 'pertemuan-42-arena-game-cilik-pertamaku';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj42-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-9px); }
}
@keyframes cpj42-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-2deg); }
  75% { transform: translateX(7px) rotate(2deg); }
}
@keyframes cpj42-cloud-drift {
  0%, 100% { transform: translateX(0px); }
  50% { transform: translateX(-16px); }
}
@keyframes cpj42-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.7); }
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

/** Playful sound feedback via Web Audio API */
function playArenaSound(kind: 'win' | 'boing' | 'click') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    if (kind === 'win') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08);
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.16);
      osc.frequency.exponentialRampToValueAtTime(1046.5, ctx.currentTime + 0.28);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.36);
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
      osc.frequency.setValueAtTime(620, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(840, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.16);
    }
    setTimeout(() => {
      void ctx.close();
    }, 400);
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

const FullscreenSvg = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15" stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CheckSvg = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M5 12.5L9.5 17L19 7" stroke={CPJ.teal} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const BugSvg = ({ size = 48 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="27" rx="11" ry="13" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="24" cy="14" r="6" fill={CPJ.charcoal} />
    <path d="M13 22L6 18M13 28L5 28M13 34L6 38M35 22L42 18M35 28L43 28M35 34L42 38" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" />
    <circle cx="20" cy="25" r="2" fill={CPJ.white} />
    <circle cx="28" cy="31" r="2" fill={CPJ.white} />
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

const DirArrowSvg = ({ dir, size = 22, color = CPJ.charcoal }: { dir: 'up' | 'down' | 'right'; size?: number; color?: string }) => {
  const rot = dir === 'up' ? 0 : dir === 'right' ? 90 : 180;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M12 19V5M6 11L12 5L18 11" stroke={color} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const ParrotSpriteSvg = ({ size = 112, wingsUp = true }: { size?: number; wingsUp?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
    <path d="M18 82 L44 74 L38 96 Z" fill={SCRATCH_BLUE} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M12 72 L40 68 L36 86 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
    <path d={wingsUp ? 'M54 58 C42 22, 72 14, 86 44 Z' : 'M54 74 C44 106, 74 114, 84 82 Z'} fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
    <ellipse cx="70" cy="74" rx="31" ry="23" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="76" cy="80" rx="18" ry="12" fill={CPJ.sunny} />
    <circle cx="92" cy="52" r="22" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <path d="M84 31 C80 18, 92 16, 96 30 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
    <circle cx="97" cy="49" r="9" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <circle cx="99" cy="49" r="4.2" fill={CPJ.charcoal} />
    <path d="M111 49 C128 49, 130 66, 114 68 L108 58 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
    <path d={wingsUp ? 'M52 68 C32 34, 72 28, 80 62 Z' : 'M52 72 C34 104, 72 108, 78 76 Z'} fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
  </svg>
);

const CloudObstacleSvg = ({ width = 132, alertGlow = false }: { width?: number; alertGlow?: boolean }) => (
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

const ScratchCatSvg = ({ size = 115, clapping = false }: { size?: number; clapping?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
    <ellipse cx="70" cy="128" rx="34" ry="7" fill="rgba(30,30,44,0.14)" />
    <path d="M40 100 C20 96, 14 78, 25 69 C32 63, 38 71, 35 78 C33 83, 38 90, 46 90" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinecap="round" />
    <ellipse cx="56" cy="120" rx="11" ry="7" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="84" cy="120" rx="11" ry="7" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="70" cy="96" rx="25" ry="23" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="70" cy="98" rx="14" ry="14" fill={CPJ.white} />
    <path d={clapping ? 'M46 84 C32 72, 34 56, 44 56 C50 56, 52 68, 52 78' : 'M46 86 C35 90, 35 103, 45 103'} fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
    <path d={clapping ? 'M94 84 C108 72, 106 56, 96 56 C90 56, 88 68, 88 78' : 'M94 86 C105 90, 105 103, 95 103'} fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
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

const Scratch3TouchingHexBlock = ({ target = 'Clouds', scale = 1 }: { target?: string; scale?: number }) => (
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
          <Highlight color={CPJ.sunnyBright}>Arena Game</Highlight>
          <br />
          Cilik Pertamaku!
        </>
      }
      subtitle="Uji Coba, Perbaiki Bug & Pameran Game di Kelas"
      previews={[
        {
          label: 'Cek Bug',
          borderColor: CPJ.coralLight,
          visual: <BugSvg size={64} />,
        },
        {
          label: 'Burung',
          borderColor: CPJ.sky,
          visual: <ParrotSpriteSvg size={76} wingsUp />,
        },
        {
          label: 'Pameran',
          borderColor: CPJ.teal,
          visual: <FullscreenSvg size={54} />,
        },
      ]}
      heroVisual={
        <div
          style={{
            width: '100%',
            height: 520,
            borderRadius: 28,
            background: 'linear-gradient(180deg, #60A5FA 0%, #BAE6FD 64%, #DCFCE7 100%)',
            border: `4px solid ${CPJ.sunnyLight}`,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', left: 26, top: 22 }}>
            <SunSvg size={54} />
          </div>
          <div style={{ position: 'absolute', right: 32, top: 52, animation: live ? 'cpj42-cloud-drift 3.8s ease-in-out infinite' : undefined }}>
            <CloudObstacleSvg width={175} />
          </div>
          <div style={{ position: 'absolute', left: 56, top: 120, animation: live ? 'cpj42-float 2.2s ease-in-out infinite' : undefined }}>
            <ParrotSpriteSvg size={180} wingsUp={wingsUp} />
          </div>
          <div style={{ position: 'absolute', right: 34, bottom: 26, animation: live ? 'cpj42-float 2.1s ease-in-out infinite' : undefined }}>
            <ScratchCatSvg size={175} clapping />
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
    theme="sunnySky"
    title={
      <>
        Apa Misi di <Highlight color={CPJ.sunnyBright}>Arena Game Cilik?</Highlight>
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
            background: '#FEF9C3',
            border: `4px solid ${CPJ.sunnyLight}`,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.sunnyBright, color: CPJ.charcoal, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 1
          </span>
          <BugSvg size={120} />
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Perbaiki Bug Sederhana
          </span>
        </div>

        <div
          style={{
            height: 520,
            borderRadius: 28,
            background: '#ECFDF5',
            border: `4px solid ${CPJ.tealLight}`,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 2
          </span>
          <div style={{ ...row, gap: 18 }}>
            <FullscreenSvg size={72} />
            <ParrotSpriteSvg size={135} wingsUp />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Pameran di Layar Kelas
          </span>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Uji coba &amp; cari <InlineHighlight>bug</InlineHighlight>
      </>,
      <>
        Buka mode <InlineHighlight color={CPJ.tealLight}>Layar Penuh</InlineHighlight>
      </>,
      <>Pamerkan gamemu!</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Kamus Coder Cilik: Apa Itu "Bug"?
// ============================================================================
const Slide03KamusBug: Page = () => {
  const [fixed, setFixed] = useState(false);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Apa Itu <Highlight color={CPJ.pinkLight}>Bug</Highlight> dalam Game?
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: fixed ? '#ECFDF5' : '#FEF2F2',
            border: `4px solid ${fixed ? CPJ.tealLight : CPJ.coralLight}`,
            padding: 32,
            ...centerCol,
            justifyContent: 'space-around',
          }}
        >
          <div style={{ ...row, gap: 28, alignItems: 'center' }}>
            {!fixed && <BugSvg size={92} />}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: fixed ? 4 : 28, transition: 'gap 240ms ease' }}>
              <Scratch3HatFlagBlock scale={1.25} />
              <div style={{ transform: fixed ? 'translateX(0px)' : 'translateX(22px) rotate(4deg)', transition: 'transform 240ms ease' }}>
                <Scratch3StatementBlock color={SCRATCH_BLUE} scale={1.25}>
                  <span>glide (2) secs to [random]</span>
                </Scratch3StatementBlock>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playArenaSound(fixed ? 'click' : 'win');
              setFixed((f) => !f);
            }}
            className="cpj-card-btn"
            style={{
              padding: '16px 34px',
              borderRadius: 20,
              background: fixed ? CPJ.teal : CPJ.sunnyBright,
              color: fixed ? CPJ.white : CPJ.charcoal,
              border: 'none',
              boxShadow: CPJ.softShadow,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 27,
              fontWeight: 700,
            }}
          >
            {fixed ? 'Bug Berhasil Diperbaiki!' : 'Klik untuk Debugging (Pasang Rapi)!'}
          </button>
        </div>
      }
      descTitle="Kamus Coder:"
      bullets={[
        <>
          <InlineHighlight color="#FECACA">Bug</InlineHighlight>: kesalahan kecil di kode
        </>,
        <>
          <InlineHighlight color={CPJ.tealLight}>Debugging</InlineHighlight>: perbaiki kode
        </>,
        <>Klik tombol untuk rapikan blok</>,
      ]}
      mascot={fixed ? 'thumbs-up' : 'detective'}
    />
  );
};

// ============================================================================
// SLIDE 04 — Daftar Cek Game: Sudah Siap Main?
// ============================================================================
const Slide04DaftarCek: Page = () => {
  const [checks, setChecks] = useState([true, true, true]);
  const toggleCheck = (idx: number) => {
    playArenaSound('click');
    setChecks((prev) => prev.map((val, i) => (i === idx ? !val : val)));
  };

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Cek <Highlight color={CPJ.tealLight}>3 Bagian</Highlight> Gamemu!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
          {[
            { idx: 0, label: '1. Kemudi Panah Atas / Bawah', desc: 'Burung terbang naik & turun?', bg: '#EFF6FF' },
            { idx: 1, label: '2. Gerak Awan & Kepakan Sayap', desc: 'Awan meluncur & sayap mengepak?', bg: '#FEF9C3' },
            { idx: 2, label: '3. Radar Sensor Awan', desc: 'Ada suara & balon kata saat kena?', bg: '#ECFDF5' },
          ].map((item) => (
            <button
              key={item.idx}
              type="button"
              onClick={() => toggleCheck(item.idx)}
              className="cpj-card-btn"
              style={{
                flex: 1,
                borderRadius: 24,
                background: checks[item.idx] ? item.bg : '#F8FAFC',
                border: `4px solid ${checks[item.idx] ? CPJ.tealLight : '#E2E8F0'}`,
                boxShadow: CPJ.softShadow,
                padding: '20px 28px',
                ...row,
                justifyContent: 'space-between',
                textAlign: 'left',
              }}
            >
              <div>
                <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
                  {item.label}
                </div>
                <div style={{ fontSize: 23, fontWeight: 700, color: CPJ.muted, marginTop: 4 }}>{item.desc}</div>
              </div>
              <div style={{ width: 58, height: 58, borderRadius: 16, background: CPJ.white, border: `3px solid ${CPJ.teal}`, ...centerCol, flexShrink: 0 }}>
                {checks[item.idx] && <CheckSvg size={34} />}
              </div>
            </button>
          ))}
        </div>
      }
      descTitle={checks.every(Boolean) ? '3/3 Siap Tampil!' : `${checks.filter(Boolean).length}/3 Dicek`}
      bullets={[
        <>
          Uji <InlineHighlight color={CPJ.skyLight}>kemudi</InlineHighlight> atas-bawah
        </>,
        <>
          Uji <InlineHighlight>awan &amp; sayap</InlineHighlight>
        </>,
        <>
          Uji <InlineHighlight color={CPJ.tealLight}>sensor awan</InlineHighlight>
        </>,
      ]}
      mascot={checks.every(Boolean) ? 'jump' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 05 — Bengkel Bug: Jurus Cepat Memperbaiki!
// ============================================================================
const Slide05BengkelBug: Page = () => (
  <StandardSlide
    theme="lavenderPeach"
    title={
      <>
        Ketemu <Highlight color={CPJ.sunnyBright}>Bug?</Highlight> Yuk Perbaiki!
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 26 }}>
        <div
          style={{
            flex: 1,
            borderRadius: 26,
            background: '#FEF2F2',
            border: `4px solid ${CPJ.coralLight}`,
            padding: '22px 28px',
            ...row,
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ padding: '6px 16px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700, alignSelf: 'flex-start' }}>
              Radar Tidak Menyala?
            </span>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
              Taruh if touching [Clouds] di dalam forever!
            </span>
          </div>
          <Scratch3ForeverCBlock scale={0.76}>
            <Scratch3IfThenCBlock scale={0.76} condition={<Scratch3TouchingHexBlock target="Clouds" scale={0.76} />} />
          </Scratch3ForeverCBlock>
        </div>

        <div
          style={{
            flex: 1,
            borderRadius: 26,
            background: '#EFF6FF',
            border: `4px solid ${CPJ.skyLight}`,
            padding: '22px 28px',
            ...row,
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ padding: '6px 16px', borderRadius: 99, background: CPJ.sky, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700, alignSelf: 'flex-start' }}>
              Burung Susah Menghindar?
            </span>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
              Ubah Size Burung jadi 50 biar lincah!
            </span>
          </div>
          <div style={{ padding: '16px 26px', borderRadius: 22, background: CPJ.white, border: `3px solid ${CPJ.skyLight}`, ...row, gap: 16 }}>
            <ParrotSpriteSvg size={82} wingsUp />
            <span style={{ padding: '8px 18px', borderRadius: 14, background: CPJ.sunnyBright, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
              Size: 50
            </span>
          </div>
        </div>
      </div>
    }
    descTitle="Bengkel Bug:"
    bullets={[
      <>
        Radar mati: cek <InlineHighlight color="#FECACA">forever</InlineHighlight>
      </>,
      <>
        Susah menghindar: <InlineHighlight color={CPJ.skyLight}>Size 50</InlineHighlight>
      </>,
      <>Cek nama Sprite Clouds</>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 06 — Permainan Cepat: Detektif Bug (Awan Meluncur 1 Kali Lalu Diam)
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Awan Jalan <Highlight color={CPJ.sunnyBright}>1 Kali</Highlight> Lalu Diam! Kurang Apa?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div
            style={{
              borderRadius: 22,
              background: '#FEF2F2',
              border: `3px solid ${CPJ.coralLight}`,
              padding: '14px 24px',
              ...row,
              justifyContent: 'center',
              gap: 16,
            }}
          >
            <Scratch3HatFlagBlock scale={0.86} />
            <DirArrowSvg dir="right" size={28} color={CPJ.coral} />
            <Scratch3StatementBlock color={SCRATCH_BLUE} scale={0.86}>
              <span>glide (2) secs to [random position]</span>
            </Scratch3StatementBlock>
          </div>

          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
            <button
              type="button"
              onClick={() => {
                playArenaSound('win');
                setPicked('A');
              }}
              className="cpj-card-btn"
              style={{
                borderRadius: 28,
                background: picked === 'A' ? '#ECFDF5' : '#F8FAFC',
                border: `4px solid ${picked === 'A' ? CPJ.teal : CPJ.skyLight}`,
                boxShadow: CPJ.softShadow,
                padding: 24,
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ padding: '8px 22px', borderRadius: 99, background: CPJ.tealLight, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: CPJ.charcoal }}>
                PILIHAN A
              </span>

              <Scratch3ForeverCBlock scale={0.78}>
                <Scratch3StatementBlock color={SCRATCH_BLUE} scale={0.78}>
                  <span>glide (2) secs to [random position]</span>
                </Scratch3StatementBlock>
              </Scratch3ForeverCBlock>

              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
                Bungkus Forever
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                playArenaSound('boing');
                setPicked('B');
              }}
              className="cpj-card-btn"
              style={{
                borderRadius: 28,
                background: picked === 'B' ? '#FEF2F2' : '#F8FAFC',
                border: `4px solid ${picked === 'B' ? CPJ.coral : CPJ.skyLight}`,
                boxShadow: CPJ.softShadow,
                padding: 24,
                ...centerCol,
                justifyContent: 'space-between',
                animation: picked === 'B' ? 'cpj42-shake 320ms ease' : undefined,
              }}
            >
              <span style={{ padding: '8px 22px', borderRadius: 99, background: '#FECACA', fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: CPJ.charcoal }}>
                PILIHAN B
              </span>

              <Scratch3StatementBlock color={SCRATCH_SOUND} scale={1.12}>
                <span>start sound [Meow]</span>
              </Scratch3StatementBlock>

              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
                Tambah Suara Meow
              </span>
            </button>
          </div>
        </div>
      }
      descTitle={
        picked === 'A' ? (
          <>
            Jagoan <Highlight color={CPJ.tealLight}>Detektif!</Highlight>
          </>
        ) : picked === 'B' ? (
          <>
            Coba <Highlight color={CPJ.pinkLight}>Lagi Ya!</Highlight>
          </>
        ) : (
          'Detektif Bug!'
        )
      }
      bullets={[
        <>
          Pilih solusi <InlineHighlight color={CPJ.tealLight}>A</InlineHighlight> atau{' '}
          <InlineHighlight color={CPJ.pinkLight}>B</InlineHighlight>
        </>,
        picked === 'A' ? (
          <>
            <InlineHighlight color={CPJ.tealLight}>forever</InlineHighlight> bikin terus berulang
          </>
        ) : picked === 'B' ? (
          <>
            <InlineHighlight color="#FECACA">Meow</InlineHighlight> cuma suara saja
          </>
        ) : (
          <>Cari blok pengulangan terus</>
        ),
      ]}
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Siapkan Panggung: Tombol Layar Penuh Scratch 3.0!
// ============================================================================
const Slide07LayarPenuh: Page = () => {
  const live = useIsActivePage();
  const [fullPreview, setFullPreview] = useState(false);

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Buka <Highlight color={CPJ.skyLight}>Layar Penuh</Highlight> Biar Seru!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ ...row, justifyContent: 'space-between', padding: '12px 20px', borderRadius: 18, background: '#F8FAFC', border: `3px solid ${CPJ.skyLight}` }}>
            <div style={{ ...row, gap: 12 }}>
              <GreenFlagSvg size={28} />
              <RedStopSvg size={28} />
            </div>

            <button
              type="button"
              onClick={() => {
                playArenaSound('click');
                setFullPreview((f) => !f);
              }}
              className="cpj-card-btn"
              style={{
                padding: '10px 22px',
                borderRadius: 14,
                background: CPJ.sunnyBright,
                border: `3px solid ${CPJ.sunny}`,
                animation: live ? 'cpj42-pulse 1.8s infinite' : undefined,
                ...row,
                gap: 10,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
                color: CPJ.charcoal,
              }}
            >
              <FullscreenSvg size={24} />
              <span>{fullPreview ? 'Kecilkan' : 'Layar Penuh!'}</span>
            </button>
          </div>

          <div
            style={{
              flex: 1,
              borderRadius: 24,
              border: `4px solid ${fullPreview ? CPJ.sunny : CPJ.skyLight}`,
              background: 'linear-gradient(180deg, #60A5FA 0%, #BAE6FD 72%, #DCFCE7 100%)',
              position: 'relative',
              overflow: 'hidden',
              transform: fullPreview ? 'scale(1.02)' : 'scale(1)',
              transition: 'transform 220ms ease',
            }}
          >
            <div style={{ position: 'absolute', left: 140, top: 150 }}>
              <ParrotSpriteSvg size={fullPreview ? 185 : 140} wingsUp />
            </div>
            <div style={{ position: 'absolute', right: 120, top: 110 }}>
              <CloudObstacleSvg width={fullPreview ? 215 : 175} />
            </div>
          </div>
        </div>
      }
      descTitle="Mode Pameran:"
      bullets={[
        <>
          Klik ikon <InlineHighlight>4 Panah Keluar</InlineHighlight>
        </>,
        <>
          Ada di <InlineHighlight color={CPJ.skyLight}>kanan atas</InlineHighlight> Stage
        </>,
        <>
          Tekan <InlineHighlight color={CPJ.tealLight}>Bendera Hijau</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Jagoan di Arena Game Cilik (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsArena: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Rahasia Tampil <Highlight color={CPJ.tealLight}>Makin Seru!</Highlight>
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

          <ScratchCatSvg size={175} clapping />

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#047857' }}>
            Tenang &amp; tepuk tangan untuk teman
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

          <BugSvg size={130} />

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#B91C1C' }}>
            Jangan panik jika ketemu bug
          </span>
        </div>
      </div>
    }
    descTitle="Aturan Arena:"
    bullets={[
      <>
        Tetap <InlineHighlight color={CPJ.tealLight}>tenang</InlineHighlight> perbaiki bug
      </>,
      <>
        <InlineHighlight>Tepuk tangan</InlineHighlight> untuk teman
      </>,
      <>
        Jangan ubah kode <InlineHighlight color="#FECACA">tanpa izin</InlineHighlight>
      </>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Waktunya Pameran: Giliranmu di Arena Game Cilik!
// ============================================================================
const Slide09WaktunyaPameran: Page = () => {
  const live = useIsActivePage();
  const [fullscreen, setFullscreen] = useState(false);
  const [birdY, setBirdY] = useState(48);
  const [wingsUp, setWingsUp] = useState(true);
  const [cloudX, setCloudX] = useState(74);

  const hitCloud = Math.abs(cloudX - 28) < 16 && Math.abs(birdY - 46) < 20;

  useEffect(() => {
    if (!live) return;
    const flap = setInterval(() => setWingsUp((w) => !w), 240);
    const drift = setInterval(() => {
      setCloudX((x) => (x <= 14 ? 82 : x - 6));
    }, 280);
    return () => {
      clearInterval(flap);
      clearInterval(drift);
    };
  }, [live]);

  useEffect(() => {
    if (!live) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        playArenaSound('click');
        setBirdY((y) => Math.max(18, y - 12));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        playArenaSound('click');
        setBirdY((y) => Math.min(82, y + 12));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [live]);

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight color={CPJ.sunnyBright}>Arena Game Cilik Pertamaku!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: '#E5F0FF',
            border: `3px solid ${CPJ.skyLight}`,
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            boxSizing: 'border-box',
          }}
        >
          <div style={{ ...row, justifyContent: 'space-between' }}>
            <div style={{ ...row, gap: 12 }}>
              <button
                type="button"
                onClick={() => {
                  playArenaSound('click');
                  setBirdY((y) => Math.max(18, y - 14));
                }}
                className="cpj-card-btn"
                style={{ padding: '10px 22px', borderRadius: 14, background: CPJ.white, border: `2.5px solid ${CPJ.skyLight}`, boxShadow: CPJ.softShadow, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700, ...row, gap: 8 }}
              >
                <DirArrowSvg dir="up" size={20} color={SCRATCH_BLUE} />
                <span>Naik</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playArenaSound('click');
                  setBirdY((y) => Math.min(82, y + 14));
                }}
                className="cpj-card-btn"
                style={{ padding: '10px 22px', borderRadius: 14, background: CPJ.white, border: `2.5px solid ${CPJ.tealLight}`, boxShadow: CPJ.softShadow, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700, ...row, gap: 8 }}
              >
                <DirArrowSvg dir="down" size={20} color={CPJ.teal} />
                <span>Turun</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                playArenaSound('win');
                setFullscreen((f) => !f);
              }}
              className="cpj-card-btn"
              style={{
                padding: '10px 22px',
                borderRadius: 14,
                background: fullscreen ? CPJ.teal : CPJ.sunnyBright,
                color: fullscreen ? CPJ.white : CPJ.charcoal,
                border: 'none',
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 20,
                fontWeight: 700,
                ...row,
                gap: 8,
              }}
            >
              <FullscreenSvg size={22} />
              <span>{fullscreen ? 'Layar Penuh Aktif' : 'Klik Layar Penuh'}</span>
            </button>
          </div>

          <div
            style={{
              flex: 1,
              borderRadius: 20,
              border: `4px solid ${fullscreen ? CPJ.sunny : CPJ.skyLight}`,
              background: 'linear-gradient(180deg, #60A5FA 0%, #BAE6FD 70%, #DCFCE7 100%)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'absolute', left: 24, top: 20 }}>
              <SunSvg size={54} />
            </div>

            <div
              style={{
                position: 'absolute',
                left: `${cloudX}%`,
                top: '46%',
                transform: 'translate(-50%, -50%)',
                transition: 'left 260ms linear',
              }}
            >
              <CloudObstacleSvg width={fullscreen ? 195 : 160} alertGlow={hitCloud} />
            </div>

            <div
              style={{
                position: 'absolute',
                left: '28%',
                top: `${birdY}%`,
                transform: 'translate(-50%, -50%)',
                transition: 'top 140ms ease-out',
              }}
            >
              {hitCloud && (
                <div style={{ position: 'absolute', left: '50%', bottom: 96, transform: 'translateX(-50%)', padding: '6px 14px', borderRadius: 14, background: '#FEF2F2', border: `2px solid ${CPJ.coral}`, fontFamily: 'var(--osd-font-display)', fontSize: 18, fontWeight: 700, whiteSpace: 'nowrap' }}>
                  Awas awan!
                </div>
              )}
              <ParrotSpriteSvg size={fullscreen ? 140 : 114} wingsUp={wingsUp} />
            </div>
          </div>
        </div>
      }
      descTitle="3 Langkah Pameran:"
      bullets={[
        <>
          1. <InlineHighlight color={CPJ.skyLight}>Uji coba</InlineHighlight> &amp; cek bug
        </>,
        <>
          2. Klik <InlineHighlight>Layar Penuh</InlineHighlight>
        </>,
        <>
          3. Mainkan &amp; <InlineHighlight color={CPJ.tealLight}>ceritakan</InlineHighlight>!
        </>,
      ]}
      mascot="jump"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 42 & Game Maker Scratch 3.0!
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Selamat! Kamu <Highlight color={CPJ.sunnyBright}>Game Maker Hebat!</Highlight>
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
          <div style={{ ...row, gap: 34, animation: live ? 'cpj42-float 2.6s ease-in-out infinite' : undefined }}>
            <svg width={225} height={225} viewBox="0 0 210 210">
              <path d="M55 48 C26 48, 22 92, 55 98" fill="none" stroke={CPJ.charcoal} strokeWidth={8} strokeLinecap="round" />
              <path d="M155 48 C184 48, 188 92, 155 98" fill="none" stroke={CPJ.charcoal} strokeWidth={8} strokeLinecap="round" />
              <path d="M52 38 L158 38 L144 124 C138 144, 72 144, 66 124 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} strokeLinejoin="round" />
              <rect x="92" y="138" width="26" height="32" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={4.5} />
              <rect x="64" y="168" width="82" height="24" rx="8" fill={SCRATCH_BLUE} stroke={CPJ.charcoal} strokeWidth={4.5} />
              <polygon points="105,58 113,75 132,78 118,91 122,110 105,101 88,110 92,91 78,78 97,75" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} />
            </svg>

            <ParrotSpriteSvg size={180} wingsUp />
            <ScratchCatSvg size={180} clapping />
          </div>

          <div
            style={{
              padding: '16px 38px',
              borderRadius: 99,
              background: CPJ.sunnyBright,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 32,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Lencana Utama Kreator &amp; Detektif Bug Scratch 3.0
          </div>
        </div>
      }
      descTitle="Juara Game!"
      bullets={[
        <>
          Bisa <InlineHighlight color={CPJ.skyLight}>membuat</InlineHighlight> game
        </>,
        <>
          Bisa <InlineHighlight color={CPJ.tealLight}>memperbaiki bug</InlineHighlight>
        </>,
        <>Berani tampil di kelas!</>,
      ]}
      mascot="jump"
    />
  );
};

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 42 — Arena Game Cilik Pertamaku! 🎮🎉
Hari ini adalah pameran seru & uji coba Flyer Game Scratch 3.0 buatan anak-anak di depan kelas!`,

  `Dua misi spesial hari ini:
1. Uji coba game dan memperbaiki Bug sederhana (Debugging).
2. Memamerkan game pertamamu di layar kelas dengan penuh percaya diri!`,

  `Kamus Coder Cilik — Apa Itu "Bug"? 🐛🔧
- Bug adalah kesalahan kecil yang bikin game tidak jalan sesuai rencana.
- Debugging adalah jurus detektif memperbaiki kode sampai gamenya kembali lancar!`,

  `Daftar Cek Game (Playtest) 3 Bagian:
1. Kemudi Panah Atas/Bawah: Burung bisa terbang naik & turun?
2. Gerak & Sayap: Awan meluncur & sayap burung mengepak?
3. Radar Sensor: Ada suara & balon kata saat kena awan?`,

  `Bengkel Bug Sederhana:
- Jika radar awan tidak menyala: pastikan blok if touching [Clouds] berada DI DALAM forever & pilih nama "Clouds".
- Jika burung susah menghindar: ubah Size Burung menjadi 50!`,

  `Permainan Cepat! Ayo Jadi Detektif Bug:
Ups! Awan hanya meluncur 1 kali lalu diam! Blok apa yang kurang — Pilihan A (Bungkus Pakai forever) atau Pilihan B (Tambah Suara Meow)?`,

  `Siapkan Panggung — Tombol Layar Penuh Scratch 3.0!
Klik ikon 4 panah keluar (Full Screen Control) di pojok kanan atas Stage, lalu klik Bendera Hijau agar game tampil besar seperti arcade asli!`,

  `Aturan Arena Game Cilik:
BOLEH tetap tenang memperbaiki bug dan tepuk tangan meriah untuk teman!
JANGAN panik/sedih jika ada bug, dan jangan mengubah kode di laptop teman tanpa izin.`,

  `Waktunya Pameran di Arena Game Cilik!
Ajak anak-anak maju bergiliran: uji coba game, aktifkan mode Layar Penuh, mainkan menggunakan panah atas-bawah, dan ceritakan keseruan gamenya!`,

  `Selamat! Kamu Game Maker Scratch 3.0 Hebat! 🏆🎉
Selamat meraih Lencana Utama Kreator & Detektif Bug Scratch 3.0 atas keberhasilan membuat, memperbaiki bug, dan memamerkan game pertamamu!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 42 — Arena Game Cilik Pertamaku!',
  createdAt: '2026-11-16T15:54:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03KamusBug,
  Slide04DaftarCek,
  Slide05BengkelBug,
  Slide06AyoTebak,
  Slide07LayarPenuh,
  Slide08TipsArena,
  Slide09WaktunyaPameran,
  Slide10Lencana,
] satisfies Page[];
