import { Fragment, useState, type CSSProperties, type DragEvent } from 'react';
import type { Page, SlideMeta } from '@open-slide/core';
import {
  CLEAN_DESIGN,
  CLEAN_TRANSITION,
  CPJ,
  CoverSlide,
  Highlight,
  InlineHighlight,
  StandardSlide,
} from '../../components/CleanSlideKit';

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const row: CSSProperties = { display: 'flex', alignItems: 'center' };
const centerCol: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
};

// ============================================================================
// Reusable Flat-Vector Illustrations (Bunny, Carrot, Rock, Puzzle Blocks)
// ============================================================================
type Dir = 'up' | 'down' | 'left' | 'right';

const DIR_META: Record<Dir, { label: string; color: string; rotate: number }> = {
  up: { label: 'Atas', color: CPJ.sky, rotate: 0 },
  down: { label: 'Bawah', color: CPJ.sunny, rotate: 180 },
  left: { label: 'Kiri', color: CPJ.coral, rotate: -90 },
  right: { label: 'Kanan', color: CPJ.teal, rotate: 90 },
};

const ArrowIconSvg = ({
  dir,
  size = 32,
  color = CPJ.white,
  stroke = CPJ.charcoal,
}: {
  dir: Dir;
  size?: number;
  color?: string;
  stroke?: string;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    style={{ transform: `rotate(${DIR_META[dir].rotate}deg)`, display: 'block', flexShrink: 0 }}
  >
    <path
      d="M32 10 L52 30 H40 V54 H24 V30 H12 Z"
      fill={color}
      stroke={stroke}
      strokeWidth={4}
      strokeLinejoin="round"
    />
  </svg>
);

const PlayTriangleSvg = ({ size = 20, color = CPJ.white }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <path d="M6 4 L20 12 L6 20 Z" fill={color} stroke={CPJ.charcoal} strokeWidth={2} strokeLinejoin="round" />
  </svg>
);

const ResetIconSvg = ({ size = 20, color = CPJ.charcoal }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <path d="M4 12 A8 8 0 1 1 6.5 17.8" stroke={color} strokeWidth={2.8} strokeLinecap="round" />
    <path d="M4 7 V12 H9" stroke={color} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CheckBadgeSvg = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <circle cx="14" cy="14" r="12" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M8.5 14.5 L12.2 18.2 L19.8 10.2" stroke={CPJ.white} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CrossBadgeSvg = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <circle cx="14" cy="14" r="12" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M9.5 9.5 L18.5 18.5 M18.5 9.5 L9.5 18.5" stroke={CPJ.white} strokeWidth={3} strokeLinecap="round" />
  </svg>
);

const BunnySvg = ({ size = 120, style }: { size?: number; style?: CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 120 120" fill="none" style={{ display: 'block', flexShrink: 0, ...style }}>
    <ellipse cx="44" cy="30" rx="11" ry="24" transform="rotate(-8 44 30)" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} />
    <ellipse cx="44" cy="30" rx="5.5" ry="15" transform="rotate(-8 44 30)" fill="#FBCFE8" />
    <ellipse cx="76" cy="30" rx="11" ry="24" transform="rotate(8 76 30)" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} />
    <ellipse cx="76" cy="30" rx="5.5" ry="15" transform="rotate(8 76 30)" fill="#FBCFE8" />
    <ellipse cx="60" cy="92" rx="24" ry="20" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} />
    <circle cx="60" cy="64" r="26" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} />
    <circle cx="49" cy="61" r="3.8" fill={CPJ.charcoal} />
    <circle cx="71" cy="61" r="3.8" fill={CPJ.charcoal} />
    <circle cx="41" cy="69" r="5" fill="#FBCFE8" />
    <circle cx="79" cy="69" r="5" fill="#FBCFE8" />
    <ellipse cx="60" cy="67" rx="4.5" ry="3" fill="#F472B6" />
    <path d="M54 73 Q60 79 66 73" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" />
  </svg>
);

const CarrotSvg = ({ size = 110, style }: { size?: number; style?: CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 110 110" fill="none" style={{ display: 'block', flexShrink: 0, ...style }}>
    <path d="M55 34 C44 12, 32 18, 44 36" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
    <path d="M55 34 C55 10, 66 10, 62 35" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
    <path d="M55 34 C68 14, 80 20, 64 38" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
    <path
      d="M36 42 C36 32, 74 32, 74 42 L61 94 C59 100, 51 100, 49 94 Z"
      fill={CPJ.orange}
      stroke={CPJ.charcoal}
      strokeWidth={3.8}
      strokeLinejoin="round"
    />
    <path d="M44 54 H58 M52 68 H65" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" opacity={0.45} />
  </svg>
);

const RockSvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <ellipse cx="40" cy="66" rx="28" ry="6.5" fill="#D6CEC2" />
    <path
      d="M14 60 L18 34 L34 20 L56 24 L67 44 L64 60 Z"
      fill="#94A3B8"
      stroke={CPJ.charcoal}
      strokeWidth={3.6}
      strokeLinejoin="round"
    />
    <path d="M20 56 L24 38 L36 27 L48 29 L40 44 L36 56 Z" fill="#CBD5E1" />
  </svg>
);

