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
const SLIDE_ID = 'pertemuan-38-kemudi-keyboard-canggih';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj38-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-9px); }
}
@keyframes cpj38-shake {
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

/** Crisp keyboard blip per arrow direction */
function playKeyBlip(dir: 'up' | 'down' | 'left' | 'right') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const freqMap = { up: 659.25, right: 587.33, left: 523.25, down: 440 };
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freqMap[dir], ctx.currentTime);
    gain.gain.setValueAtTime(0.16, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.11);
    setTimeout(() => {
      void ctx.close();
    }, 240);
  } catch {
    // Ignore audio blocks
  }
}

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const SCRATCH_BLUE = '#4D97FF';
const SCRATCH_EVENT = '#FFBF00';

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
const DirArrowSvg = ({ dir, size = 34, color = CPJ.charcoal }: { dir: 'up' | 'down' | 'left' | 'right'; size?: number; color?: string }) => {
  const rot = dir === 'up' ? 0 : dir === 'right' ? 90 : dir === 'down' ? 180 : -90;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M12 19V5M6 11L12 5L18 11" stroke={color} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const ResetIconSvg = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M4 12A8 8 0 1 0 7 6L4 9M4 4V9H9" stroke={CPJ.teal} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ScratchCatSvg = ({
  size = 100,
  facing = 'right',
  upsideDown = false,
  waving = false,
}: {
  size?: number;
  facing?: 'left' | 'right';
  upsideDown?: boolean;
  waving?: boolean;
}) => {
  const transform = upsideDown ? 'rotate(180deg)' : facing === 'left' ? 'scaleX(-1)' : undefined;
  return (
    <svg width={size} height={size} viewBox="0 0 140 140" fill="none" style={{ transform, transition: 'transform 180ms ease' }}>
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
};

const KeyboardArrowPad = ({
  activeDir,
  onPressDir,
  scale = 1,
}: {
  activeDir?: 'up' | 'down' | 'left' | 'right' | null;
  onPressDir?: (dir: 'up' | 'down' | 'left' | 'right') => void;
  scale?: number;
}) => {
  const keyW = Math.round(78 * scale);
  const keyH = Math.round(72 * scale);

  const KeyCap = ({
    dir,
    color,
  }: {
    dir: 'up' | 'down' | 'left' | 'right';
    color: string;
  }) => {
    const active = activeDir === dir;
    const inner = <DirArrowSvg dir={dir} size={Math.round(38 * scale)} />;
    const baseStyle: CSSProperties = {
      width: keyW,
      height: keyH,
      borderRadius: Math.round(16 * scale),
      background: active ? color : CPJ.white,
      border: `3px solid ${active ? CPJ.charcoal : '#CBD5E1'}`,
      boxShadow: CPJ.softShadow,
      ...centerCol,
      padding: 0,
    };

    return onPressDir ? (
      <button type="button" onClick={() => onPressDir(dir)} className="cpj-card-btn" style={baseStyle}>
        {inner}
      </button>
    ) : (
      <div style={baseStyle}>{inner}</div>
    );
  };

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: Math.round(10 * scale) }}>
      <KeyCap dir="up" color={CPJ.skyLight} />
      <div style={{ ...row, gap: Math.round(10 * scale) }}>
        <KeyCap dir="left" color={CPJ.lavenderLight} />
        <KeyCap dir="down" color={CPJ.tealLight} />
        <KeyCap dir="right" color={CPJ.sunnyLight} />
      </div>
    </div>
  );
};

