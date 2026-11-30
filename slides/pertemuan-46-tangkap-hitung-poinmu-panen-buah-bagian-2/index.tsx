import { useEffect, useState, type ReactNode } from 'react';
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

// ============================================================================
// Scoped Stage Keyframes
// ============================================================================
const EXTRA_STYLE_ID = 'osd-styles-p46-extra';
const EXTRA_CSS = `
@keyframes cpj46-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}
@keyframes cpj46-hop {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-10px) scale(1.03); }
}
@keyframes cpj46-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.75); }
  50% { box-shadow: 0 0 0 12px rgba(251, 191, 36, 0); }
}
@keyframes cpj46-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-6px) rotate(-2deg); }
  75% { transform: translateX(6px) rotate(2deg); }
}
`;

function useExtraStyles() {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    let style = document.getElementById(EXTRA_STYLE_ID);
    if (!style) {
      style = document.createElement('style');
      style.id = EXTRA_STYLE_ID;
      document.head.appendChild(style);
    }
    if (style.textContent !== EXTRA_CSS) style.textContent = EXTRA_CSS;
  }, []);
}

/** Playful catch chime or reset blip via Web Audio API */
function playCatchSound(kind: 'collect' | 'boing' | 'reset') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    if (kind === 'collect') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.07);
      osc.frequency.exponentialRampToValueAtTime(1174.66, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.26);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.28);
    } else if (kind === 'boing') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.22, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.26);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.14);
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
const SCRATCH_SOUND = '#CF63CF';
const SCRATCH_VAR = '#FF8C1A';
const SCRATCH_VAR_DARK = '#DB6E00';

void CleanCanvas;
void SlideHeading;
void WhiteBox;
void BulletList;
void BikoCorner;
void abs;

// ============================================================================
// Clean Inline SVG & Scratch 3.0 Visuals
// ============================================================================
const FlagSvg = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <line x1="6" y1="4" x2="6" y2="24" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinecap="round" />
    <path d="M7 5 C13 3, 17 8, 23 6 L23 16 C17 18, 13 13, 7 15 Z" fill="#10B981" stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinejoin="round" />
  </svg>
);

const CheckSvg = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="14" fill={CPJ.teal} />
    <path d="M9.5 16.5 L14 21 L22.5 11.5" stroke={CPJ.white} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CrossSvg = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="14" fill={CPJ.coral} />
    <path d="M11 11 L21 21 M21 11 L11 21" stroke={CPJ.white} strokeWidth={3.5} strokeLinecap="round" />
  </svg>
);

const ArrowDownSvg = ({ size = 34 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <path d="M18 6 V28 M10 20 L18 29 L26 20" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowHorizontalSvg = ({ size = 24, dir = 'left' }: { size?: number; dir?: 'left' | 'right' }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ transform: dir === 'right' ? 'rotate(180deg)' : undefined }}>
    <path d="M22 14 H6 M12 8 L6 14 L12 20" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const RedAppleSvg = ({ size = 86 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M50 22 C50 12, 58 8, 63 11" stroke="#78350F" strokeWidth={5} strokeLinecap="round" />
    <path d="M52 20 C64 12, 76 18, 70 28 C64 34, 54 28, 52 20 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
    <path
      d="M50 32 C30 22, 16 38, 18 58 C20 80, 34 90, 44 86 C48 84, 52 84, 56 86 C66 90, 80 80, 82 58 C84 38, 70 22, 50 32 Z"
      fill={CPJ.coral}
      stroke={CPJ.charcoal}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <ellipse cx="34" cy="46" rx="6" ry="11" transform="rotate(-18 34 46)" fill={CPJ.white} fillOpacity={0.45} />
    <circle cx="42" cy="56" r="3.4" fill={CPJ.charcoal} />
    <circle cx="58" cy="56" r="3.4" fill={CPJ.charcoal} />
    <path d="M44 65 Q50 71 56 65" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinecap="round" fill="none" />
  </svg>
);

const BowlSpriteSvg = ({ width = 165 }: { width?: number }) => (
  <svg width={width} height={Math.round(width * 0.56)} viewBox="0 0 180 100" fill="none">
    <ellipse cx="90" cy="28" rx="76" ry="16" fill="#FDE68A" stroke={CPJ.charcoal} strokeWidth={4} />
    <path d="M16 30 C20 76, 52 92, 90 92 C128 92, 160 76, 164 30 Z" fill="#F59E0B" stroke={CPJ.charcoal} strokeWidth={4.5} strokeLinejoin="round" />
    <ellipse cx="90" cy="30" rx="62" ry="10" fill="#B45309" />
    <path d="M52 64 Q90 78 128 64" stroke={CPJ.white} strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.7} />
  </svg>
);

const Scratch3ScoreMonitor = ({ score, scale = 1 }: { score: number; scale?: number }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(12 * scale),
      padding: `${Math.round(8 * scale)}px ${Math.round(14 * scale)}px`,
      borderRadius: Math.round(14 * scale),
      background: '#E2E8F0',
      border: `2.5px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(22 * scale),
      fontWeight: 700,
      color: CPJ.charcoal,
    }}
  >
    <span>Skor</span>
    <span
      style={{
        minWidth: Math.round(52 * scale),
        padding: `${Math.round(4 * scale)}px ${Math.round(14 * scale)}px`,
        borderRadius: Math.round(10 * scale),
        background: SCRATCH_VAR,
        color: CPJ.white,
        border: `2px solid ${CPJ.charcoal}`,
        textAlign: 'center',
      }}
    >
      {score}
    </span>
  </div>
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
      border: `2.5px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(18 * scale),
      fontWeight: 700,
      color: CPJ.charcoal,
    }}
  >
    <span>when</span>
    <FlagSvg size={Math.round(22 * scale)} />
    <span>clicked</span>
  </div>
);

