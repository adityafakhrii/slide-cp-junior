import { useEffect, useState, type CSSProperties } from 'react';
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

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const SLIDE_ID = 'pertemuan-17-sulap-suara-ajaib';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const ANIM_CSS = `
@keyframes cpj17-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-2deg); }
  75% { transform: translateX(7px) rotate(2deg); }
}
@keyframes cpj17-wavebar {
  0%, 100% { transform: scaleY(0.55); }
  50% { transform: scaleY(1.12); }
}
`;

if (typeof document !== 'undefined') {
  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = STYLE_ID;
    document.head.appendChild(style);
  }
  if (style.textContent !== ANIM_CSS) style.textContent = ANIM_CSS;
}

/** Play a tiny playful Web Audio "Pop!" bubble sound on mentor click */
function playPopChime() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(860, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.11);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.12);
    setTimeout(() => {
      void ctx.close();
    }, 250);
  } catch {
    // Ignore audio context blocks
  }
}

const row: CSSProperties = { display: 'flex', alignItems: 'center' };
const centerCol: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
};

// ============================================================================
// Crisp Inline ScratchJr Illustrations & UI Icons
// ============================================================================
const IconCheck = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="13" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M10 16.5 L14.2 20.5 L22.5 12" stroke={CPJ.white} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconCross = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="13" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M11 11 L21 21 M21 11 L11 21" stroke={CPJ.white} strokeWidth={3.2} strokeLinecap="round" />
  </svg>
);

const IconSpeaker = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <path d="M8 15 H15 L25 7 V33 L15 25 H8 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinejoin="round" />
    <path d="M29 14 Q34 20 29 26" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
    <path d="M33 10 Q40 20 33 30" stroke={CPJ.sunny} strokeWidth={3} strokeLinecap="round" fill="none" />
  </svg>
);