const Scratch3KeyBlock = ({
  keyName,
  scale = 1,
  activeGlow = false,
}: {
  keyName: string;
  scale?: number;
  activeGlow?: boolean;
}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(7 * scale),
      height: Math.round(50 * scale),
      padding: `0 ${Math.round(16 * scale)}px`,
      borderRadius: `${Math.round(28 * scale)}px ${Math.round(28 * scale)}px ${Math.round(10 * scale)}px ${Math.round(10 * scale)}px`,
      background: SCRATCH_EVENT,
      border: `2.8px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(17 * scale),
      fontWeight: 700,
      color: CPJ.charcoal,
      boxShadow: activeGlow ? `0 0 0 5px rgba(96,165,250,0.85)` : undefined,
      whiteSpace: 'nowrap',
    }}
  >
    <span>when</span>
    <span style={{ padding: '2px 10px', borderRadius: 99, background: '#D97706', color: CPJ.white }}>{keyName}</span>
    <span>key pressed</span>
  </div>
);

const Scratch3MotionPill = ({
  children,
  scale = 1,
}: {
  children: ReactNode;
  scale?: number;
}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(7 * scale),
      height: Math.round(44 * scale),
      padding: `0 ${Math.round(15 * scale)}px`,
      borderRadius: Math.round(10 * scale),
      background: SCRATCH_BLUE,
      border: `2.6px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(16 * scale),
      fontWeight: 700,
      color: CPJ.white,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </div>
);

