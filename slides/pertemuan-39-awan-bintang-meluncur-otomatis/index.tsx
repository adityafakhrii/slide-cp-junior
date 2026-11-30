import { useEffect, useState, type CSSProperties } from 'react';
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
const SLIDE_ID = 'pertemuan-39-awan-bintang-meluncur-otomatis';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj39-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-9px); }
}
@keyframes cpj39-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-2deg); }
  75% { transform: translateX(7px) rotate(2deg); }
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

/** Gentle starry glide chime */
function playGlideChime() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(987.77, ctx.currentTime + 0.22);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.26);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.28);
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
const GreenFlagSvg = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M5 3V21" stroke={CPJ.teal} strokeWidth={2.8} strokeLinecap="round" />
    <path d="M5 4C9 2.5 13 6 19 4V13C13 15 9 11.5 5 13V4Z" fill={CPJ.teal} stroke="#047857" strokeWidth={1.6} strokeLinejoin="round" />
  </svg>
);

const RedStopSvg = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <polygon points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8" fill={CPJ.coral} stroke="#B91C1C" strokeWidth={1.8} strokeLinejoin="round" />
  </svg>
);

const FluffyCloudSvg = ({ width = 104 }: { width?: number }) => (
  <svg width={width} height={Math.round(width * 0.65)} viewBox="0 0 130 84" fill="none">
    <path
      d="M28 68 C14 68, 8 56, 15 45 C14 30, 29 22, 42 29 C49 12, 76 11, 86 27 C102 24, 118 35, 114 50 C122 59, 113 68, 100 68 Z"
      fill={CPJ.white}
      stroke={CPJ.charcoal}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <circle cx="52" cy="48" r="3.4" fill={CPJ.charcoal} />
    <circle cx="76" cy="48" r="3.4" fill={CPJ.charcoal} />
    <path d="M58 55 Q64 60 70 55" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinecap="round" fill="none" />
  </svg>
);