const IconMic = ({ size = 48 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect x="17" y="8" width="14" height="22" rx="7" fill={CPJ.sunnyBright} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M12 24 C12 34, 36 34, 36 24" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
    <line x1="24" y1="32" x2="24" y2="41" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" />
    <line x1="16" y1="41" x2="32" y2="41" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" />
  </svg>
);

const IconPlay = ({ size = 36 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <path d="M11 8 L28 18 L11 28 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
  </svg>
);

const IconArrowRight = ({ size = 36 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path d="M5 14 H21 M15 8 L22 14 L15 20" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconBubble = ({ size = 48 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="18" fill="#E0F2FE" stroke={CPJ.sky} strokeWidth={3} />
    <path d="M16 17 Q20 13 25 14" stroke={CPJ.white} strokeWidth={3} strokeLinecap="round" />
  </svg>
);

const TicCatSvg = ({ size = 150, waving = false }: { size?: number; waving?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
    <ellipse cx="70" cy="126" rx="34" ry="7" fill="rgba(30,30,44,0.14)" />
    <path d="M96 98 C118 96, 126 76, 114 66 C106 60, 100 68, 104 75 C106 80, 100 88, 92 88" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" />
    <ellipse cx="56" cy="118" rx="11" ry="7" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="84" cy="118" rx="11" ry="7" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="70" cy="95" rx="27" ry="24" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} />
    <ellipse cx="70" cy="97" rx="16" ry="15" fill="#FEF9C3" />
    <path d={waving ? 'M44 82 C26 74, 22 58, 30 52 C37 47, 45 58, 46 72' : 'M45 86 C32 90, 32 104, 42 104 C48 104, 50 96, 48 88'} fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinecap="round" />
    <path d="M94 86 C107 90, 107 104, 97 104 C91 104, 89 96, 91 88" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinecap="round" />
    <path d="M38 50 L36 18 L60 36 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
    <path d="M102 50 L104 18 L80 36 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx="70" cy="57" rx="34" ry="29" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} />
    <ellipse cx="70" cy="66" rx="22" ry="15" fill={CPJ.white} />
    <circle cx="57" cy="53" r="5" fill={CPJ.charcoal} />
    <circle cx="83" cy="53" r="5" fill={CPJ.charcoal} />
    <circle cx="58.5" cy="51.2" r="1.8" fill={CPJ.white} />
    <circle cx="84.5" cy="51.2" r="1.8" fill={CPJ.white} />
    <polygon points="66,60 74,60 70,65" fill={CPJ.coral} />
    <path d="M62 67 Q70 74 78 67" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" fill="none" />
  </svg>
);

const ParkPlaygroundSvg = ({
  width = 480,
  height = 240,
}: {
  width?: number | string;
  height?: number | string;
}) => (
  <svg width={width} height={height} viewBox="0 0 480 240" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="480" height="240" fill="#DBEAFE" />
    <circle cx="422" cy="40" r="22" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M58 54 C58 44, 74 40, 82 48 C90 38, 112 42, 112 54 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M235 42 C235 34, 249 30, 255 37 C262 29, 281 32, 281 42 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M0 152 Q145 112 285 150 Q390 176 480 135 V240 H0 Z" fill="#86EFAC" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M0 180 Q180 156 340 185 Q420 198 480 174 V240 H0 Z" fill="#4ADE80" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <rect x="44" y="96" width="20" height="72" rx="4" fill="#92400E" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <circle cx="54" cy="76" r="36" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="395" cy="198" r="7" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2} />
    <circle cx="395" cy="198" r="3" fill={CPJ.sunny} />
    <circle cx="130" cy="204" r="7" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2} />
  </svg>
);

type SoundBlockKind = 'start-tap' | 'sound-pop' | 'sound-mic-btn' | 'sound-rec-1';

const ScratchJrBlock = ({
  kind,
  scale = 1,
  activeGlow = false,
}: {
  kind: SoundBlockKind;
  scale?: number;
  activeGlow?: boolean;
}) => {
  const isTrigger = kind === 'start-tap';
  const fill = isTrigger ? CPJ.sunny : CPJ.teal;
  const w = Math.round(134 * scale);
  const h = Math.round(118 * scale);

  const pathData = isTrigger
    ? 'M30 16 H110 C118 16 124 22 124 30 V48 C134 48 134 74 124 74 V92 C124 100 118 106 110 106 H24 C14 106 8 98 8 88 V38 C8 25 18 16 30 16 Z'
    : 'M14 16 H110 C118 16 124 22 124 30 V48 C134 48 134 74 124 74 V92 C124 100 118 106 110 106 H14 V74 C24 74 24 48 14 48 V16 Z';

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        filter: activeGlow ? 'drop-shadow(0 0 12px rgba(251, 191, 36, 0.95))' : undefined,
        transform: activeGlow ? 'scale(1.07)' : 'scale(1)',
        transition: 'transform 180ms ease, filter 180ms ease',
      }}
    >
      <svg width={w} height={h} viewBox="0 0 140 120">
        {kind === 'sound-mic-btn' ? (
          <rect x="10" y="14" width="120" height="92" rx="24" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={5} />
        ) : (
          <path d={pathData} fill={fill} stroke={CPJ.charcoal} strokeWidth={5} strokeLinejoin="round" />
        )}

        {kind === 'start-tap' && (
          <>
            <circle cx="56" cy="44" r="10.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
            <path d="M38 80 C38 60, 74 60, 74 80 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinejoin="round" />
            <path d="M72 58 L92 73 L85 77 L95 90 L87 94 L77 81 L71 86 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinejoin="round" />
          </>
        )}

        {kind === 'sound-pop' && (
          <>
            <path d="M32 52 H46 L66 35 V83 L46 66 H32 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
            <path d="M74 46 Q83 59 74 72" fill="none" stroke={CPJ.sunny} strokeWidth={4.5} strokeLinecap="round" />
            <path d="M84 37 Q98 59 84 81" fill="none" stroke={CPJ.white} strokeWidth={4} strokeLinecap="round" />
            <rect x="64" y="75" width="46" height="22" rx="9" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.4} />
            <text x="87" y="91" textAnchor="middle" fill={CPJ.charcoal} fontSize="13" fontWeight="800" fontFamily="Fredoka, sans-serif">
              POP!
            </text>
          </>
        )}

        {kind === 'sound-mic-btn' && (
          <>
            <rect x="57" y="28" width="26" height="38" rx="13" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.2} />
            <path d="M47 56 C47 74, 93 74, 93 56" fill="none" stroke={CPJ.white} strokeWidth={4.5} strokeLinecap="round" />
            <line x1="70" y1="70" x2="70" y2="88" stroke={CPJ.white} strokeWidth={4.5} strokeLinecap="round" />
            <line x1="55" y1="88" x2="85" y2="88" stroke={CPJ.white} strokeWidth={4.5} strokeLinecap="round" />
            <circle cx="103" cy="36" r="8" fill={CPJ.coral} stroke={CPJ.white} strokeWidth={2.2} />
          </>
        )}

        {kind === 'sound-rec-1' && (
          <>
            <rect x="46" y="31" width="24" height="36" rx="12" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} />
            <path d="M38 56 C38 71, 78 71, 78 56" fill="none" stroke={CPJ.white} strokeWidth={4} strokeLinecap="round" />
            <line x1="58" y1="68" x2="58" y2="83" stroke={CPJ.white} strokeWidth={4} strokeLinecap="round" />
            <circle cx="96" cy="48" r="17" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} />
            <text x="96" y="55" textAnchor="middle" fill={CPJ.charcoal} fontSize="20" fontWeight="800" fontFamily="Fredoka, sans-serif">
              1
            </text>
          </>
        )}
      </svg>
    </div>
  );
};

