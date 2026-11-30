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
// Scoped Stage Keyframes (animations only; fonts & .cpj-card-btn in CleanSlideKit)
// ============================================================================
const EXTRA_STYLE_ID = 'osd-styles-p44-extra';
const EXTRA_CSS = `
@keyframes cpj44-hop {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-10px) scale(1.03); }
}
@keyframes cpj44-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.75); }
  50% { box-shadow: 0 0 0 12px rgba(251, 191, 36, 0); }
}
@keyframes cpj44-shake {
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

/** Play authentic MIDI piano/instrument notes (Do=60, Re=62, Mi=64) or Snare Drum via Web Audio API */
function playMusicTone(
  midiOrKind: 60 | 62 | 64 | 'drum' | 'boing',
  instrument: 'Piano' | 'Marimba' | 'Gitar' = 'Piano',
) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    if (midiOrKind === 'drum') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(195, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(55, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    } else if (midiOrKind === 'boing') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.22, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } else {
      const freqMap: Record<60 | 62 | 64, number> = {
        60: 261.63,
        62: 293.66,
        64: 329.63,
      };
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = instrument === 'Gitar' ? 'sawtooth' : instrument === 'Marimba' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freqMap[midiOrKind], ctx.currentTime);
      gain.gain.setValueAtTime(0.22, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.36);
    }

    setTimeout(() => {
      void ctx.close();
    }, 420);
  } catch {
    // Ignore audio blocks
  }
}

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const MUSIC_TEAL = '#14B8A6';
const MUSIC_TEAL_DARK = '#0F766E';
const SCRATCH_BLUE = '#4D97FF';
const SCRATCH_LOOKS = '#9966FF';
const SCRATCH_EVENT = '#FFBF00';
const PINK = '#EC4899';

void CleanCanvas;
void SlideHeading;
void WhiteBox;
void BulletList;
void BikoCorner;
void abs;

// ============================================================================
// Clean Inline SVG & Scratch 3.0 Music Visuals
// ============================================================================
const MusicNoteSvg = ({ size = 24, color = CPJ.white }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <circle cx="8" cy="21" r="4" fill={color} stroke={CPJ.charcoal} strokeWidth={2} />
    <circle cx="20" cy="18" r="4" fill={color} stroke={CPJ.charcoal} strokeWidth={2} />
    <path d="M12 21 V7 L24 4 V18" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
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

const ArrowRightSvg = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <path d="M6 18 H28 M20 10 L29 18 L20 26" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MutedSpeakerSvg = ({ size = 95 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M20 38 H36 L56 22 V78 L36 62 H20 Z" fill="#CBD5E1" stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
    <path d="M68 38 L86 58 M86 38 L68 58" stroke={CPJ.coral} strokeWidth={6} strokeLinecap="round" />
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

const RainbowPianoSvg = ({
  width = 240,
  activeNote = null,
  hueRotateDeg = 0,
}: {
  width?: number;
  activeNote?: 60 | 62 | 64 | null;
  hueRotateDeg?: number;
}) => (
  <svg
    width={width}
    height={Math.round(width * 0.56)}
    viewBox="0 0 260 146"
    fill="none"
    style={{ filter: `hue-rotate(${hueRotateDeg}deg)`, transition: 'filter 180ms ease' }}
  >
    <rect x="10" y="14" width="240" height="122" rx="18" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4.5} />
    <rect x="22" y="24" width="68" height="100" rx="10" fill={activeNote === 60 ? '#93C5FD' : '#DBEAFE'} stroke={CPJ.charcoal} strokeWidth={3.5} />
    <rect x="96" y="24" width="68" height="100" rx="10" fill={activeNote === 62 ? CPJ.sunny : '#FEF9C3'} stroke={CPJ.charcoal} strokeWidth={3.5} />
    <rect x="170" y="24" width="68" height="100" rx="10" fill={activeNote === 64 ? '#6EE7B7' : '#D1FAE5'} stroke={CPJ.charcoal} strokeWidth={3.5} />
    <rect x="76" y="24" width="34" height="58" rx="7" fill={CPJ.charcoal} />
    <rect x="150" y="24" width="34" height="58" rx="7" fill={CPJ.charcoal} />
    <text x="56" y="108" textAnchor="middle" fill={CPJ.charcoal} fontFamily="Fredoka, sans-serif" fontSize="22" fontWeight="700">Do</text>
    <text x="130" y="108" textAnchor="middle" fill={CPJ.charcoal} fontFamily="Fredoka, sans-serif" fontSize="22" fontWeight="700">Re</text>
    <text x="204" y="108" textAnchor="middle" fill={CPJ.charcoal} fontFamily="Fredoka, sans-serif" fontSize="22" fontWeight="700">Mi</text>
  </svg>
);

const SnareDrumSvg = ({ size = 128, hit = false }: { size?: number; hit?: boolean }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 140 140"
    fill="none"
    style={{ transform: hit ? 'scale(1.08)' : 'scale(1)', transition: 'transform 140ms ease' }}
  >
    <line x1="28" y1="24" x2="64" y2="50" stroke={CPJ.charcoal} strokeWidth={5} strokeLinecap="round" />
    <line x1="112" y1="24" x2="76" y2="50" stroke={CPJ.charcoal} strokeWidth={5} strokeLinecap="round" />
    <circle cx="64" cy="50" r="6" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <circle cx="76" cy="50" r="6" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <rect x="24" y="54" width="92" height="56" rx="14" fill={PINK} stroke={CPJ.charcoal} strokeWidth={4} />
    <ellipse cx="70" cy="54" rx="46" ry="15" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={4} />
    <path d="M40 69 L56 108 L70 70 L84 108 L100 69" fill="none" stroke={CPJ.white} strokeWidth={3.5} strokeLinejoin="round" />
  </svg>
);

const Scratch3KeyHatBlock = ({ keyName = '1', scale = 1 }: { keyName?: string; scale?: number }) => (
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
    <span>when</span>
    <span style={{ padding: `${Math.round(2 * scale)}px ${Math.round(12 * scale)}px`, borderRadius: 99, background: '#D99B00', color: CPJ.white, border: `2px solid ${CPJ.charcoal}`, fontSize: Math.round(16 * scale) }}>
      {keyName}
    </span>
    <span>key pressed</span>
  </div>
);

const Scratch3MusicBlock = ({ scale = 1, children }: { scale?: number; children: ReactNode }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(8 * scale),
      height: Math.round(46 * scale),
      padding: `0 ${Math.round(16 * scale)}px`,
      borderRadius: Math.round(12 * scale),
      background: MUSIC_TEAL,
      border: `2.5px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(18 * scale),
      fontWeight: 700,
      color: CPJ.white,
      whiteSpace: 'nowrap',
    }}
  >
    <MusicNoteSvg size={Math.round(20 * scale)} color={CPJ.sunnyBright} />
    {children}
  </div>
);