const GlowingStarSvg = ({ size = 76 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 90 90" fill="none">
    <polygon
      points="45,8 55,31 80,34 62,51 67,76 45,64 23,76 28,51 10,34 35,31"
      fill={CPJ.sunny}
      stroke={CPJ.charcoal}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <circle cx="38" cy="42" r="3" fill={CPJ.charcoal} />
    <circle cx="52" cy="42" r="3" fill={CPJ.charcoal} />
    <path d="M40 50 Q45 55 50 50" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinecap="round" fill="none" />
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
      height: Math.round(52 * scale),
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
    <GreenFlagSvg size={Math.round(22 * scale)} />
    <span>clicked</span>
  </div>
);

const Scratch3GlideBlock = ({
  secs = 2,
  scale = 1,
  highlightSec = false,
}: {
  secs?: number;
  scale?: number;
  highlightSec?: boolean;
}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(7 * scale),
      height: Math.round(48 * scale),
      padding: `0 ${Math.round(16 * scale)}px`,
      borderRadius: Math.round(10 * scale),
      background: SCRATCH_BLUE,
      border: `2.8px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(17 * scale),
      fontWeight: 700,
      color: CPJ.white,
      whiteSpace: 'nowrap',
    }}
  >
    <span>glide</span>
    <span
      style={{
        padding: '1px 10px',
        borderRadius: 99,
        background: CPJ.white,
        color: CPJ.charcoal,
        border: highlightSec ? `3px solid ${CPJ.sunny}` : 'none',
        boxShadow: highlightSec ? `0 0 0 4px rgba(251,191,36,0.7)` : undefined,
      }}
    >
      {secs}
    </span>
    <span>secs to</span>
    <span style={{ padding: '1px 10px', borderRadius: 99, background: '#2563EB', border: `1.5px solid ${CPJ.white}` }}>
      random position
    </span>
  </div>
);

const Scratch3ForeverGlideStack = ({ secs = 2, scale = 1 }: { secs?: number; scale?: number }) => (
  <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}>
    <Scratch3HatFlagBlock scale={scale} />
    <div
      style={{
        borderRadius: Math.round(14 * scale),
        background: SCRATCH_CTRL,
        border: `2.8px solid ${CPJ.charcoal}`,
        padding: `${Math.round(8 * scale)}px ${Math.round(10 * scale)}px ${Math.round(10 * scale)}px ${Math.round(18 * scale)}px`,
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
      }}
    >
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: Math.round(18 * scale), fontWeight: 700, color: CPJ.white }}>
        forever
      </div>
      <div style={{ borderLeft: `${Math.round(12 * scale)}px solid ${SCRATCH_CTRL}`, paddingLeft: 4 }}>
        <Scratch3GlideBlock secs={secs} scale={scale} />
      </div>
    </div>
  </div>
);

const CLOUD_TARGETS = [
  { x: 10, y: 12 },
  { x: 56, y: 24 },
  { x: 24, y: 54 },
  { x: 60, y: 12 },
];

const STAR_TARGETS = [
  { x: 64, y: 16 },
  { x: 16, y: 56 },
  { x: 58, y: 62 },
  { x: 22, y: 14 },
];

/** Authentic Scratch 3.0 Sky / Space Glide Playground */
const AuthenticScratch3GlideUI = ({
  running = true,
  selectedSprite = 'cloud',
  onSelectSprite,
  onToggleRun,
  width = '100%',
  height = '100%',
  compact = false,
}: {
  running?: boolean;
  selectedSprite?: 'cloud' | 'star';
  onSelectSprite?: (s: 'cloud' | 'star') => void;
  onToggleRun?: () => void;
  width?: number | string;
  height?: number | string;
  compact?: boolean;
}) => {
  const [cloudStep, setCloudStep] = useState(0);
  const [starStep, setStarStep] = useState(0);

  useEffect(() => {
    if (!running) return;
    const starId = setInterval(() => setStarStep((s) => (s + 1) % STAR_TARGETS.length), 1000);
    const cloudId = setInterval(() => setCloudStep((c) => (c + 1) % CLOUD_TARGETS.length), 2400);
    return () => {
      clearInterval(starId);
      clearInterval(cloudId);
    };
  }, [running]);

  const cPos = CLOUD_TARGETS[cloudStep];
  const sPos = STAR_TARGETS[starStep];

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 24,
        background: '#E5F0FF',
        border: `3px solid ${CPJ.skyLight}`,
        boxShadow: CPJ.softShadow,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ height: compact ? 38 : 42, background: SCRATCH_BLUE, padding: '0 16px', ...row, justifyContent: 'space-between', flexShrink: 0 }}>
        <div style={{ ...row, gap: 10 }}>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: compact ? 16 : 18, fontWeight: 700, color: CPJ.white }}>Scratch 3.0</span>
          <span style={{ padding: '3px 11px', borderRadius: '8px 8px 0 0', background: CPJ.white, fontSize: 12, fontWeight: 800, color: SCRATCH_BLUE }}>Kode</span>
        </div>
        <span style={{ fontSize: 12, fontWeight: 800, color: CPJ.white }}>Langit Meluncur</span>
      </div>

      <div style={{ flex: 1, display: 'flex', minHeight: 0, padding: 10, gap: 10 }}>
        {!compact && (
          <div
            style={{
              flex: 1.15,
              borderRadius: 16,
              backgroundColor: CPJ.white,
              backgroundImage: 'radial-gradient(#CBD5E1 1.4px, transparent 1.4px)',
              backgroundSize: '18px 18px',
              border: '2px solid #CBD5E1',
              padding: 12,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, color: CPJ.muted, marginBottom: 8 }}>
                Kode Milik: {selectedSprite === 'cloud' ? 'Sprite Awan (3 secs)' : 'Sprite Bintang (1 secs)'}
              </div>
              <Scratch3ForeverGlideStack secs={selectedSprite === 'cloud' ? 3 : 1} scale={0.76} />
            </div>

            <div style={{ fontSize: 12, fontWeight: 700, color: CPJ.muted }}>
              Klik Awan atau Bintang di kanan bawah!
            </div>
          </div>
        )}

        <div style={{ flex: 1.05, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ height: 40, borderRadius: 12, background: CPJ.white, border: '2px solid #CBD5E1', padding: '0 10px', ...row, justifyContent: 'space-between' }}>
            <div style={{ ...row, gap: 8 }}>
              <button
                type="button"
                onClick={onToggleRun}
                className="cpj-card-btn"
                title="Mulai Meluncur"
                style={{ width: 34, height: 28, borderRadius: 8, background: '#ECFDF5', border: `2px solid ${CPJ.teal}`, ...centerCol, padding: 0 }}
              >
                <GreenFlagSvg size={18} />
              </button>
              <button
                type="button"
                onClick={onToggleRun}
                className="cpj-card-btn"
                title="Stop"
                style={{ width: 34, height: 28, borderRadius: 8, background: '#FEF2F2', border: `2px solid ${CPJ.coral}`, ...centerCol, padding: 0 }}
              >
                <RedStopSvg size={18} />
              </button>
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 12, fontWeight: 700, color: SCRATCH_BLUE }}>
              {running ? 'Meluncur Halus!' : 'Berhenti'}
            </span>
          </div>

          <div
            style={{
              flex: 1.25,
              borderRadius: 16,
              background: 'linear-gradient(180deg, #1E1B4B 0%, #312E81 55%, #3B82F6 100%)',
              border: '2px solid #CBD5E1',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: `${cPos.x}%`,
                top: `${cPos.y}%`,
                transition: 'left 2200ms ease-in-out, top 2200ms ease-in-out',
              }}
            >
              <FluffyCloudSvg width={compact ? 102 : 94} />
            </div>

            <div
              style={{
                position: 'absolute',
                left: `${sPos.x}%`,
                top: `${sPos.y}%`,
                transition: 'left 900ms ease-in-out, top 900ms ease-in-out',
              }}
            >
              <GlowingStarSvg size={compact ? 70 : 66} />
            </div>
          </div>

          <div style={{ height: 60, borderRadius: 14, background: CPJ.white, border: '2px solid #CBD5E1', padding: '6px 10px', ...row, gap: 10 }}>
            <button
              type="button"
              onClick={() => onSelectSprite?.('cloud')}
              className="cpj-card-btn"
              style={{ flex: 1, height: '100%', borderRadius: 10, background: '#EFF6FF', border: `2.5px solid ${selectedSprite === 'cloud' ? CPJ.sunny : '#CBD5E1'}`, ...row, justifyContent: 'center', gap: 6, padding: 0 }}
            >
              <FluffyCloudSvg width={38} />
              <span style={{ fontSize: 12, fontWeight: 800 }}>Awan (3s)</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectSprite?.('star')}
              className="cpj-card-btn"
              style={{ flex: 1, height: '100%', borderRadius: 10, background: '#FEF9C3', border: `2.5px solid ${selectedSprite === 'star' ? CPJ.sunny : '#CBD5E1'}`, ...row, justifyContent: 'center', gap: 6, padding: 0 }}
            >
              <GlowingStarSvg size={32} />
              <span style={{ fontSize: 12, fontWeight: 800 }}>Bintang (1s)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// SLIDE 01 — Sampul Pertemuan (Cover)
// ============================================================================
const Slide01Cover: Page = () => {
  const live = useIsActivePage();
  const [running, setRunning] = useState(true);
  const [sprite, setSprite] = useState<'cloud' | 'star'>('cloud');

  return (
    <CoverSlide
      title={
        <>
          <Highlight color={CPJ.sunnyBright}>Awan &amp; Bintang</Highlight>
          <br />
          Meluncur Otomatis!
        </>
      }
      subtitle="Menggerakkan Objek Tanpa Henti dengan Glide & Forever"
      previews={[
        {
          label: 'Awan',
          borderColor: CPJ.sky,
          visual: <FluffyCloudSvg width={94} />,
        },
        {
          label: 'Bintang',
          borderColor: CPJ.sunny,
          visual: <GlowingStarSvg size={72} />,
        },
        {
          label: 'Meluncur',
          borderColor: CPJ.orange,
          visual: <Scratch3GlideBlock secs={2} scale={0.44} />,
        },
      ]}
      heroVisual={
        <AuthenticScratch3GlideUI
          compact
          running={live && running}
          selectedSprite={sprite}
          onSelectSprite={setSprite}
          onToggleRun={() => {
            playGlideChime();
            setRunning((r) => !r);
          }}
          width="100%"
          height={520}
        />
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
          <span style={{ padding: '8px 24px', borderRadius: 99, background: SCRATCH_BLUE, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 1
          </span>
          <div style={{ ...centerCol, gap: 16 }}>
            <Scratch3GlideBlock secs={2} scale={0.86} />
            <GlowingStarSvg size={80} />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Blok Biru Glide
          </span>
        </div>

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
            MISI 2
          </span>
          <div style={{ ...row, gap: 16 }}>
            <FluffyCloudSvg width={125} />
            <GlowingStarSvg size={88} />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Meluncur Terus Pakai Forever
          </span>
        </div>
      </div>
    }
    descTitle="Misi Langit:"
    bullets={[
      <>
        Kenali blok <InlineHighlight color={CPJ.skyLight}>glide</InlineHighlight>
      </>,
      <>
        Atur <InlineHighlight>angka detik</InlineHighlight>
      </>,
      <>Meluncur terus pakai forever</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Blok Biru Baru: Meluncur Mulus (glide)!
// ============================================================================
const Slide03BlokGlide: Page = () => (
  <StandardSlide
    theme="sunnySky"
    title={
      <>
        Blok Biru <Highlight color={CPJ.skyLight}>Meluncur Mulus</Highlight> (Glide)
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
        <div style={{ padding: '38px 34px', borderRadius: 28, background: '#EFF6FF', border: `4px solid ${CPJ.skyLight}` }}>
          <Scratch3GlideBlock secs={2} scale={1.25} highlightSec />
        </div>

        <div style={{ width: '100%', height: 270, borderRadius: 28, background: '#1E1B4B', border: `4px solid ${CPJ.sunnyLight}`, ...row, justifyContent: 'space-around', alignItems: 'center', padding: '0 40px' }}>
          <div style={{ opacity: 0.35 }}><GlowingStarSvg size={82} /></div>
          <div style={{ width: 280, borderTop: `6px dashed ${CPJ.sunny}` }} />
          <GlowingStarSvg size={120} />
        </div>
      </div>
    }
    descTitle="Blok Glide:"
    bullets={[
      <>
        Pakai <InlineHighlight color={CPJ.skyLight}>glide ... random position</InlineHighlight>
      </>,
      <>
        Meluncur <InlineHighlight>halus</InlineHighlight> ke titik baru
      </>,
      <>Seperti main perosotan!</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 04 — Atur Detiknya: Meluncur Cepat vs Santai!
// ============================================================================
const Slide04AturDetik: Page = () => (
  <StandardSlide
    theme="mintSky"
    title={
      <>
        Ubah <Highlight color={CPJ.sunnyBright}>Angka Detiknya</Highlight> (secs)!
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div
          style={{
            flex: 1,
            borderRadius: 28,
            background: '#FEF9C3',
            border: `4px solid ${CPJ.sunnyLight}`,
            padding: '24px 32px',
            ...row,
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: '#B45309' }}>
              Angka Kecil (1 secs)
            </span>
            <Scratch3GlideBlock secs={1} scale={0.95} highlightSec />
          </div>
          <GlowingStarSvg size={110} />
        </div>

        <div
          style={{
            flex: 1,
            borderRadius: 28,
            background: '#EFF6FF',
            border: `4px solid ${CPJ.skyLight}`,
            padding: '24px 32px',
            ...row,
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: '#1D4ED8' }}>
              Angka Besar (3 secs)
            </span>
            <Scratch3GlideBlock secs={3} scale={0.95} highlightSec />
          </div>
          <FluffyCloudSvg width={135} />
        </div>
      </div>
    }
    descTitle="Cepat vs Santai:"
    bullets={[
      <>
        <InlineHighlight>1 secs</InlineHighlight>: meluncur cepat (Bintang)
      </>,
      <>
        <InlineHighlight color={CPJ.skyLight}>3 secs</InlineHighlight>: melayang pelan (Awan)
      </>,
      <>Makin besar angka, makin santai</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 05 — Gabungkan dengan forever: Meluncur Tanpa Henti!
// ============================================================================
const Slide05GabungForever: Page = () => (
  <StandardSlide
    theme="lavenderPeach"
    title={
      <>
        Peluk Pakai <Highlight color={CPJ.orangeLight}>forever!</Highlight>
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
        <Scratch3ForeverGlideStack secs={2} scale={1.38} />
      </div>
    }
    descTitle="Blok Forever:"
    bullets={[
      <>
        Taruh <InlineHighlight color={CPJ.skyLight}>glide</InlineHighlight> di dalam{' '}
        <InlineHighlight color={CPJ.orangeLight}>forever</InlineHighlight>
      </>,
      <>Meluncur otomatis tanpa henti</>,
      <>Selalu cari titik acak baru</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 06 — Permainan Cepat: Pilih Blok Meluncur!
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Blok Mana Biar Bintang <Highlight color={CPJ.sunnyBright}>Meluncur Halus?</Highlight>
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
              playGlideChime();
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

            <Scratch3GlideBlock secs={2} scale={0.94} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
              Blok Glide (Meluncur)
            </span>
          </button>

          <button
            type="button"
            onClick={() => setPicked('B')}
            className="cpj-card-btn"
            style={{
              borderRadius: 28,
              background: picked === 'B' ? '#FEF2F2' : '#F8FAFC',
              border: `4px solid ${picked === 'B' ? CPJ.coral : CPJ.skyLight}`,
              boxShadow: CPJ.softShadow,
              padding: 28,
              ...centerCol,
              justifyContent: 'space-between',
              animation: picked === 'B' ? 'cpj39-shake 0.35s ease' : undefined,
            }}
          >
            <span style={{ padding: '8px 22px', borderRadius: 99, background: '#FECACA', fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
              PILIHAN B
            </span>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: 54,
                padding: '0 24px',
                borderRadius: 12,
                background: SCRATCH_SOUND,
                border: `3px solid ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
                color: CPJ.white,
              }}
            >
              start sound [Pop]
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
              Blok Sound (Suara)
            </span>
          </button>
        </div>
      }
      descTitle={
        picked === 'A' ? (
          <>
            Mantap! <Highlight color={CPJ.tealLight}>Benar!</Highlight>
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
            <InlineHighlight color={CPJ.tealLight}>glide</InlineHighlight> bikin meluncur halus
          </>
        ) : picked === 'B' ? (
          <>
            <InlineHighlight color="#FECACA">Sound</InlineHighlight> hanya membunyikan suara
          </>
        ) : (
          <>Cari blok untuk meluncur</>
        ),
      ]}
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Resep Langit Ajaib: Kode Awan & Bintang!
// ============================================================================
const Slide07ResepLangit: Page = () => (
  <StandardSlide
    theme="roseSunny"
    title={
      <>
        Rangkai Kode <Highlight color={CPJ.skyLight}>Awan &amp; Bintang!</Highlight>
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
            background: '#EFF6FF',
            border: `4px solid ${CPJ.skyLight}`,
            padding: 26,
            ...centerCol,
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <div style={{ ...row, gap: 12 }}>
            <FluffyCloudSvg width={80} />
            <span style={{ padding: '8px 20px', borderRadius: 99, background: SCRATCH_BLUE, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
              AWAN (3 secs)
            </span>
          </div>

          <Scratch3ForeverGlideStack secs={3} scale={0.95} />

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#1D4ED8' }}>
            Melayang Pelan &amp; Lembut
          </span>
        </div>

        <div
          style={{
            borderRadius: 28,
            background: '#FEF9C3',
            border: `4px solid ${CPJ.sunnyLight}`,
            padding: 26,
            ...centerCol,
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <div style={{ ...row, gap: 12 }}>
            <GlowingStarSvg size={64} />
            <span style={{ padding: '8px 20px', borderRadius: 99, background: CPJ.sunnyBright, color: CPJ.charcoal, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
              BINTANG (1 secs)
            </span>
          </div>

          <Scratch3ForeverGlideStack secs={1} scale={0.95} />

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#B45309' }}>
            Meluncur Lincah di Langit!
          </span>
        </div>
      </div>
    }
    descTitle="Resep Langit:"
    bullets={[
      <>
        Awan pakai <InlineHighlight color={CPJ.skyLight}>3 secs</InlineHighlight> (santai)
      </>,
      <>
        Bintang pakai <InlineHighlight>1 secs</InlineHighlight> (lincah)
      </>,
      <>Keduanya di dalam forever</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 08 — Tips Jagoan Animasi Meluncur (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsLangit: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Rahasia Langitmu <Highlight color={CPJ.tealLight}>Cantik &amp; Hidup!</Highlight>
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

          <div style={{ width: '100%', height: 260, borderRadius: 24, background: '#1E1B4B', ...row, justifyContent: 'space-around' }}>
            <FluffyCloudSvg width={120} />
            <GlowingStarSvg size={88} />
          </div>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#047857' }}>
            Glide di dalam forever (3s / 1s)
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

          <Scratch3GlideBlock secs={0} scale={0.92} highlightSec />

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#B91C1C' }}>
            Jangan isi 0 detik (melompat)
          </span>
        </div>
      </div>
    }
    descTitle="Tips Langit:"
    bullets={[
      <>
        Awan <InlineHighlight color={CPJ.tealLight}>3 detik</InlineHighlight> melayang tenang
      </>,
      <>
        Beri <InlineHighlight color={CPJ.orangeLight}>forever</InlineHighlight> di luarnya
      </>,
      <>
        Hindari angka <InlineHighlight color="#FECACA">0 detik</InlineHighlight>
      </>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Buat Langit Penuh Awan & Bintang!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const live = useIsActivePage();
  const [running, setRunning] = useState(true);
  const [sprite, setSprite] = useState<'cloud' | 'star'>('cloud');

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight color={CPJ.tealLight}>Awan &amp; Bintang Meluncur!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ flex: 1, minHeight: 0 }}>
            <AuthenticScratch3GlideUI
              running={live && running}
              selectedSprite={sprite}
              onSelectSprite={setSprite}
              onToggleRun={() => {
                playGlideChime();
                setRunning((r) => !r);
              }}
              width="100%"
              height="100%"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 20 }}>
            <button
              type="button"
              onClick={() => {
                playGlideChime();
                setRunning((r) => !r);
              }}
              className="cpj-card-btn"
              style={{
                padding: '14px 32px',
                borderRadius: 18,
                background: running ? CPJ.teal : CPJ.sunnyBright,
                color: running ? CPJ.white : CPJ.charcoal,
                border: 'none',
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 25,
                fontWeight: 700,
              }}
            >
              {running ? 'Jeda Langit' : 'Mulai Meluncur!'}
            </button>
          </div>
        </div>
      }
      descTitle="3 Langkah Praktik:"
      bullets={[
        <>
          1. Pasang <InlineHighlight color={CPJ.skyLight}>Awan &amp; Bintang</InlineHighlight>
        </>,
        <>
          2. Rangkai <InlineHighlight color={CPJ.orangeLight}>forever + glide</InlineHighlight>
        </>,
        <>
          3. Klik <InlineHighlight color={CPJ.tealLight}>Bendera Hijau</InlineHighlight>
        </>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 39
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight color={CPJ.sunnyBright}>Animator Langit Hebat!</Highlight>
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
          <div style={{ ...row, gap: 40, animation: live ? 'cpj39-float 3.2s ease-in-out infinite' : undefined }}>
            <svg width={260} height={260} viewBox="0 0 240 240" fill="none">
              <path d="M84 152 L66 222 L98 202 L114 224 L118 160 Z" fill={SCRATCH_BLUE} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <path d="M156 152 L174 222 L142 202 L126 224 L122 160 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="120" cy="108" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
              <circle cx="120" cy="108" r="68" fill="#1E1B4B" stroke={CPJ.charcoal} strokeWidth={3.5} />
              <path d="M74 128 C64 128, 60 118, 66 111 C66 99, 78 94, 88 99 C94 87, 114 87, 121 98 C132 96, 142 104, 139 115 C144 121, 138 128, 128 128 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} />
              <polygon points="154,64 159,75 171,77 162,85 164,97 154,91 144,97 146,85 137,77 149,75" fill={CPJ.sunny} stroke={CPJ.white} strokeWidth={2.4} />
              <path d="M88 152 C74 152, 74 138, 88 138 C100 138, 114 152, 126 152 C140 152, 140 138, 126 138 C114 138, 100 152, 88 152 Z" fill="none" stroke={CPJ.orange} strokeWidth={5} />
            </svg>

            <ScratchCatSvg size={225} waving />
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
            Lencana Master Glide &amp; Forever
          </div>
        </div>
      }
      descTitle="Animator Langit!"
      bullets={[
        <>
          Bisa pakai <InlineHighlight color={CPJ.skyLight}>glide (secs)</InlineHighlight>
        </>,
        <>
          Gabungkan <InlineHighlight color={CPJ.orangeLight}>forever</InlineHighlight>
        </>,
        <>Langit hidup tanpa henti!</>,
      ]}
      mascot="jump"
    />
  );
};

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 39 — Awan & Bintang Meluncur Otomatis! ☁️⭐
Hari ini anak-anak membuat pemandangan langit yang hidup dengan Awan dan Bintang yang meluncur mulus tanpa henti!`,

  `Dua misi seru hari ini:
1. Mengenal Blok Biru "glide" (Meluncur Mulus).
2. Membuat Awan & Bintang meluncur otomatis terus-menerus pakai "forever"!`,

  `Blok Biru Baru — Meluncur Mulus: glide (1) secs to [random position]!
Berbeda dari melompat tiba-tiba, blok glide membuat benda meluncur halus ke tempat acak seperti perosotan!`,

  `Mengatur Kecepatan Meluncur (secs):
- Angka kecil seperti 1 secs = Meluncur CEPAT (cocok untuk Bintang Jatuh!).
- Angka besar seperti 3 secs = Meluncur PELAN & SANTAI (cocok untuk Awan Lembut!).`,

  `Gabungkan dengan blok oranye "forever":
Masukkan blok glide DI DALAM mulut blok forever agar Awan & Bintang terus meluncur otomatis tanpa pernah berhenti!`,

  `Permainan Cepat! Ayo tebak bersama:
Blok mana yang membuat Bintang meluncur halus ke tempat lain — Pilihan A (glide) atau Pilihan B (start sound)?`,

  `Resep Langit Ajaib:
- Sprite Awan: when Bendera clicked -> forever -> glide (3) secs to [random position]
- Sprite Bintang: when Bendera clicked -> forever -> glide (1) secs to [random position]`,

  `Tips Animator Langit:
BOLEH pakai 3 detik untuk Awan & masukkan glide ke dalam forever.
JANGAN isi angka 0 detik (benda langsung melompat!), atau menaruh glide di luar forever!`,

  `Misi Praktik Buat Langit Penuh Awan & Bintang!
Klik Sprite Awan atau Bintang di panggung slide untuk membandingkan kode 3 secs vs 1 secs sambil melihat keduanya meluncur!`,

  `Hore! Kamu Animator Langit Otomatis Hebat! 🎉🏅
Selamat meraih Lencana Master Glide & Forever di Pertemuan 39!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 39 — Awan & Bintang Meluncur Otomatis!',
  createdAt: '2026-11-16T15:38:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03BlokGlide,
  Slide04AturDetik,
  Slide05GabungForever,
  Slide06AyoTebak,
  Slide07ResepLangit,
  Slide08TipsLangit,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