const Scratch3HatKeyBlock = ({ keyLabel, scale = 1 }: { keyLabel: string; scale?: number }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(8 * scale),
      height: Math.round(48 * scale),
      padding: `0 ${Math.round(16 * scale)}px`,
      borderRadius: `${Math.round(28 * scale)}px ${Math.round(28 * scale)}px ${Math.round(10 * scale)}px ${Math.round(10 * scale)}px`,
      background: SCRATCH_EVENT,
      border: `2.5px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(18 * scale),
      fontWeight: 700,
      color: CPJ.charcoal,
      whiteSpace: 'nowrap',
    }}
  >
    <span>when</span>
    <span style={{ padding: `${Math.round(2 * scale)}px ${Math.round(10 * scale)}px`, borderRadius: 99, background: '#D99B00', color: CPJ.white, border: `2px solid ${CPJ.charcoal}`, fontSize: Math.round(15 * scale) }}>
      {keyLabel}
    </span>
    <span>key pressed</span>
  </div>
);

const Scratch3Block = ({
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
      height: Math.round(45 * scale),
      padding: `0 ${Math.round(16 * scale)}px`,
      borderRadius: Math.round(12 * scale),
      background: color,
      border: `2.5px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(18 * scale),
      fontWeight: 700,
      color: textColor,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </div>
);

const WhiteOval = ({ val }: { val: string | number }) => (
  <span style={{ padding: '2px 10px', borderRadius: 99, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, color: CPJ.charcoal }}>
    {val}
  </span>
);

const DropPill = ({ bg, label }: { bg: string; label: string }) => (
  <span style={{ padding: '2px 11px', borderRadius: 99, background: bg, border: `2px solid ${CPJ.white}`, color: CPJ.white }}>
    {label}
  </span>
);

const Scratch3TouchingHexBlock = ({ target = 'Bowl', scale = 1 }: { target?: string; scale?: number }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(7 * scale),
      height: Math.round(42 * scale),
      padding: `0 ${Math.round(18 * scale)}px`,
      background: SCRATCH_SENSING,
      color: CPJ.white,
      clipPath: 'polygon(13px 0%, calc(100% - 13px) 0%, 100% 50%, calc(100% - 13px) 100%, 13px 100%, 0% 50%)',
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(17 * scale),
      fontWeight: 700,
      whiteSpace: 'nowrap',
    }}
  >
    <span>touching</span>
    <span style={{ padding: '2px 9px', borderRadius: 99, background: '#3D94B8', border: `1.5px solid ${CPJ.white}` }}>{target}</span>
    <span>?</span>
  </div>
);