const Scratch3LooksBlock = ({ scale = 1, children }: { scale?: number; children: ReactNode }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(8 * scale),
      height: Math.round(46 * scale),
      padding: `0 ${Math.round(16 * scale)}px`,
      borderRadius: Math.round(12 * scale),
      background: SCRATCH_LOOKS,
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

const TealDrop = ({ label }: { label: string }) => (
  <span style={{ padding: '2px 11px', borderRadius: 99, background: MUSIC_TEAL_DARK, border: `2px solid ${CPJ.white}`, color: CPJ.white }}>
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
          Konser Musik
          <br />
          <Highlight color={CPJ.sunnyBright}>Cilik!</Highlight>
        </>
      }
      subtitle="Piano Digital Pakai Tombol Keyboard"
      previews={[
        {
          label: 'Music',
          borderColor: MUSIC_TEAL,
          visual: <MusicNoteSvg size={72} color={MUSIC_TEAL} />,
        },
        {
          label: 'Piano',
          borderColor: CPJ.sky,
          visual: <RainbowPianoSvg width={132} activeNote={60} />,
        },
        {
          label: 'Drum',
          borderColor: PINK,
          visual: <SnareDrumSvg size={88} />,
        },
      ]}
      heroVisual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: 'linear-gradient(180deg, #1E1B4B 0%, #312E81 65%, #4338CA 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-around',
            padding: 28,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ animation: live ? 'cpj44-hop 2.4s ease-in-out infinite' : undefined }}>
              <ScratchCatSvg size={180} waving />
            </div>
            <SnareDrumSvg size={145} />
          </div>

          <RainbowPianoSvg width={360} activeNote={62} />

          <Scratch3MusicBlock scale={1.06}>
            <span>play note</span>
            <WhiteOval val={60} />
            <span>for</span>
            <WhiteOval val={0.25} />
            <span>beats</span>
          </Scratch3MusicBlock>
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
          Apa <Highlight color={CPJ.skyLight}>Misi Konser</Highlight> Hari Ini?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          <div
            style={{
              borderRadius: 28,
              background: '#CCFBF1',
              border: `3px solid ${MUSIC_TEAL}`,
              boxShadow: CPJ.softShadow,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '8px 24px', borderRadius: 99, background: MUSIC_TEAL, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              1. Rak Musik
            </span>
            <RainbowPianoSvg width={250} />
            <Scratch3MusicBlock scale={0.95}>
              <span>play note</span>
              <WhiteOval val={60} />
            </Scratch3MusicBlock>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Buka Music Extension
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
            <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.sunny, color: CPJ.charcoal, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              2. Keyboard
            </span>
            <div style={{ display: 'flex', gap: 16 }}>
              {[
                { key: '1', note: 'Do', bg: '#EFF6FF' },
                { key: '2', note: 'Re', bg: CPJ.sunny },
                { key: '3', note: 'Mi', bg: '#ECFDF5' },
              ].map((k) => (
                <div
                  key={k.key}
                  style={{
                    width: 100,
                    height: 118,
                    borderRadius: 20,
                    background: k.bg,
                    border: `3px solid ${CPJ.charcoal}`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 4,
                  }}
                >
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 38, fontWeight: 700 }}>{k.key}</span>
                  <span style={{ fontSize: 22, fontWeight: 800 }}>{k.note}</span>
                </div>
              ))}
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Mainkan Do - Re - Mi
            </span>
          </div>
        </div>
      }
      descTitle="Misi Hari Ini:"
      bullets={[
        <>Buka <InlineHighlight color={CPJ.tealLight}>rak blok musik</InlineHighlight></>,
        <>Pilih suara alat musik</>,
        <>Mainkan pakai <InlineHighlight>tombol 1-2-3</InlineHighlight></>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 03 — Buka Rak Blok Musik (Add Extension)
// ============================================================================
const Slide03AddExtension: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Buka Rak <Highlight color={CPJ.tealLight}>Blok Musik!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', gap: 32, alignItems: 'center' }}>
          <div
            style={{
              width: 240,
              height: '100%',
              borderRadius: 26,
              background: '#F8FAFC',
              border: `3px solid ${CPJ.charcoal}`,
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'center' }}>
              {[
                { label: 'Motion', color: SCRATCH_BLUE },
                { label: 'Looks', color: SCRATCH_LOOKS },
                { label: 'Sound', color: '#CF63CF' },
                { label: 'Events', color: SCRATCH_EVENT },
              ].map((cat) => (
                <div key={cat.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <span style={{ width: 34, height: 34, borderRadius: 99, background: cat.color, border: `2px solid ${CPJ.charcoal}` }} />
                  <span style={{ fontSize: 16, fontWeight: 800 }}>{cat.label}</span>
                </div>
              ))}
            </div>

            <div
              style={{
                width: '100%',
                padding: '16px 12px',
                borderRadius: 18,
                background: SCRATCH_BLUE,
                color: CPJ.white,
                border: `3px solid ${CPJ.charcoal}`,
                animation: live ? 'cpj44-pulse 1.8s infinite' : undefined,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                textAlign: 'center',
              }}
            >
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, lineHeight: 1 }}>+</span>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 18, fontWeight: 700 }}>
                Add Extension
              </span>
            </div>
          </div>

          <ArrowRightSvg size={44} />

          <div
            style={{
              flex: 1,
              height: '82%',
              borderRadius: 30,
              background: '#CCFBF1',
              border: `4px solid ${MUSIC_TEAL}`,
              boxShadow: CPJ.softShadow,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-around',
              textAlign: 'center',
            }}
          >
            <RainbowPianoSvg width={290} activeNote={62} />
            <span style={{ padding: '10px 34px', borderRadius: 99, background: MUSIC_TEAL, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700 }}>
              Music
            </span>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
              Play instruments &amp; drums!
            </span>
          </div>
        </div>
      }
      descTitle="Cara Buka Musik:"
      bullets={[
        <>Klik <InlineHighlight color={CPJ.skyLight}>Add Extension</InlineHighlight></>,
        <>Pilih kartu <InlineHighlight color={CPJ.tealLight}>Music</InlineHighlight></>,
        <>Rak blok hijau muncul</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 04 — Mainkan Nada Piano (play note)
// ============================================================================
const Slide04PlayNote: Page = () => {
  useExtraStyles();
  const [selectedNote, setSelectedNote] = useState<60 | 62 | 64>(60);

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Blok <Highlight color={CPJ.tealLight}>play note</Highlight> &amp; Piano Mini!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-around' }}>
          <Scratch3MusicBlock scale={1.36}>
            <span>play note</span>
            <WhiteOval val={selectedNote} />
            <span>for</span>
            <WhiteOval val={0.25} />
            <span>beats</span>
          </Scratch3MusicBlock>

          <div
            style={{
              padding: 28,
              borderRadius: 28,
              background: '#F8FAFC',
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: CPJ.softShadow,
              display: 'flex',
              gap: 24,
            }}
          >
            {([
              { midi: 60, name: 'Do', color: '#EFF6FF' },
              { midi: 62, name: 'Re', color: '#FEF9C3' },
              { midi: 64, name: 'Mi', color: '#ECFDF5' },
            ] as const).map((k) => {
              const active = selectedNote === k.midi;
              return (
                <button
                  key={k.midi}
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => {
                    setSelectedNote(k.midi);
                    playMusicTone(k.midi, 'Piano');
                  }}
                  style={{
                    width: 195,
                    height: 270,
                    borderRadius: 22,
                    background: active ? CPJ.sunny : k.color,
                    border: `3.5px solid ${CPJ.charcoal}`,
                    boxShadow: active ? `0 0 0 4px ${CPJ.charcoal}` : CPJ.softShadow,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    paddingBottom: 22,
                    gap: 10,
                  }}
                >
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 46, fontWeight: 700, color: CPJ.charcoal }}>
                    {k.name}
                  </span>
                  <span style={{ padding: '4px 16px', borderRadius: 99, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, fontSize: 24, fontWeight: 800 }}>
                    {k.midi}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      }
      descTitle="Pilih Nada Piano"
      bullets={[
        <>Klik angka pada <InlineHighlight color={CPJ.tealLight}>play note</InlineHighlight></>,
        <>Muncul tuts piano mini</>,
        <>Do (60), Re (62), Mi (64)</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 05 — Ganti Alat Musik & Tambah Drum
// ============================================================================
const Slide05PilihInstrumen: Page = () => {
  useExtraStyles();
  const [instrument, setInstrument] = useState<'Piano' | 'Marimba' | 'Gitar'>('Piano');
  const [drumHit, setDrumHit] = useState(false);

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Ganti <Highlight color={CPJ.tealLight}>Alat Musikmu!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          <div
            style={{
              borderRadius: 28,
              background: '#CCFBF1',
              border: `3px solid ${MUSIC_TEAL}`,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '8px 24px', borderRadius: 99, background: MUSIC_TEAL, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              Pilih Instrumen
            </span>

            <Scratch3MusicBlock scale={0.98}>
              <span>set instrument to</span>
              <TealDrop label={instrument} />
            </Scratch3MusicBlock>

            <div style={{ display: 'flex', gap: 12 }}>
              {(['Piano', 'Marimba', 'Gitar'] as const).map((inst) => (
                <button
                  key={inst}
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => {
                    setInstrument(inst);
                    playMusicTone(60, inst);
                  }}
                  style={{
                    padding: '12px 20px',
                    borderRadius: 16,
                    background: instrument === inst ? CPJ.sunny : CPJ.white,
                    border: `3px solid ${CPJ.charcoal}`,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 22,
                    fontWeight: 700,
                  }}
                >
                  {inst}
                </button>
              ))}
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              Klik untuk dengar suaranya
            </span>
          </div>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => {
              setDrumHit(true);
              playMusicTone('drum');
              setTimeout(() => setDrumHit(false), 180);
            }}
            style={{
              borderRadius: 28,
              background: '#FCE7F3',
              border: `3px solid ${PINK}`,
              boxShadow: CPJ.softShadow,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '8px 24px', borderRadius: 99, background: PINK, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              Tambah Drum!
            </span>

            <SnareDrumSvg size={175} hit={drumHit} />

            <Scratch3MusicBlock scale={0.88}>
              <span>play drum</span>
              <TealDrop label="Snare" />
              <span>0.25</span>
            </Scratch3MusicBlock>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              Klik untuk pukul drum
            </span>
          </button>
        </div>
      }
      descTitle="Suara Band Seru"
      bullets={[
        <>Ubah suara dengan <InlineHighlight color={CPJ.tealLight}>set instrument</InlineHighlight></>,
        <>Tambah ketukan <InlineHighlight color={CPJ.pinkLight}>play drum</InlineHighlight></>,
        <>Klik kartu untuk tes</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Tombol Mana untuk Nada Do?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  useExtraStyles();
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Tombol Mana untuk Nada <Highlight color={CPJ.sunnyBright}>Do (60)?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div
            style={{
              padding: '14px 24px',
              borderRadius: 22,
              background: '#CCFBF1',
              border: `3px solid ${MUSIC_TEAL}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 18,
            }}
          >
            <Scratch3KeyHatBlock keyName="1" scale={0.95} />
            <ArrowRightSvg size={32} />
            <Scratch3MusicBlock scale={0.95}>
              <span>play note</span>
              <WhiteOval val={60} />
              <span>for</span>
              <WhiteOval val={0.25} />
              <span>beats</span>
            </Scratch3MusicBlock>
          </div>

          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => {
                playMusicTone(60, 'Piano');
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
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>
                A. Tombol Angka 1
              </span>

              <div style={{ width: 165, height: 155, borderRadius: 28, background: CPJ.sunny, border: `4px solid ${CPJ.charcoal}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 80, fontWeight: 700 }}>1</span>
              </div>

              <div style={{ minHeight: 46, display: 'flex', alignItems: 'center', gap: 10 }}>
                {picked === 'A' ? (
                  <>
                    <CheckSvg size={32} />
                    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#047857' }}>
                      Benar! Nada Do!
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
                playMusicTone('boing');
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
                animation: picked === 'B' ? 'cpj44-shake 320ms ease' : undefined,
              }}
            >
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>
                B. Tombol Space
              </span>

              <div style={{ width: 320, height: 120, borderRadius: 24, background: '#EFF6FF', border: `4px solid ${CPJ.charcoal}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 44, fontWeight: 700 }}>SPACE</span>
              </div>

              <div style={{ minHeight: 46, display: 'flex', alignItems: 'center', gap: 10 }}>
                {picked === 'B' ? (
                  <>
                    <CrossSvg size={32} />
                    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#B91C1C' }}>
                      Bukan angka 1!
                    </span>
                  </>
                ) : (
                  <span style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>Klik untuk cek</span>
                )}
              </div>
            </button>
          </div>
        </div>
      }
      descTitle={picked === 'A' ? 'Tepat Sekali!' : picked === 'B' ? 'Coba Lagi Ya!' : 'Ayo Tebak!'}
      bullets={
        picked === 'A'
          ? [
              <>Blok tulis <InlineHighlight>1 key pressed</InlineHighlight></>,
              <>Nada Do langsung bunyi</>,
            ]
          : picked === 'B'
            ? [
                <>Lihat tulisan di blok topi</>,
                <>Cari <InlineHighlight>tombol angka 1</InlineHighlight></>,
              ]
            : [
                <>Lihat blok di atas</>,
                <>Pilih kartu A atau B</>,
              ]
      }
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Resep Konser Musik: Petakan Tombol 1, 2, 3
// ============================================================================
const Slide07ResepKonser: Page = () => {
  useExtraStyles();
  const [activeNote, setActiveNote] = useState<60 | 62 | 64>(60);
  const [hue, setHue] = useState(0);

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Petakan <Highlight color={CPJ.sunnyBright}>3 Nada</Highlight> ke Keyboard!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28, padding: 14, borderRadius: 24, background: '#F8FAFC', border: `3px solid ${CPJ.skyLight}` }}>
            <RainbowPianoSvg width={270} activeNote={activeNote} hueRotateDeg={hue} />
            <span style={{ padding: '10px 24px', borderRadius: 99, background: '#CCFBF1', border: `2.5px solid ${MUSIC_TEAL}`, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              {activeNote === 60 ? 'Nada Do (60) Aktif' : activeNote === 62 ? 'Nada Re (62) Aktif' : 'Nada Mi (64) Aktif'}
            </span>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            {([
              { keyName: '1', note: 60 as const, label: 'Do', dotColor: CPJ.sky, bg: '#EFF6FF' },
              { keyName: '2', note: 62 as const, label: 'Re', dotColor: CPJ.sunny, bg: '#FEF9C3' },
              { keyName: '3', note: 64 as const, label: 'Mi', dotColor: CPJ.teal, bg: '#ECFDF5' },
            ]).map((item) => (
              <button
                key={item.keyName}
                type="button"
                className="cpj-card-btn"
                onClick={() => {
                  playMusicTone(item.note, 'Piano');
                  setActiveNote(item.note);
                  setHue((h) => (h + 75) % 360);
                }}
                style={{
                  flex: 1,
                  borderRadius: 22,
                  background: item.bg,
                  border: `3px solid ${activeNote === item.note ? CPJ.charcoal : item.dotColor}`,
                  boxShadow: activeNote === item.note ? `0 0 0 3px ${CPJ.charcoal}` : CPJ.softShadow,
                  padding: '10px 22px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ width: 48, height: 48, borderRadius: 14, background: item.dotColor, color: item.keyName === '2' ? CPJ.charcoal : CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {item.keyName}
                  </span>
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>{item.label}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Scratch3KeyHatBlock keyName={item.keyName} scale={0.78} />
                  <Scratch3MusicBlock scale={0.78}>
                    <span>play note</span>
                    <WhiteOval val={item.note} />
                  </Scratch3MusicBlock>
                  <Scratch3LooksBlock scale={0.78}>
                    <span>color +25</span>
                  </Scratch3LooksBlock>
                </div>
              </button>
            ))}
          </div>
        </div>
      }
      descTitle="Resep 3 Nada:"
      bullets={[
        <>Tombol <InlineHighlight color={CPJ.skyLight}>1</InlineHighlight> untuk Do (60)</>,
        <>Tombol <InlineHighlight>2</InlineHighlight> untuk Re (62)</>,
        <>Tombol <InlineHighlight color={CPJ.tealLight}>3</InlineHighlight> untuk Mi (64)</>,
      ]}
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Musisi Coder (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsKonser: Page = () => {
  useExtraStyles();

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Rahasia Konser <Highlight color={CPJ.tealLight}>Merdu &amp; Seru!</Highlight>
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

            <RainbowPianoSvg width={275} activeNote={62} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#047857' }}>
              Tombol berurutan 1 - 2 - 3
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

            <MutedSpeakerSvg size={155} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#B91C1C' }}>
              Suara laptop mati / mute
            </span>
          </div>
        </div>
      }
      descTitle="Tips Musisi:"
      bullets={[
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> tombol 1, 2, 3</>,
        <><InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> tambah efek warna</>,
        <><InlineHighlight color="#FECACA">JANGAN</InlineHighlight> matikan suara</>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 09 — Misi Praktik: Gelar Konser Musik Cilikmu!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();
  const [instrument, setInstrument] = useState<'Piano' | 'Marimba' | 'Gitar'>('Piano');
  const [activeNote, setActiveNote] = useState<60 | 62 | 64 | null>(null);
  const [drumHit, setDrumHit] = useState(false);
  const [hue, setHue] = useState(0);

  const playNoteKey = (midi: 60 | 62 | 64) => {
    playMusicTone(midi, instrument);
    setActiveNote(midi);
    setHue((h) => (h + 65) % 360);
    setTimeout(() => setActiveNote(null), 240);
  };

  const hitDrum = () => {
    playMusicTone('drum');
    setDrumHit(true);
    setTimeout(() => setDrumHit(false), 200);
  };

  useEffect(() => {
    if (!live) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === '1') {
        playNoteKey(60);
      } else if (e.key === '2') {
        playNoteKey(62);
      } else if (e.key === '3') {
        playNoteKey(64);
      } else if (e.code === 'Space') {
        e.preventDefault();
        hitDrum();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [live, instrument]);

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight>Konser Musik Cilik!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: CPJ.charcoal }}>
              Pilih Alat Musik:
            </span>
            <div style={{ display: 'flex', gap: 12 }}>
              {(['Piano', 'Marimba', 'Gitar'] as const).map((inst) => (
                <button
                  key={inst}
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setInstrument(inst)}
                  style={{
                    padding: '8px 22px',
                    borderRadius: 99,
                    background: instrument === inst ? CPJ.sunny : '#F3F4F6',
                    color: CPJ.charcoal,
                    border: `2.5px solid ${instrument === inst ? CPJ.charcoal : '#D1D5DB'}`,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 20,
                    fontWeight: 700,
                  }}
                >
                  {inst}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              flex: 1,
              borderRadius: 26,
              background: 'linear-gradient(180deg, #1E1B4B 0%, #312E81 66%, #4338CA 100%)',
              padding: 24,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-around',
            }}
          >
            <ScratchCatSvg size={180} waving />
            <RainbowPianoSvg width={340} activeNote={activeNote} hueRotateDeg={hue} />
            <SnareDrumSvg size={175} hit={drumHit} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 16 }}>
            {([
              { keyLabel: '1', note: 60 as const, name: 'Do', bg: '#EFF6FF' },
              { keyLabel: '2', note: 62 as const, name: 'Re', bg: '#FEF9C3' },
              { keyLabel: '3', note: 64 as const, name: 'Mi', bg: '#ECFDF5' },
            ]).map((btn) => (
              <button
                key={btn.keyLabel}
                type="button"
                className="cpj-card-btn"
                onClick={() => playNoteKey(btn.note)}
                style={{
                  padding: '12px 26px',
                  borderRadius: 18,
                  background: activeNote === btn.note ? CPJ.sunny : btn.bg,
                  border: `3px solid ${CPJ.charcoal}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 24,
                  fontWeight: 700,
                }}
              >
                <span style={{ padding: '2px 10px', borderRadius: 8, background: CPJ.white, border: `2px solid ${CPJ.charcoal}` }}>
                  {btn.keyLabel}
                </span>
                <span>{btn.name}</span>
              </button>
            ))}

            <button
              type="button"
              className="cpj-card-btn"
              onClick={hitDrum}
              style={{
                padding: '12px 28px',
                borderRadius: 18,
                background: drumHit ? CPJ.sunny : '#FCE7F3',
                border: `3px solid ${CPJ.charcoal}`,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              <span style={{ padding: '2px 10px', borderRadius: 8, background: CPJ.white, border: `2px solid ${CPJ.charcoal}` }}>
                Space
              </span>
              <span>Drum</span>
            </button>
          </div>
        </div>
      }
      descTitle="3 Langkah Mudah:"
      bullets={[
        <>1. Pilih latar &amp; piano</>,
        <>2. Buka <InlineHighlight color={CPJ.tealLight}>blok Music</InlineHighlight></>,
        <>3. Tekan <InlineHighlight>1, 2, 3 &amp; Space</InlineHighlight></>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 44
// ============================================================================
const Slide10Lencana: Page = () => {
  useExtraStyles();
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight color={CPJ.sunnyBright}>Musisi Digital!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: 'linear-gradient(135deg, #FEF9C3 0%, #CCFBF1 52%, #E0F2FE 100%)',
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
              <path d="M72 128 L52 195 L82 180 L96 198 L106 135 Z" fill={MUSIC_TEAL} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <path d="M138 128 L158 195 L128 180 L114 198 L104 135 Z" fill={PINK} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="105" cy="96" r="72" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
              <circle cx="105" cy="96" r="56" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={3.2} />
              <rect x="65" y="92" width="24" height="36" rx="4" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2.8} />
              <rect x="93" y="92" width="24" height="36" rx="4" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} />
              <rect x="121" y="92" width="24" height="36" rx="4" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.8} />
              <circle cx="94" cy="76" r="9" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.6} />
              <path d="M103 76 L103 48 L124 54 L124 72" fill="none" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="115" cy="74" r="9" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.6} />
            </svg>

            <div style={{ animation: live ? 'cpj44-hop 2s ease-in-out infinite' : undefined }}>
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
            Lencana Master Konser Musik Interaktif
          </div>
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>Jago <InlineHighlight color={CPJ.tealLight}>blok Music</InlineHighlight></>,
        <>Jago tombol nada piano</>,
        <>Siap bermusik lagi!</>,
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
  `Selamat datang di Pertemuan 44 — Konser Musik Cilik! 🎹🎶
Hari ini anak-anak merancang Piano & Alat Musik Digital interaktif menggunakan Music Extension di Scratch 3.0!`,

  `Dua misi konser hari ini:
1. Membuka Rak Blok Musik (Add Extension -> Music) dan memilih alat musik.
2. Memainkan nada Do-Re-Mi & Drum menggunakan tombol Keyboard!`,

  `Cara Membuka Rak Blok Musik:
Klik tombol biru "Add Extension" di pojok kiri bawah Scratch 3.0, lalu pilih kartu "Music" berwarna hijau tosca!`,

  `Blok Musik Baru — play note (60) for (0.25) beats:
Klik angka 60 agar muncul Tuts Piano Mini untuk memilih nada Do (60), Re (62), dan Mi (64)!`,

  `Ganti Suara Alat Musik & Tambah Drum:
- Gunakan set instrument to (1) Piano untuk mengubah suara jadi Gitar, Marimba, atau Trompet.
- Gunakan play drum (1) Snare Drum for (0.25) beats untuk ketukan drum meriah!`,

  `Permainan Cepat! Ayo tebak bersama:
Jika kodenya when [1] key pressed -> play note (60), tombol keyboard mana yang ditekan untuk nada Do (60) — Pilihan A (Tombol Angka 1) atau Pilihan B (Tombol Space)?`,

  `Resep Piano Digital — Petakan 3 Nada:
- Tombol 1 -> Nada Do (60) + change [color] effect by (25)
- Tombol 2 -> Nada Re (62) + change [color] effect by (25)
- Tombol 3 -> Nada Mi (64) + change [color] effect by (25)`,

  `Tips Jagoan Konser Musik Cilik:
BOLEH pilih tombol berurutan (1, 2, 3) & tambah change color effect agar alat musik menyala.
JANGAN pakai tombol yang sama untuk semua nada, dan jangan lupa nyalakan volume suara laptop!`,

  `Misi Praktik Gelar Konser Musik Cilikmu!
Tekan tombol 1, 2, 3, dan Space di keyboard (atau klik tombol di panggung slide) untuk memainkan lagu Do - Re - Mi - Do sambil mencoba ganti alat musik Piano, Marimba, dan Gitar!`,

  `Hore! Kamu Musisi & Komposer Digital Hebat! 🎉🏅
Selamat meraih Lencana Master Konser Musik Interaktif di Pertemuan 44!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 44 — Konser Musik Cilik!',
  createdAt: '2026-11-16T16:04:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03AddExtension,
  Slide04PlayNote,
  Slide05PilihInstrumen,
  Slide06AyoTebak,
  Slide07ResepKonser,
  Slide08TipsKonser,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
