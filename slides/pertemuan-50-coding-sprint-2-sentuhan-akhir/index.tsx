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
const EXTRA_STYLE_ID = 'osd-styles-p50-extra';
const EXTRA_CSS = `
@keyframes cpj50-hop {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-10px) scale(1.03); }
}
@keyframes cpj50-shake {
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

/** Playful sound effect synthesis via Web Audio API */
function playFinishingSound(kind: 'collect' | 'pop' | 'meow' | 'boing' | 'win') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    if (kind === 'win' || kind === 'collect') {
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
    } else if (kind === 'pop') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(920, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.22, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.11);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } else if (kind === 'meow') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(540, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(840, ctx.currentTime + 0.1);
      osc.frequency.exponentialRampToValueAtTime(480, ctx.currentTime + 0.26);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.22, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.26);
    }
    setTimeout(() => {
      void ctx.close();
    }, 380);
  } catch {
    // Ignore audio blocks
  }
}

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const SCRATCH_BLUE = '#4D97FF';
const SCRATCH_LOOKS = '#9966FF';
const SCRATCH_EVENT = '#FFBF00';
const SCRATCH_CTRL = '#FFAB19';
const SCRATCH_SENSING = '#5CB1D6';
const SCRATCH_SOUND = '#CF63CF';
const SCRATCH_VAR = '#FF8C1A';
const SCRATCH_VAR_DARK = '#DB6E00';
const PINK = '#EC4899';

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

const SpeakerSvg = ({ size = 76 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M18 38 H36 L58 20 V80 L36 62 H18 Z" fill={SCRATCH_SOUND} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
    <path d="M68 38 C75 44, 75 56, 68 62" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" fill="none" />
    <path d="M77 28 C88 38, 88 62, 77 72" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" fill="none" />
  </svg>
);

const MagnifierSvg = ({ size = 86 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <circle cx="44" cy="44" r="24" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={4} />
    <line x1="62" y1="62" x2="84" y2="84" stroke={CPJ.charcoal} strokeWidth={7} strokeLinecap="round" />
  </svg>
);

const FolderSvg = ({ size = 86 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M14 26 H40 L48 34 H86 V78 H14 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
    <rect x="18" y="40" width="64" height="34" rx="6" fill={CPJ.sunnyBright} stroke={CPJ.charcoal} strokeWidth={3} />
  </svg>
);

const LaptopSvg = ({ size = 92 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <rect x="18" y="22" width="64" height="42" rx="6" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <path d="M10 66 H90 L84 78 H16 Z" fill="#CBD5E1" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinejoin="round" />
  </svg>
);

const StarSvg = ({ size = 86 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M50 10 L61 36 L89 39 L67 58 L74 86 L50 71 L26 86 L33 58 L11 39 L39 36 Z" fill={CPJ.sunnyBright} stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinejoin="round" />
  </svg>
);

const ScratchCatSvg = ({ size = 115, furColor = '#FF8C1A', waving = false }: { size?: number; furColor?: string; waving?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
    <ellipse cx="70" cy="128" rx="34" ry="7" fill="rgba(30,30,44,0.14)" />
    <path d="M40 100 C20 96, 14 78, 25 69 C32 63, 38 71, 35 78 C33 83, 38 90, 46 90" fill={furColor} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinecap="round" />
    <ellipse cx="56" cy="120" rx="11" ry="7" fill={furColor} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="84" cy="120" rx="11" ry="7" fill={furColor} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="70" cy="96" rx="25" ry="23" fill={furColor} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="70" cy="98" rx="14" ry="14" fill={CPJ.white} />
    <path d="M46 86 C35 90, 35 103, 45 103" fill={furColor} stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
    <path d={waving ? 'M94 82 C112 72, 114 54, 105 50 C98 46, 92 58, 92 72' : 'M94 86 C105 90, 105 103, 95 103'} fill={furColor} stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
    <path d="M36 52 L34 16 L60 35 Z" fill={furColor} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
    <path d="M104 52 L106 16 L80 35 Z" fill={furColor} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
    <ellipse cx="70" cy="56" rx="38" ry="29" fill={furColor} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="70" cy="65" rx="25" ry="16" fill={CPJ.white} />
    <ellipse cx="56" cy="50" rx="7" ry="9" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <ellipse cx="84" cy="50" rx="7" ry="9" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <circle cx="58" cy="50" r="3.4" fill={CPJ.charcoal} />
    <circle cx="82" cy="50" r="3.4" fill={CPJ.charcoal} />
    <polygon points="66,58 74,58 70,63" fill={CPJ.charcoal} />
    <path d="M62 67 Q70 74 78 67" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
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
    <span style={{ minWidth: Math.round(48 * scale), padding: `${Math.round(4 * scale)}px ${Math.round(14 * scale)}px`, borderRadius: Math.round(10 * scale), background: SCRATCH_VAR, color: CPJ.white, border: `2px solid ${CPJ.charcoal}`, textAlign: 'center' }}>
      {score}
    </span>
  </div>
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

const Scratch3Block = ({ color, scale = 1, children }: { color: string; scale?: number; children: ReactNode }) => (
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
      color: CPJ.white,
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

const Scratch3TouchingHexBlock = ({ target = 'Hadiah', scale = 1 }: { target?: string; scale?: number }) => (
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
          Coding Sprint 2
          <br />
          <Highlight color={CPJ.sunnyBright}>Sentuhan Akhir!</Highlight>
        </>
      }
      subtitle="Suara, Dialog, Skor & Debugging"
      previews={[
        {
          label: 'Suara',
          borderColor: PINK,
          visual: <SpeakerSvg size={78} />,
        },
        {
          label: 'Skor',
          borderColor: SCRATCH_VAR,
          visual: <Scratch3ScoreMonitor score={5} scale={0.82} />,
        },
        {
          label: 'Simpan',
          borderColor: CPJ.teal,
          visual: <FolderSvg size={78} />,
        },
      ]}
      heroVisual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: 'linear-gradient(180deg, #FEF9C3 0%, #FCE7F3 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-around',
            alignItems: 'center',
            padding: 28,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
            <Scratch3ScoreMonitor score={5} scale={1.1} />
            <span style={{ padding: '10px 22px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700 }}>
              &quot;Hore, selesai!&quot;
            </span>
          </div>

          <div style={{ animation: live ? 'cpj50-hop 2.4s ease-in-out infinite' : undefined }}>
            <ScratchCatSvg size={225} waving />
          </div>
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
          Apa <Highlight color={CPJ.pinkLight}>Misi Sprint 2</Highlight> Hari Ini?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          <div
            style={{
              borderRadius: 28,
              background: '#FCE7F3',
              border: `3px solid ${CPJ.pinkLight}`,
              boxShadow: CPJ.softShadow,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '8px 24px', borderRadius: 99, background: PINK, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              1. Sentuhan Akhir
            </span>
            <SpeakerSvg size={115} />
            <Scratch3ScoreMonitor score={5} scale={1.15} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Suara, Dialog &amp; Skor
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
              2. Debugging
            </span>
            <MagnifierSvg size={135} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Cek Bug Sampai Siap
            </span>
          </div>
        </div>
      }
      descTitle="Misi Hari Ini:"
      bullets={[
        <>Tambah <InlineHighlight color={CPJ.pinkLight}>suara &amp; dialog</InlineHighlight></>,
        <>Pasang papan skor</>,
        <>Uji coba <InlineHighlight color={CPJ.tealLight}>debugging</InlineHighlight></>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 03 — Efek Suara Meriah
// ============================================================================
const Slide03EfekSuara: Page = () => {
  useExtraStyles();
  const [soundChoice, setSoundChoice] = useState<'Collect' | 'Pop' | 'Meow'>('Collect');

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Beri <Highlight color={CPJ.pinkLight}>Efek Suara</Highlight> Meriah!
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: '#FCE7F3',
            border: `3px solid ${CPJ.pinkLight}`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-around',
            alignItems: 'center',
            padding: 28,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
            <ScratchCatSvg size={185} waving />
            <SpeakerSvg size={120} />
          </div>

          <Scratch3Block color={SCRATCH_SOUND} scale={1.34}>
            <span>start sound</span>
            <DropPill bg="#B34BB3" label={soundChoice} />
          </Scratch3Block>

          <div style={{ display: 'flex', gap: 18 }}>
            {(['Collect', 'Pop', 'Meow'] as const).map((snd) => (
              <button
                key={snd}
                type="button"
                className="cpj-card-btn"
                onClick={() => {
                  setSoundChoice(snd);
                  playFinishingSound(snd === 'Collect' ? 'collect' : snd === 'Pop' ? 'pop' : 'meow');
                }}
                style={{
                  padding: '14px 32px',
                  borderRadius: 18,
                  border: `3px solid ${CPJ.charcoal}`,
                  background: soundChoice === snd ? CPJ.sunny : CPJ.white,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 25,
                  fontWeight: 700,
                }}
              >
                {snd}
              </button>
            ))}
          </div>
        </div>
      }
      descTitle="Suara Meriah:"
      bullets={[
        <>Pakai <InlineHighlight color={CPJ.pinkLight}>start sound</InlineHighlight></>,
        <>Bunyi saat dapat hadiah</>,
        <>Klik tombol untuk dengar</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 04 — Balon Dialog & Kejutan
// ============================================================================
const Slide04DialogKejutan: Page = () => {
  useExtraStyles();
  const [hue, setHue] = useState(0);

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Tambah <Highlight color={CPJ.lavenderLight}>Dialog</Highlight> &amp; Kejutan!
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: '#F5F3FF',
            border: `3px solid ${CPJ.lavenderLight}`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-around',
            alignItems: 'center',
            padding: 28,
          }}
        >
          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => {
              playFinishingSound('win');
              setHue((h) => (h + 75) % 360);
            }}
            style={{ background: 'transparent', border: 'none', padding: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}
          >
            <span style={{ padding: '14px 28px', borderRadius: 22, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>
              &quot;Hore, kamu menang!&quot;
            </span>
            <div style={{ filter: `hue-rotate(${hue}deg)`, transition: 'filter 180ms ease' }}>
              <ScratchCatSvg size={210} furColor="#A78BFA" waving />
            </div>
          </button>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}>
            <Scratch3Block color={SCRATCH_LOOKS} scale={1.12}>
              <span>say</span>
              <WhiteOval val="Hore, kamu menang!" />
              <span>for</span>
              <WhiteOval val={2} />
              <span>secs</span>
            </Scratch3Block>
            <Scratch3Block color={SCRATCH_LOOKS} scale={1.12}>
              <span>change</span>
              <DropPill bg="#774DCB" label="color" />
              <span>effect by</span>
              <WhiteOval val={25} />
            </Scratch3Block>
          </div>
        </div>
      }
      descTitle="Dialog & Efek:"
      bullets={[
        <>Pakai <InlineHighlight color={CPJ.lavenderLight}>say</InlineHighlight> untuk ucapan</>,
        <>Tambah efek warna pelangi</>,
        <>Klik kucing untuk tes</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 05 — Papan Skor Gamemu
// ============================================================================
const Slide05PapanSkor: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Pasang <Highlight color={CPJ.orangeLight}>Papan Skor</Highlight> Gamemu!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Scratch3ScoreMonitor score={5} scale={1.45} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, flex: 1 }}>
            <div style={{ borderRadius: 26, background: '#EFF6FF', border: `3px solid ${CPJ.sky}`, padding: 26, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span style={{ padding: '6px 18px', borderRadius: 99, background: CPJ.sky, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                1. Mulai dari 0
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 5 }}>
                <Scratch3HatFlagBlock scale={0.98} />
                <Scratch3Block color={SCRATCH_VAR} scale={0.98}>
                  <span>set</span>
                  <DropPill bg={SCRATCH_VAR_DARK} label="Skor" />
                  <span>to</span>
                  <WhiteOval val={0} />
                </Scratch3Block>
              </div>
            </div>

            <div style={{ borderRadius: 26, background: '#ECFDF5', border: `3px solid ${CPJ.teal}`, padding: 26, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span style={{ padding: '6px 18px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                2. Tambah Poin +1
              </span>
              <Scratch3IfThenCBlock scale={0.9} condition={<Scratch3TouchingHexBlock target="Hadiah" scale={0.9} />}>
                <Scratch3Block color={SCRATCH_VAR} scale={0.9}>
                  <span>change</span>
                  <DropPill bg={SCRATCH_VAR_DARK} label="Skor" />
                  <span>by</span>
                  <WhiteOval val={1} />
                </Scratch3Block>
              </Scratch3IfThenCBlock>
            </div>
          </div>
        </div>
      }
      descTitle="Kode Skor:"
      bullets={[
        <>Mulai dari <InlineHighlight color={CPJ.orangeLight}>Skor = 0</InlineHighlight></>,
        <>Kena hadiah tambah +1</>,
        <>Pakai blok Variables</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Pilih Blok Bunyi Meriah!
// ============================================================================
const Slide06AyoTebak: Page = () => {
  useExtraStyles();
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Blok Mana untuk <Highlight color={CPJ.pinkLight}>Bunyi Meriah?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => {
              playFinishingSound('collect');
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

            <SpeakerSvg size={115} />

            <Scratch3Block color={SCRATCH_SOUND} scale={1.15}>
              <span>start sound [Collect]</span>
            </Scratch3Block>

            <div style={{ minHeight: 46, display: 'flex', alignItems: 'center', gap: 10 }}>
              {picked === 'A' ? (
                <>
                  <CheckSvg size={32} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#047857' }}>
                    Benar! Bunyi meriah!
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
              playFinishingSound('boing');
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
              animation: picked === 'B' ? 'cpj50-shake 320ms ease' : undefined,
            }}
          >
            <span style={{ width: 64, height: 64, borderRadius: 20, background: CPJ.sky, color: CPJ.white, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              B
            </span>

            <ScratchCatSvg size={120} />

            <Scratch3Block color={SCRATCH_BLUE} scale={1.2}>
              <span>move (10) steps</span>
            </Scratch3Block>

            <div style={{ minHeight: 46, display: 'flex', alignItems: 'center', gap: 10 }}>
              {picked === 'B' ? (
                <>
                  <CrossSvg size={32} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#B91C1C' }}>
                    Hanya berjalan!
                  </span>
                </>
              ) : (
                <span style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>Klik untuk cek</span>
              )}
            </div>
          </button>
        </div>
      }
      descTitle={picked === 'A' ? 'Tepat Sekali!' : picked === 'B' ? 'Coba Lagi Ya!' : 'Ayo Tebak!'}
      bullets={
        picked === 'A'
          ? [
              <>Blok pink <InlineHighlight color={CPJ.pinkLight}>start sound</InlineHighlight></>,
              <>Memutar suara meriah</>,
            ]
          : picked === 'B'
            ? [
                <>move hanya melangkah</>,
                <>Cari <InlineHighlight color={CPJ.pinkLight}>blok pink</InlineHighlight></>,
              ]
            : [
                <>Pilih kartu A atau B</>,
                <>Cari blok suara</>,
              ]
      }
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Bengkel Debugging
// ============================================================================
const Slide07BengkelDebugging: Page = () => {
  useExtraStyles();
  const [checks, setChecks] = useState([true, true, true]);
  const toggleCheck = (idx: number) => {
    playFinishingSound('collect');
    setChecks((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const items = [
    { idx: 0, title: '1. Awal Rapi', desc: 'Posisi awal, latar, & Skor = 0', bg: '#EFF6FF', border: CPJ.sky },
    { idx: 1, title: '2. Aksi Lancar', desc: 'Tombol panah, klik, & sensor aktif', bg: '#FEF9C3', border: CPJ.sunny },
    { idx: 2, title: '3. Suara & Tamat', desc: 'Suara bunyi & ucapan menang tampil', bg: '#ECFDF5', border: CPJ.teal },
  ];

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Cek &amp; Perbaiki <Highlight color={CPJ.tealLight}>Bug</Highlight> Karyamu!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          {items.map((item) => (
            <button
              key={item.idx}
              type="button"
              className="cpj-card-btn"
              onClick={() => toggleCheck(item.idx)}
              style={{
                flex: 1,
                borderRadius: 24,
                background: checks[item.idx] ? item.bg : '#F8FAFC',
                border: `3.5px solid ${checks[item.idx] ? item.border : '#CBD5E1'}`,
                boxShadow: CPJ.softShadow,
                padding: '18px 28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                textAlign: 'left',
              }}
            >
              <div>
                <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
                  {item.title}
                </div>
                <div style={{ fontSize: 23, fontWeight: 700, color: CPJ.muted, marginTop: 4 }}>
                  {item.desc}
                </div>
              </div>

              <div style={{ width: 62, height: 62, borderRadius: 18, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {checks[item.idx] && <CheckSvg size={42} />}
              </div>
            </button>
          ))}
        </div>
      }
      descTitle="Bengkel Debug:"
      bullets={[
        <>Cek posisi awal rapi</>,
        <>Cek tombol &amp; sensor</>,
        <>Klik kotak setelah cek</>,
      ]}
      mascot="detective"
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Sentuhan Akhir (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsFinishing: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Rahasia Karya <Highlight color={CPJ.tealLight}>Aman &amp; Siap Pameran!</Highlight>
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

            <FolderSvg size={135} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#047857' }}>
              File -&gt; Save to your computer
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

            <LaptopSvg size={135} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#B91C1C' }}>
              Menutup sebelum disimpan
            </span>
          </div>
        </div>
      }
      descTitle="Tips Finishing:"
      bullets={[
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> tes layar penuh</>,
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> simpan ke komputer</>,
        <><InlineHighlight color="#FECACA">JANGAN</InlineHighlight> tutup tanpa save</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 09 — Misi Praktik: Sentuhan Akhir & Save Proyek
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  useExtraStyles();
  const [score, setScore] = useState(5);
  const [saved, setSaved] = useState(false);

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight>Sentuhan Akhir Proyek!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 14 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => {
                playFinishingSound('win');
                setSaved(true);
              }}
              style={{
                flex: 1,
                padding: '12px 18px',
                borderRadius: 16,
                background: saved ? CPJ.teal : CPJ.sunny,
                color: saved ? CPJ.white : CPJ.charcoal,
                border: `3px solid ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 21,
                fontWeight: 700,
              }}
            >
              {saved ? 'Proyek Tersimpan Aman!' : 'File -> Save to your computer'}
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => {
                playFinishingSound('collect');
                setScore((s) => s + 1);
              }}
              style={{
                padding: '12px 22px',
                borderRadius: 16,
                background: '#FCE7F3',
                border: `3px solid ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 21,
                fontWeight: 700,
              }}
            >
              Tes Suara &amp; Skor +1
            </button>
          </div>

          <div
            style={{
              flex: 1,
              borderRadius: 26,
              border: `3px solid ${CPJ.charcoal}`,
              background: 'linear-gradient(135deg, #FEF9C3 0%, #FCE7F3 48%, #DBEAFE 100%)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-around',
              padding: 24,
            }}
          >
            <div style={{ position: 'absolute', left: 20, top: 18 }}>
              <Scratch3ScoreMonitor score={score} scale={1.15} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              <span style={{ padding: '10px 24px', borderRadius: 18, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
                &quot;Hore, proyekku lengkap!&quot;
              </span>
              <ScratchCatSvg size={195} waving />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'center' }}>
              <StarSvg size={95} />
              <SpeakerSvg size={88} />
            </div>
          </div>
        </div>
      }
      descTitle="3 Langkah Mudah:"
      bullets={[
        <>1. Tambah <InlineHighlight color={CPJ.pinkLight}>suara &amp; skor</InlineHighlight></>,
        <>2. Tes di layar penuh</>,
        <>3. Simpan ke komputer</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 50
// ============================================================================
const Slide10Lencana: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Proyek Akhirmu <Highlight color={CPJ.sunnyBright}>Sudah Jadi!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: 'linear-gradient(135deg, #FEF9C3 0%, #FCE7F3 52%, #DCFCE7 100%)',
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
              <path d="M72 128 L52 195 L82 180 L96 198 L106 135 Z" fill={PINK} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <path d="M138 128 L158 195 L128 180 L114 198 L104 135 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="105" cy="96" r="72" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
              <circle cx="105" cy="96" r="56" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={3.2} />
              <path d="M78 66 L132 66 L124 106 C120 118, 90 118, 86 106 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
              <path d="M93 84 L103 94 L121 76" fill="none" stroke={CPJ.teal} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
              <rect x="96" y="114" width="18" height="16" fill={CPJ.charcoal} />
              <rect x="82" y="128" width="46" height="12" rx="4" fill={SCRATCH_BLUE} stroke={CPJ.charcoal} strokeWidth={2.5} />
            </svg>

            <div style={{ animation: live ? 'cpj50-hop 2s ease-in-out infinite' : undefined }}>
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
            Lencana Master Coding Sprint 2 &amp; Finishing
          </div>
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>Suara &amp; dialog lengkap</>,
        <>Sudah bebas bug</>,
        <>Siap untuk pameran!</>,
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
  `Selamat datang di Pertemuan 50 — Coding Sprint 2 & Sentuhan Akhir! ✨🎵
Hari ini anak-anak melengkapi Suara, Dialog, Papan Skor, dan melakukan Debugging pada Proyek Akhir sebelum pameran kelulusan!`,

  `Dua misi Sprint 2 hari ini:
1. Menambahkan Suara, Dialog, & Papan Skor seru.
2. Uji Coba (Debugging) sampai proyek akhir benar-benar siap tampil!`,

  `Jurus 1 — Beri Efek Suara Meriah (Sound):
Gunakan start sound [Collect / Pop / Meow] saat hadiah tertangkap atau sprite diklik!`,

  `Jurus 2 — Tambah Dialog & Kejutan (Looks):
Gunakan say [Hore, berhasil!] for (2) seconds untuk ucapan menang, atau change [color] effect / switch backdrop di akhir cerita!`,

  `Jurus 3 — Pasang Papan Skor Gamemu (Variables):
- when Bendera clicked -> set [Skor] to (0)
- if <touching [Hadiah]?> then -> change [Skor] by (1)!`,

  `Permainan Cepat! Ayo tebak bersama:
Supaya karyamu mengeluarkan bunyi meriah saat hadiah tertangkap, blok mana yang dipakai — Pilihan A (start sound [Collect]) atau Pilihan B (move (10) steps)?`,

  `Bengkel Debugging — Cek 3 Bagian Proyek Akhir:
1. Awal Rapi: posisi awal, latar pertama, Skor = 0
2. Aksi Lancar: tombol panah, klik, & sensor touching
3. Suara & Tamat: efek suara & ucapan menang/tamat muncul!`,

  `Tips Jagoan Finishing Coder:
BOLEH tes dari awal sampai selesai di Layar Penuh & klik File -> Save to your computer!
JANGAN menutup Scratch 3.0 sebelum menyimpan proyek, atau menaruh suara panjang dalam forever tanpa jeda!`,

  `Misi Praktik Sentuhan Akhir Proyek Akhirku!
Ajak anak-anak melengkapi suara/dialog/skor di Scratch 3.0, mengeceknya di Layar Penuh, lalu menyimpan proyek (File -> Save to your computer)!`,

  `Hore! Proyek Akhirmu Sudah Jadi & Sempurna! 🎉🏅
Selamat meraih Lencana Master Coding Sprint 2 & Finishing di Pertemuan 50!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 50 — Coding Sprint 2 & Sentuhan Akhir!',
  createdAt: '2026-11-16T16:40:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03EfekSuara,
  Slide04DialogKejutan,
  Slide05PapanSkor,
  Slide06AyoTebak,
  Slide07BengkelDebugging,
  Slide08TipsFinishing,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
