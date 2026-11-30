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
const EXTRA_STYLE_ID = 'osd-styles-p49-extra';
const EXTRA_CSS = `
@keyframes cpj49-hop {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-10px) scale(1.03); }
}
@keyframes cpj49-shake {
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

/** Playful sound feedback via Web Audio API */
function playSprintSound(kind: 'win' | 'boing' | 'step') {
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
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(840, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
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
const SCRATCH_LOOKS = '#9966FF';
const SCRATCH_EVENT = '#FFBF00';
const SCRATCH_CTRL = '#FFAB19';
const SCRATCH_SOUND = '#CF63CF';
const MUSIC_TEAL = '#14B8A6';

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

const ArrowRightSvg = ({ size = 34 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <path d="M6 18 H28 M20 10 L29 18 L20 26" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowHorizontalSvg = ({ size = 24, dir = 'left' }: { size?: number; dir?: 'left' | 'right' }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ transform: dir === 'right' ? 'rotate(180deg)' : undefined }}>
    <path d="M22 14 H6 M12 8 L6 14 L12 20" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const KeyboardSvg = ({ size = 82 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <rect x="10" y="26" width="80" height="48" rx="12" fill="#EFF6FF" stroke={CPJ.charcoal} strokeWidth={3.6} />
    <rect x="20" y="36" width="12" height="12" rx="3" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.2} />
    <rect x="36" y="36" width="12" height="12" rx="3" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.2} />
    <rect x="52" y="36" width="12" height="12" rx="3" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.2} />
    <rect x="68" y="36" width="12" height="12" rx="3" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.2} />
    <rect x="24" y="54" width="52" height="12" rx="4" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.2} />
  </svg>
);

const StopwatchSvg = ({ size = 82 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <rect x="42" y="10" width="16" height="10" rx="3" fill={CPJ.charcoal} />
    <circle cx="50" cy="54" r="32" fill={CPJ.sunnyBright} stroke={CPJ.charcoal} strokeWidth={4} />
    <circle cx="50" cy="54" r="24" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M50 54 V38 M50 54 L62 60" stroke={CPJ.coral} strokeWidth={4} strokeLinecap="round" />
  </svg>
);

const WarningSvg = ({ size = 96 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M50 14 L88 82 H12 Z" fill={CPJ.sunnyBright} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
    <line x1="50" y1="38" x2="50" y2="58" stroke={CPJ.charcoal} strokeWidth={6} strokeLinecap="round" />
    <circle cx="50" cy="70" r="4" fill={CPJ.charcoal} />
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

const Scratch3HatBlock = ({ scale = 1, children }: { scale?: number; children: ReactNode }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(8 * scale),
      height: Math.round(50 * scale),
      padding: `0 ${Math.round(18 * scale)}px`,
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
    {children}
  </div>
);

const Scratch3Block = ({ color, textColor = CPJ.white, scale = 1, children }: { color: string; textColor?: string; scale?: number; children: ReactNode }) => (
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

const Scratch3RepeatOrForeverCBlock = ({ label, count, scale = 1, children }: { label: 'forever' | 'repeat'; count?: number; scale?: number; children?: ReactNode }) => {
  const s = scale;
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: Math.round(8 * s), height: Math.round(46 * s), padding: `0 ${Math.round(20 * s)}px`, borderRadius: `${Math.round(14 * s)}px ${Math.round(14 * s)}px ${Math.round(14 * s)}px 4px`, background: SCRATCH_CTRL, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: Math.round(19 * s), fontWeight: 700, color: CPJ.charcoal }}>
        <span>{label}</span>
        {count !== undefined && <WhiteOval val={count} />}
      </div>
      <div style={{ display: 'flex', alignItems: 'stretch' }}>
        <div style={{ width: Math.round(24 * s), background: SCRATCH_CTRL, borderLeft: `2.5px solid ${CPJ.charcoal}`, borderRight: `2px solid ${CPJ.charcoal}` }} />
        <div style={{ padding: `${Math.round(8 * s)}px 0 ${Math.round(8 * s)}px ${Math.round(8 * s)}px`, display: 'flex', flexDirection: 'column', gap: Math.round(6 * s) }}>{children}</div>
      </div>
      <div style={{ width: Math.round(215 * s), height: Math.round(26 * s), borderRadius: `4px ${Math.round(14 * s)}px ${Math.round(14 * s)}px ${Math.round(14 * s)}px`, background: SCRATCH_CTRL, border: `2.5px solid ${CPJ.charcoal}` }} />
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
          Coding Sprint 1:
          <br />
          <Highlight color={CPJ.sunnyBright}>Gerak &amp; Kontrol!</Highlight>
        </>
      }
      subtitle="Merakit Gerak & Kontrol Karya"
      previews={[
        {
          label: 'Panah',
          borderColor: CPJ.sky,
          visual: <KeyboardSvg size={80} />,
        },
        {
          label: 'Gerak',
          borderColor: CPJ.teal,
          visual: <ScratchCatSvg size={86} waving />,
        },
        {
          label: 'Sprint',
          borderColor: CPJ.sunny,
          visual: <StopwatchSvg size={80} />,
        },
      ]}
      heroVisual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: 'linear-gradient(180deg, #EFF6FF 0%, #DCFCE7 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-around',
            alignItems: 'center',
            padding: 28,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 5 }}>
            <Scratch3HatBlock scale={1.06}>
              <span>when</span>
              <DropPill bg="#D99B00" label="right arrow" />
              <span>key pressed</span>
            </Scratch3HatBlock>
            <Scratch3Block color={SCRATCH_BLUE} scale={1.06}>
              <span>change x by</span>
              <WhiteOval val={15} />
            </Scratch3Block>
            <Scratch3Block color={SCRATCH_LOOKS} scale={1.06}>
              <span>next costume</span>
            </Scratch3Block>
          </div>

          <div style={{ animation: live ? 'cpj49-hop 2.4s ease-in-out infinite' : undefined }}>
            <ScratchCatSvg size={220} waving />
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
          Apa <Highlight color={CPJ.skyLight}>Misi Sprint 1</Highlight> Hari Ini?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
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
              1. Gerak Utama
            </span>
            <ScratchCatSvg size={165} waving />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Hidupkan Karakter
            </span>
          </div>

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
              2. Kontrol
            </span>
            <KeyboardSvg size={140} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Pasang Tombol &amp; Klik
            </span>
          </div>
        </div>
      }
      descTitle="Misi Hari Ini:"
      bullets={[
        <>Hidupkan <InlineHighlight color={CPJ.skyLight}>gerak utama</InlineHighlight></>,
        <>Pasang tombol kontrol</>,
        <>Uji pakai bendera hijau</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 03 — Apa Itu Coding Sprint?
// ============================================================================
const Slide03KamusSprint: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Apa Itu <Highlight color={CPJ.sunnyBright}>Coding Sprint?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-around', alignItems: 'center' }}>
          <div style={{ width: '100%', padding: 32, borderRadius: 28, background: '#EFF6FF', border: `3px solid ${CPJ.sky}`, display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.sunny, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
                Sprint 1 (Hari Ini)
              </span>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>Gerak &amp; Kontrol</span>
            </div>

            <ArrowRightSvg size={44} />

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, opacity: 0.72 }}>
              <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
                Sprint 2 (Besok)
              </span>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>Suara &amp; Skor</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
            <StopwatchSvg size={135} />
            <ScratchCatSvg size={185} waving />
          </div>
        </div>
      }
      descTitle="Kamus Coder:"
      bullets={[
        <>Rakit kode <InlineHighlight>per bagian</InlineHighlight></>,
        <>Fokus gerak dulu</>,
        <>Lebih rapi &amp; mudah</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 04 — Pilih Kontrol Interaktif
// ============================================================================
const Slide04KontrolInteraktif: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Pilih <Highlight color={CPJ.sunnyBright}>Kontrol Interaktif</Highlight> Karya!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          <div
            style={{
              borderRadius: 28,
              background: '#EFF6FF',
              border: `3px solid ${CPJ.sky}`,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <KeyboardSvg size={110} />

            <Scratch3HatBlock scale={0.94}>
              <span>when</span>
              <DropPill bg="#D99B00" label="arrow" />
              <span>key pressed</span>
            </Scratch3HatBlock>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#1D4ED8' }}>
              Untuk Game Gerak
            </span>
          </div>

          <div
            style={{
              borderRadius: 28,
              background: '#FEF9C3',
              border: `3px solid ${CPJ.sunny}`,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
              <Scratch3HatBlock scale={1.04}>
                <span>when this sprite clicked</span>
              </Scratch3HatBlock>
              <Scratch3HatBlock scale={1.04}>
                <span>when</span>
                <DropPill bg="#D99B00" label="space" />
                <span>key pressed</span>
              </Scratch3HatBlock>
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#B45309' }}>
              Untuk Cerita &amp; Musik
            </span>
          </div>
        </div>
      }
      descTitle="2 Pemicu Seru:"
      bullets={[
        <>Tombol <InlineHighlight color={CPJ.skyLight}>panah keyboard</InlineHighlight></>,
        <>Klik sprite atau spasi</>,
        <>Sesuaikan tema karya</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 05 — Hidupkan Gerak Utama Karakter
// ============================================================================
const Slide05GerakUtama: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Bikin Karakter <Highlight color={CPJ.skyLight}>Bergerak Hidup!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: '#EFF6FF',
            border: `3px solid ${CPJ.skyLight}`,
            padding: 36,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 5 }}>
            <Scratch3HatBlock scale={1.12}>
              <span>when</span>
              <FlagSvg size={24} />
              <span>clicked</span>
            </Scratch3HatBlock>
            <Scratch3RepeatOrForeverCBlock label="forever" scale={1.08}>
              <Scratch3Block color={SCRATCH_BLUE} scale={1.08}>
                <span>glide</span>
                <WhiteOval val={1} />
                <span>secs to</span>
                <DropPill bg="#3373CC" label="random" />
              </Scratch3Block>
              <Scratch3Block color={SCRATCH_LOOKS} scale={1.08}>
                <span>next costume</span>
              </Scratch3Block>
              <Scratch3Block color={SCRATCH_CTRL} textColor={CPJ.charcoal} scale={1.08}>
                <span>wait</span>
                <WhiteOval val={0.2} />
                <span>seconds</span>
              </Scratch3Block>
            </Scratch3RepeatOrForeverCBlock>
          </div>

          <ScratchCatSvg size={190} waving />
        </div>
      }
      descTitle="3 Cara Gerak:"
      bullets={[
        <>Kemudi <InlineHighlight color={CPJ.skyLight}>change x / y</InlineHighlight></>,
        <>Gerak otomatis <InlineHighlight>glide</InlineHighlight></>,
        <>Animasi <InlineHighlight color={CPJ.lavenderLight}>next costume</InlineHighlight></>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Pilih Pemicu Kontrol yang Pas!
// ============================================================================
const Slide06AyoTebak: Page = () => {
  useExtraStyles();
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Blok Kuning Mana untuk <Highlight color={CPJ.pinkLight}>Gerak ke Kanan?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => {
              playSprintSound('win');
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

            <KeyboardSvg size={115} />

            <Scratch3HatBlock scale={1.02}>
              <span>when</span>
              <DropPill bg="#D99B00" label="right arrow" />
              <span>key pressed</span>
            </Scratch3HatBlock>

            <div style={{ minHeight: 46, display: 'flex', alignItems: 'center', gap: 10 }}>
              {picked === 'A' ? (
                <>
                  <CheckSvg size={32} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#047857' }}>
                    Benar! Panah kanan!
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
              playSprintSound('boing');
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
              animation: picked === 'B' ? 'cpj49-shake 320ms ease' : undefined,
            }}
          >
            <span style={{ width: 64, height: 64, borderRadius: 20, background: CPJ.sky, color: CPJ.white, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              B
            </span>

            <StopwatchSvg size={115} />

            <Scratch3Block color={SCRATCH_SOUND} scale={1.18}>
              <span>start sound [Pop]</span>
            </Scratch3Block>

            <div style={{ minHeight: 46, display: 'flex', alignItems: 'center', gap: 10 }}>
              {picked === 'B' ? (
                <>
                  <CrossSvg size={32} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#B91C1C' }}>
                    Hanya suara!
                  </span>
                </>
              ) : (
                <span style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>Klik untuk cek</span>
              )}
            </div>
          </button>
        </div>
      }
      descTitle={picked === 'A' ? 'Jagoan!' : picked === 'B' ? 'Coba Lagi Ya!' : 'Ayo Tebak!'}
      bullets={
        picked === 'A'
          ? [
              <>Blok kuning <InlineHighlight>right arrow</InlineHighlight></>,
              <>Menggerakkan ke kanan</>,
            ]
          : picked === 'B'
            ? [
                <>start sound hanya bunyi</>,
                <>Cari <InlineHighlight>blok topi kuning</InlineHighlight></>,
              ]
            : [
                <>Pilih kartu A atau B</>,
                <>Cari blok panah kanan</>,
              ]
      }
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Resep Coding Sprint 1 Sesuai Tema
// ============================================================================
const Slide07ResepSprint1: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Rangkai Kode Sesuai <Highlight color={CPJ.sunnyBright}>Tema Karyamu!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', gap: 20 }}>
          <div style={{ flex: 1, borderRadius: 26, background: '#EFF6FF', border: `3px solid ${CPJ.sky}`, padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>Cerita</span>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
              <Scratch3HatBlock scale={0.86}>
                <span>when</span>
                <FlagSvg size={18} />
                <span>clicked</span>
              </Scratch3HatBlock>
              <Scratch3RepeatOrForeverCBlock label="repeat" count={10} scale={0.86}>
                <Scratch3Block color={SCRATCH_BLUE} scale={0.86}>
                  <span>move 10 steps</span>
                </Scratch3Block>
                <Scratch3Block color={SCRATCH_LOOKS} scale={0.86}>
                  <span>next costume</span>
                </Scratch3Block>
              </Scratch3RepeatOrForeverCBlock>
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>Jalan mulus</span>
          </div>

          <div style={{ flex: 1, borderRadius: 26, background: '#ECFDF5', border: `3px solid ${CPJ.teal}`, padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>Game</span>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
              <Scratch3HatBlock scale={0.86}>
                <span>when</span>
                <DropPill bg="#D99B00" label="arrow" />
                <span>pressed</span>
              </Scratch3HatBlock>
              <Scratch3Block color={SCRATCH_BLUE} scale={0.86}>
                <span>change x / y by</span>
                <WhiteOval val={15} />
              </Scratch3Block>
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>Kemudi aktif</span>
          </div>

          <div style={{ flex: 1, borderRadius: 26, background: '#F5F3FF', border: `3px solid ${CPJ.lavender}`, padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>Musik</span>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
              <Scratch3HatBlock scale={0.84}>
                <span>when sprite clicked</span>
              </Scratch3HatBlock>
              <Scratch3Block color={SCRATCH_LOOKS} scale={0.84}>
                <span>color effect</span>
                <WhiteOval val={25} />
              </Scratch3Block>
              <Scratch3Block color={MUSIC_TEAL} scale={0.84}>
                <span>play note</span>
                <WhiteOval val={60} />
              </Scratch3Block>
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>Warna &amp; nada</span>
          </div>
        </div>
      }
      descTitle="Pilih Resep:"
      bullets={[
        <>Cerita: <InlineHighlight color={CPJ.skyLight}>move &amp; costume</InlineHighlight></>,
        <>Game: <InlineHighlight color={CPJ.tealLight}>panah keyboard</InlineHighlight></>,
        <>Musik: <InlineHighlight color={CPJ.lavenderLight}>klik &amp; nada</InlineHighlight></>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Coding Sprint 1 (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsSprint1: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Rahasia Kode <Highlight color={CPJ.tealLight}>Langsung Jalan!</Highlight>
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

            <FlagSvg size={115} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#047857' }}>
              Tes langsung tiap 1 tumpukan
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

            <WarningSvg size={115} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#B91C1C' }}>
              Rakit semua tanpa pernah dites
            </span>
          </div>
        </div>
      }
      descTitle="Tips Sprint 1:"
      bullets={[
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> sering tes bendera</>,
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> cek sprite aktif</>,
        <><InlineHighlight color="#FECACA">JANGAN</InlineHighlight> tumpuk tanpa tes</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 09 — Misi Praktik: Tester Sprint 1
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();
  const [mode, setMode] = useState<'cerita' | 'game' | 'musik'>('game');
  const [catX, setCatX] = useState(50);
  const [hue, setHue] = useState(0);

  const moveX = (dx: number) => {
    playSprintSound('step');
    setCatX((x) => Math.max(16, Math.min(84, x + dx)));
  };

  useEffect(() => {
    if (!live) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        moveX(10);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        moveX(-10);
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
          Misi <Highlight>Gerak &amp; Kontrol Proyek!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 10 }}>
              {(['cerita', 'game', 'musik'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => {
                    playSprintSound('step');
                    setMode(m);
                  }}
                  style={{
                    padding: '8px 20px',
                    borderRadius: 99,
                    border: `2.5px solid ${CPJ.charcoal}`,
                    background: mode === m ? CPJ.sunny : CPJ.white,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 20,
                    fontWeight: 700,
                  }}
                >
                  {m === 'cerita' ? 'Cerita' : m === 'game' ? 'Game Panah' : 'Musik / Klik'}
                </button>
              ))}
            </div>
            <span style={{ fontSize: 19, fontWeight: 700, color: CPJ.muted }}>Uji tombol di bawah</span>
          </div>

          <div
            style={{
              flex: 1,
              borderRadius: 24,
              border: `3px solid ${CPJ.charcoal}`,
              background:
                mode === 'cerita'
                  ? 'linear-gradient(180deg, #1E1B4B 0%, #312E81 100%)'
                  : mode === 'game'
                    ? 'linear-gradient(180deg, #BAE6FD 0%, #DCFCE7 100%)'
                    : 'linear-gradient(135deg, #FEF9C3 0%, #EDE9FE 100%)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => {
                playSprintSound('win');
                setHue((h) => (h + 75) % 360);
              }}
              aria-label="Klik karakter untuk ubah warna"
              style={{
                position: 'absolute',
                left: `${catX}%`,
                top: '52%',
                transform: 'translate(-50%, -50%)',
                background: 'transparent',
                border: 'none',
                filter: `hue-rotate(${hue}deg)`,
                transition: 'left 150ms ease-out, filter 180ms ease',
              }}
            >
              <ScratchCatSvg size={190} waving />
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 16 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => moveX(-14)}
              style={{ padding: '10px 24px', borderRadius: 16, background: '#EFF6FF', border: `3px solid ${CPJ.charcoal}`, display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}
            >
              <ArrowHorizontalSvg size={22} dir="left" />
              <span>Geser Kiri</span>
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => {
                playSprintSound('win');
                setHue((h) => (h + 75) % 360);
              }}
              style={{ padding: '10px 24px', borderRadius: 16, background: '#FEF9C3', border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}
            >
              Klik Karakter
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => moveX(14)}
              style={{ padding: '10px 24px', borderRadius: 16, background: '#ECFDF5', border: `3px solid ${CPJ.charcoal}`, display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}
            >
              <span>Geser Kanan</span>
              <ArrowHorizontalSvg size={22} dir="right" />
            </button>
          </div>
        </div>
      }
      descTitle="3 Langkah Mudah:"
      bullets={[
        <>1. Pilih tokoh utama</>,
        <>2. Rakit <InlineHighlight color={CPJ.skyLight}>gerak &amp; kontrol</InlineHighlight></>,
        <>3. Tes bendera hijau!</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 49
// ============================================================================
const Slide10Lencana: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Karaktermu <Highlight color={CPJ.sunnyBright}>Sudah Hidup!</Highlight>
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
              <path d="M138 128 L158 195 L128 180 L114 198 L104 135 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="105" cy="96" r="72" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
              <circle cx="105" cy="96" r="56" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={3.2} />
              <path d="M105 56 C120 72, 122 104, 105 124 C88 104, 90 72, 105 56 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.5} />
              <circle cx="105" cy="86" r="9" fill="#EFF6FF" stroke={CPJ.charcoal} strokeWidth={2.8} />
            </svg>

            <div style={{ animation: live ? 'cpj49-hop 2s ease-in-out infinite' : undefined }}>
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
            Lencana Juara Coding Sprint 1
          </div>
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>Gerak utama sudah jalan</>,
        <>Kontrol <InlineHighlight color={CPJ.skyLight}>keyboard &amp; klik</InlineHighlight> aktif</>,
        <>Siap ke Sprint 2!</>,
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
  `Selamat datang di Pertemuan 49 — Coding Sprint 1: Gerak & Kontrol! ⚡🎮