const Scratch3IfThenCBlock = ({ condition, scale = 1, children }: { condition: ReactNode; scale?: number; children?: ReactNode }) => {
  const s = scale;
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: Math.round(10 * s), minHeight: Math.round(50 * s), padding: `${Math.round(6 * s)}px ${Math.round(16 * s)}px`, borderRadius: `${Math.round(14 * s)}px ${Math.round(14 * s)}px ${Math.round(14 * s)}px 4px`, background: SCRATCH_CTRL, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: Math.round(19 * s), fontWeight: 700, color: CPJ.charcoal }}>
        <span>if</span>
        {condition}
        <span>then</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'stretch' }}>
        <div style={{ width: Math.round(24 * s), background: SCRATCH_CTRL, borderLeft: `2.5px solid ${CPJ.charcoal}`, borderRight: `2px solid ${CPJ.charcoal}` }} />
        <div style={{ padding: `${Math.round(6 * s)}px 0 ${Math.round(6 * s)}px ${Math.round(8 * s)}px`, display: 'flex', flexDirection: 'column', gap: Math.round(5 * s) }}>{children}</div>
      </div>
      <div style={{ width: Math.round(165 * s), height: Math.round(24 * s), borderRadius: `4px ${Math.round(12 * s)}px ${Math.round(12 * s)}px ${Math.round(12 * s)}px`, background: SCRATCH_CTRL, border: `2.5px solid ${CPJ.charcoal}` }} />
    </div>
  );
};

// ============================================================================
// SLIDE 01 — Cover
// ============================================================================
const Slide01Cover: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();

  return (
    <CoverSlide
      title={
        <>
          Tangkap &amp;
          <br />
          <Highlight color={CPJ.sunnyBright}>Hitung Poinmu!</Highlight>
        </>
      }
      subtitle="Panen Buah 2: Papan Skor Otomatis"
      previews={[
        {
          label: 'Skor',
          borderColor: SCRATCH_VAR,
          visual: <Scratch3ScoreMonitor score={5} scale={0.82} />,
        },
        {
          label: 'Apel',
          borderColor: CPJ.coral,
          visual: <RedAppleSvg size={82} />,
        },
        {
          label: 'Mangkuk',
          borderColor: CPJ.sunny,
          visual: <BowlSpriteSvg width={125} />,
        },
      ]}
      heroVisual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: 'linear-gradient(180deg, #BAE6FD 0%, #DCFCE7 68%, #86EFAC 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 28,
          }}
        >
          <div style={{ alignSelf: 'flex-start' }}>
            <Scratch3ScoreMonitor score={5} scale={1.15} />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 18, animation: live ? 'cpj46-float 2.4s ease-in-out infinite' : undefined }}>
            <RedAppleSvg size={125} />
            <span style={{ padding: '8px 20px', borderRadius: 99, background: CPJ.sunny, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
              +1 Poin!
            </span>
          </div>

          <BowlSpriteSvg width={235} />
        </div>
      }
      mascot="wave"
    />
  );
};