// ============================================================================
// SLIDE 01 — Sampul Pertemuan
// ============================================================================
const Slide01Cover: Page = () => (
  <CoverSlide
    title={
      <>
        Sulap
        <br />
        <Highlight color={CPJ.sunnyBright}>Suara Ajaib!</Highlight>
      </>
    }
    subtitle='Efek Bunyi "Pop!" & Rekam Suaraku Sendiri'
    previews={[
      {
        label: 'Bunyi Pop',
        borderColor: CPJ.teal,
        visual: <ScratchJrBlock kind="sound-pop" scale={0.72} />,
      },
      {
        label: 'Mikrofon',
        borderColor: CPJ.coral,
        visual: <ScratchJrBlock kind="sound-mic-btn" scale={0.72} />,
      },
      {
        label: 'Suara 1',
        borderColor: CPJ.sunny,
        visual: <ScratchJrBlock kind="sound-rec-1" scale={0.72} />,
      },
    ]}
    heroVisual={
      <div style={{ width: '100%', height: '100%', ...centerCol, gap: 22 }}>
        <div
          style={{
            width: 500,
            height: 360,
            borderRadius: 28,
            border: `3.5px solid ${CPJ.charcoal}`,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <ParkPlaygroundSvg width="100%" height="100%" />
          <div style={{ position: 'absolute', left: '50%', bottom: 20, transform: 'translateX(-50%)' }}>
            <TicCatSvg size={200} waving />
          </div>
          <div style={{ position: 'absolute', left: 56, top: 44 }}>
            <IconSpeaker size={52} />
          </div>
          <div style={{ position: 'absolute', right: 56, top: 44 }}>
            <IconMic size={52} />
          </div>
        </div>

        <div style={{ ...row, gap: 0 }}>
          <ScratchJrBlock kind="start-tap" scale={0.82} />
          <div style={{ marginLeft: -10 }}>
            <ScratchJrBlock kind="sound-rec-1" scale={0.82} />
          </div>
          <div style={{ marginLeft: -10 }}>
            <ScratchJrBlock kind="sound-pop" scale={0.82} />
          </div>
        </div>
      </div>
    }
    mascot="wave"
  />
);

// ============================================================================
// SLIDE 02 — Misi Hari Ini
// ============================================================================
const Slide02Misi: Page = () => {
  const live = useIsActivePage();
  const [selected, setSelected] = useState<number>(0);

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Apa <Highlight color={CPJ.tealLight}>Misi Kita</Highlight> Hari Ini?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setSelected(0)}
            style={{
              borderRadius: 28,
              background: '#ECFDF5',
              border: `3.5px solid ${selected === 0 ? CPJ.teal : CPJ.charcoal}`,
              boxShadow: selected === 0 ? `0 0 0 6px ${CPJ.sunny}` : CPJ.softShadow,
              padding: '32px 24px',
              ...centerCol,
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '6px 22px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              MISI 1
            </span>
            <ScratchJrBlock kind="sound-pop" scale={1.35} />
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
              Pasang Bunyi &ldquo;Pop!&rdquo;
            </div>
          </button>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setSelected(1)}
            style={{
              borderRadius: 28,
              background: '#FEF2F2',
              border: `3.5px solid ${selected === 1 ? CPJ.coral : CPJ.charcoal}`,
              boxShadow: selected === 1 ? `0 0 0 6px ${CPJ.sunny}` : CPJ.softShadow,
              padding: '32px 24px',
              ...centerCol,
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '6px 22px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              MISI 2
            </span>
            <div style={{ ...centerCol, gap: 12 }}>
              <IconMic size={92} />
              <div style={{ ...row, gap: 8 }}>
                {[18, 30, 22, 36, 20].map((barH, idx) => (
                  <span
                    key={idx}
                    style={{
                      width: 8,
                      height: barH,
                      borderRadius: 99,
                      background: idx % 2 === 0 ? CPJ.coral : CPJ.sunny,
                      border: `1.8px solid ${CPJ.charcoal}`,
                      animation: live ? `cpj17-wavebar ${0.9 + idx * 0.14}s ease-in-out infinite` : undefined,
                    }}
                  />
                ))}
              </div>
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
              Rekam Suaraku!
            </div>
          </button>
        </div>
      }
      descTitle="Misi Hari Ini:"
      bullets={[
        <>
          Pasang efek <InlineHighlight color={CPJ.tealLight}>bunyi Pop</InlineHighlight>
        </>,
        <>
          <InlineHighlight color={CPJ.coralLight}>Rekam suara</InlineHighlight> sendiri
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk misi hari ini"
    />
  );
};

// ============================================================================
// SLIDE 03 — Kenalan Sama Blok Hijau Suara!
// ============================================================================
const Slide03BlokHijau: Page = () => {
  const dots = [
    { name: 'Trigger', color: CPJ.sunny },
    { name: 'Motion', color: CPJ.sky },
    { name: 'Looks', color: CPJ.lavender },
    { name: 'Sound', color: CPJ.teal },
    { name: 'End', color: CPJ.coral },
  ];

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Ini Namanya <Highlight color={CPJ.tealLight}>Blok Hijau!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
          <div
            style={{
              padding: '20px 28px',
              borderRadius: 24,
              background: '#F8FAFC',
              border: `3px solid ${CPJ.charcoal}`,
              ...row,
              justifyContent: 'space-around',
            }}
          >
            {dots.map((d) => {
              const isGreen = d.name === 'Sound';
              return (
                <div
                  key={d.name}
                  style={{
                    width: isGreen ? 80 : 54,
                    height: isGreen ? 80 : 54,
                    borderRadius: 99,
                    background: d.color,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: isGreen ? `0 0 0 7px ${CPJ.sunny}` : 'none',
                    opacity: isGreen ? 1 : 0.55,
                    ...centerCol,
                  }}
                >
                  {isGreen && <IconSpeaker size={42} />}
                </div>
              );
            })}
          </div>

          <div
            style={{
              flex: 1,
              borderRadius: 28,
              background: '#ECFDF5',
              border: `3.5px solid ${CPJ.teal}`,
              padding: 28,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 28,
              alignItems: 'center',
            }}
          >
            <div style={{ ...centerCol, gap: 14 }}>
              <ScratchJrBlock kind="sound-pop" scale={1.45} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>Bunyi &ldquo;Pop!&rdquo;</span>
            </div>
            <div style={{ ...centerCol, gap: 14 }}>
              <ScratchJrBlock kind="sound-mic-btn" scale={1.45} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>Rekam Suara</span>
            </div>
          </div>
        </div>
      }
      descTitle="Kategori Hijau"
      bullets={[
        <>
          Rak balok <InlineHighlight color={CPJ.tealLight}>Suara &amp; Bunyi</InlineHighlight>
        </>,
        <>Bergambar ikon Speaker</>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk kategori blok hijau"
    />
  );
};

// ============================================================================
// SLIDE 04 — Blok Hijau #1: Efek Bunyi "Pop!"
// ============================================================================
const Slide04EfekPop: Page = () => {
  const live = useIsActivePage();
  const [poppedTimes, setPoppedTimes] = useState(0);

  const handlePop = () => {
    playPopChime();
    setPoppedTimes((c) => c + 1);
  };

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Efek Bunyi <Highlight color={CPJ.tealLight}>&ldquo;Pop!&rdquo;</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div style={{ ...row, justifyContent: 'center', gap: 28 }}>
            <button
              type="button"
              onClick={handlePop}
              className="cpj-card-btn"
              style={{ background: 'transparent', border: 'none', padding: 0 }}
            >
              <ScratchJrBlock kind="sound-pop" scale={1.45} activeGlow={poppedTimes > 0} />
            </button>
            <div style={{ padding: '16px 26px', borderRadius: 22, background: '#ECFDF5', border: `3px solid ${CPJ.teal}` }}>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>Bunyi Gelembung</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>Klik blok untuk dengar!</div>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePop}
            className="cpj-card-btn"
            style={{
              flex: 1,
              borderRadius: 24,
              border: `3.5px solid ${CPJ.charcoal}`,
              position: 'relative',
              overflow: 'hidden',
              padding: 0,
            }}
          >
            <ParkPlaygroundSvg width="100%" height="100%" />
            <div style={{ position: 'absolute', left: 90, top: 44 }}>
              <IconBubble size={56} />
            </div>
            <div style={{ position: 'absolute', right: 90, top: 36 }}>
              <IconBubble size={62} />
            </div>
            <div
              style={{
                position: 'absolute',
                left: '50%',
                bottom: 18,
                transform: 'translateX(-50%)',
                animation: live ? 'cpj-hop 2s ease-in-out infinite' : undefined,
              }}
            >
              <TicCatSvg size={195} waving />
            </div>
            {poppedTimes > 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: 18,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  padding: '8px 22px',
                  borderRadius: 99,
                  background: CPJ.sunnyBright,
                  border: `3px solid ${CPJ.charcoal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 24,
                  fontWeight: 700,
                }}
              >
                Pop! ({poppedTimes})
              </div>
            )}
          </button>

          <button
            type="button"
            onClick={handlePop}
            className="cpj-card-btn"
            style={{
              padding: '14px 28px',
              borderRadius: 18,
              background: CPJ.teal,
              color: CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: `0 4px 0 ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            Dengar Bunyi &ldquo;Pop!&rdquo;
          </button>
        </div>
      }
      descTitle='Efek "Pop!"'
      bullets={[
        <>
          Bunyi <InlineHighlight color={CPJ.skyLight}>gelembung</InlineHighlight> pecah
        </>,
        <>Tinggal geser ke Area Kode</>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk blok bunyi pop"
    />
  );
};

// ============================================================================
// SLIDE 05 — Blok Hijau #2: Merekam Suaraku Sendiri!
// ============================================================================
const Slide05RekamSuara: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Yuk <Highlight color={CPJ.sunnyBright}>Rekam Suaramu!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
          <div style={{ ...row, justifyContent: 'center', gap: 28 }}>
            <ScratchJrBlock kind="sound-mic-btn" scale={1.5} />
            <div style={{ padding: '18px 28px', borderRadius: 22, background: '#ECFDF5', border: `3px solid ${CPJ.teal}` }}>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>Mikrofon Hijau</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>Klik untuk mulai rekam!</div>
            </div>
          </div>

          <div
            style={{
              flex: 1,
              borderRadius: 26,
              background: 'linear-gradient(135deg, #EFF6FF 0%, #FEF9C3 100%)',
              border: `3.5px solid ${CPJ.charcoal}`,
              ...centerCol,
              gap: 24,
              padding: 28,
            }}
          >
            <div style={{ ...row, gap: 14, height: 120, alignItems: 'center' }}>
              {[42, 82, 108, 66, 98, 52, 86, 62].map((h, i) => (
                <span
                  key={i}
                  style={{
                    width: 16,
                    height: h,
                    borderRadius: 99,
                    background: [CPJ.teal, CPJ.sunny, CPJ.coral, CPJ.sky, CPJ.lavender, CPJ.teal, CPJ.sunny, CPJ.sky][i],
                    border: `2.5px solid ${CPJ.charcoal}`,
                    animation: live ? `cpj17-wavebar ${0.75 + i * 0.11}s ease-in-out infinite` : undefined,
                  }}
                />
              ))}
            </div>
            <div
              style={{
                padding: '10px 28px',
                borderRadius: 99,
                background: CPJ.white,
                border: `2.5px solid ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              Suaramu masuk ke Kucing Tic!
            </div>
          </div>
        </div>
      }
      descTitle="Rekam Suara"
      bullets={[
        <>
          Klik ikon <InlineHighlight color={CPJ.tealLight}>Mikrofon</InlineHighlight>
        </>,
        <>
          Ucapkan salam <InlineHighlight>ceria!</InlineHighlight>
        </>,
      ]}
      mascot="wave"
      mascotAlt="Biko menyapa untuk merekam suara"
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Pilih Tombol yang Benar!
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Tombol Mana untuk <Highlight color={CPJ.pinkLight}>Merekam Suara?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
            <button
              key={shakeKey}
              type="button"
              onClick={() => {
                setPicked('A');
                setShakeKey((k) => k + 1);
              }}
              className="cpj-card-btn"
              style={{
                borderRadius: 28,
                background: picked === 'A' ? '#FEF2F2' : CPJ.white,
                border: `4px solid ${picked === 'A' ? CPJ.coral : CPJ.charcoal}`,
                boxShadow: `0 6px 0 ${CPJ.charcoal}`,
                padding: 28,
                ...centerCol,
                justifyContent: 'space-between',
                animation: picked === 'A' ? 'cpj17-shake 0.35s ease' : undefined,
              }}
            >
              <span style={{ padding: '6px 22px', borderRadius: 99, background: '#FEF9C3', border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                PILIHAN A
              </span>
              <ScratchJrBlock kind="sound-pop" scale={1.45} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>Bunyi Pop</span>
            </button>

            <button
              type="button"
              onClick={() => setPicked('B')}
              className="cpj-card-btn"
              style={{
                borderRadius: 28,
                background: picked === 'B' ? '#ECFDF5' : CPJ.white,
                border: `4px solid ${picked === 'B' ? CPJ.teal : CPJ.charcoal}`,
                boxShadow: picked === 'B' ? `0 0 0 6px ${CPJ.teal}` : `0 6px 0 ${CPJ.charcoal}`,
                padding: 28,
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ padding: '6px 22px', borderRadius: 99, background: '#ECFDF5', border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                PILIHAN B
              </span>
              <ScratchJrBlock kind="sound-mic-btn" scale={1.45} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>Rekam Suara</span>
            </button>
          </div>

          <div
            style={{
              padding: '16px 24px',
              borderRadius: 20,
              background: picked === 'B' ? '#ECFDF5' : picked === 'A' ? '#FEF2F2' : '#FEF9C3',
              border: `3px solid ${CPJ.charcoal}`,
              ...row,
              justifyContent: 'center',
              gap: 12,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 25,
              fontWeight: 700,
            }}
          >
            {picked === 'B' && <IconCheck size={30} />}
            <span>
              {picked === 'B'
                ? 'Benar! Ikon Mikrofon dipakai untuk merekam suara!'
                : picked === 'A'
                  ? 'Ups! Speaker Pop untuk bunyi gelembung. Coba pilih B!'
                  : 'Tunjuk tombol yang benar di layarmu ya!'}
            </span>
          </div>
        </div>
      }
      descTitle="Ayo Tebak!"
      bullets={[
        <>
          Pilih <InlineHighlight color={CPJ.tealLight}>A atau B</InlineHighlight>
        </>,
        <>Cari ikon Mikrofon</>,
      ]}
      mascot={picked === 'B' ? 'thumbs-up' : 'thinking'}
      mascotAlt="Biko bertanya tombol rekam suara"
    />
  );
};

// ============================================================================
// SLIDE 07 — Jurus Rekam Suara: 3 Tombol Ajaib!
// ============================================================================
const Slide07JurusMikrofon: Page = () => {
  const live = useIsActivePage();
  const [recStep, setRecStep] = useState<1 | 2 | 3>(1);

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Cara <Highlight color={CPJ.tealLight}>Rekam &amp; Simpan</Highlight> Suara!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            <button
              type="button"
              onClick={() => setRecStep(1)}
              className="cpj-card-btn"
              style={{
                borderRadius: 20,
                background: '#FEF2F2',
                border: `3.5px solid ${recStep === 1 ? CPJ.coral : CPJ.charcoal}`,
                boxShadow: `0 4px 0 ${CPJ.coral}`,
                padding: '16px 18px',
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              1. Tekan Bulat Merah
            </button>

            <button
              type="button"
              onClick={() => setRecStep(2)}
              className="cpj-card-btn"
              style={{
                borderRadius: 20,
                background: '#FEF9C3',
                border: `3.5px solid ${recStep === 2 ? CPJ.sunny : CPJ.charcoal}`,
                boxShadow: `0 4px 0 ${CPJ.sunny}`,
                padding: '16px 18px',
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              2. Dengar Segitiga
            </button>

            <button
              type="button"
              onClick={() => setRecStep(3)}
              className="cpj-card-btn"
              style={{
                borderRadius: 20,
                background: '#ECFDF5',
                border: `3.5px solid ${recStep === 3 ? CPJ.teal : CPJ.charcoal}`,
                boxShadow: `0 4px 0 ${CPJ.teal}`,
                padding: '16px 18px',
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              3. Tekan Centang!
            </button>
          </div>

          <div
            style={{
              flex: 1,
              borderRadius: 26,
              background: '#EEF2FF',
              border: `3px solid ${CPJ.charcoal}`,
              padding: 26,
              ...row,
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
              <div
                style={{
                  width: '100%',
                  height: 110,
                  borderRadius: 20,
                  background: CPJ.white,
                  border: `3px solid ${CPJ.charcoal}`,
                  ...row,
                  justifyContent: 'center',
                  gap: 10,
                }}
              >
                {[24, 52, 68, 40, 62, 34, 68, 48, 28].map((h, i) => (
                  <span
                    key={i}
                    style={{
                      width: 12,
                      height: h,
                      borderRadius: 99,
                      background: recStep === 1 ? CPJ.coral : recStep === 2 ? CPJ.sunny : CPJ.teal,
                      border: `2px solid ${CPJ.charcoal}`,
                      animation: live && recStep !== 3 ? `cpj17-wavebar ${0.7 + i * 0.08}s ease-in-out infinite` : undefined,
                    }}
                  />
                ))}
              </div>

              <div style={{ ...row, gap: 18 }}>
                <button
                  type="button"
                  onClick={() => setRecStep(1)}
                  className="cpj-card-btn"
                  style={{
                    width: 86,
                    height: 86,
                    borderRadius: 99,
                    background: CPJ.white,
                    border: `4px solid ${recStep === 1 ? CPJ.coral : CPJ.charcoal}`,
                    boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                    ...centerCol,
                  }}
                >
                  <span style={{ width: 42, height: 42, borderRadius: 99, background: CPJ.coral, border: `2.5px solid ${CPJ.charcoal}` }} />
                </button>

                <button
                  type="button"
                  onClick={() => setRecStep(2)}
                  className="cpj-card-btn"
                  style={{
                    width: 86,
                    height: 86,
                    borderRadius: 22,
                    background: CPJ.white,
                    border: `4px solid ${recStep === 2 ? CPJ.sunny : CPJ.charcoal}`,
                    boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                    ...centerCol,
                  }}
                >
                  <IconPlay size={42} />
                </button>

                <button
                  type="button"
                  onClick={() => setRecStep(3)}
                  className="cpj-card-btn"
                  style={{
                    width: 86,
                    height: 86,
                    borderRadius: 22,
                    background: '#ECFDF5',
                    border: `4px solid ${recStep === 3 ? CPJ.teal : CPJ.charcoal}`,
                    boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                    ...centerCol,
                  }}
                >
                  <IconCheck size={44} />
                </button>
              </div>
            </div>

            <IconArrowRight size={40} />

            <div
              style={{
                width: 280,
                height: 260,
                borderRadius: 24,
                background: CPJ.white,
                border: `3.5px solid ${CPJ.teal}`,
                ...centerCol,
                gap: 14,
              }}
            >
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: '#047857' }}>
                Balok Baru!
              </span>
              <ScratchJrBlock kind="sound-rec-1" scale={1.3} activeGlow={recStep === 3} />
              <span style={{ fontSize: 20, fontWeight: 700, color: CPJ.muted }}>Suara 1</span>
            </div>
          </div>
        </div>
      }
      descTitle="Jurus Mikrofon:"
      bullets={[
        <>
          1. Tekan <InlineHighlight color={CPJ.coralLight}>Bulat Merah</InlineHighlight>
        </>,
        <>
          2. Putar pakai <InlineHighlight>Segitiga</InlineHighlight>
        </>,
        <>
          3. Simpan klik <InlineHighlight color={CPJ.tealLight}>Centang</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk tombol perekam suara"
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Jagoan Sulap Suara
// ============================================================================
const Slide08TipsSuara: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia Suara <Highlight color={CPJ.sunnyBright}>Jelas &amp; Seru!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
        <div
          style={{
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3.5px solid ${CPJ.teal}`,
            padding: 26,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 12 }}>
            <IconCheck size={34} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#065F46' }}>
              BOLEH (JELAS!)
            </span>
          </div>

          <div style={{ padding: 24, borderRadius: 22, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, ...centerCol, gap: 16 }}>
            <IconMic size={82} />
            <div style={{ ...row, gap: 10, height: 60, alignItems: 'center' }}>
              {[28, 48, 38, 54, 32].map((h, i) => (
                <span key={i} style={{ width: 12, height: h, borderRadius: 99, background: CPJ.teal, border: `2px solid ${CPJ.charcoal}` }} />
              ))}
            </div>
          </div>

          <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, textAlign: 'center' }}>
            Bicara jelas lalu tekan Centang!
          </div>
        </div>

        <div
          style={{
            borderRadius: 28,
            background: '#FEF2F2',
            border: `3.5px solid ${CPJ.coral}`,
            padding: 26,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 12 }}>
            <IconCross size={34} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#991B1B' }}>
              JANGAN (TERIAK!)
            </span>
          </div>

          <div style={{ padding: 24, borderRadius: 22, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, ...centerCol, gap: 16 }}>
            <IconSpeaker size={92} />
            <IconCross size={52} />
          </div>

          <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, textAlign: 'center' }}>
            Jangan teriak terlalu keras atau diam!
          </div>
        </div>
      </div>
    }
    descTitle="Tips Suara:"
    bullets={[
      <>
        Bicara <InlineHighlight color={CPJ.tealLight}>jelas &amp; ceria</InlineHighlight>
      </>,
      <>Jangan berteriak keras</>,
    ]}
    mascot="thumbs-up"
    mascotAlt="Biko memberi jempol tips merekam"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Buat Kucing Tic Bicara!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [runStep, setRunStep] = useState<'idle' | 'tap' | 'voice' | 'pop'>('idle');

  useEffect(() => {
    if (runStep === 'idle') return;
    if (runStep === 'tap') {
      const t = setTimeout(() => setRunStep('voice'), 500);
      return () => clearTimeout(t);
    }
    if (runStep === 'voice') {
      const t = setTimeout(() => {
        playPopChime();
        setRunStep('pop');
      }, 1100);
      return () => clearTimeout(t);
    }
    if (runStep === 'pop') {
      const t = setTimeout(() => setRunStep('idle'), 1200);
      return () => clearTimeout(t);
    }
  }, [runStep]);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Misi <Highlight color={CPJ.tealLight}>Kucing Tic Bicara!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 24, alignItems: 'center' }}>
          <button
            type="button"
            onClick={() => setRunStep('tap')}
            className="cpj-card-btn"
            style={{
              height: '100%',
              borderRadius: 24,
              border: `3.5px solid ${CPJ.charcoal}`,
              position: 'relative',
              overflow: 'hidden',
              padding: 0,
            }}
          >
            <ParkPlaygroundSvg width="100%" height="100%" />

            {runStep === 'pop' && (
              <>
                <div style={{ position: 'absolute', left: 50, top: 65 }}>
                  <IconBubble size={58} />
                </div>
                <div style={{ position: 'absolute', right: 50, top: 55 }}>
                  <IconBubble size={48} />
                </div>
              </>
            )}

            <div
              style={{
                position: 'absolute',
                left: '50%',
                bottom: 24,
                transform: `translateX(-50%) ${runStep === 'pop' ? 'translateY(-14px) scale(1.06)' : ''}`,
                transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <TicCatSvg size={220} waving />
            </div>

            <div
              style={{
                position: 'absolute',
                top: 20,
                left: '50%',
                transform: 'translateX(-50%)',
                padding: '10px 24px',
                borderRadius: 99,
                background: runStep !== 'idle' ? CPJ.sunnyBright : CPJ.white,
                border: `3px solid ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 23,
                fontWeight: 700,
                whiteSpace: 'nowrap',
              }}
            >
              {runStep === 'voice' ? 'Halo, namaku Tic!' : runStep === 'pop' ? 'Pop!' : 'Klik Kucing Tic!'}
            </div>
          </button>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div style={{ padding: '16px 22px', borderRadius: 18, background: '#ECFDF5', border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, textAlign: 'center' }}>
              Kode Kucing Tic:
            </div>

            <div style={{ padding: '26px 16px', borderRadius: 22, background: '#F8FAFC', border: `3px solid ${CPJ.charcoal}`, ...row, justifyContent: 'center' }}>
              <ScratchJrBlock kind="start-tap" scale={1.1} activeGlow={runStep === 'tap'} />
              <div style={{ marginLeft: -12 }}>
                <ScratchJrBlock kind="sound-rec-1" scale={1.1} activeGlow={runStep === 'voice'} />
              </div>
              <div style={{ marginLeft: -12 }}>
                <ScratchJrBlock kind="sound-pop" scale={1.1} activeGlow={runStep === 'pop'} />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setRunStep('tap')}
              className="cpj-card-btn"
              style={{
                padding: '18px 24px',
                borderRadius: 20,
                background: CPJ.sunnyBright,
                border: `3px solid ${CPJ.charcoal}`,
                boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 25,
                fontWeight: 700,
              }}
            >
              Klik Kucing Tic Sekarang!
            </button>
          </div>
        </div>
      }
      descTitle="Langkah Praktik:"
      bullets={[
        <>
          1. Pasang <InlineHighlight>Sentuh Karakter</InlineHighlight>
        </>,
        <>
          2. Rekam <InlineHighlight color={CPJ.coralLight}>&ldquo;Halo, aku Tic!&rdquo;</InlineHighlight>
        </>,
        <>
          3. Tempel <InlineHighlight color={CPJ.tealLight}>Suara 1 + Pop</InlineHighlight>
        </>,
      ]}
      mascot="thumbs-up"
      mascotAlt="Biko menyemangati praktik suara"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 17
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kucing Tic <Highlight color={CPJ.sunnyBright}>Bisa Bicara!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            ...centerCol,
            justifyContent: 'space-around',
            textAlign: 'center',
          }}
        >
          <div style={{ ...row, gap: 36, alignItems: 'center' }}>
            <div style={{ animation: live ? 'cpj-hop 2.4s ease-in-out infinite' : undefined }}>
              <svg width={260} height={260} viewBox="0 0 240 240" fill="none">
                <path d="M84 152 L66 222 L98 202 L114 224 L118 160 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <path d="M156 152 L174 222 L142 202 L126 224 L122 160 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <circle cx="120" cy="108" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
                <circle cx="120" cy="108" r="68" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={3.5} />
                <rect x="104" y="62" width="32" height="52" rx="16" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} />
                <path d="M90 100 C90 124, 150 124, 150 100" fill="none" stroke={CPJ.charcoal} strokeWidth={4.5} strokeLinecap="round" />
                <line x1="120" y1="118" x2="120" y2="142" stroke={CPJ.charcoal} strokeWidth={4.5} strokeLinecap="round" />
                <line x1="100" y1="142" x2="140" y2="142" stroke={CPJ.charcoal} strokeWidth={4.5} strokeLinecap="round" />
                <path d="M120 74 L123 82 L132 84 L125 89 L127 97 L120 92 L113 97 L115 89 L108 84 L117 82 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2} strokeLinejoin="round" />
                <path d="M72 92 V70 L84 67 V87" fill="none" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="69" cy="94" r="5.5" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.4} />
                <path d="M164 96 V74 L176 71 V91" fill="none" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="161" cy="98" r="5.5" fill={CPJ.lavender} stroke={CPJ.charcoal} strokeWidth={2.4} />
              </svg>
            </div>
            <TicCatSvg size={220} waving />
          </div>

          <div
            style={{
              padding: '16px 38px',
              borderRadius: 99,
              background: CPJ.sunnyBright,
              border: `3.5px solid ${CPJ.charcoal}`,
              boxShadow: CPJ.softShadow,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 34,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Lencana Pesulap Suara Ajaib
          </div>
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>
          Bisa pakai <InlineHighlight color={CPJ.tealLight}>Bunyi Pop</InlineHighlight>
        </>,
        <>
          Bisa <InlineHighlight color={CPJ.coralLight}>Rekam Suara</InlineHighlight> sendiri
        </>,
        <>Siap belajar lagi!</>,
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
  `Selamat datang di Pertemuan 17 — Sulap Suara Ajaib! 🎙️
Hari ini kita akan membuat Kucing Tic bersuara dengan blok Hijau "Pop!" dan rekaman suara anak-anak sendiri!`,

  `Dua misi seru hari ini:
1. Memasang blok efek bunyi "Pop!".
2. Merekam suara sendiri agar Kucing Tic bisa menyapa dan berbicara!`,

  `Kenalan sama Blok Hijau (Sound):
Ajak anak-anak mencari lingkaran kategori berwarna Hijau bergambar Speaker di palet ScratchJr.`,

  `Blok Hijau #1 — Efek Bunyi "Pop!":
Bunyi lucu seperti gelembung pecah! Klik tombol Pop di slide untuk memperdengarkan contoh bunyi Pop kepada anak-anak.`,

  `Blok Hijau #2 — Merekam Suara Sendiri:
Klik ikon Mikrofon di rak blok hijau untuk membuka jendela perekam suara, lalu ucapkan kata sapaan yang ceria!`,

  `Permainan Cepat! Ayo tebak bersama:
Tombol mana untuk merekam suara sendiri — Pilihan A (Speaker Pop) atau Pilihan B (Mikrofon)?`,

  `Jurus 3 Tombol Ajaib Perekam Suara:
1. Tekan Bulat Merah lalu bicara. 2. Tekan Segitiga untuk mendengar hasil rekaman. 3. Tekan Centang Hijau — nanti muncul Blok Mikrofon angka 1!`,

  `Tips Jagoan Sulap Suara:
BOLEH bicara dengan suara jelas dan ceria lalu tekan Centang.
JANGAN berteriak terlalu keras ke laptop atau diam saja saat tombol merah menyala!`,

  `Waktunya Misi Praktik Kucing Tic Bicara:
1. Pasang Sentuh Karakter atau Bendera Hijau. 2. Rekam suaramu: "Halo, namaku Tic!". 3. Tempel Blok Suara 1 + Pop lalu klik Kucing Tic!`,

  `Hebat sekali untuk semua Pesulap Suara Ajaib! 🎉
Kalian berhasil membuat Kucing Tic bicara dan meraih Lencana Pesulap Suara Ajaib di Pertemuan 17!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 17 — Sulap Suara Ajaib!',
  createdAt: '2026-11-14T16:02:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03BlokHijau,
  Slide04EfekPop,
  Slide05RekamSuara,
  Slide06AyoTebak,
  Slide07JurusMikrofon,
  Slide08TipsSuara,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
