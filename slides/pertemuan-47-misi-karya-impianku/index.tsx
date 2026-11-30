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
const EXTRA_STYLE_ID = 'osd-styles-p47-extra';
const EXTRA_CSS = `
@keyframes cpj47-hop {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-10px) scale(1.03); }
}
@keyframes cpj47-shake {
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

/** Playful spark chime or boing via Web Audio API */
function playIdeaSound(kind: 'spark' | 'boing' | 'win') {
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
      osc.frequency.exponentialRampToValueAtTime(1046.5, ctx.currentTime + 0.24);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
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
      osc.frequency.exponentialRampToValueAtTime(987.77, ctx.currentTime + 0.16);
      gain.gain.setValueAtTime(0.16, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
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
const SCRATCH_LOOKS = '#9966FF';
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
// Clean Inline SVG Visuals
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

const ArrowRightSvg = ({ size = 34 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <path d="M6 18 H28 M20 10 L29 18 L20 26" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const BulbSvg = ({ size = 86 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M50 16 C32 16, 22 30, 22 44 C22 56, 30 64, 36 72 H64 C70 64, 78 56, 78 44 C78 30, 68 16, 50 16 Z" fill={CPJ.sunnyBright} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
    <rect x="38" y="72" width="24" height="14" rx="5" fill="#CBD5E1" stroke={CPJ.charcoal} strokeWidth={3.2} />
    <path d="M44 50 L50 36 L56 50" stroke={CPJ.coral} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const BookSvg = ({ size = 76 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M14 24 C28 18, 42 20, 50 28 V80 C42 74, 28 72, 14 78 Z" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinejoin="round" />
    <path d="M86 24 C72 18, 58 20, 50 28 V80 C58 74, 72 72, 86 78 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinejoin="round" />
  </svg>
);

const GamepadSvg = ({ size = 76 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <rect x="14" y="30" width="72" height="42" rx="20" fill={CPJ.tealLight} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <path d="M32 43 V59 M24 51 H40" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" />
    <circle cx="64" cy="46" r="5" fill={CPJ.coral} />
    <circle cx="74" cy="56" r="5" fill={CPJ.sunny} />
  </svg>
);

const MusicNoteSvg = ({ size = 76 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <circle cx="32" cy="72" r="12" fill={CPJ.lavender} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <circle cx="68" cy="64" r="12" fill={PINK} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <path d="M44 72 V24 L80 18 V64" stroke={CPJ.charcoal} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const StarSvg = ({ size = 86 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M50 10 L61 36 L89 39 L67 58 L74 86 L50 71 L26 86 L33 58 L11 39 L39 36 Z" fill={CPJ.sunnyBright} stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinejoin="round" />
  </svg>
);

const MoonSvg = ({ size = 86 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M64 16 C40 20, 26 42, 30 64 C34 80, 50 88, 68 84 C52 78, 44 62, 48 44 C50 32, 56 22, 64 16 Z" fill={CPJ.sunnyBright} stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinejoin="round" />
  </svg>
);

const LandscapeSvg = ({ size = 86 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <rect x="12" y="18" width="76" height="64" rx="14" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <circle cx="34" cy="36" r="9" fill={CPJ.sunnyBright} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M14 72 L38 46 L56 64 L68 50 L86 72 V78 H14 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
  </svg>
);

const TrophySvg = ({ size = 86 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M28 24 H72 L66 56 C62 66, 38 66, 34 56 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinejoin="round" />
    <rect x="44" y="64" width="12" height="14" fill={CPJ.charcoal} />
    <rect x="32" y="76" width="36" height="10" rx="4" fill={SCRATCH_BLUE} stroke={CPJ.charcoal} strokeWidth={3} />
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

const AstronautSvg = ({ size = 96 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 110 110" fill="none">
    <rect x="26" y="54" width="58" height="40" rx="16" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} />
    <circle cx="55" cy="36" r="24" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} />
    <ellipse cx="55" cy="37" rx="16" ry="12" fill="#38BDF8" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <circle cx="49" cy="35" r="2.6" fill={CPJ.charcoal} />
    <circle cx="61" cy="35" r="2.6" fill={CPJ.charcoal} />
    <rect x="40" y="66" width="30" height="14" rx="5" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.5} />
  </svg>
);

const DinoSvg = ({ size = 96 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 110 110" fill="none">
    <path d="M24 84 L38 70 L38 42 C38 24, 62 18, 72 30 C78 36, 86 38, 86 46 C86 54, 76 58, 66 58 L66 84 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
    <circle cx="66" cy="36" r="4" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2} />
    <circle cx="67" cy="36" r="2" fill={CPJ.charcoal} />
    <polygon points="34,42 26,38 34,32" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <polygon points="34,58 26,54 34,48" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.4} />
  </svg>
);

const FishSvg = ({ size = 96 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 110 110" fill="none">
    <path d="M16 38 L34 54 L16 70 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
    <ellipse cx="62" cy="54" rx="30" ry="21" fill="#FB923C" stroke={CPJ.charcoal} strokeWidth={3.5} />
    <circle cx="74" cy="48" r="5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.2} />
    <circle cx="75" cy="48" r="2.5" fill={CPJ.charcoal} />
    <path d="M74 60 Q82 64 88 58" stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinecap="round" fill="none" />
  </svg>
);

const Scratch3Block = ({ color, scale = 1, children }: { color: string; scale?: number; children: ReactNode }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(8 * scale),
      height: Math.round(46 * scale),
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
          Misi Karya
          <br />
          <Highlight color={CPJ.sunnyBright}>Impianku!</Highlight>
        </>
      }
      subtitle="Memilih Tema Proyek Akhir Scratch 3.0"
      previews={[
        {
          label: 'Cerita',
          borderColor: CPJ.sky,
          visual: <BookSvg size={78} />,
        },
        {
          label: 'Game',
          borderColor: CPJ.teal,
          visual: <GamepadSvg size={78} />,
        },
        {
          label: 'Musik',
          borderColor: CPJ.lavender,
          visual: <MusicNoteSvg size={78} />,
        },
      ]}
      heroVisual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: 'linear-gradient(180deg, #EFF6FF 0%, #FEF9C3 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: 26,
          }}
        >
          <div style={{ display: 'flex', gap: 14, width: '100%' }}>
            {[
              { label: 'Cerita', icon: <BookSvg size={64} />, bg: '#EFF6FF', border: CPJ.sky },
              { label: 'Game', icon: <GamepadSvg size={64} />, bg: '#ECFDF5', border: CPJ.teal },
              { label: 'Musik', icon: <MusicNoteSvg size={64} />, bg: '#F5F3FF', border: CPJ.lavender },
            ].map((p) => (
              <div
                key={p.label}
                style={{
                  flex: 1,
                  height: 155,
                  borderRadius: 22,
                  background: p.bg,
                  border: `3px solid ${p.border}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                }}
              >
                {p.icon}
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>{p.label}</span>
              </div>
            ))}
          </div>

          <div style={{ animation: live ? 'cpj47-hop 2.4s ease-in-out infinite' : undefined }}>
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
          Apa <Highlight color={CPJ.skyLight}>Misi Karya</Highlight> Hari Ini?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          <div
            style={{
              borderRadius: 28,
              background: '#FEF9C3',
              border: `3px solid ${CPJ.sunnyLight}`,
              boxShadow: CPJ.softShadow,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.sunny, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              1. Pilih Tema
            </span>
            <BulbSvg size={150} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              1 Tema Karya Favorit
            </span>
          </div>

          <div
            style={{
              borderRadius: 28,
              background: '#EFF6FF',
              border: `3px solid ${CPJ.skyLight}`,
              boxShadow: CPJ.softShadow,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.sky, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              2. Latar &amp; Tokoh
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <LandscapeSvg size={115} />
              <AstronautSvg size={125} />
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Siapkan Bahan Proyek
            </span>
          </div>
        </div>
      }
      descTitle="Misi Hari Ini:"
      bullets={[
        <>Pilih <InlineHighlight>1 tema karya</InlineHighlight></>,
        <>Tentukan latar cerita</>,
        <>Siapkan tokoh utama</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 03 — 4 Kekuatan Scratch 3.0
// ============================================================================
const Slide03EmpatKekuatan: Page = () => {
  useExtraStyles();

  const powers = [
    { title: 'Gerak & Kemudi', desc: 'move, glide, panah', bg: '#EFF6FF', border: CPJ.sky, icon: <GamepadSvg size={72} /> },
    { title: 'Sulap Tampilan', desc: 'costume, warna, say', bg: '#F5F3FF', border: CPJ.lavender, icon: <StarSvg size={72} /> },
    { title: 'Suara & Musik', desc: 'play sound & note', bg: '#FCE7F3', border: PINK, icon: <MusicNoteSvg size={72} /> },
    { title: 'Sensor & Skor', desc: 'touching & variabel', bg: '#FFF7ED', border: SCRATCH_VAR, icon: <TrophySvg size={72} /> },
  ];

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Lihat <Highlight color={CPJ.sunnyBright}>4 Kekuatan</Highlight> Supermu!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 24 }}>
          {powers.map((c) => (
            <div
              key={c.title}
              style={{
                borderRadius: 26,
                background: c.bg,
                border: `3px solid ${c.border}`,
                boxShadow: CPJ.softShadow,
                padding: '22px 26px',
                display: 'flex',
                alignItems: 'center',
                gap: 20,
              }}
            >
              <div style={{ width: 92, height: 92, borderRadius: 22, background: CPJ.white, border: `2.5px solid ${c.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {c.icon}
              </div>
              <div>
                <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
                  {c.title}
                </div>
                <div style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted, marginTop: 4 }}>
                  {c.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      }
      descTitle="Bekal Coder:"
      bullets={[
        <>Sudah jago gerak</>,
        <>Sudah jago <InlineHighlight color={CPJ.lavenderLight}>tampilan &amp; suara</InlineHighlight></>,
        <>Sudah jago papan skor</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 04 — Pilih 1 dari 3 Tema Proyek Akhir
// ============================================================================
const Slide04PilihTema: Page = () => {
  useExtraStyles();
  const [selectedTheme, setSelectedTheme] = useState<'story' | 'game' | 'music'>('game');

  const cards = [
    { key: 'story' as const, title: 'Cerita Petualangan', desc: 'Dialog & ganti latar', bg: '#EFF6FF', border: CPJ.sky, visual: <AstronautSvg size={150} /> },
    { key: 'game' as const, title: 'Game Seru', desc: 'Kemudi & kumpul skor', bg: '#ECFDF5', border: CPJ.teal, visual: <ScratchCatSvg size={150} waving /> },
    { key: 'music' as const, title: 'Kartu / Musik', desc: 'Klik pelangi & nada', bg: '#F5F3FF', border: CPJ.lavender, visual: <MusicNoteSvg size={140} /> },
  ];

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Kamu Mau Bikin <Highlight color={CPJ.tealLight}>Karya Apa?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', gap: 24 }}>
          {cards.map((card) => {
            const active = selectedTheme === card.key;
            return (
              <button
                key={card.key}
                type="button"
                className="cpj-card-btn"
                onClick={() => {
                  playIdeaSound('spark');
                  setSelectedTheme(card.key);
                }}
                style={{
                  flex: 1,
                  borderRadius: 28,
                  background: card.bg,
                  border: `4px solid ${active ? CPJ.charcoal : card.border}`,
                  boxShadow: active ? `0 0 0 4px ${CPJ.charcoal}` : CPJ.softShadow,
                  padding: '26px 18px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  textAlign: 'center',
                }}
              >
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
                  {card.title}
                </span>

                <div style={{ width: '100%', height: 240, borderRadius: 22, background: CPJ.white, border: `2.5px solid ${card.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {card.visual}
                </div>

                <span style={{ padding: '10px 18px', borderRadius: 16, background: active ? CPJ.sunny : CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                  {card.desc}
                </span>
              </button>
            );
          })}
        </div>
      }
      descTitle="Pilih 1 Tema:"
      bullets={[
        <><InlineHighlight color={CPJ.skyLight}>Cerita</InlineHighlight> petualangan</>,
        <><InlineHighlight color={CPJ.tealLight}>Game</InlineHighlight> tangkap seru</>,
        <><InlineHighlight color={CPJ.lavenderLight}>Musik</InlineHighlight> &amp; kartu ajaib</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 05 — Pilih Latar & Tokoh Utama
// ============================================================================
const Slide05LatarDanTokoh: Page = () => {
  useExtraStyles();
  const [backdrop, setBackdrop] = useState<'Luar Angkasa' | 'Bawah Laut' | 'Hutan' | 'Pesta'>('Luar Angkasa');
  const [hero, setHero] = useState<'Kucing' | 'Astronot' | 'Dino' | 'Ikan'>('Astronot');

  const bgGradient =
    backdrop === 'Luar Angkasa'
      ? 'linear-gradient(180deg, #1E1B4B 0%, #312E81 100%)'
      : backdrop === 'Bawah Laut'
        ? 'linear-gradient(180deg, #0284C7 0%, #38BDF8 100%)'
        : backdrop === 'Hutan'
          ? 'linear-gradient(180deg, #86EFAC 0%, #22C55E 100%)'
          : 'linear-gradient(135deg, #FEF9C3 0%, #FCE7F3 100%)';

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Pilih <Highlight color={CPJ.skyLight}>Latar</Highlight> &amp; Tokoh!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            style={{
              flex: 1,
              borderRadius: 26,
              border: `3px solid ${CPJ.charcoal}`,
              background: bgGradient,
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ position: 'absolute', left: 20, top: 18, padding: '6px 18px', borderRadius: 99, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
              {backdrop} + {hero}
            </span>
            {hero === 'Kucing' && <ScratchCatSvg size={215} waving />}
            {hero === 'Astronot' && <AstronautSvg size={215} />}
            {hero === 'Dino' && <DinoSvg size={215} />}
            {hero === 'Ikan' && <FishSvg size={215} />}
          </div>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            {(['Luar Angkasa', 'Bawah Laut', 'Hutan', 'Pesta'] as const).map((b) => (
              <button
                key={b}
                type="button"
                className="cpj-card-btn"
                onClick={() => {
                  playIdeaSound('spark');
                  setBackdrop(b);
                }}
                style={{
                  padding: '9px 18px',
                  borderRadius: 14,
                  border: `2.5px solid ${CPJ.charcoal}`,
                  background: backdrop === b ? CPJ.sunny : CPJ.white,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                {b}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            {(['Kucing', 'Astronot', 'Dino', 'Ikan'] as const).map((h) => (
              <button
                key={h}
                type="button"
                className="cpj-card-btn"
                onClick={() => {
                  playIdeaSound('spark');
                  setHero(h);
                }}
                style={{
                  padding: '9px 22px',
                  borderRadius: 14,
                  border: `2.5px solid ${CPJ.charcoal}`,
                  background: hero === h ? CPJ.teal : CPJ.white,
                  color: hero === h ? CPJ.white : CPJ.charcoal,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                {h}
              </button>
            ))}
          </div>
        </div>
      }
      descTitle="2 Bahan Awal:"
      bullets={[
        <>Pilih <InlineHighlight color={CPJ.skyLight}>Latar</InlineHighlight> cerita</>,
        <>Pilih <InlineHighlight color={CPJ.tealLight}>Tokoh</InlineHighlight> utama</>,
        <>Cocokkan keduanya</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Cocokkan Ide dengan Bloknya!
// ============================================================================
const Slide06AyoTebak: Page = () => {
  useExtraStyles();
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Blok Apa untuk <Highlight color={CPJ.pinkLight}>Tambah Poin</Highlight> Game?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => {
              playIdeaSound('win');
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

            <StarSvg size={110} />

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
                    Benar! Tambah skor!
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
              playIdeaSound('boing');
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
              animation: picked === 'B' ? 'cpj47-shake 320ms ease' : undefined,
            }}
          >
            <span style={{ width: 64, height: 64, borderRadius: 20, background: CPJ.sky, color: CPJ.white, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              B
            </span>

            <LandscapeSvg size={110} />

            <Scratch3Block color={SCRATCH_LOOKS} scale={1.06}>
              <span>switch backdrop to</span>
              <DropPill bg="#774DCB" label="Space" />
            </Scratch3Block>

            <div style={{ minHeight: 46, display: 'flex', alignItems: 'center', gap: 10 }}>
              {picked === 'B' ? (
                <>
                  <CrossSvg size={32} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#B91C1C' }}>
                    Untuk ganti latar!
                  </span>
                </>
              ) : (
                <span style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>Klik untuk cek</span>
              )}
            </div>
          </button>
        </div>
      }
      descTitle={picked === 'A' ? 'Tepat!' : picked === 'B' ? 'Coba Lagi Ya!' : 'Ayo Tebak!'}
      bullets={
        picked === 'A'
          ? [
              <>Blok <InlineHighlight color={CPJ.orangeLight}>change Skor</InlineHighlight></>,
              <>Menambah poin game</>,
            ]
          : picked === 'B'
            ? [
                <>backdrop hanya ganti latar</>,
                <>Cari blok <InlineHighlight color={CPJ.orangeLight}>Skor</InlineHighlight></>,
              ]
            : [
                <>Pilih kartu A atau B</>,
                <>Cari blok poin game</>,
              ]
      }
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Peta Ide Karyaku
// ============================================================================
const Slide07PetaIde: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Rancang <Highlight color={CPJ.sunnyBright}>Peta Ide</Highlight> Karyamu!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ flex: 1, height: '82%', borderRadius: 28, background: '#EFF6FF', border: `3px solid ${CPJ.sky}`, padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', textAlign: 'center' }}>
            <span style={{ width: 58, height: 58, borderRadius: 18, background: CPJ.sky, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              1
            </span>
            <AstronautSvg size={135} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 27, fontWeight: 700 }}>Siapa Tokohnya?</span>
          </div>

          <ArrowRightSvg size={36} />

          <div style={{ flex: 1, height: '82%', borderRadius: 28, background: '#FEF9C3', border: `3px solid ${CPJ.sunny}`, padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', textAlign: 'center' }}>
            <span style={{ width: 58, height: 58, borderRadius: 18, background: CPJ.sunny, fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              2
            </span>
            <GamepadSvg size={125} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 27, fontWeight: 700 }}>Apa Aksinya?</span>
          </div>

          <ArrowRightSvg size={36} />

          <div style={{ flex: 1, height: '82%', borderRadius: 28, background: '#ECFDF5', border: `3px solid ${CPJ.teal}`, padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', textAlign: 'center' }}>
            <span style={{ width: 58, height: 58, borderRadius: 18, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              3
            </span>
            <TrophySvg size={125} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 27, fontWeight: 700 }}>Apa Kejutannya?</span>
          </div>
        </div>
      }
      descTitle="3 Pertanyaan:"
      bullets={[
        <>1. Siapa <InlineHighlight color={CPJ.skyLight}>tokohnya?</InlineHighlight></>,
        <>2. Apa <InlineHighlight>aksinya?</InlineHighlight></>,
        <>3. Apa <InlineHighlight color={CPJ.tealLight}>kejutannya?</InlineHighlight></>,
      ]}
      mascot="detective"
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Ide Proyek Akhir (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsIde: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Rahasia Ide Karya <Highlight color={CPJ.tealLight}>Seru &amp; Rapi!</Highlight>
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

            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <AstronautSvg size={135} />
              <StarSvg size={105} />
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#047857' }}>
              Mulai dengan 2-3 Sprite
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

            <div style={{ display: 'flex', flexWrap: 'wrap', width: 280, gap: 6, justifyContent: 'center' }}>
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <ScratchCatSvg key={n} size={78} />
              ))}
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#B91C1C' }}>
              Terlalu banyak Sprite (10+)
            </span>
          </div>
        </div>
      }
      descTitle="Tips Ide:"
      bullets={[
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> pilih tema favorit</>,
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> 2-3 sprite saja</>,
        <><InlineHighlight color="#FECACA">JANGAN</InlineHighlight> terlalu banyak sprite</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 09 — Misi Praktik: Siapkan Kanvas Proyek Akhirmu!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  useExtraStyles();
  const [tema, setTema] = useState<'Cerita' | 'Game' | 'Musik'>('Game');
  const [hero, setHero] = useState<'Kucing' | 'Astronot' | 'Dino'>('Astronot');
  const [tested, setTested] = useState(false);

  const bgGradient =
    tema === 'Cerita'
      ? 'linear-gradient(180deg, #1E1B4B 0%, #312E81 100%)'
      : tema === 'Game'
        ? 'linear-gradient(180deg, #BAE6FD 0%, #DCFCE7 100%)'
        : 'linear-gradient(135deg, #FEF9C3 0%, #EDE9FE 100%)';

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight>Siapkan Karya Impianku!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '0.88fr 1.12fr', gap: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 10 }}>
            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, marginBottom: 12 }}>
                1. Pilih Tema Proyek:
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                {(['Cerita', 'Game', 'Musik'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    className="cpj-card-btn"
                    onClick={() => {
                      playIdeaSound('spark');
                      setTema(t);
                      setTested(false);
                    }}
                    style={{
                      flex: 1,
                      padding: '12px 8px',
                      borderRadius: 16,
                      border: `3px solid ${CPJ.charcoal}`,
                      background: tema === t ? CPJ.sunny : CPJ.white,
                      fontFamily: 'var(--osd-font-display)',
                      fontSize: 21,
                      fontWeight: 700,
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, marginBottom: 12 }}>
                2. Pilih Tokoh Utama:
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                {(['Kucing', 'Astronot', 'Dino'] as const).map((h) => (
                  <button
                    key={h}
                    type="button"
                    className="cpj-card-btn"
                    onClick={() => {
                      playIdeaSound('spark');
                      setHero(h);
                      setTested(false);
                    }}
                    style={{
                      flex: 1,
                      padding: '12px 8px',
                      borderRadius: 16,
                      border: `3px solid ${CPJ.charcoal}`,
                      background: hero === h ? CPJ.teal : CPJ.white,
                      color: hero === h ? CPJ.white : CPJ.charcoal,
                      fontFamily: 'var(--osd-font-display)',
                      fontSize: 21,
                      fontWeight: 700,
                    }}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => {
                playIdeaSound('win');
                setTested(true);
              }}
              style={{
                padding: '16px 20px',
                borderRadius: 20,
                background: SCRATCH_BLUE,
                color: CPJ.white,
                border: `3px solid ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
              }}
            >
              <FlagSvg size={24} />
              <span>Tes Aksi Awal!</span>
            </button>
          </div>

          <div
            style={{
              borderRadius: 26,
              border: `3px solid ${CPJ.charcoal}`,
              background: bgGradient,
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ position: 'absolute', left: 18, top: 18, padding: '6px 16px', borderRadius: 99, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 19, fontWeight: 700 }}>
              {tema} • {hero}
            </span>

            <div style={{ transform: tested ? 'translateY(-18px) scale(1.1)' : 'none', transition: 'transform 220ms ease', display: 'flex', gap: 24, alignItems: 'center' }}>
              {hero === 'Kucing' && <ScratchCatSvg size={185} waving={tested} />}
              {hero === 'Astronot' && <AstronautSvg size={185} />}
              {hero === 'Dino' && <DinoSvg size={185} />}

              {tema === 'Game' && <StarSvg size={105} />}
              {tema === 'Cerita' && <MoonSvg size={105} />}
              {tema === 'Musik' && <MusicNoteSvg size={105} />}
            </div>

            {tested && (
              <span style={{ position: 'absolute', bottom: 20, padding: '8px 22px', borderRadius: 99, background: CPJ.sunny, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>
                Kanvas Siap!
              </span>
            )}
          </div>
        </div>
      }
      descTitle="3 Langkah Mudah:"
      bullets={[
        <>1. Pilih <InlineHighlight>1 tema karya</InlineHighlight></>,
        <>2. Pasang latar &amp; sprite</>,
        <>3. Tes 1 gerakan awal</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 47
// ============================================================================
const Slide10Lencana: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu Perancang <Highlight color={CPJ.sunnyBright}>Karya Impian!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: 'linear-gradient(135deg, #FEF9C3 0%, #DBEAFE 52%, #DCFCE7 100%)',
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
              <path d="M72 128 L52 195 L82 180 L96 198 L106 135 Z" fill={SCRATCH_BLUE} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <path d="M138 128 L158 195 L128 180 L114 198 L104 135 Z" fill={CPJ.lavender} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="105" cy="96" r="72" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
              <circle cx="105" cy="96" r="56" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={3.2} />
              <circle cx="105" cy="86" r="24" fill="#FEF08A" stroke={CPJ.charcoal} strokeWidth={3.5} />
              <rect x="94" y="109" width="22" height="14" rx="4" fill="#CBD5E1" stroke={CPJ.charcoal} strokeWidth={3} />
              <polygon points="105,72 109,81 119,82 112,89 114,98 105,93 96,98 98,89 91,82 101,81" fill={CPJ.coral} />
            </svg>

            <div style={{ animation: live ? 'cpj47-hop 2s ease-in-out infinite' : undefined }}>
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
            Lencana Kreator Ide Proyek Akhir
          </div>
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>Punya <InlineHighlight color={CPJ.skyLight}>tema proyek</InlineHighlight></>,
        <>Punya tokoh &amp; latar</>,
        <>Siap jadi arsitek!</>,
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
  `Selamat datang di Pertemuan 47 — Misi Karya Impianku! 💡✨
Hari ini anak-anak memilih tema dan merancang ide Proyek Akhir (Final Project) di Scratch 3.0!`,

  `Dua misi spesial hari ini:
1. Memilih 1 Tema Karya favorit untuk Proyek Akhir.
2. Menyiapkan Latar (Backdrop) dan Tokoh Utama (Sprite)!`,

  `Lihat 4 Kekuatan Scratch 3.0 yang sudah dikuasai anak-anak:
1. Gerak & Kemudi (move, glide, Panah)
2. Sulap Tampilan (next costume, color effect, say)
3. Suara & Musik (play sound, play note)
4. Sensor & Skor (if touching, papan Skor)`,

  `Pilih 1 dari 3 Ide Proyek Akhir Seru:
1. Cerita Petualangan (jalan, dialog, ganti latar)
2. Game Tangkap / Terbang (keyboard, rintangan, skor)
3. Kartu Ajaib / Konser Musik (klik sulap warna & main lagu)!`,

  `Langkah 1 — Pilih Latar (Backdrop) & Tokoh Utama (Sprite):
Cocokkan latar seperti Luar Angkasa, Bawah Laut, Hutan, atau Pesta dengan tokoh favoritmu!`,

  `Permainan Cepat! Ayo tebak bersama:
Jika kamu membuat Game Tangkap Bintang, blok apa untuk menambah poin — Pilihan A (change [Skor] by (1)) atau Pilihan B (switch backdrop to [Space])?`,

  `Rancang Peta Ide Karyamu dengan 3 Pertanyaan Ajaib:
1. Siapa Tokohnya?
2. Apa Aksinya?
3. Apa Kejutannya?`,

  `Tips Jagoan Memilih Ide Proyek Akhir:
BOLEH pilih tema paling disukai & mulai dengan 2-3 Sprite utama agar rapi.
JANGAN memasukkan terlalu banyak Sprite (10+) sekaligus, dan jangan takut mencoba ide kreatifmu sendiri!`,

  `Misi Praktik Siapkan Kanvas Proyek Akhirmu!
Ajak anak-anak memilih Tema & Tokoh pada kanvas interaktif slide, lalu membuka Scratch 3.0 untuk memasang latar, 2-3 Sprite, dan 1 gerakan/suara awal!`,

  `Hore! Kamu Perancang Karya Impian Hebat! 🎉🏅
Selamat meraih Lencana Kreator Ide Proyek Akhir (Final Project) menuju pameran kelulusan di Pertemuan 48!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 47 — Misi Karya Impianku!',
  createdAt: '2026-11-16T16:22:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03EmpatKekuatan,
  Slide04PilihTema,
  Slide05LatarDanTokoh,
  Slide06AyoTebak,
  Slide07PetaIde,
  Slide08TipsIde,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