// ============================================================================
// SLIDE 02 — Misi Hari Ini
// ============================================================================
const Slide02Misi: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Apa <Highlight color={CPJ.skyLight}>Misi Panen Buah 2</Highlight> Hari Ini?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          <div
            style={{
              borderRadius: 28,
              background: '#FFF7ED',
              border: `3px solid ${SCRATCH_VAR}`,
              boxShadow: CPJ.softShadow,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '8px 24px', borderRadius: 99, background: SCRATCH_VAR, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              1. Papan Skor
            </span>
            <Scratch3ScoreMonitor score={0} scale={1.4} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Buat Variable Skor
            </span>
          </div>

          <div
            style={{
              borderRadius: 28,
              background: '#ECFDF5',
              border: `3px solid ${CPJ.tealLight}`,
              boxShadow: CPJ.softShadow,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              2. Tangkap Apel
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <RedAppleSvg size={95} />
              <BowlSpriteSvg width={185} />
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Tambah Poin Otomatis
            </span>
          </div>
        </div>
      }
      descTitle="Misi Hari Ini:"
      bullets={[
        <>Buat papan <InlineHighlight color={CPJ.orangeLight}>Skor</InlineHighlight></>,
        <>Gerakkan mangkuk Bowl</>,
        <>Tangkap buah tambah poin</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 03 — Buat Kotak Skor (Variables)
// ============================================================================
const Slide03BuatVariabel: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Buat <Highlight color={CPJ.orangeLight}>Kotak Skor</Highlight> Ajaib!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', gap: 32, alignItems: 'center' }}>
          <div
            style={{
              width: 220,
              height: '100%',
              borderRadius: 26,
              background: '#F8FAFC',
              border: `3px solid ${CPJ.charcoal}`,
              padding: 18,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-around',
              alignItems: 'center',
            }}
          >
            {[
              { label: 'Events', color: SCRATCH_EVENT, active: false },
              { label: 'Control', color: SCRATCH_CTRL, active: false },
              { label: 'Sensing', color: SCRATCH_SENSING, active: false },
              { label: 'Variables', color: SCRATCH_VAR, active: true },
            ].map((c) => (
              <div
                key={c.label}
                style={{
                  width: '100%',
                  padding: '12px 8px',
                  borderRadius: 16,
                  background: c.active ? '#FFF7ED' : 'transparent',
                  border: c.active ? `3px solid ${SCRATCH_VAR}` : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span style={{ width: 34, height: 34, borderRadius: 99, background: c.color, border: `2px solid ${CPJ.charcoal}` }} />
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 18, fontWeight: 700 }}>{c.label}</span>
              </div>
            ))}
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-around', height: '90%' }}>
            <div style={{ padding: '16px 34px', borderRadius: 20, background: CPJ.white, border: `3.5px solid ${CPJ.charcoal}`, animation: live ? 'cpj46-pulse 1.8s infinite' : undefined, fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>
              Make a Variable
            </div>

            <ArrowDownSvg size={42} />

            <div style={{ padding: '14px 32px', borderRadius: 20, background: '#FFF7ED', border: `3px solid ${SCRATCH_VAR}`, fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Ketik: <Highlight>Skor</Highlight> lalu OK
            </div>

            <ArrowDownSvg size={42} />

            <Scratch3ScoreMonitor score={0} scale={1.38} />
          </div>
        </div>
      }
      descTitle="Kotak Skor:"
      bullets={[
        <>Klik <InlineHighlight color={CPJ.orangeLight}>Variables</InlineHighlight></>,
        <>Klik Make a Variable</>,
        <>Beri nama Skor</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 04 — Pasang Keranjang Penangkap (Bowl)
// ============================================================================
const Slide04KeranjangPenangkap: Page = () => {
  useExtraStyles();
  const [bowlX, setBowlX] = useState(50);

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Pasang <Highlight color={CPJ.sunnyBright}>Keranjang</Highlight> di Bawah!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div
            style={{
              flex: 1,
              borderRadius: 28,
              border: `3px solid ${CPJ.charcoal}`,
              background: 'linear-gradient(180deg, #BAE6FD 0%, #DCFCE7 74%, #86EFAC 100%)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: `${bowlX}%`,
                bottom: 28,
                transform: 'translateX(-50%)',
                transition: 'left 180ms ease-out',
              }}
            >
              <BowlSpriteSvg width={225} />
            </div>
          </div>

          <div style={{ display: 'flex', gap: 24 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => {
                playCatchSound('reset');
                setBowlX((x) => Math.max(18, x - 18));
              }}
              style={{
                flex: 1,
                padding: 18,
                borderRadius: 22,
                background: '#EFF6FF',
                border: `3px solid ${CPJ.sky}`,
                boxShadow: CPJ.softShadow,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Scratch3HatKeyBlock keyLabel="left arrow" scale={0.9} />
              <Scratch3Block color={SCRATCH_BLUE} scale={0.9}>
                <span>change x by</span>
                <WhiteOval val={-20} />
              </Scratch3Block>
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => {
                playCatchSound('reset');
                setBowlX((x) => Math.min(82, x + 18));
              }}
              style={{
                flex: 1,
                padding: 18,
                borderRadius: 22,
                background: '#ECFDF5',
                border: `3px solid ${CPJ.teal}`,
                boxShadow: CPJ.softShadow,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Scratch3HatKeyBlock keyLabel="right arrow" scale={0.9} />
              <Scratch3Block color={SCRATCH_BLUE} scale={0.9}>
                <span>change x by</span>
                <WhiteOval val={20} />
              </Scratch3Block>
            </button>
          </div>
        </div>
      }
      descTitle="Kemudi Bowl:"
      bullets={[
        <>Tambah Sprite <InlineHighlight>Bowl</InlineHighlight></>,
        <>Panah kiri geser <InlineHighlight color={CPJ.skyLight}>-20</InlineHighlight></>,
        <>Panah kanan geser <InlineHighlight color={CPJ.tealLight}>20</InlineHighlight></>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 05 — Mulai Game dari Angka 0
// ============================================================================
const Slide05MulaiDariNol: Page = () => {
  useExtraStyles();
  const [score, setScore] = useState(7);

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Mulai Game dari <Highlight color={CPJ.sunnyBright}>Angka 0!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: '#FFF7ED',
            border: `3px solid ${CPJ.orangeLight}`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-around',
            padding: 32,
          }}
        >
          <Scratch3ScoreMonitor score={score} scale={1.6} />

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => {
              playCatchSound('reset');
              setScore((s) => (s === 0 ? 7 : 0));
            }}
            style={{ background: 'transparent', border: 'none', padding: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}
          >
            <Scratch3HatFlagBlock scale={1.3} />
            <Scratch3Block color={SCRATCH_VAR} scale={1.3}>
              <span>set</span>
              <DropPill bg={SCRATCH_VAR_DARK} label="Skor" />
              <span>to</span>
              <WhiteOval val={0} />
            </Scratch3Block>
          </button>

          <span style={{ padding: '12px 28px', borderRadius: 99, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700 }}>
            {score === 0 ? 'Skor kembali menjadi 0!' : 'Klik blok di atas untuk reset ke 0'}
          </span>
        </div>
      }
      descTitle="Reset Skor:"
      bullets={[
        <>Pasang <InlineHighlight color={CPJ.orangeLight}>set Skor to 0</InlineHighlight></>,
        <>Taruh di bawah bendera</>,
        <>Game mulai bersih dari 0</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Blok Apa untuk Menambah Poin?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  useExtraStyles();
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Blok Apa untuk <Highlight color={CPJ.pinkLight}>Menambah +1 Poin?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => {
              playCatchSound('collect');
              setPicked('A');
            }}
            style={{
              borderRadius: 28,
              background: picked === 'A' ? '#ECFDF5' : '#F8FAFC',
              border: `4px solid ${picked === 'A' ? CPJ.teal : CPJ.charcoal}`,
              boxShadow: picked === 'A' ? `0 0 0 4px ${CPJ.teal}` : CPJ.softShadow,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ width: 64, height: 64, borderRadius: 20, background: CPJ.sunny, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              A
            </span>

            <Scratch3ScoreMonitor score={1} scale={1.2} />

            <Scratch3Block color={SCRATCH_VAR} scale={1.12}>
              <span>change</span>
              <DropPill bg={SCRATCH_VAR_DARK} label="Skor" />
              <span>by</span>
              <WhiteOval val={1} />
            </Scratch3Block>

            <div style={{ minHeight: 46, display: 'flex', alignItems: 'center', gap: 10 }}>
              {picked === 'A' ? (
                <>
                  <CheckSvg size={32} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#047857' }}>
                    Benar! Tambah +1!
                  </span>
                </>
              ) : (
                <span style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>Klik untuk cek</span>
              )}
            </div>
          </button>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => {
              playCatchSound('boing');
              setPicked('B');
            }}
            style={{
              borderRadius: 28,
              background: picked === 'B' ? '#FEF2F2' : '#F8FAFC',
              border: `4px solid ${picked === 'B' ? CPJ.coral : CPJ.charcoal}`,
              boxShadow: picked === 'B' ? `0 0 0 4px ${CPJ.coral}` : CPJ.softShadow,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
              animation: picked === 'B' ? 'cpj46-shake 320ms ease' : undefined,
            }}
          >
            <span style={{ width: 64, height: 64, borderRadius: 20, background: CPJ.sky, color: CPJ.white, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              B
            </span>

            <Scratch3ScoreMonitor score={0} scale={1.2} />

            <Scratch3Block color={SCRATCH_VAR} scale={1.12}>
              <span>set</span>
              <DropPill bg={SCRATCH_VAR_DARK} label="Skor" />
              <span>to</span>
              <WhiteOval val={0} />
            </Scratch3Block>

            <div style={{ minHeight: 46, display: 'flex', alignItems: 'center', gap: 10 }}>
              {picked === 'B' ? (
                <>
                  <CrossSvg size={32} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#B91C1C' }}>
                    Reset ke 0!
                  </span>
                </>
              ) : (
                <span style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>Klik untuk cek</span>
              )}
            </div>
          </button>
        </div>
      }
      descTitle={picked === 'A' ? 'Cerdas!' : picked === 'B' ? 'Coba Lagi Ya!' : 'Ayo Tebak!'}
      bullets={
        picked === 'A'
          ? [
              <>Blok <InlineHighlight color={CPJ.orangeLight}>change by 1</InlineHighlight></>,
              <>Menambah +1 poin</>,
            ]
          : picked === 'B'
            ? [
                <>set to 0 hanya reset</>,
                <>Cari blok <InlineHighlight color={CPJ.orangeLight}>change by 1</InlineHighlight></>,
              ]
            : [
                <>Pilih kartu A atau B</>,
                <>Cari blok tambah poin</>,
              ]
      }
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Resep Tangkap Buah & Tambah Poin
// ============================================================================
const Slide07ResepTambahSkor: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Tangkap Buah, <Highlight color={CPJ.sunnyBright}>Poin Bertambah!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3px solid ${CPJ.tealLight}`,
            padding: 36,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
          }}
        >
          <Scratch3IfThenCBlock scale={1.18} condition={<Scratch3TouchingHexBlock target="Bowl" scale={1.18} />}>
            <Scratch3Block color={SCRATCH_SOUND} scale={1.14}>
              <span>start sound [Collect]</span>
            </Scratch3Block>
            <Scratch3Block color={SCRATCH_VAR} scale={1.14}>
              <span>change</span>
              <DropPill bg={SCRATCH_VAR_DARK} label="Skor" />
              <span>by</span>
              <WhiteOval val={1} />
            </Scratch3Block>
            <Scratch3Block color={SCRATCH_BLUE} scale={1.14}>
              <span>go to</span>
              <DropPill bg="#3373CC" label="random position" />
            </Scratch3Block>
            <Scratch3Block color={SCRATCH_BLUE} scale={1.14}>
              <span>set y to</span>
              <WhiteOval val={180} />
            </Scratch3Block>
          </Scratch3IfThenCBlock>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
            <RedAppleSvg size={115} />
            <BowlSpriteSvg width={190} />
          </div>
        </div>
      }
      descTitle="Saat Kena Bowl:"
      bullets={[
        <>Cek <InlineHighlight color={CPJ.skyLight}>touching Bowl</InlineHighlight></>,
        <>Bunyi &amp; tambah <InlineHighlight color={CPJ.orangeLight}>+1</InlineHighlight></>,
        <>Muncul lagi dari atas</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Papan Skor Digital (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsSkor: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Rahasia Papan Skor <Highlight color={CPJ.tealLight}>Menghitung Tepat!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          <div
            style={{
              borderRadius: 28,
              background: '#ECFDF5',
              border: `4px solid ${CPJ.tealLight}`,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 24px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
              <CheckSvg size={28} />
              <span>BOLEH</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}>
              <Scratch3HatFlagBlock scale={0.95} />
              <Scratch3Block color={SCRATCH_VAR} scale={0.95}>
                <span>set Skor to</span>
                <WhiteOval val={0} />
              </Scratch3Block>
            </div>

            <Scratch3ScoreMonitor score={2} scale={1.15} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#047857' }}>
              set Skor to 0 di luar forever
            </span>
          </div>

          <div
            style={{
              borderRadius: 28,
              background: '#FEF2F2',
              border: `4px solid ${CPJ.coralLight}`,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 24px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
              <CrossSvg size={28} />
              <span>JANGAN</span>
            </div>

            <Scratch3ScoreMonitor score={0} scale={1.45} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#B91C1C' }}>
              Skor terkunci 0 di dalam forever
            </span>
          </div>
        </div>
      }
      descTitle="Tips Papan Skor:"
      bullets={[
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> reset di luar forever</>,
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> balik ke y 180</>,
        <><InlineHighlight color="#FECACA">JANGAN</InlineHighlight> reset dalam forever</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 09 — Misi Praktik: Mainkan Game Panen Buah Lengkap
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();
  const [bowlX, setBowlX] = useState(50);
  const [apple, setApple] = useState({ x: 52, y: 12 });
  const [score, setScore] = useState(0);
  const [running, setRunning] = useState(true);
  const [caughtFlash, setCaughtFlash] = useState(false);

  useEffect(() => {
    if (!live || !running) return;
    const t = setInterval(() => {
      setApple((prev) => {
        const ny = prev.y + 4.5;
        if (ny >= 74 && ny <= 88 && Math.abs(prev.x - bowlX) < 16) {
          playCatchSound('collect');
          setScore((s) => s + 1);
          setCaughtFlash(true);
          setTimeout(() => setCaughtFlash(false), 380);
          return { x: Math.round(16 + Math.random() * 68), y: 10 };
        }
        if (ny > 92) {
          return { x: Math.round(16 + Math.random() * 68), y: 10 };
        }
        return { ...prev, y: ny };
      });
    }, 115);
    return () => clearInterval(t);
  }, [live, running, bowlX]);

  useEffect(() => {
    if (!live) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setBowlX((x) => Math.max(14, x - 11));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setBowlX((x) => Math.min(86, x + 11));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [live]);

  const resetGame = () => {
    playCatchSound('reset');
    setScore(0);
    setBowlX(50);
    setApple({ x: 50, y: 10 });
    setRunning(true);
  };

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight>Tangkap &amp; Hitung Poinmu!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            style={{
              flex: 1,
              position: 'relative',
              borderRadius: 26,
              border: `3px solid ${CPJ.charcoal}`,
              background: 'linear-gradient(180deg, #BAE6FD 0%, #DCFCE7 74%, #86EFAC 100%)',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'absolute', left: 20, top: 18 }}>
              <Scratch3ScoreMonitor score={score} scale={1.08} />
            </div>

            {score >= 10 && (
              <div style={{ position: 'absolute', right: 20, top: 20, padding: '8px 20px', borderRadius: 99, background: CPJ.sunny, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                Yeay! 10 Poin Tercapai!
              </div>
            )}

            <div style={{ position: 'absolute', left: `${apple.x}%`, top: `${apple.y}%`, transform: 'translate(-50%, -50%)', transition: 'top 100ms linear' }}>
              <RedAppleSvg size={82} />
            </div>

            <div style={{ position: 'absolute', left: `${bowlX}%`, bottom: 18, transform: 'translateX(-50%)', transition: 'left 130ms ease-out' }}>
              {caughtFlash && (
                <div style={{ position: 'absolute', left: '50%', bottom: 86, transform: 'translateX(-50%)', padding: '4px 14px', borderRadius: 99, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                  +1
                </div>
              )}
              <BowlSpriteSvg width={170} />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setBowlX((x) => Math.max(14, x - 14))}
              style={{
                padding: '10px 24px',
                borderRadius: 16,
                background: '#EFF6FF',
                border: `3px solid ${CPJ.charcoal}`,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 21,
                fontWeight: 700,
              }}
            >
              <ArrowHorizontalSvg size={22} dir="left" />
              <span>Geser Kiri</span>
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setBowlX((x) => Math.min(86, x + 14))}
              style={{
                padding: '10px 24px',
                borderRadius: 16,
                background: '#ECFDF5',
                border: `3px solid ${CPJ.charcoal}`,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 21,
                fontWeight: 700,
              }}
            >
              <span>Geser Kanan</span>
              <ArrowHorizontalSvg size={22} dir="right" />
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setRunning((r) => !r)}
              style={{
                padding: '10px 22px',
                borderRadius: 16,
                background: CPJ.white,
                border: `3px solid ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 21,
                fontWeight: 700,
              }}
            >
              {running ? 'Jeda' : 'Main'}
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={resetGame}
              style={{
                padding: '10px 22px',
                borderRadius: 16,
                background: CPJ.sunny,
                border: `3px solid ${CPJ.charcoal}`,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 21,
                fontWeight: 700,
              }}
            >
              <FlagSvg size={20} />
              <span>Reset 0</span>
            </button>
          </div>
        </div>
      }
      descTitle="3 Langkah Mudah:"
      bullets={[
        <>1. Pasang <InlineHighlight color={CPJ.skyLight}>Bowl</InlineHighlight> &amp; kemudi</>,
        <>2. Tambah <InlineHighlight color={CPJ.orangeLight}>Skor</InlineHighlight> saat kena</>,
        <>3. Kumpulkan 10 poin!</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 46
// ============================================================================
const Slide10Lencana: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu Master <Highlight color={CPJ.sunnyBright}>Papan Skor!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: 'linear-gradient(135deg, #FEF9C3 0%, #FFEDD5 52%, #DCFCE7 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-around',
            padding: 32,
            textAlign: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
            <svg width={240} height={240} viewBox="0 0 210 210">
              <path d="M72 128 L52 195 L82 180 L96 198 L106 135 Z" fill={SCRATCH_VAR} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <path d="M138 128 L158 195 L128 180 L114 198 L104 135 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="105" cy="96" r="72" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
              <circle cx="105" cy="96" r="56" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={3.2} />
              <rect x="65" y="58" width="80" height="36" rx="10" fill={SCRATCH_VAR} stroke={CPJ.charcoal} strokeWidth={3.2} />
              <text x="105" y="83" textAnchor="middle" fill={CPJ.white} fontFamily="Fredoka, sans-serif" fontSize="22" fontWeight="700">100</text>
              <path d="M72 104 L138 104 L130 128 C128 132, 82 132, 80 128 Z" fill="#F59E0B" stroke={CPJ.charcoal} strokeWidth={3.2} />
            </svg>

            <div style={{ animation: live ? 'cpj46-hop 2s ease-in-out infinite' : undefined }}>
              <ScratchCatSvg size={220} waving />
            </div>
          </div>

          <div
            style={{
              padding: '16px 36px',
              borderRadius: 99,
              background: CPJ.sunny,
              border: `3px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 32,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Lencana Jagoan Variabel &amp; Catch Game
          </div>
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>Jago <InlineHighlight color={CPJ.orangeLight}>Variables Skor</InlineHighlight></>,
        <>Jago sensor touching</>,
        <>Siap ke proyek akhir!</>,
      ]}
      mascot="jump"
      mascotAlt="Biko melompat gembira"
    />
  );
};

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 46 — Tangkap & Hitung Poinmu! (Panen Buah Bagian 2) 🍎🧮
Hari ini anak-anak melengkapi game Panen Buah dengan Keranjang penangkap dan Papan Skor Digital otomatis!`,

  `Dua misi hari ini:
1. Membuat Papan Skor Digital (Variable) bernama "Skor".
2. Menangkap Apel dengan Keranjang (Bowl) agar Skor bertambah +1 otomatis!`,

  `Kenalan sama Kotak Skor (Variables):
Klik kategori Oranye Tua (Variables) -> Make a Variable -> ketik "Skor" -> OK! Kotak Skor [ 0 ] langsung muncul di Stage!`,

  `Jurus 1 — Pasang Keranjang Penangkap (Bowl) di bagian bawah Stage, lalu pasang kemudi panah kiri (change x by -20) & kanan (change x by 20)!`,

  `Jurus 2 — Mulai Game dari Angka 0:
Pasang set [Skor] to (0) tepat di bawah when Bendera clicked agar permainan baru selalu dimulai dari 0.`,

  `Permainan Cepat! Ayo tebak bersama:
Saat Apel masuk ke Keranjang (Bowl), blok apa untuk menambah +1 poin — Pilihan A (change [Skor] by (1)) atau Pilihan B (set [Skor] to (0))?`,

  `Jurus 3 — Resep Tambah Skor di Sprite Apel:
Di dalam forever, pasang if <touching [Bowl]?> then -> start sound [Collect] -> change [Skor] by (1) -> go to [random position] -> set y to (180)!`,

  `Tips Jagoan Papan Skor Digital:
BOLEH taruh set [Skor] to (0) DI LUAR forever & langsung kembalikan Apel ke y = 180 saat tertangkap.
JANGAN menaruh set to (0) di dalam forever (skor terkunci di 0 terus!) atau lupa memindahkan Apel ke atas!`,

  `Misi Praktik Mainkan Game Panen Buah Lengkap!
Gunakan tombol Panah Kiri/Kanan di keyboard atau tombol layar untuk menggeser Bowl dan kumpulkan 10 Poin!`,

  `Hore! Kamu Master Papan Skor Digital Hebat! 🎉🏅
Selamat meraih Lencana Jagoan Variabel & Catch Game di Pertemuan 46!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 46 — Tangkap & Hitung Poinmu (Panen Buah Bagian 2)!',
  createdAt: '2026-11-16T16:14:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03BuatVariabel,
  Slide04KeranjangPenangkap,
  Slide05MulaiDariNol,
  Slide06AyoTebak,
  Slide07ResepTambahSkor,
  Slide08TipsSkor,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