/** Authentic Scratch 3.0 4-Way Keyboard Control Playground */
const AuthenticScratch3KeyboardUI = ({
  pos,
  facing,
  lastDir,
  onMove,
  onReset,
  width = '100%',
  height = '100%',
  compact = false,
}: {
  pos: { x: number; y: number };
  facing: 'left' | 'right';
  lastDir: 'up' | 'down' | 'left' | 'right' | null;
  onMove: (dir: 'up' | 'down' | 'left' | 'right') => void;
  onReset: () => void;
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
      <span style={{ fontSize: 12, fontWeight: 800, color: CPJ.white }}>Kemudi 4 Arah</span>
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
            padding: 10,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 8,
            alignContent: 'start',
          }}
        >
          {[
            { dir: 'up' as const, key: 'up arrow', deg: 0 },
            { dir: 'down' as const, key: 'down arrow', deg: 180 },
            { dir: 'right' as const, key: 'right arrow', deg: 90 },
            { dir: 'left' as const, key: 'left arrow', deg: -90 },
          ].map((item) => (
            <div key={item.dir} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Scratch3KeyBlock keyName={item.key} scale={0.58} activeGlow={lastDir === item.dir} />
              <Scratch3MotionPill scale={0.58}>point in direction ({item.deg})</Scratch3MotionPill>
              <Scratch3MotionPill scale={0.58}>move (10) steps</Scratch3MotionPill>
            </div>
          ))}
        </div>
      )}

      <div style={{ flex: 1.05, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ height: 40, borderRadius: 12, background: CPJ.white, border: '2px solid #CBD5E1', padding: '0 10px', ...row, justifyContent: 'space-between' }}>
          <button
            type="button"
            onClick={onReset}
            className="cpj-card-btn"
            title="Reset Posisi"
            style={{ width: 34, height: 28, borderRadius: 8, background: '#ECFDF5', border: `2px solid ${CPJ.teal}`, ...centerCol, padding: 0 }}
          >
            <ResetIconSvg size={18} />
          </button>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 12, fontWeight: 700, color: SCRATCH_BLUE }}>
            Tekan Panah Keyboard / Layar!
          </span>
        </div>

        <div
          style={{
            flex: 1,
            borderRadius: 16,
            background: 'linear-gradient(180deg, #DBEAFE 0%, #DBEAFE 52%, #86EFAC 52%, #86EFAC 100%)',
            border: '2px solid #CBD5E1',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              transition: 'left 180ms ease, top 180ms ease',
            }}
          >
            <ScratchCatSvg size={compact ? 92 : 84} facing={facing} waving />
          </div>

          <div style={{ position: 'absolute', right: 10, bottom: 10, background: 'rgba(255,255,255,0.9)', padding: 6, borderRadius: 14, border: '2px solid #CBD5E1' }}>
            <KeyboardArrowPad activeDir={lastDir} onPressDir={onMove} scale={compact ? 0.52 : 0.48} />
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
  const live = useIsActivePage();
  const [pos, setPos] = useState({ x: 32, y: 38 });
  const [facing, setFacing] = useState<'left' | 'right'>('right');
  const [lastDir, setLastDir] = useState<'up' | 'down' | 'left' | 'right' | null>(null);

  const handleMove = (dir: 'up' | 'down' | 'left' | 'right') => {
    playKeyBlip(dir);
    setLastDir(dir);
    if (dir === 'left') setFacing('left');
    if (dir === 'right') setFacing('right');
    setPos((prev) => ({
      x: dir === 'left' ? Math.max(6, prev.x - 14) : dir === 'right' ? Math.min(70, prev.x + 14) : prev.x,
      y: dir === 'up' ? Math.max(8, prev.y - 14) : dir === 'down' ? Math.min(62, prev.y + 14) : prev.y,
    }));
  };

  useEffect(() => {
    if (!live) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') { e.preventDefault(); handleMove('up'); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); handleMove('down'); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); handleMove('left'); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); handleMove('right'); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [live]);

  return (
    <CoverSlide
      title={
        <>
          Kemudi <Highlight color={CPJ.sunnyBright}>Keyboard</Highlight>
          <br />
          <Highlight color={CPJ.skyLight}>Canggih!</Highlight>
        </>
      }
      subtitle="Mengendalikan Karakter ke 4 Arah Pakai Tombol Panah"
      previews={[
        {
          label: 'Panah',
          borderColor: CPJ.sky,
          visual: <KeyboardArrowPad scale={0.44} />,
        },
        {
          label: 'Events',
          borderColor: CPJ.sunny,
          visual: <Scratch3KeyBlock keyName="up arrow" scale={0.55} />,
        },
        {
          label: 'Kompas',
          borderColor: CPJ.teal,
          visual: <Scratch3MotionPill scale={0.56}>point in (90)</Scratch3MotionPill>,
        },
      ]}
      heroVisual={
        <AuthenticScratch3KeyboardUI
          compact
          pos={pos}
          facing={facing}
          lastDir={lastDir}
          onMove={handleMove}
          onReset={() => setPos({ x: 32, y: 38 })}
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
          <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.sunny, color: CPJ.charcoal, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 1
          </span>
          <Scratch3KeyBlock keyName="up arrow" scale={1.15} />
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Blok Tombol Keyboard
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
          <KeyboardArrowPad scale={0.85} />
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Kendalikan 4 Arah
          </span>
        </div>
      </div>
    }
    descTitle="Misi Pilot:"
    bullets={[
      <>
        Kenali blok <InlineHighlight>tombol keyboard</InlineHighlight>
      </>,
      <>
        Arahkan <InlineHighlight color={CPJ.skyLight}>jarum kompas</InlineHighlight>
      </>,
      <>Kemudi 4 penjuru arah!</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Kenalan Sama 4 Tombol Panah di Laptop!
// ============================================================================
const Slide03TombolPanah: Page = () => {
  const [active, setActive] = useState<'up' | 'down' | 'left' | 'right' | null>('up');

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Temukan <Highlight color={CPJ.sunnyBright}>4 Tombol Panah!</Highlight>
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
            padding: 32,
            ...centerCol,
            justifyContent: 'space-around',
          }}
        >
          <div style={{ padding: '44px 58px', borderRadius: 32, background: '#E2E8F0', border: `4px solid ${CPJ.skyLight}` }}>
            <KeyboardArrowPad
              activeDir={active}
              onPressDir={(d) => {
                playKeyBlip(d);
                setActive(d);
              }}
              scale={1.45}
            />
          </div>

          <span style={{ padding: '12px 28px', borderRadius: 99, background: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
            Atas, Bawah, Kiri, Kanan (Klik untuk coba!)
          </span>
        </div>
      }
      descTitle="Tombol Panah:"
      bullets={[
        <>
          Ada di <InlineHighlight color={CPJ.skyLight}>kanan bawah</InlineHighlight> keyboard
        </>,
        <>
          Punya <InlineHighlight>4 tombol arah</InlineHighlight>
        </>,
        <>Klik tombol untuk tes bunyi</>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 04 — Blok Kuning Baru: when [arrow] key pressed
// ============================================================================
const Slide04BlokEventsKey: Page = () => (
  <StandardSlide
    theme="mintSky"
    title={
      <>
        Blok Topi <Highlight color={CPJ.sunnyBright}>Tombol Keyboard!</Highlight>
      </>
    }
    visual={
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 28,
          background: '#FEF9C3',
          border: `4px solid ${CPJ.sunnyLight}`,
          ...centerCol,
          gap: 18,
        }}
      >
        <Scratch3KeyBlock keyName="right arrow" scale={1.55} activeGlow />

        <div style={{ width: 320, borderRadius: 22, background: CPJ.white, border: `3.5px solid ${CPJ.sunnyLight}`, boxShadow: CPJ.softShadow, padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {['space', 'up arrow', 'down arrow', 'right arrow', 'left arrow'].map((opt) => (
            <div
              key={opt}
              style={{
                padding: '8px 18px',
                borderRadius: 12,
                background: opt === 'right arrow' ? CPJ.sunnyBright : '#F8FAFC',
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
                color: CPJ.charcoal,
              }}
            >
              {opt}
            </div>
          ))}
        </div>
      </div>
    }
    descTitle="Blok Events:"
    bullets={[
      <>
        Pakai <InlineHighlight>when [space] key pressed</InlineHighlight>
      </>,
      <>
        Ganti <InlineHighlight color={CPJ.skyLight}>space</InlineHighlight> ke panah
      </>,
      <>Pilih up, down, left, right</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 05 — Jurus Arah: Putar Jarum Kompas (point in direction)!
// ============================================================================
const Slide05BlokKompas: Page = () => {
  const [deg, setDeg] = useState<0 | 90 | 180 | -90>(90);

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Arahkan <Highlight color={CPJ.skyLight}>Jarum Kompasnya!</Highlight>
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
          <Scratch3MotionPill scale={1.5}>
            <span>point in direction</span>
            <span style={{ padding: '2px 16px', borderRadius: 99, background: CPJ.white, color: CPJ.charcoal, border: `3px solid ${CPJ.sunny}` }}>
              {deg}
            </span>
          </Scratch3MotionPill>

          <div style={{ ...row, gap: 40, alignItems: 'center' }}>
            <svg width={240} height={240} viewBox="0 0 180 180">
              <circle cx="90" cy="90" r="80" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4.5} />
              <circle cx="90" cy="90" r="64" fill="#EFF6FF" stroke={CPJ.sky} strokeWidth={2.5} strokeDasharray="6 6" />
              <text x="90" y="24" textAnchor="middle" fontSize="16" fontWeight="800" fill={CPJ.charcoal}>0 (Atas)</text>
              <text x="152" y="95" textAnchor="middle" fontSize="16" fontWeight="800" fill={CPJ.charcoal}>90</text>
              <text x="90" y="166" textAnchor="middle" fontSize="16" fontWeight="800" fill={CPJ.charcoal}>180</text>
              <text x="26" y="95" textAnchor="middle" fontSize="16" fontWeight="800" fill={CPJ.charcoal}>-90</text>
              <g transform={`rotate(${deg} 90 90)`}>
                <line x1="90" y1="90" x2="90" y2="34" stroke={CPJ.coral} strokeWidth={8} strokeLinecap="round" />
                <polygon points="90,22 78,44 102,44" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinejoin="round" />
              </g>
              <circle cx="90" cy="90" r="10" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} />
            </svg>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {[
                { label: 'Atas (0)', val: 0 as const },
                { label: 'Kanan (90)', val: 90 as const },
                { label: 'Bawah (180)', val: 180 as const },
                { label: 'Kiri (-90)', val: -90 as const },
              ].map((b) => (
                <button
                  key={b.val}
                  type="button"
                  onClick={() => setDeg(b.val)}
                  className="cpj-card-btn"
                  style={{
                    padding: '14px 20px',
                    borderRadius: 16,
                    background: deg === b.val ? CPJ.sunnyBright : CPJ.white,
                    border: `3px solid ${deg === b.val ? CPJ.sunny : CPJ.skyLight}`,
                    boxShadow: CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 22,
                    fontWeight: 700,
                    color: CPJ.charcoal,
                  }}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      }
      descTitle="Kompas Arah:"
      bullets={[
        <>
          Pakai <InlineHighlight color={CPJ.skyLight}>point in direction</InlineHighlight>
        </>,
        <>
          Putar <InlineHighlight>jarum panahnya</InlineHighlight>
        </>,
        <>Sambung move (10) steps</>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Tekan Tombol Mana?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Mau Naik ke <Highlight color={CPJ.sunnyBright}>Atas!</Highlight> Pilih Blok Mana?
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
              playKeyBlip('up');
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
              <DirArrowSvg dir="up" size={56} color={CPJ.teal} />
              <Scratch3KeyBlock keyName="up arrow" scale={1.15} />
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
              Up Arrow (Atas)
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              playKeyBlip('down');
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
              animation: picked === 'B' ? 'cpj38-shake 0.35s ease' : undefined,
            }}
          >
            <span style={{ padding: '8px 22px', borderRadius: 99, background: '#FECACA', fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
              PILIHAN B
            </span>

            <div style={{ ...centerCol, gap: 16 }}>
              <DirArrowSvg dir="down" size={56} color={CPJ.coral} />
              <Scratch3KeyBlock keyName="down arrow" scale={1.15} />
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
              Down Arrow (Bawah)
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
          Pilih tombol <InlineHighlight color={CPJ.tealLight}>A</InlineHighlight> atau{' '}
          <InlineHighlight color={CPJ.pinkLight}>B</InlineHighlight>
        </>,
        picked === 'A' ? (
          <>
            <InlineHighlight color={CPJ.tealLight}>up arrow</InlineHighlight> bergerak ke atas
          </>
        ) : picked === 'B' ? (
          <>
            <InlineHighlight color="#FECACA">down arrow</InlineHighlight> bergerak ke bawah
          </>
        ) : (
          <>Cari tombol panah atas</>
        ),
      ]}
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Resep Kemudi 4 Arah Lengkap! (Grid 2x2)
// ============================================================================
const Slide07ResepEmpatArah: Page = () => {
  const cards = [
    { title: 'ATAS', dir: 'up' as const, bg: '#EFF6FF', border: CPJ.skyLight, key: 'up arrow', deg: 0 },
    { title: 'BAWAH', dir: 'down' as const, bg: '#ECFDF5', border: CPJ.tealLight, key: 'down arrow', deg: 180 },
    { title: 'KANAN', dir: 'right' as const, bg: '#FEF9C3', border: CPJ.sunnyLight, key: 'right arrow', deg: 90 },
    { title: 'KIRI', dir: 'left' as const, bg: '#F3EEFF', border: CPJ.lavenderLight, key: 'left arrow', deg: -90 },
  ];

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Susun <Highlight color={CPJ.sunnyBright}>4 Tumpukan Kode!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 24 }}>
          {cards.map((c) => (
            <div
              key={c.title}
              style={{
                borderRadius: 24,
                background: c.bg,
                border: `4px solid ${c.border}`,
                padding: '18px 22px',
                ...row,
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div style={{ ...centerCol, gap: 6 }}>
                <DirArrowSvg dir={c.dir} size={44} />
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>{c.title}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
                <Scratch3KeyBlock keyName={c.key} scale={0.86} />
                <Scratch3MotionPill scale={0.86}>point in direction ({c.deg})</Scratch3MotionPill>
                <Scratch3MotionPill scale={0.86}>move (10) steps</Scratch3MotionPill>
              </div>
            </div>
          ))}
        </div>
      }
      descTitle="4 Tumpukan:"
      bullets={[
        <>
          1. <InlineHighlight color={CPJ.skyLight}>Up</InlineHighlight> (0) &amp;{' '}
          <InlineHighlight color={CPJ.tealLight}>Down</InlineHighlight> (180)
        </>,
        <>
          2. <InlineHighlight>Right</InlineHighlight> (90) &amp;{' '}
          <InlineHighlight color={CPJ.lavenderLight}>Left</InlineHighlight> (-90)
        </>,
        <>Pisahkan di Area Kode</>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Jagoan Kemudi Keyboard (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsKeyboard: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Rahasia Kemudimu <Highlight color={CPJ.tealLight}>Mulus &amp; Rapi!</Highlight>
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

          <div style={{ ...row, gap: 12 }}>
            <ScratchCatSvg size={110} facing="left" />
            <KeyboardArrowPad scale={0.62} />
            <ScratchCatSvg size={110} facing="right" />
          </div>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#047857' }}>
            Pasang left-right &amp; rapikan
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

          <div style={{ ...centerCol, gap: 18 }}>
            <ScratchCatSvg size={120} upsideDown />
            <Scratch3KeyBlock keyName="space" scale={1.0} />
          </div>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#B91C1C' }}>
            Jangan biarkan tulisan space
          </span>
        </div>
      </div>
    }
    descTitle="Tips Pilot:"
    bullets={[
      <>
        Pakai <InlineHighlight color={CPJ.tealLight}>left-right</InlineHighlight> biar tegak
      </>,
      <>
        Susun <InlineHighlight>4 tumpukan</InlineHighlight> terpisah
      </>,
      <>
        Ganti semua kata <InlineHighlight color="#FECACA">space</InlineHighlight>
      </>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Jelajahi Panggung 4 Arah!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const live = useIsActivePage();
  const [pos, setPos] = useState({ x: 35, y: 38 });
  const [facing, setFacing] = useState<'left' | 'right'>('right');
  const [lastDir, setLastDir] = useState<'up' | 'down' | 'left' | 'right' | null>(null);

  const handleMove = (dir: 'up' | 'down' | 'left' | 'right') => {
    playKeyBlip(dir);
    setLastDir(dir);
    if (dir === 'left') setFacing('left');
    if (dir === 'right') setFacing('right');
    setPos((prev) => ({
      x: dir === 'left' ? Math.max(6, prev.x - 14) : dir === 'right' ? Math.min(72, prev.x + 14) : prev.x,
      y: dir === 'up' ? Math.max(8, prev.y - 14) : dir === 'down' ? Math.min(62, prev.y + 14) : prev.y,
    }));
  };

  useEffect(() => {
    if (!live) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') { e.preventDefault(); handleMove('up'); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); handleMove('down'); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); handleMove('left'); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); handleMove('right'); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [live]);

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight color={CPJ.tealLight}>Kemudi Keyboard 4 Arah!</Highlight>
        </>
      }
      visual={
        <AuthenticScratch3KeyboardUI
          pos={pos}
          facing={facing}
          lastDir={lastDir}
          onMove={handleMove}
          onReset={() => setPos({ x: 35, y: 38 })}
          width="100%"
          height="100%"
        />
      }
      descTitle="3 Langkah Praktik:"
      bullets={[
        <>
          1. Pasang <InlineHighlight color={CPJ.skyLight}>left-right</InlineHighlight>
        </>,
        <>
          2. Rangkai <InlineHighlight>4 tumpukan panah</InlineHighlight>
        </>,
        <>
          3. Tekan <InlineHighlight color={CPJ.tealLight}>panah keyboard</InlineHighlight>
        </>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 38
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight color={CPJ.sunnyBright}>Pilot Keyboard Hebat!</Highlight>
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
          <div style={{ ...row, gap: 40, animation: live ? 'cpj38-float 3.2s ease-in-out infinite' : undefined }}>
            <svg width={260} height={260} viewBox="0 0 240 240" fill="none">
              <path d="M84 152 L66 222 L98 202 L114 224 L118 160 Z" fill={SCRATCH_BLUE} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <path d="M156 152 L174 222 L142 202 L126 224 L122 160 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="120" cy="108" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
              <circle cx="120" cy="108" r="68" fill="#EFF6FF" stroke={CPJ.charcoal} strokeWidth={3.5} />
              <rect x="102" y="54" width="36" height="32" rx="8" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} />
              <polygon points="120,62 112,76 128,76" fill={SCRATCH_BLUE} />
              <rect x="102" y="130" width="36" height="32" rx="8" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} />
              <polygon points="120,154 112,140 128,140" fill={CPJ.teal} />
              <rect x="64" y="92" width="36" height="32" rx="8" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} />
              <polygon points="74,108 88,100 88,116" fill={CPJ.lavender} />
              <rect x="140" y="92" width="36" height="32" rx="8" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} />
              <polygon points="166,108 152,100 152,116" fill={CPJ.coral} />
              <circle cx="120" cy="108" r="14" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} />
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
            Lencana Master Kemudi 4 Arah
          </div>
        </div>
      }
      descTitle="Pilot Hebat!"
      bullets={[
        <>
          Pakai <InlineHighlight>when [arrow] key pressed</InlineHighlight>
        </>,
        <>
          Atur <InlineHighlight color={CPJ.skyLight}>point in direction</InlineHighlight>
        </>,
        <>Kendali 4 arah lancar!</>,
      ]}
      mascot="jump"
    />
  );
};

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 38 — Kemudi Keyboard Canggih! ⌨️🐱
Hari ini anak-anak menjadi Pilot Keyboard yang mengendalikan Kucing Scratch ke 4 arah memakai tombol panah laptop!`,

  `Dua misi seru hari ini:
1. Mengenal Blok Kuning "when [arrow] key pressed".
2. Mengendalikan Kucing Scratch ke 4 penjuru arah (Atas, Bawah, Kiri, Kanan)!`,

  `Kenalan sama 4 Tombol Panah di pojok kanan bawah keyboard laptop! Coba tekan tombol panah di slide untuk mendengar bunyinya.`,

  `Blok Kuning Baru — when [space] key pressed:
Klik tulisan "space" lalu ubah menjadi "up arrow", "down arrow", "right arrow", atau "left arrow"!`,

  `Jurus Arah — Putar Jarum Kompas (point in direction):
Putar jarum kompas ke 0 (Atas), 90 (Kanan), 180 (Bawah), atau -90 (Kiri), lalu sambung "move (10) steps"!`,

  `Permainan Cepat! Ayo tebak bersama:
Kucing Scratch mau naik ke ATAS! Blok kuning mana yang dipakai — Pilihan A (up arrow) atau Pilihan B (down arrow)?`,

  `Resep Kemudi 4 Arah Lengkap:
Buat 4 tumpukan terpisah di Area Kode untuk Atas (0), Bawah (180), Kanan (90), dan Kiri (-90)!`,

  `Tips Pilot Keyboard:
BOLEH pasang "set rotation style [left-right]" agar kucing tidak terbalik ke kiri & rapikan 4 tumpukan.
JANGAN membiarkan keempat blok tetap bertuliskan "space", atau memutar jarum kompas berlawanan arah!`,

  `Misi Praktik Kemudi Keyboard 4 Arah!
Siswa bisa langsung menekan tombol panah di keyboard laptop atau mengklik tombol panah di layar untuk menggerakkan Kucing Scratch!`,

  `Hore! Kamu Pilot Kemudi Keyboard Hebat! 🎉🏅
Selamat meraih Lencana Master Kemudi 4 Arah di Pertemuan 38!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 38 — Kemudi Keyboard Canggih!',
  createdAt: '2026-11-16T15:33:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03TombolPanah,
  Slide04BlokEventsKey,
  Slide05BlokKompas,
  Slide06AyoTebak,
  Slide07ResepEmpatArah,
  Slide08TipsKeyboard,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