Hari ini anak-anak fokus merakit kode Pergerakan Utama dan Kontrol Interaktif untuk Proyek Akhir masing-masing!`,

  `Dua misi Sprint 1 hari ini:
1. Menghidupkan pergerakan utama karakter (gerak & kostum).
2. Memasang kontrol interaktif menggunakan Keyboard atau Klik!`,

  `Kamus Coder Cilik — Apa Itu "Coding Sprint"?
Coding Sprint adalah waktu seru & fokus untuk merakit kode bagian demi bagian! Di Sprint 1 kita bereskan Gerak & Kontrol dulu.`,

  `Jurus 1 — Pilih Kontrol Interaktif:
- Kontrol Keyboard: when [right/left/up/down arrow] key pressed -> cocok untuk Game!
- Kontrol Klik / Spasi: when this sprite clicked / when [space] key pressed -> cocok untuk Cerita, Kartu Ajaib, & Musik!`,

  `Jurus 2 — Bikin Karakter Bergerak Hidup:
Gabungkan change x/y / move / glide dengan next costume + wait (0.2) di dalam forever!`,

  `Permainan Cepat! Ayo tebak bersama:
Jika kamu membuat Game Menggerakkan Karakter ke Kanan, blok kuning mana yang dipakai — Pilihan A (when [right arrow] key pressed) atau Pilihan B (start sound [Pop])?`,

  `Contoh Kode Sprint 1 Sesuai Tema:
- Cerita Petualangan: when Bendera clicked -> repeat (10) move + next costume
- Game: when [arrow] key pressed -> change x/y by
- Kartu Ajaib / Musik: when this sprite clicked -> change color / play note`,

  `Tips Jagoan Coding Sprint 1:
BOLEH tes langsung setelah merakit 1 tumpukan kode & pakai set rotation style [left-right] jika memantul.
JANGAN merakit semua kode sekaligus tanpa dicoba, atau lupa mengklik Sprite yang benar sebelum menarik blok!`,

  `Misi Praktik Rakit Gerak & Kontrol Proyek Akhir!
Ajak anak-anak mengetuk Tokoh Utama di Scratch 3.0 mereka, memasang kode gerak + kontrol, dan menguji langsung lewat Bendera Hijau!`,

  `Hore! Karakter Proyek Akhirmu Sudah Hidup! 🎉🏅
Selamat meraih Lencana Juara Coding Sprint 1 — siap melaju ke Coding Sprint 2!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 49 — Coding Sprint 1: Gerak & Kontrol!',
  createdAt: '2026-11-16T16:36:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03KamusSprint,
  Slide04KontrolInteraktif,
  Slide05GerakUtama,
  Slide06AyoTebak,
  Slide07ResepSprint1,
  Slide08TipsSprint1,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