const StepArrowConnector = ({ color = CPJ.charcoal, size = 32 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" style={{ flexShrink: 0, display: 'block' }}>
    <path d="M6 18 H28 M20 10 L29 18 L20 26" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Puzzle arrow block: interactive <button> ONLY when onClick is provided;
 * otherwise clean static <div> with zero push-button shadows.
 */
const PuzzleArrowBlock = ({
  dir,
  size = 96,
  stepNum,
  showRightTab = false,
  active = false,
  onClick,
  draggable = false,
  onDragStart,
}: {
  dir: Dir;
  size?: number;
  stepNum?: number;
  showRightTab?: boolean;
  active?: boolean;
  onClick?: () => void;
  draggable?: boolean;
  onDragStart?: (e: DragEvent<HTMLButtonElement>) => void;
}) => {
  const m = DIR_META[dir];
  const arrowSize = Math.round(size * 0.56);

  const inner = (
    <>
      {showRightTab && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: -14,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 15,
            height: 26,
            borderRadius: '0 12px 12px 0',
            background: m.color,
            border: `3.5px solid ${CPJ.charcoal}`,
            borderLeft: 'none',
            zIndex: 2,
          }}
        />
      )}
      {stepNum !== undefined && (
        <span
          style={{
            position: 'absolute',
            left: -10,
            top: -12,
            width: 30,
            height: 30,
            borderRadius: '50%',
            background: CPJ.sunny,
            border: `2.5px solid ${CPJ.charcoal}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 17,
            fontWeight: 700,
            color: CPJ.charcoal,
            ...centerCol,
            zIndex: 3,
          }}
        >
          {stepNum}
        </span>
      )}
      <ArrowIconSvg dir={dir} size={arrowSize} />
    </>
  );

  const baseStyle: CSSProperties = {
    position: 'relative',
    width: size,
    height: size,
    borderRadius: Math.round(size * 0.22),
    background: m.color,
    border: `3.5px solid ${CPJ.charcoal}`,
    ...centerCol,
    boxSizing: 'border-box',
    padding: 0,
  };

  if (onClick) {
    return (
      <button
        type="button"
        draggable={draggable}
        onDragStart={onDragStart}
        className="cpj-card-btn"
        onClick={onClick}
        aria-label={`Blok arah ${m.label}`}
        style={{
          ...baseStyle,
          boxShadow: active ? `0 0 0 5px ${CPJ.sunnyBright}, ${CPJ.softShadow}` : CPJ.softShadow,
        }}
      >
        {inner}
      </button>
    );
  }

  return (
    <div
      style={{
        ...baseStyle,
        boxShadow: active ? `0 0 0 5px ${CPJ.sunnyBright}` : undefined,
      }}
    >
      {inner}
    </div>
  );
};

// ============================================================================
// SLIDE 01 — Cover
// ============================================================================
const Slide01Cover: Page = () => (
  <CoverSlide
    title={
      <>
        Jejak Langkah
        <br />
        <Highlight color={CPJ.sunnyBright}>Berurutan!</Highlight>
      </>
    }
    subtitle="Merangkai Blok Panah Bantu Kelinci Ambil Wortel"
    previews={[
      {
        label: 'Blok Puzzle',
        borderColor: CPJ.sky,
        visual: (
          <div style={{ ...row, gap: 10 }}>
            <PuzzleArrowBlock dir="right" size={54} showRightTab />
            <PuzzleArrowBlock dir="up" size={54} />
          </div>
        ),
      },
      {
        label: 'Urutan 1-2-3',
        borderColor: CPJ.lavender,
        visual: (
          <div style={{ ...row, gap: 8 }}>
            {[
              { n: 1, bg: CPJ.skyLight },
              { n: 2, bg: CPJ.sunnyLight },
              { n: 3, bg: CPJ.tealLight },
            ].map((item) => (
              <span
                key={item.n}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 99,
                  background: item.bg,
                  border: `2.5px solid ${CPJ.charcoal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 19,
                  fontWeight: 700,
                  ...centerCol,
                }}
              >
                {item.n}
              </span>
            ))}
          </div>
        ),
      },
      {
        label: 'Kelinci & Wortel',
        borderColor: CPJ.teal,
        visual: (
          <div style={{ ...row, gap: 6 }}>
            <BunnySvg size={54} />
            <StepArrowConnector color={CPJ.teal} size={22} />
            <CarrotSvg size={52} />
          </div>
        ),
      },
    ]}
    heroVisual={
      <div style={{ width: '100%', height: '100%', ...centerCol, gap: 30 }}>
        {/* Meadow Path Card */}
        <div
          style={{
            width: '100%',
            background: 'linear-gradient(155deg, #ECFDF5 0%, #FEF9C3 100%)',
            borderRadius: 28,
            border: `3.5px solid ${CPJ.charcoal}`,
            padding: '28px 24px',
            boxShadow: CPJ.softShadow,
            ...centerCol,
            gap: 24,
          }}
        >
          <div style={{ ...row, justifyContent: 'center', gap: 18 }}>
            <BunnySvg size={130} style={{ animation: 'cpj-hop 2.4s ease-in-out infinite' }} />
            <StepArrowConnector color={CPJ.teal} size={38} />
            <StepArrowConnector color={CPJ.sky} size={38} />
            <CarrotSvg size={126} />
          </div>

          <div
            style={{
              background: CPJ.white,
              borderRadius: 22,
              border: `2.5px solid ${CPJ.charcoal}`,
              padding: '22px 26px',
              ...row,
              gap: 16,
            }}
          >
            <PuzzleArrowBlock dir="right" size={92} stepNum={1} showRightTab />
            <PuzzleArrowBlock dir="right" size={92} stepNum={2} showRightTab />
            <PuzzleArrowBlock dir="up" size={92} stepNum={3} />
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
          alignItems: 'stretch',
        }}
      >
        <div
          style={{
            borderRadius: 28,
            background: '#EFF6FF',
            border: `3px solid ${CPJ.skyLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>
            1. Rangkai Blok Panah
          </span>
          <div
            style={{
              width: '100%',
              background: CPJ.white,
              borderRadius: 24,
              border: `2.5px solid ${CPJ.sky}`,
              padding: '60px 20px',
              ...row,
              justifyContent: 'center',
              gap: 14,
            }}
          >
            <PuzzleArrowBlock dir="right" size={94} stepNum={1} showRightTab />
            <PuzzleArrowBlock dir="right" size={94} stepNum={2} showRightTab />
            <PuzzleArrowBlock dir="up" size={94} stepNum={3} />
          </div>
          <span style={{ fontSize: 23, fontWeight: 700, color: CPJ.muted }}>
            Urutan langkah disebut sekuens
          </span>
        </div>

        <div
          style={{
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3px solid ${CPJ.tealLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>
            2. Bantu Kelinci
          </span>
          <div
            style={{
              width: '100%',
              background: CPJ.white,
              borderRadius: 24,
              border: `2.5px solid ${CPJ.teal}`,
              padding: '44px 20px',
              ...row,
              justifyContent: 'center',
              gap: 16,
            }}
          >
            <BunnySvg size={135} />
            <StepArrowConnector color={CPJ.teal} size={40} />
            <CarrotSvg size={125} />
          </div>
          <span style={{ fontSize: 23, fontWeight: 700, color: CPJ.muted }}>
            Ambil wortel segar di peta
          </span>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Rangkai blok <InlineHighlight color={CPJ.skyLight}>berurutan</InlineHighlight>
      </>,
      <>
        Kenal arti <InlineHighlight color={CPJ.tealLight}>sekuens</InlineHighlight>
      </>,
      <>
        Bantu kelinci ambil <InlineHighlight>wortel</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Rahasia Coder: Apa Itu Urutan (Sekuens)?
// ============================================================================
const Slide03Sekuens: Page = () => {
  const [activeStep, setActiveStep] = useState<1 | 2 | 3>(1);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Rangkai <Highlight color={CPJ.sunnyBright}>Jejak Berurutan!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: 'linear-gradient(180deg, #EFF6FF 0%, #ECFDF5 100%)',
            padding: '34px 28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {/* 1 -> 2 -> 3 Step Circles */}
          <div style={{ ...row, gap: 20 }}>
            {[1, 2, 3].map((num, idx) => (
              <Fragment key={num}>
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: '50%',
                    background: activeStep === num ? CPJ.teal : CPJ.white,
                    color: activeStep === num ? CPJ.white : CPJ.charcoal,
                    border: `3.5px solid ${CPJ.charcoal}`,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 34,
                    fontWeight: 700,
                    ...centerCol,
                  }}
                >
                  {num}
                </div>
                {idx < 2 && <StepArrowConnector size={32} />}
              </Fragment>
            ))}
          </div>

          {/* Interactive Connected Blocks 1 -> 2 -> 3 */}
          <div style={{ ...row, gap: 24 }}>
            {(
              [
                { n: 1 as const, dir: 'right' as const },
                { n: 2 as const, dir: 'right' as const },
                { n: 3 as const, dir: 'up' as const },
              ]
            ).map((b) => {
              const isLit = activeStep === b.n;
              return (
                <div
                  key={b.n}
                  style={{
                    padding: 16,
                    borderRadius: 28,
                    background: isLit ? CPJ.sunnyBright : 'transparent',
                    border: isLit ? `3px solid ${CPJ.charcoal}` : '3px solid transparent',
                    transition: 'all 180ms ease',
                  }}
                >
                  <PuzzleArrowBlock
                    dir={b.dir}
                    size={134}
                    stepNum={b.n}
                    showRightTab={b.n < 3}
                    active={isLit}
                    onClick={() => setActiveStep(b.n)}
                  />
                </div>
              );
            })}
          </div>

          {/* Bottom Controls */}
          <div style={{ ...row, gap: 22 }}>
            <div
              style={{
                padding: '14px 28px',
                borderRadius: 18,
                background: CPJ.white,
                border: `3px solid ${CPJ.teal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              Baca Urutan: Blok #{activeStep}
            </div>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setActiveStep((s) => (s === 3 ? 1 : ((s + 1) as 1 | 2 | 3)))}
              style={{
                padding: '14px 30px',
                borderRadius: 18,
                background: CPJ.teal,
                color: CPJ.white,
                border: `3px solid ${CPJ.charcoal}`,
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 25,
                fontWeight: 700,
                ...row,
                gap: 10,
              }}
            >
              <PlayTriangleSvg size={20} />
              <span>Langkah Berikutnya</span>
            </button>
          </div>
        </div>
      }
      descTitle={
        <>
          Sekuens: <Highlight color={CPJ.sunnyBright}>Blok #{activeStep}</Highlight>
        </>
      }
      bullets={[
        <>
          Blok disambung <InlineHighlight color={CPJ.skyLight}>satu per satu</InlineHighlight>
        </>,
        <>
          Dibaca dari <InlineHighlight color={CPJ.tealLight}>awal ke akhir</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 04 — Jurus Merangkai Blok Panah (Snap Demo)
// ============================================================================
const CHAIN_STEPS: { num: number; color: string; bg: string; title: string; sub: string }[] = [
  { num: 1, color: CPJ.sky, bg: '#EFF6FF', title: 'Geser Blok', sub: 'Pilih panah' },
  { num: 2, color: CPJ.sunny, bg: '#FEF9C3', title: 'Tempel Blok', sub: 'Sambung rapat' },
  { num: 3, color: CPJ.teal, bg: '#ECFDF5', title: 'Jalan!', sub: 'Tekan jalan' },
];

const Slide04JurusMerangkai: Page = () => {
  const [snapped, setSnapped] = useState(true);

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Sambung Seperti <Highlight color={CPJ.tealLight}>Puzzle!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          {/* Top 3 Step Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 18 }}>
            {CHAIN_STEPS.map((st) => (
              <div
                key={st.num}
                style={{
                  borderRadius: 22,
                  background: st.bg,
                  border: `3px solid ${CPJ.charcoal}`,
                  padding: '18px 20px',
                  ...row,
                  gap: 14,
                }}
              >
                <div
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: 16,
                    background: st.color,
                    border: `3px solid ${CPJ.charcoal}`,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 28,
                    fontWeight: 700,
                    color: st.num === 2 ? CPJ.charcoal : CPJ.white,
                    ...centerCol,
                    flexShrink: 0,
                  }}
                >
                  {st.num}
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
                    {st.title}
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: CPJ.muted }}>{st.sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Magnetic Snap Demo */}
          <div
            style={{
              flex: 1,
              borderRadius: 26,
              background: '#FFFDF7',
              border: `3px dashed #94A3B8`,
              padding: '30px 36px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{ ...row, gap: snapped ? 14 : 90, transition: 'gap 280ms ease', marginTop: 28 }}>
              <PuzzleArrowBlock dir="right" size={142} stepNum={1} showRightTab />
              <div style={{ position: 'relative' }}>
                <PuzzleArrowBlock dir="up" size={142} stepNum={2} />
                {snapped && (
                  <div
                    style={{
                      position: 'absolute',
                      top: -26,
                      left: -26,
                      padding: '5px 16px',
                      borderRadius: 14,
                      background: CPJ.sunny,
                      border: `2.5px solid ${CPJ.charcoal}`,
                      fontFamily: 'var(--osd-font-display)',
                      fontSize: 22,
                      fontWeight: 700,
                      transform: 'rotate(-6deg)',
                    }}
                  >
                    KLIK!
                  </div>
                )}
              </div>
            </div>

            <div style={{ ...row, gap: 22 }}>
              <button
                type="button"
                className="cpj-card-btn"
                onClick={() => setSnapped((s) => !s)}
                style={{
                  padding: '16px 34px',
                  borderRadius: 20,
                  background: snapped ? CPJ.white : CPJ.sky,
                  color: snapped ? CPJ.charcoal : CPJ.white,
                  border: `3px solid ${CPJ.charcoal}`,
                  boxShadow: CPJ.softShadow,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 26,
                  fontWeight: 700,
                }}
              >
                {snapped ? 'Lepas Blok' : 'Tempelkan Blok!'}
              </button>

              <div
                style={{
                  padding: '14px 26px',
                  borderRadius: 20,
                  background: snapped ? '#ECFDF5' : '#FEF2F2',
                  border: `3px solid ${snapped ? CPJ.teal : CPJ.coral}`,
                  ...row,
                  gap: 10,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 25,
                  fontWeight: 700,
                  color: snapped ? '#047857' : '#B91C1C',
                }}
              >
                {snapped ? <CheckBadgeSvg size={26} /> : <CrossBadgeSvg size={26} />}
                <span>{snapped ? 'Tersambung Rapat!' : 'Masih Terpisah!'}</span>
              </div>
            </div>
          </div>
        </div>
      }
      descTitle="Cara Merangkai:"
      bullets={[
        <>
          Tempel blok sampai <InlineHighlight color={CPJ.tealLight}>rapat</InlineHighlight>
        </>,
        <>
          Jangan ada <InlineHighlight color="#FECACA">celah terpisah</InlineHighlight>
        </>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 05 — Latihan Jejak #1: Jalan Lurus Ambil Wortel
// ============================================================================
const Slide05JalanLurus: Page = () => {
  const [step, setStep] = useState<0 | 1 | 2>(2);

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Bantu Kelinci <Highlight color={CPJ.lavenderLight}>Jalan Lurus!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: 'linear-gradient(180deg, #ECFDF5 0%, #FFFBEB 100%)',
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {/* Snapped Static Arrow Blocks */}
          <div style={{ ...row, gap: 18 }}>
            <PuzzleArrowBlock dir="right" size={102} stepNum={1} showRightTab />
            <PuzzleArrowBlock dir="right" size={102} stepNum={2} />
          </div>

          {/* 3-Box Horizontal Map */}
          <div style={{ ...row, justifyContent: 'center', gap: 20 }}>
            {[0, 1, 2].map((idx) => {
              const isBunnyHere = step === idx;
              const isCarrotHere = idx === 2;
              return (
                <Fragment key={idx}>
                  <div
                    style={{
                      width: 246,
                      height: 200,
                      borderRadius: 24,
                      background: isCarrotHere ? '#FEF9C3' : step > idx ? '#ECFDF5' : CPJ.white,
                      border: `3.5px solid ${isBunnyHere ? CPJ.teal : CPJ.charcoal}`,
                      boxShadow: isBunnyHere ? `0 0 0 6px ${CPJ.sunnyBright}` : undefined,
                      ...centerCol,
                    }}
                  >
                    {isBunnyHere && isCarrotHere ? (
                      <div style={{ ...row, gap: 6 }}>
                        <BunnySvg size={100} />
                        <CarrotSvg size={92} />
                      </div>
                    ) : isBunnyHere ? (
                      <BunnySvg size={126} />
                    ) : isCarrotHere ? (
                      <CarrotSvg size={116} />
                    ) : (
                      <ArrowIconSvg dir="right" size={48} color={CPJ.teal} />
                    )}
                  </div>
                  {idx < 2 && <StepArrowConnector color={CPJ.teal} size={34} />}
                </Fragment>
              );
            })}
          </div>

          {/* Interactive Step Replay */}
          <div style={{ ...row, gap: 16 }}>
            {(
              [
                { s: 0 as const, label: 'Start' },
                { s: 1 as const, label: '1. Kanan' },
                { s: 2 as const, label: '2. Dapat Wortel!' },
              ] as const
            ).map((btn) => {
              const active = step === btn.s;
              return (
                <button
                  key={btn.s}
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setStep(btn.s)}
                  style={{
                    padding: '14px 28px',
                    borderRadius: 18,
                    background: active ? CPJ.teal : CPJ.white,
                    color: active ? CPJ.white : CPJ.charcoal,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: active ? `0 0 0 4px ${CPJ.tealLight}` : CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 24,
                    fontWeight: 700,
                  }}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>
      }
      descTitle="Hitung Langkahnya:"
      bullets={[
        <>
          Butuh <InlineHighlight color={CPJ.tealLight}>2 langkah kanan</InlineHighlight>
        </>,
        <>
          Sambung <InlineHighlight>2 blok kanan</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Mana Rangkaian yang Benar?
// ============================================================================
const Slide06TebakRangkaian: Page = () => {
  const [choice, setChoice] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Rangkaian Mana yang <Highlight color={CPJ.pinkLight}>Sampai?</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 22,
          }}
        >
          {/* Top 3-Box Scenario Bar */}
          <div
            style={{
              background: '#FFFDF7',
              borderRadius: 24,
              border: `3px solid ${CPJ.charcoal}`,
              padding: '20px 24px',
              ...row,
              justifyContent: 'center',
              gap: 18,
            }}
          >
            <div
              style={{
                width: 230,
                height: 102,
                borderRadius: 18,
                background: choice === 'B' ? '#F8FAFC' : '#ECFDF5',
                border: `2.5px solid ${CPJ.charcoal}`,
                ...row,
                justifyContent: 'center',
                gap: 10,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              {choice !== 'B' && <BunnySvg size={56} />}
              <span>{choice === 'B' ? 'Start' : 'Kelinci'}</span>
            </div>

            <StepArrowConnector color={CPJ.teal} size={32} />

            <div
              style={{
                width: 230,
                height: 102,
                borderRadius: 18,
                background: choice === 'A' ? '#FEF2F2' : choice === 'B' ? '#ECFDF5' : '#F8FAFC',
                border: `2.5px solid ${CPJ.charcoal}`,
                ...row,
                justifyContent: 'center',
                gap: 10,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              {choice === 'B' && <ArrowIconSvg dir="right" size={40} color={CPJ.teal} />}
              {choice === 'A' && (
                <>
                  <BunnySvg size={52} />
                  <span>Berhenti!</span>
                </>
              )}
              {choice === null && <span>Kotak Kosong</span>}
            </div>

            <StepArrowConnector color={CPJ.teal} size={32} />

            <div
              style={{
                width: 230,
                height: 102,
                borderRadius: 18,
                background: '#FEF9C3',
                border: `2.5px solid ${CPJ.charcoal}`,
                ...row,
                justifyContent: 'center',
                gap: 10,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              {choice === 'B' ? (
                <>
                  <BunnySvg size={52} />
                  <CarrotSvg size={50} />
                </>
              ) : (
                <>
                  <CarrotSvg size={54} />
                  <span>Wortel</span>
                </>
              )}
            </div>
          </div>

          {/* Two Interactive Choice Cards */}
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('A')}
              style={{
                borderRadius: 28,
                background: choice === 'A' ? '#FEF2F2' : CPJ.white,
                border: `4px solid ${choice === 'A' ? CPJ.coral : CPJ.charcoal}`,
                boxShadow: choice === 'A' ? `0 0 0 5px ${CPJ.coralLight}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '24px 28px',
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 20, fontWeight: 800, color: '#B91C1C', letterSpacing: '0.05em' }}>
                PILIHAN A
              </span>
              <PuzzleArrowBlock dir="right" size={112} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 36, fontWeight: 700, color: CPJ.charcoal }}>
                1 Langkah
              </span>
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('B')}
              style={{
                borderRadius: 28,
                background: choice === 'B' ? '#ECFDF5' : CPJ.white,
                border: `4px solid ${choice === 'B' ? CPJ.teal : CPJ.charcoal}`,
                boxShadow: choice === 'B' ? `0 0 0 5px ${CPJ.tealLight}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '24px 28px',
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 20, fontWeight: 800, color: '#047857', letterSpacing: '0.05em' }}>
                PILIHAN B
              </span>
              <div style={{ ...row, gap: 14 }}>
                <PuzzleArrowBlock dir="right" size={102} showRightTab />
                <PuzzleArrowBlock dir="right" size={102} />
              </div>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 36, fontWeight: 700, color: CPJ.charcoal }}>
                2 Langkah
              </span>
            </button>
          </div>

          {/* Feedback Strip */}
          <div
            style={{
              padding: '16px 24px',
              borderRadius: 20,
              background: choice === 'B' ? '#ECFDF5' : choice === 'A' ? '#FEF2F2' : '#FEF9C3',
              border: `3px solid ${choice === 'B' ? CPJ.teal : choice === 'A' ? CPJ.coral : CPJ.charcoal}`,
              ...row,
              justifyContent: 'center',
              gap: 12,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 28,
              fontWeight: 700,
              color: choice === 'B' ? '#047857' : choice === 'A' ? '#B91C1C' : CPJ.charcoal,
            }}
          >
            {choice === 'B' && (
              <>
                <CheckBadgeSvg size={28} />
                <span>Benar! Kelinci butuh 2 Langkah!</span>
              </>
            )}
            {choice === 'A' && <span>Hampir! Kelinci berhenti di kotak kosong!</span>}
            {choice === null && <span>Pilih Pilihan A atau Pilihan B!</span>}
          </div>
        </div>
      }
      descTitle={choice === 'B' ? 'Benar Sekali!' : choice === 'A' ? 'Kurang 1 Langkah!' : 'Ayo Tebak!'}
      bullets={[
        <>
          Hitung jarak ke <InlineHighlight>wortel</InlineHighlight>
        </>,
        <>
          Pilih <InlineHighlight color={CPJ.skyLight}>A</InlineHighlight> atau <InlineHighlight color={CPJ.tealLight}>B</InlineHighlight>
        </>,
      ]}
      mascot={choice === 'B' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Latihan Jejak #2: Jalan Belok Ambil Wortel! (3x3 Grid)
// ============================================================================
const Slide07JalanBelok: Page = () => {
  const [step, setStep] = useState<0 | 1 | 2>(2);
  const bunnyIdx = step === 0 ? 6 : step === 1 ? 7 : 4;

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Wah, Wortelnya <Highlight color={CPJ.tealLight}>Belok!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: 'linear-gradient(180deg, #ECFDF5 0%, #FFFBEB 100%)',
            padding: 26,
            display: 'grid',
            gridTemplateColumns: '1fr 310px',
            gap: 28,
            alignItems: 'center',
          }}
        >
          {/* Left: 3x3 Turning Path Grid + Replay Buttons */}
          <div style={{ ...centerCol, gap: 22 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 168px)', gap: 14 }}>
              {Array.from({ length: 9 }).map((_, idx) => {
                const isBunny = idx === bunnyIdx;
                const isCarrot = idx === 4;
                const isPath = idx === 6 || idx === 7;
                return (
                  <div
                    key={idx}
                    style={{
                      width: 168,
                      height: 152,
                      borderRadius: 20,
                      background: isCarrot ? '#FEF9C3' : isPath ? '#ECFDF5' : CPJ.white,
                      border: `3px solid ${isBunny ? CPJ.teal : CPJ.charcoal}`,
                      boxShadow: isBunny ? `0 0 0 5px ${CPJ.sunnyBright}` : undefined,
                      ...centerCol,
                    }}
                  >
                    {isBunny && isCarrot ? (
                      <div style={{ ...row, gap: 4 }}>
                        <BunnySvg size={70} />
                        <CarrotSvg size={64} />
                      </div>
                    ) : isBunny ? (
                      <BunnySvg size={94} />
                    ) : isCarrot ? (
                      <CarrotSvg size={88} />
                    ) : idx === 6 ? (
                      <ArrowIconSvg dir="right" size={40} color={CPJ.teal} />
                    ) : idx === 7 ? (
                      <ArrowIconSvg dir="up" size={40} color={CPJ.sky} />
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div style={{ ...row, gap: 14 }}>
              {(
                [
                  { s: 0 as const, label: 'Start' },
                  { s: 1 as const, label: '1. Kanan' },
                  { s: 2 as const, label: '2. Atas' },
                ] as const
              ).map((btn) => {
                const active = step === btn.s;
                return (
                  <button
                    key={btn.s}
                    type="button"
                    className="cpj-card-btn"
                    onClick={() => setStep(btn.s)}
                    style={{
                      padding: '12px 24px',
                      borderRadius: 16,
                      background: active ? CPJ.teal : CPJ.white,
                      color: active ? CPJ.white : CPJ.charcoal,
                      border: `3px solid ${CPJ.charcoal}`,
                      boxShadow: active ? `0 0 0 4px ${CPJ.tealLight}` : CPJ.softShadow,
                      fontFamily: 'var(--osd-font-display)',
                      fontSize: 22,
                      fontWeight: 700,
                    }}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Snapped Block Sequence */}
          <div
            style={{
              height: '100%',
              background: CPJ.white,
              borderRadius: 24,
              border: `3px solid ${CPJ.tealLight}`,
              padding: 24,
              ...centerCol,
              gap: 24,
            }}
          >
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, textAlign: 'center' }}>
              Rangkaian Blok:
            </span>
            <div style={{ ...row, gap: 18 }}>
              <PuzzleArrowBlock dir="right" size={102} stepNum={1} showRightTab active={step === 1} />
              <PuzzleArrowBlock dir="up" size={102} stepNum={2} active={step === 2} />
            </div>
            <div
              style={{
                padding: '12px 18px',
                borderRadius: 16,
                background: '#EFF6FF',
                border: `2.5px solid ${CPJ.sky}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
                textAlign: 'center',
              }}
            >
              1 Kanan + 1 Atas = Sampai!
            </div>
          </div>
        </div>
      }
      descTitle="Urutan Jalan Belok:"
      bullets={[
        <>
          1. Jalan <InlineHighlight color={CPJ.tealLight}>1 kotak kanan</InlineHighlight>
        </>,
        <>
          2. Belok <InlineHighlight color={CPJ.skyLight}>1 kotak atas</InlineHighlight>
        </>,
        <>
          Dapat <InlineHighlight>wortel segar</InlineHighlight>!
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Jagoan Merangkai Jejak (Boleh vs Jangan)
// ============================================================================
const Slide08TipsMerangkai: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia Biar Kelinci <Highlight>Sampai!</Highlight>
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
        {/* BOLEH */}
        <div
          style={{
            borderRadius: 28,
            background: '#ECFDF5',
            border: `4px solid ${CPJ.tealLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 12 }}>
            <CheckBadgeSvg size={34} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: '#047857' }}>
              BOLEH
            </span>
          </div>

          <div
            style={{
              width: '100%',
              background: CPJ.white,
              borderRadius: 24,
              border: `2.5px solid ${CPJ.teal}`,
              padding: '64px 20px',
              ...row,
              justifyContent: 'center',
              gap: 14,
            }}
          >
            <PuzzleArrowBlock dir="right" size={102} stepNum={1} showRightTab />
            <PuzzleArrowBlock dir="up" size={102} stepNum={2} />
          </div>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#047857' }}>
            Menempel Rapat!
          </span>
        </div>

        {/* JANGAN */}
        <div
          style={{
            borderRadius: 28,
            background: '#FEF2F2',
            border: `4px solid ${CPJ.coralLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 12 }}>
            <CrossBadgeSvg size={34} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: '#B91C1C' }}>
              JANGAN
            </span>
          </div>

          <div
            style={{
              width: '100%',
              background: CPJ.white,
              borderRadius: 24,
              border: `2.5px solid ${CPJ.coral}`,
              padding: '64px 20px',
              ...row,
              justifyContent: 'center',
              gap: 72,
            }}
          >
            <PuzzleArrowBlock dir="right" size={102} showRightTab />
            <PuzzleArrowBlock dir="left" size={102} />
          </div>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#B91C1C' }}>
            Blok Terpisah!
          </span>
        </div>
      </div>
    }
    descTitle="Ingat Aturannya:"
    bullets={[
      <>
        <InlineHighlight color={CPJ.tealLight}>Tempel rapat</InlineHighlight> semua blok
      </>,
      <>
        Hitung kotak <InlineHighlight color={CPJ.skyLight}>satu per satu</InlineHighlight>
      </>,
      <>
        Jangan <InlineHighlight color="#FECACA">terputus</InlineHighlight> atau salah arah
      </>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Bantu Kelinci Ambil Wortel! (Obstacle Maze Game)
// ============================================================================
const Slide09MisiKelinci: Page = () => {
  const [commands, setCommands] = useState<(Dir | null)[]>([null, null, null, null]);
  const [bunnyPos, setBunnyPos] = useState<{ r: number; c: number }>({ r: 2, c: 0 });
  const [status, setStatus] = useState<'idle' | 'won' | 'rock' | 'oops'>('idle');

  const addCommand = (dir: Dir) => {
    const emptyIdx = commands.findIndex((c) => c === null);
    if (emptyIdx === -1) return;
    const next = [...commands];
    next[emptyIdx] = dir;
    setCommands(next);
    setStatus('idle');
    setBunnyPos({ r: 2, c: 0 });
  };

  const handleDropSlot = (e: DragEvent<HTMLButtonElement>, slotIdx: number) => {
    e.preventDefault();
    const dir = e.dataTransfer.getData('text/plain') as Dir;
    if (!DIR_META[dir]) return;
    const next = [...commands];
    next[slotIdx] = dir;
    setCommands(next);
    setStatus('idle');
    setBunnyPos({ r: 2, c: 0 });
  };

  const clearSlot = (slotIdx: number) => {
    const next = [...commands];
    next[slotIdx] = null;
    setCommands(next);
    setStatus('idle');
    setBunnyPos({ r: 2, c: 0 });
  };

  const runSequence = () => {
    let r = 2;
    let c = 0;
    for (const cmd of commands) {
      if (!cmd) continue;
      if (cmd === 'up') r = Math.max(0, r - 1);
      if (cmd === 'down') r = Math.min(2, r + 1);
      if (cmd === 'left') c = Math.max(0, c - 1);
      if (cmd === 'right') c = Math.min(2, c + 1);
      if (r === 1 && c === 1) {
        setBunnyPos({ r, c });
        setStatus('rock');
        return;
      }
    }
    setBunnyPos({ r, c });
    if (r === 0 && c === 2) {
      setStatus('won');
    } else {
      setStatus('oops');
    }
  };

  const resetGame = () => {
    setCommands([null, null, null, null]);
    setBunnyPos({ r: 2, c: 0 });
    setStatus('idle');
  };

  const bunnyIdx = bunnyPos.r * 3 + bunnyPos.c;

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight>Kelinci &amp; Wortel!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: 'linear-gradient(180deg, #ECFDF5 0%, #FFFBEB 100%)',
            padding: 26,
            display: 'grid',
            gridTemplateColumns: '420px 1fr',
            gap: 28,
            alignItems: 'center',
          }}
        >
          {/* Left: 3x3 Meadow Grid with Rock Obstacle */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 128px)', gap: 12, justifyContent: 'center' }}>
            {Array.from({ length: 9 }).map((_, idx) => {
              const isBunny = idx === bunnyIdx;
              const isCarrot = idx === 2;
              const isRock = idx === 4;
              return (
                <div
                  key={idx}
                  style={{
                    width: 128,
                    height: 128,
                    borderRadius: 20,
                    background: isCarrot ? '#FEF9C3' : isRock ? '#E2E8F0' : CPJ.white,
                    border: `3px solid ${isBunny ? CPJ.teal : CPJ.charcoal}`,
                    boxShadow: isBunny ? `0 0 0 4px ${CPJ.sunnyBright}` : undefined,
                    ...centerCol,
                  }}
                >
                  {isBunny && isCarrot ? (
                    <div style={{ ...row, gap: 2 }}>
                      <BunnySvg size={56} />
                      <CarrotSvg size={54} />
                    </div>
                  ) : isBunny ? (
                    <BunnySvg size={78} />
                  ) : isCarrot ? (
                    <CarrotSvg size={76} />
                  ) : isRock ? (
                    <RockSvg size={60} />
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Right: Command Sequence Builder */}
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '16px 0' }}>
            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, marginBottom: 14 }}>
                1. Pilih Blok Panah (Hindari Batu):
              </div>
              <div style={{ ...row, gap: 14 }}>
                {(['up', 'down', 'left', 'right'] as Dir[]).map((d) => (
                  <PuzzleArrowBlock
                    key={d}
                    dir={d}
                    size={84}
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', d)}
                    onClick={() => addCommand(d)}
                  />
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, color: CPJ.muted, marginBottom: 14 }}>
                2. Rangkaian Sekuens 1–4 (Klik untuk Hapus):
              </div>
              <div style={{ ...row, gap: 12 }}>
                {commands.map((cmd, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="cpj-card-btn"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => handleDropSlot(e, idx)}
                    onClick={() => clearSlot(idx)}
                    style={{
                      width: 102,
                      height: 92,
                      borderRadius: 20,
                      background: cmd ? DIR_META[cmd].color : CPJ.white,
                      border: cmd ? `3.5px solid ${CPJ.charcoal}` : `3.5px dashed #94A3B8`,
                      boxShadow: cmd ? CPJ.softShadow : 'none',
                      ...centerCol,
                      fontFamily: 'var(--osd-font-display)',
                      fontSize: 28,
                      fontWeight: 700,
                      color: CPJ.muted,
                    }}
                  >
                    {cmd ? <ArrowIconSvg dir={cmd} size={42} /> : idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div
                style={{
                  padding: '14px 20px',
                  borderRadius: 18,
                  background: status === 'won' ? '#ECFDF5' : status === 'rock' || status === 'oops' ? '#FEF2F2' : '#FEF9C3',
                  border: `2.5px solid ${status === 'won' ? CPJ.teal : status === 'rock' || status === 'oops' ? CPJ.coral : CPJ.charcoal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                  ...row,
                  gap: 10,
                }}
              >
                {status === 'won' && (
                  <>
                    <CheckBadgeSvg size={24} />
                    <span>Hore! Wortel Emas Termakan!</span>
                  </>
                )}
                {status === 'rock' && (
                  <>
                    <CrossBadgeSvg size={24} />
                    <span>Ups, nabrak batu! Lewat pinggir ya!</span>
                  </>
                )}
                {status === 'oops' && <span>Belum sampai! Coba: 2x Kanan, 2x Atas!</span>}
                {status === 'idle' && <span>Petunjuk: 2x Kanan, 2x Atas!</span>}
              </div>

              <div style={{ ...row, gap: 14 }}>
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={runSequence}
                  style={{
                    flex: 1,
                    padding: '15px 26px',
                    borderRadius: 18,
                    background: CPJ.teal,
                    color: CPJ.white,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 26,
                    fontWeight: 700,
                    ...row,
                    justifyContent: 'center',
                    gap: 10,
                  }}
                >
                  <PlayTriangleSvg size={22} />
                  <span>Jalan!</span>
                </button>
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={resetGame}
                  style={{
                    padding: '15px 24px',
                    borderRadius: 18,
                    background: CPJ.white,
                    color: CPJ.charcoal,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 23,
                    fontWeight: 700,
                    ...row,
                    gap: 8,
                  }}
                >
                  <ResetIconSvg size={22} />
                  <span>Ulang</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      }
      descTitle="3 Langkah Main:"
      bullets={[
        <>
          1. Hindari <InlineHighlight color="#FECACA">batu</InlineHighlight> di tengah
        </>,
        <>
          2. Rangkai <InlineHighlight color={CPJ.skyLight}>4 blok panah</InlineHighlight>
        </>,
        <>
          3. Klik tombol <InlineHighlight color={CPJ.tealLight}>Jalan!</InlineHighlight>
        </>,
      ]}
      mascot={status === 'won' ? 'jump' : 'thumbs-up'}
    />
  );
};

// ============================================================================
// SLIDE 10 — Penutup (Lencana Jagoan Urutan)
// ============================================================================
const Slide10Lencana: Page = () => (
  <StandardSlide
    theme="celebrate"
    title={
      <>
        Keren! Kamu <Highlight color={CPJ.sunnyBright}>Master Urutan!</Highlight>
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
        <div style={{ ...centerCol, gap: 24 }}>
          <svg
            width={280}
            height={275}
            viewBox="0 0 260 250"
            fill="none"
            style={{ animation: 'cpj-hop 3s ease-in-out infinite' }}
          >
            <path d="M90 156 L66 238 L104 218 L122 240 L122 156 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
            <path d="M170 156 L194 238 L156 218 L138 240 L138 156 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
            <circle cx="130" cy="98" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
            <circle cx="130" cy="98" r="64" fill="#FEF3C7" stroke={CPJ.charcoal} strokeWidth={3.5} />
            <rect x="78" y="72" width="54" height="54" rx="14" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.5} />
            <path d="M92 99 H118 M108 89 L120 99 L108 109" stroke={CPJ.white} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M162 72 C154 58, 170 58, 162 72" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
            <path d="M148 76 C148 70, 176 70, 176 76 L166 124 C164 128, 160 128, 158 124 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
          </svg>

          <div
            style={{
              padding: '14px 28px',
              borderRadius: 20,
              background: '#FEF9C3',
              border: `3px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            Lencana Jagoan Urutan
          </div>
        </div>

        <div
          style={{
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3px solid ${CPJ.tealLight}`,
            padding: 32,
            ...centerCol,
            gap: 28,
          }}
        >
          <div style={{ ...row, gap: 14 }}>
            <BunnySvg size={115} style={{ animation: 'cpj-hop 2.2s ease-in-out infinite' }} />
            <StepArrowConnector color={CPJ.teal} size={34} />
            <CarrotSvg size={108} />
          </div>

          <div
            style={{
              background: CPJ.white,
              borderRadius: 22,
              border: `2.5px solid ${CPJ.teal}`,
              padding: '22px 26px',
              ...row,
              gap: 16,
            }}
          >
            <PuzzleArrowBlock dir="right" size={78} stepNum={1} showRightTab />
            <PuzzleArrowBlock dir="right" size={78} stepNum={2} showRightTab />
            <PuzzleArrowBlock dir="up" size={78} stepNum={3} />
          </div>
        </div>
      </div>
    }
    descTitle="Kamu Hebat!"
    bullets={[
      <>
        Rangkai blok <InlineHighlight color={CPJ.tealLight}>berurutan</InlineHighlight>
      </>,
      <>
        Baca dari <InlineHighlight color={CPJ.skyLight}>awal ke akhir</InlineHighlight>
      </>,
      <>Siap misi berikutnya!</>,
    ]}
    mascot="jump"
  />
);

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Halo Code Explorer cilik! Di Pertemuan 6 hari ini, Biko punya teman baru: Kelinci putih lucu!
Kita akan belajar merangkai Jejak Langkah Berurutan (Sekuens) dengan blok panah agar kelinci bisa mengambil wortel segar.`,

  `Ada dua misi kita hari ini:
1. Merangkai Blok Panah Berurutan atau Sekuens.
2. Membantu Kelinci mengambil Wortel segar di peta kotak!`,

  `Apa itu Sekuens (Urutan)?
Blok panah disambung satu per satu seperti puzzle. Komputer selalu membaca perintah dari awal (blok 1) sampai akhir (blok 3)!`,

  `Bagaimana jurus merangkai blok panah?
1. Geser blok panah pertama. 2. Tempel blok berikutnya sampai bunyi "Klik!". 3. Lepas atau tempelkan untuk melihat bedanya!`,

  `Latihan Jejak #1: Kelinci mau jalan lurus mengambil wortel.
Hitungan kotaknya: Kelinci butuh 2 langkah ke kanan, jadi kita rangkai blok Kanan + Kanan!`,

  `Permainan Cepat! Ayo tebak rangkaian blok mana yang membuat kelinci sampai ke wortel:
Pilihan A (1 Langkah) atau Pilihan B (2 Langkah)?`,

  `Latihan Jejak #2: Wah, wortelnya belok!
Pertama jalan 1 kotak ke Kanan, lalu jalan 1 kotak ke Atas. Hore, dapat wortel!`,

  `Tips Jagoan Merangkai Jejak:
BOLEH tempel blok sampai menyatu rapat dan hitung kotak satu per satu.
JANGAN biarkan blok terputus di tengah jalan atau salah arah panahnya ya!`,

  `Waktunya praktik Game Kelinci & Wortel!
Hati-hati ada rintangan batu di tengah! Rangkai 4 blok panah menghindari batu (petunjuk: 2x Kanan lalu 2x Atas, atau 2x Atas lalu 2x Kanan), lalu klik Jalan!`,

  `Selamat untuk semua Master Urutan cilik!
Biko dan Kelinci sangat bangga! Kalian resmi meraih Lencana Jagoan Jejak Berurutan!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 6 — Jejak Langkah Berurutan',
  createdAt: '2026-11-13T10:15:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03Sekuens,
  Slide04JurusMerangkai,
  Slide05JalanLurus,
  Slide06TebakRangkaian,
  Slide07JalanBelok,
  Slide08TipsMerangkai,
  Slide09MisiKelinci,
  Slide10Lencana,
] satisfies Page[];
