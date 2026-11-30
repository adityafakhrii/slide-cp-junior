import { useState, type CSSProperties, type ReactNode } from 'react';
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
const SLIDE_ID = 'pertemuan-37-tur-keliling-dunia-luar-angkasa';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj37-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-9px); }
}
@keyframes cpj37-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-2deg); }
  75% { transform: translateX(7px) rotate(2deg); }
}
@keyframes cpj37-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.65); }
  50% { box-shadow: 0 0 0 10px rgba(251, 191, 36, 0); }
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

/** Playful backdrop warp chime for Beach -> Space story transitions */
function playWarpChime(space = false) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const seq = space ? [523.25, 659.25, 987.77] : [440, 587.33];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + i * 0.07;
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
    }, 550);
  } catch {
    // Ignore audio blocks
  }
}

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const SCRATCH_BLUE = '#4D97FF';
const SCRATCH_EVENT = '#FFBF00';
const SCRATCH_LOOKS = '#9966FF';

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

const BackdropIconSvg = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="3" y="4" width="18" height="16" rx="3" fill={CPJ.white} />
    <circle cx="8.5" cy="9.5" r="2" fill={CPJ.sunny} />
    <path d="M4.5 18L10 12.5L13.5 16L16.5 13L19.5 18H4.5Z" fill={CPJ.teal} />
  </svg>
);

const ScratchCatSvg = ({
  size = 110,
  waving = false,
  astronautHelmet = false,
}: {
  size?: number;
  waving?: boolean;
  astronautHelmet?: boolean;
}) => (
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
    {astronautHelmet && (
      <g>
        <circle cx="70" cy="52" r="46" fill="#BAE6FD" fillOpacity={0.28} stroke="#E0F2FE" strokeWidth={4} />
        <path d="M40 30 Q54 16 74 18" fill="none" stroke={CPJ.white} strokeWidth={4} strokeLinecap="round" opacity={0.85} />
      </g>
    )}
  </svg>
);

const BeachBackdropSvg = () => (
  <svg width="100%" height="100%" viewBox="0 0 420 240" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="420" height="142" fill="#BAE6FD" />
    <circle cx="362" cy="40" r="22" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M0 142 H420 V178 H0 Z" fill="#38BDF8" />
    <path d="M0 172 Q210 156 420 172 V240 H0 Z" fill="#FDE68A" stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M52 175 Q60 120 48 80" stroke="#92400E" strokeWidth={10} strokeLinecap="round" />
    <path d="M48 80 Q22 72 16 92 M48 80 Q68 62 84 82 M48 80 Q32 52 54 48" stroke={CPJ.teal} strokeWidth={8} strokeLinecap="round" fill="none" />
  </svg>
);

const SpaceBackdropSvg = () => (
  <svg width="100%" height="100%" viewBox="0 0 420 240" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="420" height="240" fill="#1E1B4B" />
    {[
      [42, 36], [120, 62], [185, 28], [260, 52], [356, 36], [76, 128], [385, 118], [150, 178],
    ].map(([cx, cy], idx) => (
      <circle key={idx} cx={cx} cy={cy} r={idx % 2 === 0 ? 3.2 : 2.2} fill="#FEF9C3" />
    ))}
    <circle cx="322" cy="76" r="26" fill={CPJ.lavender} stroke={CPJ.white} strokeWidth={2} />
    <ellipse cx="322" cy="76" rx="44" ry="10" fill="none" stroke={CPJ.sunny} strokeWidth={4} transform="rotate(-16 322 76)" />
    <path d="M0 185 Q210 162 420 185 V240 H0 Z" fill="#CBD5E1" stroke={CPJ.white} strokeWidth={2} />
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

const Scratch3LooksBlock = ({
  children,
  scale = 1,
  activeGlow = false,
}: {
  children: ReactNode;
  scale?: number;
  activeGlow?: boolean;
}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(7 * scale),
      height: Math.round(48 * scale),
      padding: `0 ${Math.round(16 * scale)}px`,
      borderRadius: Math.round(10 * scale),
      background: SCRATCH_LOOKS,
      border: `2.8px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(17 * scale),
      fontWeight: 700,
      color: CPJ.white,
      boxShadow: activeGlow ? `0 0 0 5px ${CPJ.sunnyLight}` : undefined,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </div>
);

/** Authentic Scratch 3.0 Beach -> Space Story Playground */
const AuthenticScratch3TourUI = ({
  scene,
  runningLine = 0,
  highlightBackdropBtn = false,
  onRunStory,
  onSelectScene,
  width = '100%',
  height = '100%',
  compact = false,
}: {
  scene: 'beach' | 'space';
  runningLine?: number;
  highlightBackdropBtn?: boolean;
  onRunStory?: () => void;
  onSelectScene?: (s: 'beach' | 'space') => void;
  width?: number | string;
  height?: number | string;
  compact?: boolean;
}) => (
  <div
    style={{
      width,
      height,
      borderRadius: 24,
      background: '#E5F0FF',
      border: `3px solid ${CPJ.lavenderLight}`,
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
      <span style={{ fontSize: 12, fontWeight: 800, color: CPJ.white }}>Tur Dunia &amp; Angkasa</span>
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
            gap: 4,
            overflow: 'hidden',
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 800, color: CPJ.muted, marginBottom: 4 }}>Area Kode Cerita</div>
          <Scratch3HatFlagBlock scale={0.66} />
          <Scratch3LooksBlock scale={0.64} activeGlow={runningLine === 1}>
            <span>switch backdrop to</span>
            <span style={{ padding: '1px 8px', borderRadius: 99, background: '#7C3AED', border: `1.5px solid ${CPJ.white}` }}>Beach</span>
          </Scratch3LooksBlock>
          <Scratch3LooksBlock scale={0.64} activeGlow={runningLine === 1}>
            <span>say</span>
            <span style={{ padding: '1px 8px', borderRadius: 99, background: CPJ.white, color: CPJ.charcoal }}>Wah, pantai!</span>
            <span>for 2 s</span>
          </Scratch3LooksBlock>
          <Scratch3LooksBlock scale={0.64} activeGlow={runningLine === 2}>
            <span>switch backdrop to</span>
            <span style={{ padding: '1px 8px', borderRadius: 99, background: '#7C3AED', border: `1.5px solid ${CPJ.white}` }}>Space</span>
          </Scratch3LooksBlock>
          <Scratch3LooksBlock scale={0.64} activeGlow={runningLine === 2}>
            <span>say</span>
            <span style={{ padding: '1px 8px', borderRadius: 99, background: CPJ.white, color: CPJ.charcoal }}>Luar Angkasa!</span>
            <span>for 2 s</span>
          </Scratch3LooksBlock>
        </div>
      )}

      <div style={{ flex: 1.05, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ height: 40, borderRadius: 12, background: CPJ.white, border: '2px solid #CBD5E1', padding: '0 10px', ...row, justifyContent: 'space-between' }}>
          <div style={{ ...row, gap: 8 }}>
            <button
              type="button"
              onClick={onRunStory}
              className="cpj-card-btn"
              title="Mulai Cerita!"
              style={{ width: 34, height: 28, borderRadius: 8, background: '#ECFDF5', border: `2px solid ${CPJ.teal}`, ...centerCol, padding: 0 }}
            >
              <GreenFlagSvg size={18} />
            </button>
            <div style={{ width: 34, height: 28, borderRadius: 8, background: '#FEF2F2', border: `2px solid ${CPJ.coral}`, ...centerCol }}>
              <RedStopSvg size={18} />
            </div>
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 12, fontWeight: 700, color: SCRATCH_LOOKS }}>
            {scene === 'beach' ? 'Latar: Beach' : 'Latar: Space'}
          </span>
        </div>

        <div style={{ flex: 1.25, borderRadius: 16, border: '2px solid #CBD5E1', position: 'relative', overflow: 'hidden' }}>
          {scene === 'beach' ? <BeachBackdropSvg /> : <SpaceBackdropSvg />}

          <div style={{ position: 'absolute', left: '16%', bottom: '8%' }}>
            <ScratchCatSvg size={compact ? 105 : 100} waving astronautHelmet={scene === 'space'} />
            <div style={{ position: 'absolute', left: 78, top: -18, padding: '6px 12px', borderRadius: 14, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap' }}>
              {scene === 'beach' ? 'Wah, indahnya pantai!' : 'Hore, di Luar Angkasa!'}
            </div>
          </div>
        </div>

        <div style={{ height: 64, borderRadius: 14, background: CPJ.white, border: '2px solid #CBD5E1', padding: '6px 10px', ...row, justifyContent: 'space-between' }}>
          <div style={{ ...row, gap: 8 }}>
            <button
              type="button"
              onClick={() => onSelectScene?.('beach')}
              className="cpj-card-btn"
              style={{ width: 64, height: 46, borderRadius: 10, border: `2.5px solid ${scene === 'beach' ? CPJ.sunny : '#CBD5E1'}`, overflow: 'hidden', padding: 0 }}
            >
              <BeachBackdropSvg />
            </button>
            <button
              type="button"
              onClick={() => onSelectScene?.('space')}
              className="cpj-card-btn"
              style={{ width: 64, height: 46, borderRadius: 10, border: `2.5px solid ${scene === 'space' ? CPJ.sunny : '#CBD5E1'}`, overflow: 'hidden', padding: 0 }}
            >
              <SpaceBackdropSvg />
            </button>
          </div>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 99,
              background: highlightBackdropBtn ? CPJ.sunny : CPJ.teal,
              ...centerCol,
              animation: highlightBackdropBtn ? 'cpj37-pulse 1.8s infinite' : undefined,
            }}
          >
            <BackdropIconSvg size={20} />
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ============================================================================
// SLIDE 01 — Sampul Pertemuan (Cover)
// ============================================================================
const Slide01Cover: Page = () => {
  const [scene, setScene] = useState<'beach' | 'space'>('space');
  const [line, setLine] = useState(2);

  const handleRunStory = () => {
    playWarpChime(false);
    setScene('beach');
    setLine(1);
    setTimeout(() => {
      playWarpChime(true);
      setScene('space');
      setLine(2);
    }, 1200);
  };

  return (
    <CoverSlide
      title={
        <>
          <Highlight color={CPJ.sunnyBright}>Tur Keliling Dunia</Highlight>
          <br />
          &amp; Luar Angkasa!
        </>
      }
      subtitle="Cerita Balon Dialog & Pergantian Latar Panggung"
      previews={[
        {
          label: 'Dialog',
          borderColor: CPJ.lavender,
          visual: (
            <Scratch3LooksBlock scale={0.56}>
              <span>say Halo!</span>
            </Scratch3LooksBlock>
          ),
        },
        {
          label: 'Pantai',
          borderColor: CPJ.sky,
          visual: (
            <div style={{ width: '100%', height: '100%', borderRadius: 10, overflow: 'hidden' }}>
              <BeachBackdropSvg />
            </div>
          ),
        },
        {
          label: 'Angkasa',
          borderColor: CPJ.teal,
          visual: (
            <div style={{ width: '100%', height: '100%', borderRadius: 10, overflow: 'hidden' }}>
              <SpaceBackdropSvg />
            </div>
          ),
        },
      ]}
      heroVisual={
        <AuthenticScratch3TourUI
          compact
          scene={scene}
          runningLine={line}
          onRunStory={handleRunStory}
          onSelectScene={(s) => {
            playWarpChime(s === 'space');
            setScene(s);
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
    theme="lavenderPeach"
    title={
      <>
        Apa Misi <Highlight color={CPJ.lavenderLight}>Petualangan</Highlight> Hari Ini?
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
            background: '#F3EEFF',
            border: `4px solid ${CPJ.lavenderLight}`,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 24px', borderRadius: 99, background: SCRATCH_LOOKS, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 1
          </span>
          <div style={{ ...centerCol, gap: 16 }}>
            <Scratch3LooksBlock scale={1.05}>
              <span>say [Halo!] for 2s</span>
            </Scratch3LooksBlock>
            <ScratchCatSvg size={135} waving />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Bikin Kucing Bicara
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
          <span style={{ padding: '8px 24px', borderRadius: 99, background: SCRATCH_BLUE, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 2
          </span>
          <div style={{ width: '100%', height: 220, borderRadius: 22, overflow: 'hidden', border: `3px solid ${CPJ.skyLight}`, position: 'relative' }}>
            <SpaceBackdropSvg />
            <div style={{ position: 'absolute', left: '36%', bottom: '6%' }}>
              <ScratchCatSvg size={115} waving astronautHelmet />
            </div>
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Ganti Latar ke Angkasa
          </span>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Bikin <InlineHighlight color={CPJ.lavenderLight}>balon dialog</InlineHighlight>
      </>,
      <>
        Ganti <InlineHighlight color={CPJ.skyLight}>2 latar</InlineHighlight> cerita
      </>,
      <>Jalan-jalan ke angkasa!</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Blok Ungu Baru #1: Balon Dialog (say for 2 seconds)
// ============================================================================
const Slide03BalonDialog: Page = () => (
  <StandardSlide
    theme="skyMint"
    title={
      <>
        Blok Ungu <Highlight color={CPJ.lavenderLight}>Balon Dialog!</Highlight>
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
        <div style={{ padding: '38px 34px', borderRadius: 28, background: '#F3EEFF', border: `4px solid ${CPJ.lavenderLight}` }}>
          <Scratch3LooksBlock scale={1.32} activeGlow>
            <span>say</span>
            <span style={{ padding: '2px 14px', borderRadius: 99, background: CPJ.white, color: CPJ.charcoal }}>Halo, ayo jalan-jalan!</span>
            <span>for 2s</span>
          </Scratch3LooksBlock>
        </div>

        <div style={{ width: '100%', padding: '28px 36px', borderRadius: 28, background: '#EFF6FF', border: `4px solid ${CPJ.skyLight}`, ...row, justifyContent: 'center', gap: 26 }}>
          <ScratchCatSvg size={160} waving />
          <div style={{ padding: '18px 30px', borderRadius: 26, background: CPJ.white, border: `3.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
            Halo, ayo jalan-jalan!
          </div>
        </div>
      </div>
    }
    descTitle="Blok Say (2s):"
    bullets={[
      <>
        Pakai <InlineHighlight color={CPJ.lavenderLight}>say ... for 2 seconds</InlineHighlight>
      </>,
      <>
        Muncul selama <InlineHighlight>2 detik</InlineHighlight>
      </>,
      <>Ketik kalimatmu sendiri</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 04 — Langkah Persiapan: Pilih Latar Dunia & Antariksa!
// ============================================================================
const Slide04PersiapanLatar: Page = () => {
  const [scene, setScene] = useState<'beach' | 'space'>('beach');

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Tambah <Highlight color={CPJ.tealLight}>2 Latar</Highlight> Panggung!
        </>
      }
      visual={
        <AuthenticScratch3TourUI
          scene={scene}
          highlightBackdropBtn
          onSelectScene={(s) => {
            playWarpChime(s === 'space');
            setScene(s);
          }}
          width="100%"
          height="100%"
        />
      }
      descTitle="Pilih 2 Latar:"
      bullets={[
        <>
          Klik <InlineHighlight color={CPJ.tealLight}>Choose a Backdrop</InlineHighlight>
        </>,
        <>
          Pilih <InlineHighlight color={CPJ.skyLight}>Beach</InlineHighlight> (Pantai)
        </>,
        <>
          Pilih <InlineHighlight color={CPJ.lavenderLight}>Space</InlineHighlight> (Angkasa)
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 05 — Blok Ungu Baru #2: Ganti Latar (switch backdrop)
// ============================================================================
const Slide05BlokBackdrop: Page = () => {
  const [isSpace, setIsSpace] = useState(true);

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Blok <Highlight color={CPJ.lavenderLight}>switch backdrop to</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 28,
            background: '#F3EEFF',
            border: `4px solid ${CPJ.lavenderLight}`,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-around',
            gap: 20,
          }}
        >
          <button
            type="button"
            onClick={() => {
              const next = !isSpace;
              playWarpChime(next);
              setIsSpace(next);
            }}
            className="cpj-card-btn"
            style={{ background: 'transparent', border: 'none', padding: 0 }}
          >
            <Scratch3LooksBlock scale={1.45} activeGlow>
              <span>switch backdrop to</span>
              <span style={{ padding: '3px 16px', borderRadius: 99, background: CPJ.white, color: CPJ.charcoal, border: `3px solid ${CPJ.sunny}` }}>
                {isSpace ? 'Space' : 'Beach'}
              </span>
            </Scratch3LooksBlock>
          </button>

          <div style={{ width: '100%', height: 340, borderRadius: 24, border: `4px solid ${CPJ.skyLight}`, overflow: 'hidden', position: 'relative' }}>
            {isSpace ? <SpaceBackdropSvg /> : <BeachBackdropSvg />}
            <div style={{ position: 'absolute', left: '40%', bottom: '8%' }}>
              <ScratchCatSvg size={150} waving astronautHelmet={isSpace} />
            </div>
          </div>
        </div>
      }
      descTitle="Ganti Pemandangan:"
      bullets={[
        <>
          Ada di rak <InlineHighlight color={CPJ.lavenderLight}>Ungu (Looks)</InlineHighlight>
        </>,
        <>
          Latar berubah <InlineHighlight color={CPJ.tealLight}>seketika</InlineHighlight>
        </>,
        <>Klik blok ungu untuk coba</>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Pilih Blok Pemindah Latar!
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Blok Mana Untuk <Highlight color={CPJ.lavenderLight}>Ganti Latar?</Highlight>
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
              playWarpChime(true);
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

            <Scratch3LooksBlock scale={1.12}>
              <span>switch backdrop to [Space]</span>
            </Scratch3LooksBlock>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
              Switch Backdrop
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
              animation: picked === 'B' ? 'cpj37-shake 0.35s ease' : undefined,
            }}
          >
            <span style={{ padding: '8px 22px', borderRadius: 99, background: '#FECACA', fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
              PILIHAN B
            </span>

            <Scratch3LooksBlock scale={1.12}>
              <span>say [Halo!] for (2) seconds</span>
            </Scratch3LooksBlock>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
              Balon Dialog (Say)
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
          Pilih blok <InlineHighlight color={CPJ.tealLight}>A</InlineHighlight> atau{' '}
          <InlineHighlight color={CPJ.pinkLight}>B</InlineHighlight>
        </>,
        picked === 'A' ? (
          <>
            <InlineHighlight color={CPJ.tealLight}>switch backdrop</InlineHighlight> mengganti latar
          </>
        ) : picked === 'B' ? (
          <>
            <InlineHighlight color="#FECACA">say</InlineHighlight> hanya balon kata
          </>
        ) : (
          <>Cari blok pemindah latar</>
        ),
      ]}
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Resep Cerita: Tur Keliling Dunia & Luar Angkasa!
// ============================================================================
const Slide07ResepCerita: Page = () => (
  <StandardSlide
    theme="roseSunny"
    title={
      <>
        Rangkai <Highlight color={CPJ.sunnyBright}>Cerita Petualangan!</Highlight>
      </>
    }
    visual={
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: 28,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            height: '100%',
            borderRadius: 28,
            background: '#F3EEFF',
            border: `4px solid ${CPJ.lavenderLight}`,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <Scratch3HatFlagBlock scale={1.08} />
          <Scratch3LooksBlock scale={0.96}>
            <span>switch backdrop to</span>
            <span style={{ padding: '2px 10px', borderRadius: 99, background: '#7C3AED', border: `2px solid ${CPJ.white}` }}>Beach</span>
          </Scratch3LooksBlock>
          <Scratch3LooksBlock scale={0.96}>
            <span>say</span>
            <span style={{ padding: '2px 10px', borderRadius: 99, background: CPJ.white, color: CPJ.charcoal }}>Wah, pantai!</span>
            <span>for 2s</span>
          </Scratch3LooksBlock>
          <Scratch3LooksBlock scale={0.96} activeGlow>
            <span>switch backdrop to</span>
            <span style={{ padding: '2px 10px', borderRadius: 99, background: '#7C3AED', border: `2px solid ${CPJ.white}` }}>Space</span>
          </Scratch3LooksBlock>
          <Scratch3LooksBlock scale={0.96}>
            <span>say</span>
            <span style={{ padding: '2px 10px', borderRadius: 99, background: CPJ.white, color: CPJ.charcoal }}>Luar Angkasa!</span>
            <span>for 2s</span>
          </Scratch3LooksBlock>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {[
            { num: '1', bg: '#FEF9C3', badge: CPJ.sunny, text: 'Mulai: when Bendera clicked' },
            { num: '2', bg: '#EFF6FF', badge: SCRATCH_BLUE, text: 'Babak 1: Latar Beach lalu say 2s' },
            { num: '3', bg: '#F3EEFF', badge: SCRATCH_LOOKS, text: 'Babak 2: Latar Space lalu say 2s' },
          ].map((item) => (
            <div
              key={item.num}
              style={{
                borderRadius: 24,
                background: item.bg,
                border: `3px solid ${CPJ.lavenderLight}`,
                padding: '22px 24px',
                ...row,
                gap: 16,
              }}
            >
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 16,
                  background: item.badge,
                  color: item.num === '1' ? CPJ.charcoal : CPJ.white,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 26,
                  fontWeight: 700,
                  ...centerCol,
                  flexShrink: 0,
                }}
              >
                {item.num}
              </div>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    }
    descTitle="Alur 3 Babak:"
    bullets={[
      <>
        1. <InlineHighlight>Bendera Hijau</InlineHighlight>
      </>,
      <>
        2. <InlineHighlight color={CPJ.skyLight}>Pantai</InlineHighlight> + dialog 2s
      </>,
      <>
        3. <InlineHighlight color={CPJ.lavenderLight}>Angkasa</InlineHighlight> + dialog 2s
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 08 — Tips Jagoan Cerita Animasi (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsSutradara: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Rahasia Ceritamu <Highlight color={CPJ.tealLight}>Seru &amp; Lancar!</Highlight>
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

          <div style={{ width: '100%', height: 260, borderRadius: 22, overflow: 'hidden', position: 'relative' }}>
            <SpaceBackdropSvg />
            <div style={{ position: 'absolute', inset: 0, ...row, justifyContent: 'center', gap: 18 }}>
              <ScratchCatSvg size={120} waving astronautHelmet />
              <div style={{ padding: '10px 18px', borderRadius: 16, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                Halo Angkasa!
              </div>
            </div>
          </div>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#047857' }}>
            Pakai say ... for (2) seconds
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

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
            <div style={{ padding: '12px 24px', borderRadius: 18, background: CPJ.white, border: `3px solid ${CPJ.coral}`, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              Halo?
            </div>
            <div style={{ padding: '12px 24px', borderRadius: 18, background: CPJ.white, border: `3px solid ${CPJ.coral}`, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, marginTop: -12 }}>
              Menumpuk!
            </div>
          </div>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#B91C1C' }}>
            Jangan say tanpa detik
          </span>
        </div>
      </div>
    }
    descTitle="Tips Sutradara:"
    bullets={[
      <>
        Siapkan <InlineHighlight color={CPJ.tealLight}>semua latar</InlineHighlight> dulu
      </>,
      <>
        Pakai <InlineHighlight>for (2) seconds</InlineHighlight>
      </>,
      <>
        Pilih <InlineHighlight color="#FECACA">nama latar</InlineHighlight> yang tepat
      </>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Buat Cerita Tur Keliling Dunia!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [scene, setScene] = useState<'beach' | 'space'>('space');
  const [line, setLine] = useState(2);

  const handleRunStory = () => {
    playWarpChime(false);
    setScene('beach');
    setLine(1);
    setTimeout(() => {
      playWarpChime(true);
      setScene('space');
      setLine(2);
    }, 1200);
  };

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight color={CPJ.tealLight}>Tur Dunia &amp; Angkasa!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ flex: 1, minHeight: 0 }}>
            <AuthenticScratch3TourUI
              scene={scene}
              runningLine={line}
              onRunStory={handleRunStory}
              onSelectScene={(s) => {
                playWarpChime(s === 'space');
                setScene(s);
              }}
              width="100%"
              height="100%"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 20 }}>
            <button
              type="button"
              onClick={handleRunStory}
              className="cpj-card-btn"
              style={{
                padding: '14px 32px',
                borderRadius: 18,
                background: CPJ.teal,
                color: CPJ.white,
                border: 'none',
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 25,
                fontWeight: 700,
                ...row,
                gap: 10,
              }}
            >
              <GreenFlagSvg size={22} />
              <span>Mulai Tur Cerita!</span>
            </button>
          </div>
        </div>
      }
      descTitle="3 Langkah Praktik:"
      bullets={[
        <>
          1. Pilih <InlineHighlight color={CPJ.skyLight}>Pantai &amp; Angkasa</InlineHighlight>
        </>,
        <>
          2. Rangkai <InlineHighlight color={CPJ.lavenderLight}>backdrop &amp; say</InlineHighlight>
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
// SLIDE 10 — Lencana Juara Pertemuan 37
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight color={CPJ.sunnyBright}>Sutradara Hebat!</Highlight>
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
          <div style={{ ...row, gap: 40, animation: live ? 'cpj37-float 3.2s ease-in-out infinite' : undefined }}>
            <svg width={260} height={260} viewBox="0 0 240 240" fill="none">
              <path d="M84 152 L66 222 L98 202 L114 224 L118 160 Z" fill={SCRATCH_BLUE} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <path d="M156 152 L174 222 L142 202 L126 224 L122 160 Z" fill={SCRATCH_LOOKS} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="120" cy="108" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
              <circle cx="120" cy="108" r="68" fill="#1E1B4B" stroke={CPJ.charcoal} strokeWidth={3.5} />
              <circle cx="110" cy="116" r="34" fill={CPJ.sky} stroke={CPJ.white} strokeWidth={3} />
              <path d="M90 104 Q104 96 112 110 Q100 122 90 116 Z" fill={CPJ.teal} />
              <path d="M118 116 Q130 110 135 126 Q124 136 114 130 Z" fill={CPJ.teal} />
              <path d="M148 70 C158 58, 170 58, 172 72 C164 82, 152 84, 148 70 Z" fill={CPJ.coral} stroke={CPJ.white} strokeWidth={2.5} />
              <rect x="64" y="64" width="44" height="24" rx="10" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.5} />
            </svg>

            <ScratchCatSvg size={225} waving astronautHelmet />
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
            Lencana Sutradara Cerita &amp; Antariksa
          </div>
        </div>
      }
      descTitle="Sutradara Cilik!"
      bullets={[
        <>
          Bisa pakai <InlineHighlight color={CPJ.lavenderLight}>say for 2s</InlineHighlight>
        </>,
        <>
          Bisa <InlineHighlight color={CPJ.skyLight}>ganti latar</InlineHighlight>
        </>,
        <>Ceritamu seru sekali!</>,
      ]}
      mascot="jump"
    />
  );
};

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 37 — Tur Keliling Dunia & Luar Angkasa! 🌍🚀
Hari ini anak-anak menjadi Sutradara Cilik yang membuat cerita animasi berpindah dari Pantai ke Luar Angkasa!`,

  `Dua misi petualangan hari ini:
1. Membuat Kucing Scratch bicara memakai balon dialog "say for 2 seconds".
2. Menyulap latar panggung berubah dari Bumi/Pantai ke Luar Angkasa!`,

  `Blok Ungu Baru #1 — Balon Dialog: say [Hello!] for (2) seconds!
Balon percakapan muncul selama 2 detik lalu otomatis hilang agar cerita dapat lanjut ke kalimat berikutnya.`,

  `Persiapan Panggung: Tambah 2 Latar (Backdrops)!
Klik ikon Choose a Backdrop di pojok kanan bawah lalu pilih Beach (Pantai) dan Space (Luar Angkasa).`,

  `Blok Ungu Baru #2 — Ganti Latar: switch backdrop to [Space]!
Klik langsung blok ungunya di slide untuk melihat Kucing Scratch memakai helm astronot dan latar berubah seketika!`,

  `Permainan Cepat! Ayo tebak bersama:
Blok mana untuk mengubah pemandangan panggung ke Luar Angkasa — Pilihan A (switch backdrop to Space) atau Pilihan B (say)?`,

  `Resep Cerita Petualangan 5 Balok:
1. when Bendera clicked
2. switch backdrop to [Beach] -> say "Wah, indahnya pantai!" for 2s
3. switch backdrop to [Space] -> say "Sampai di Luar Angkasa!" for 2s`,

  `Tips Sutradara Cilik:
BOLEH tambahkan semua latar dulu di kanan bawah & gunakan "say ... for 2 seconds".
JANGAN memakai blok say tanpa detik (tulisan tidak hilang), atau lupa memilih nama latar di switch backdrop!`,

  `Misi Praktik Tur Keliling Dunia & Luar Angkasa!
Klik "Mulai Tur Cerita!" atau tombol Pantai/Space di panggung untuk menyaksikan petualangan Kucing Scratch!`,

  `Hore! Kamu Sutradara Keliling Dunia Hebat! 🎉🏅
Selamat meraih Lencana Sutradara Cerita & Antariksa di Pertemuan 37!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 37 — Tur Keliling Dunia & Luar Angkasa!',
  createdAt: '2026-11-16T15:29:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03BalonDialog,
  Slide04PersiapanLatar,
  Slide05BlokBackdrop,
  Slide06AyoTebak,
  Slide07ResepCerita,
  Slide08TipsSutradara,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
