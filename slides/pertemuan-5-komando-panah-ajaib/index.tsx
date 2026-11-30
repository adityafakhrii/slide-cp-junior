import { Fragment, useState, type CSSProperties, type DragEvent, type ReactNode } from 'react';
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
// Reusable Flat-Vector Arrow Command Blocks & Grid Tokens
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
    <path
      d="M4 12 A8 8 0 1 1 6.5 17.8"
      stroke={color}
      strokeWidth={2.8}
      strokeLinecap="round"
    />
    <path d="M4 7 V12 H9" stroke={color} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CheckBadgeSvg = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <circle cx="14" cy="14" r="12" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M8.5 14.5 L12.2 18.2 L19.8 10.2" stroke={CPJ.white} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Arrow block: interactive <button> ONLY when onClick is provided;
 * otherwise clean static <div> with zero push-button shadows.
 */
const ArrowCommandBlock = ({
  dir,
  size = 110,
  label,
  active = false,
  onClick,
  draggable = false,
  onDragStart,
}: {
  dir: Dir;
  size?: number;
  label?: string;
  active?: boolean;
  onClick?: () => void;
  draggable?: boolean;
  onDragStart?: (e: DragEvent<HTMLButtonElement>) => void;
}) => {
  const m = DIR_META[dir];
  const arrowSize = Math.round(size * 0.54);
  const content = (
    <>
      <ArrowIconSvg dir={dir} size={arrowSize} />
      {label && (
        <span
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: Math.max(17, Math.round(size * 0.22)),
            fontWeight: 700,
            color: dir === 'down' ? CPJ.charcoal : CPJ.white,
            lineHeight: 1.1,
          }}
        >
          {label}
        </span>
      )}
    </>
  );

  const baseStyle: CSSProperties = {
    width: size,
    height: label ? size + 26 : size,
    borderRadius: Math.round(size * 0.22),
    background: m.color,
    border: `3.5px solid ${CPJ.charcoal}`,
    ...centerCol,
    gap: 4,
    padding: 6,
    boxSizing: 'border-box',
  };

  if (onClick) {
    return (
      <button
        type="button"
        draggable={draggable}
        onDragStart={onDragStart}
        className="cpj-card-btn"
        onClick={onClick}
        aria-label={`Arah ${m.label}`}
        style={{
          ...baseStyle,
          boxShadow: active ? `0 0 0 5px ${CPJ.sunnyBright}, ${CPJ.softShadow}` : CPJ.softShadow,
        }}
      >
        {content}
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
      {content}
    </div>
  );
};

const BikoTokenSvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <circle cx="20" cy="28" r="9" fill="#D97706" stroke={CPJ.charcoal} strokeWidth={3.2} />
    <circle cx="60" cy="28" r="9" fill="#D97706" stroke={CPJ.charcoal} strokeWidth={3.2} />
    <circle cx="40" cy="44" r="24" fill="#F59E0B" stroke={CPJ.charcoal} strokeWidth={3.4} />
    <ellipse cx="40" cy="49" rx="17" ry="14" fill="#FEF3C7" />
    <circle cx="32" cy="43" r="3.4" fill={CPJ.charcoal} />
    <circle cx="48" cy="43" r="3.4" fill={CPJ.charcoal} />
    <circle cx="33" cy="41.8" r="1.1" fill={CPJ.white} />
    <circle cx="49" cy="41.8" r="1.1" fill={CPJ.white} />
    <ellipse cx="40" cy="49" rx="4.5" ry="3.2" fill={CPJ.charcoal} />
    <path d="M34 54.5 Q40 60 46 54.5" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinecap="round" />
  </svg>
);

const StarSvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <path
      d="M40 10 L48 30 L70 32 L53 46 L58 68 L40 56 L22 68 L27 46 L10 32 L32 30 Z"
      fill={CPJ.sunny}
      stroke={CPJ.charcoal}
      strokeWidth={3.8}
      strokeLinejoin="round"
    />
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

// ============================================================================
// SLIDE 01 — Cover
// ============================================================================
const Slide01Cover: Page = () => (
  <CoverSlide
    title={
      <>
        Komando
        <br />
        <Highlight color={CPJ.sunnyBright}>Panah Ajaib!</Highlight>
      </>
    }
    subtitle="Petualangan Arah Atas, Bawah, Kiri & Kanan"
    previews={[
      {
        label: 'Atas & Bawah',
        borderColor: CPJ.sky,
        visual: (
          <div style={{ ...row, gap: 10 }}>
            <ArrowCommandBlock dir="up" size={56} />
            <ArrowCommandBlock dir="down" size={56} />
          </div>
        ),
      },
      {
        label: 'Kiri & Kanan',
        borderColor: CPJ.teal,
        visual: (
          <div style={{ ...row, gap: 10 }}>
            <ArrowCommandBlock dir="left" size={56} />
            <ArrowCommandBlock dir="right" size={56} />
          </div>
        ),
      },
      {
        label: 'Peta Bintang',
        borderColor: CPJ.sunny,
        visual: (
          <div style={{ ...row, gap: 6 }}>
            <BikoTokenSvg size={48} />
            <StepArrowConnector color={CPJ.teal} size={24} />
            <StarSvg size={46} />
          </div>
        ),
      },
    ]}
    heroVisual={
      <div style={{ width: '100%', height: '100%', ...centerCol, gap: 26 }}>
        {/* 3x3 Treasure Grid Showcase */}
        <div
          style={{
            background: '#FFFDF7',
            borderRadius: 28,
            border: `3.5px solid ${CPJ.charcoal}`,
            padding: 20,
            boxShadow: CPJ.softShadow,
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 118px)', gap: 12 }}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((idx) => {
              const isStart = idx === 6;
              const isStar = idx === 2;
              const isRight = idx === 7 || idx === 4;
              const isUp = idx === 5;
              const isTrail = isStart || isRight || isUp;
              return (
                <div
                  key={idx}
                  style={{
                    width: 118,
                    height: 106,
                    borderRadius: 18,
                    background: isStar ? '#FEF9C3' : isTrail ? '#ECFDF5' : '#F8FAFC',
                    border: `2.5px solid ${CPJ.charcoal}`,
                    ...centerCol,
                  }}
                >
                  {isStart && <BikoTokenSvg size={64} />}
                  {isStar && <StarSvg size={64} />}
                  {isRight && <ArrowIconSvg dir="right" size={44} color={CPJ.teal} />}
                  {isUp && <ArrowIconSvg dir="up" size={44} color={CPJ.sky} />}
                </div>
              );
            })}
          </div>
        </div>

        {/* 4 Direction Blocks Row */}
        <div style={{ ...row, gap: 16 }}>
          <ArrowCommandBlock dir="up" size={76} />
          <ArrowCommandBlock dir="down" size={76} />
          <ArrowCommandBlock dir="left" size={76} />
          <ArrowCommandBlock dir="right" size={76} />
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
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
            1. Kenali 4 Panah
          </span>
          <div
            style={{
              background: CPJ.white,
              borderRadius: 24,
              border: `2.5px solid ${CPJ.sky}`,
              padding: 26,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 16,
            }}
          >
            <ArrowCommandBlock dir="up" size={92} label="Atas" />
            <ArrowCommandBlock dir="down" size={92} label="Bawah" />
            <ArrowCommandBlock dir="left" size={92} label="Kiri" />
            <ArrowCommandBlock dir="right" size={92} label="Kanan" />
          </div>
          <span style={{ fontSize: 23, fontWeight: 700, color: CPJ.muted }}>
            Atas, Bawah, Kiri, Kanan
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
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
            2. Jalan di Peta Kotak
          </span>
          <div
            style={{
              background: CPJ.white,
              borderRadius: 24,
              border: `2.5px solid ${CPJ.teal}`,
              padding: 28,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 108px)',
              gap: 12,
            }}
          >
            {[
              { bg: CPJ.white, node: <BikoTokenSvg size={58} /> },
              { bg: '#FEF9C3', node: <ArrowIconSvg dir="right" size={42} color={CPJ.teal} /> },
              { bg: CPJ.white, node: null },
              { bg: CPJ.white, node: null },
              { bg: '#FEF9C3', node: <ArrowIconSvg dir="down" size={42} color={CPJ.sunny} /> },
              { bg: '#FEF9C3', node: <StarSvg size={58} /> },
            ].map((c, idx) => (
              <div
                key={idx}
                style={{
                  width: 108,
                  height: 100,
                  borderRadius: 18,
                  background: c.bg,
                  border: `2.5px solid ${CPJ.charcoal}`,
                  ...centerCol,
                }}
              >
                {c.node}
              </div>
            ))}
          </div>
          <span style={{ fontSize: 23, fontWeight: 700, color: CPJ.muted }}>
            1 Panah = 1 Kotak
          </span>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Kenali <InlineHighlight color={CPJ.skyLight}>4 arah panah</InlineHighlight>
      </>,
      <>
        Jalan di <InlineHighlight color={CPJ.tealLight}>peta kotak</InlineHighlight>
      </>,
      <>
        Ambil <InlineHighlight>bintang emas</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Kenalan Sama 4 Panah Ajaib (Interactive Cross-Pad)
// ============================================================================
const Slide03CrossPad: Page = () => {
  const [selected, setSelected] = useState<Dir>('up');
  const activeMeta = DIR_META[selected];

  const dirMeaning: Record<Dir, string> = {
    up: 'Biko melangkah naik 1 kotak',
    down: 'Biko melangkah turun 1 kotak',
    left: 'Biko geser ke kiri 1 kotak',
    right: 'Biko geser ke kanan 1 kotak',
  };

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Ini <Highlight color={CPJ.sunnyBright}>4 Panah Ajaib</Highlight> Kita!
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: 'linear-gradient(180deg, #FFFDF7 0%, #EFF6FF 100%)',
            padding: 24,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '170px 230px 170px',
              gridTemplateRows: '150px 210px 150px',
              alignItems: 'center',
              justifyItems: 'center',
              gap: 12,
            }}
          >
            <div />
            <ArrowCommandBlock dir="up" size={114} label="Atas" active={selected === 'up'} onClick={() => setSelected('up')} />
            <div />

            <ArrowCommandBlock dir="left" size={114} label="Kiri" active={selected === 'left'} onClick={() => setSelected('left')} />

            <div
              style={{
                width: 196,
                height: 196,
                borderRadius: '50%',
                background: '#FEF9C3',
                border: `4px solid ${CPJ.charcoal}`,
                boxShadow: CPJ.softShadow,
                ...centerCol,
                gap: 6,
              }}
            >
              <BikoTokenSvg size={118} />
            </div>

            <ArrowCommandBlock dir="right" size={114} label="Kanan" active={selected === 'right'} onClick={() => setSelected('right')} />

            <div />
            <ArrowCommandBlock dir="down" size={114} label="Bawah" active={selected === 'down'} onClick={() => setSelected('down')} />
            <div />
          </div>

          <div
            style={{
              padding: '14px 32px',
              borderRadius: 20,
              background: CPJ.white,
              border: `3px solid ${activeMeta.color}`,
              boxShadow: CPJ.softShadow,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 28,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            {activeMeta.label}: {dirMeaning[selected]}
          </div>
        </div>
      }
      descTitle={
        <>
          Arah: <Highlight color={CPJ.sunnyBright}>{activeMeta.label}</Highlight>
        </>
      }
      bullets={[
        <>
          <InlineHighlight color={CPJ.skyLight}>Atas</InlineHighlight>: langkah naik
        </>,
        <>
          <InlineHighlight>Bawah</InlineHighlight>: langkah turun
        </>,
        <>
          <InlineHighlight color="#FECACA">Kiri</InlineHighlight> &amp; <InlineHighlight color={CPJ.tealLight}>Kanan</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 04 — Arah Atas & Bawah
// ============================================================================
const Slide04AtasBawah: Page = () => (
  <StandardSlide
    theme="mintSky"
    title={
      <>
        Naik ke <Highlight color={CPJ.skyLight}>Atas</Highlight>, Turun ke <Highlight>Bawah</Highlight>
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
        {/* Kartu 1: Atas = Naik */}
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
          <div style={{ ...row, gap: 16 }}>
            <ArrowCommandBlock dir="up" size={82} label="Atas" />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700 }}>
              Atas = Naik
            </span>
          </div>

          <div
            style={{
              width: '100%',
              flex: 1,
              margin: '18px 0',
              background: CPJ.white,
              borderRadius: 24,
              border: `2.5px solid ${CPJ.sky}`,
              ...centerCol,
            }}
          >
            <svg width={260} height={310} viewBox="0 0 260 310" fill="none">
              <path d="M26 66 H124 C138 66, 142 42, 124 38 C116 20, 82 20, 74 38 C52 34, 24 50, 26 66 Z" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={3.5} />
              <path d="M196 22 L203 38 L220 40 L207 52 L211 69 L196 60 L181 69 L185 52 L172 40 L189 38 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} />
              <line x1="88" y1="86" x2="88" y2="288" stroke="#92400E" strokeWidth={11} strokeLinecap="round" />
              <line x1="158" y1="86" x2="158" y2="288" stroke="#92400E" strokeWidth={11} strokeLinecap="round" />
              {[120, 162, 204, 246].map((y) => (
                <line key={y} x1="88" y1={y} x2="158" y2={y} stroke="#D97706" strokeWidth={9} strokeLinecap="round" />
              ))}
              <path d="M206 260 V120 M186 142 L206 116 L226 142" stroke={CPJ.sky} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.muted }}>
            Seperti naik tangga ke awan
          </span>
        </div>

        {/* Kartu 2: Bawah = Turun */}
        <div
          style={{
            borderRadius: 28,
            background: '#FEF9C3',
            border: `3px solid ${CPJ.sunnyLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 16 }}>
            <ArrowCommandBlock dir="down" size={82} label="Bawah" />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700 }}>
              Bawah = Turun
            </span>
          </div>

          <div
            style={{
              width: '100%',
              flex: 1,
              margin: '18px 0',
              background: CPJ.white,
              borderRadius: 24,
              border: `2.5px solid ${CPJ.sunny}`,
              ...centerCol,
            }}
          >
            <svg width={260} height={310} viewBox="0 0 260 310" fill="none">
              <path d="M28 56 Q116 88 164 202" stroke={CPJ.coral} strokeWidth={20} strokeLinecap="round" fill="none" />
              <path d="M28 56 Q116 88 164 202" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" fill="none" />
              <path d="M206 66 V196 M186 174 L206 202 L226 174" stroke={CPJ.sunny} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
              <rect x="108" y="218" width="120" height="66" rx="14" fill="#B45309" stroke={CPJ.charcoal} strokeWidth={4} />
              <path d="M108 242 H228" stroke={CPJ.sunny} strokeWidth={9} />
              <rect x="158" y="232" width="20" height="24" rx="6" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} />
            </svg>
          </div>

          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.muted }}>
            Seperti meluncur ke peti harta
          </span>
        </div>
      </div>
    }
    descTitle="Naik & Turun"
    bullets={[
      <>
        <InlineHighlight color={CPJ.skyLight}>Atas</InlineHighlight>: melangkah naik
      </>,
      <>
        <InlineHighlight>Bawah</InlineHighlight>: melangkah turun
      </>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 05 — Arah Kiri & Kanan
// ============================================================================
const Slide05KiriKanan: Page = () => (
  <StandardSlide
    theme="lavenderPeach"
    title={
      <>
        Geser <Highlight color={CPJ.coralLight}>Kiri</Highlight> &amp; <Highlight color={CPJ.tealLight}>Kanan</Highlight>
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
        {/* Kiri */}
        <div
          style={{
            borderRadius: 28,
            background: '#FEF2F2',
            border: `3px solid ${CPJ.coralLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 16 }}>
            <ArrowCommandBlock dir="left" size={82} label="Kiri" />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700 }}>
              Geser ke Kiri
            </span>
          </div>

          <div
            style={{
              width: '100%',
              flex: 1,
              margin: '18px 0',
              background: CPJ.white,
              borderRadius: 24,
              border: `2.5px solid ${CPJ.coral}`,
              padding: 24,
              ...centerCol,
              gap: 28,
            }}
          >
            <svg width={220} height={90} viewBox="0 0 220 90" fill="none">
              <path d="M202 45 H34 M68 18 L28 45 L68 72" stroke={CPJ.coral} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div style={{ ...row, gap: 14 }}>
              <div style={{ width: 92, height: 92, borderRadius: 18, background: '#FEF2F2', border: `3px dashed ${CPJ.coral}`, ...centerCol }}>
                <BikoTokenSvg size={64} />
              </div>
              <div style={{ width: 92, height: 92, borderRadius: 18, background: '#F8FAFC', border: `2.5px solid ${CPJ.charcoal}`, ...centerCol }}>
                <ArrowIconSvg dir="left" size={40} color={CPJ.coral} />
              </div>
              <div style={{ width: 92, height: 92, borderRadius: 18, background: '#F8FAFC', border: `2.5px solid ${CPJ.charcoal}` }} />
            </div>
          </div>

          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.muted }}>
            Ikuti arah tangan kirimu
          </span>
        </div>

        {/* Kanan */}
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
          <div style={{ ...row, gap: 16 }}>
            <ArrowCommandBlock dir="right" size={82} label="Kanan" />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700 }}>
              Geser ke Kanan
            </span>
          </div>

          <div
            style={{
              width: '100%',
              flex: 1,
              margin: '18px 0',
              background: CPJ.white,
              borderRadius: 24,
              border: `2.5px solid ${CPJ.teal}`,
              padding: 24,
              ...centerCol,
              gap: 28,
            }}
          >
            <svg width={220} height={90} viewBox="0 0 220 90" fill="none">
              <path d="M18 45 H186 M152 18 L192 45 L152 72" stroke={CPJ.teal} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div style={{ ...row, gap: 14 }}>
              <div style={{ width: 92, height: 92, borderRadius: 18, background: '#F8FAFC', border: `2.5px solid ${CPJ.charcoal}` }} />
              <div style={{ width: 92, height: 92, borderRadius: 18, background: '#F8FAFC', border: `2.5px solid ${CPJ.charcoal}`, ...centerCol }}>
                <ArrowIconSvg dir="right" size={40} color={CPJ.teal} />
              </div>
              <div style={{ width: 92, height: 92, borderRadius: 18, background: '#ECFDF5', border: `3px dashed ${CPJ.teal}`, ...centerCol }}>
                <BikoTokenSvg size={64} />
              </div>
            </div>
          </div>

          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.muted }}>
            Ikuti arah tangan kananmu
          </span>
        </div>
      </div>
    }
    descTitle="Kiri & Kanan"
    bullets={[
      <>
        <InlineHighlight color="#FECACA">Kiri</InlineHighlight>: geser ke kiri layar
      </>,
      <>
        <InlineHighlight color={CPJ.tealLight}>Kanan</InlineHighlight>: geser ke kanan layar
      </>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 06 — Permainan Cepat: Ayo Tebak Arahnya!
// ============================================================================
const Slide06TebakArah: Page = () => {
  const [choice, setChoice] = useState<'left' | 'right' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Biko Harus <Highlight color={CPJ.pinkLight}>Jalan ke Mana?</Highlight>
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
          {/* 3-Box Horizontal Scenario Map */}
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
                background: choice === 'right' ? '#F8FAFC' : '#EFF6FF',
                border: `2.5px solid ${CPJ.charcoal}`,
                ...row,
                justifyContent: 'center',
                gap: 12,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              {choice !== 'right' && <BikoTokenSvg size={54} />}
              <span>{choice === 'right' ? 'Start' : 'Biko'}</span>
            </div>

            <StepArrowConnector color={CPJ.teal} size={32} />

            <div
              style={{
                width: 230,
                height: 102,
                borderRadius: 18,
                background: choice === 'right' ? '#ECFDF5' : '#F8FAFC',
                border: `2.5px solid ${CPJ.charcoal}`,
                ...row,
                justifyContent: 'center',
                gap: 10,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              {choice === 'right' ? <ArrowIconSvg dir="right" size={40} color={CPJ.teal} /> : <span>Kotak Kosong</span>}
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
              {choice === 'right' ? (
                <>
                  <BikoTokenSvg size={52} />
                  <StarSvg size={48} />
                </>
              ) : (
                <>
                  <StarSvg size={52} />
                  <span>Bintang</span>
                </>
              )}
            </div>
          </div>

          {/* Two Interactive Choice Cards */}
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('left')}
              style={{
                borderRadius: 28,
                background: choice === 'left' ? '#FEF2F2' : CPJ.white,
                border: `4px solid ${choice === 'left' ? CPJ.coral : CPJ.charcoal}`,
                boxShadow: choice === 'left' ? `0 0 0 5px ${CPJ.coralLight}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '24px 28px',
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 20, fontWeight: 800, color: '#B91C1C', letterSpacing: '0.05em' }}>
                PILIHAN A
              </span>
              <ArrowCommandBlock dir="left" size={116} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 36, fontWeight: 700, color: CPJ.charcoal }}>
                Ke Kiri
              </span>
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('right')}
              style={{
                borderRadius: 28,
                background: choice === 'right' ? '#ECFDF5' : CPJ.white,
                border: `4px solid ${choice === 'right' ? CPJ.teal : CPJ.charcoal}`,
                boxShadow: choice === 'right' ? `0 0 0 5px ${CPJ.tealLight}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '24px 28px',
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 20, fontWeight: 800, color: '#047857', letterSpacing: '0.05em' }}>
                PILIHAN B
              </span>
              <ArrowCommandBlock dir="right" size={116} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 36, fontWeight: 700, color: CPJ.charcoal }}>
                Ke Kanan
              </span>
            </button>
          </div>

          {/* Feedback Strip */}
          <div
            style={{
              padding: '16px 24px',
              borderRadius: 20,
              background: choice === 'right' ? '#ECFDF5' : choice === 'left' ? '#FEF2F2' : '#FEF9C3',
              border: `3px solid ${choice === 'right' ? CPJ.teal : choice === 'left' ? CPJ.coral : CPJ.charcoal}`,
              ...row,
              justifyContent: 'center',
              gap: 12,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 28,
              fontWeight: 700,
              color: choice === 'right' ? '#047857' : choice === 'left' ? '#B91C1C' : CPJ.charcoal,
            }}
          >
            {choice === 'right' && (
              <>
                <CheckBadgeSvg size={28} />
                <span>Benar! Jalan ke Kanan ke Bintang!</span>
              </>
            )}
            {choice === 'left' && <span>Hampir! Bintangnya ada di sebelah kanan!</span>}
            {choice === null && <span>Pilih Pilihan A atau Pilihan B!</span>}
          </div>
        </div>
      }
      descTitle={choice === 'right' ? 'Benar Sekali!' : choice === 'left' ? 'Coba Lagi!' : 'Ayo Tebak!'}
      bullets={[
        <>
          Lihat letak <InlineHighlight>Bintang</InlineHighlight>
        </>,
        <>
          Pilih <InlineHighlight color={CPJ.skyLight}>A</InlineHighlight> atau <InlineHighlight color={CPJ.tealLight}>B</InlineHighlight>
        </>,
      ]}
      mascot={choice === 'right' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Peta Kotak 2D (Grid 3x3)
// ============================================================================
const Slide07PetaKotak: Page = () => {
  const [step, setStep] = useState<0 | 1 | 2>(2);
  const bikoIndex = step === 0 ? 6 : step === 1 ? 7 : 4;

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Jalan di <Highlight color={CPJ.tealLight}>Peta Kotak</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: 'linear-gradient(180deg, #EFF6FF 0%, #FFFBEB 100%)',
            padding: 26,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 176px)', gap: 16 }}>
            {Array.from({ length: 9 }).map((_, idx) => {
              const isBikoHere = idx === bikoIndex;
              const isStar = idx === 4;
              const isVisited = idx === 6 || (step >= 1 && idx === 7);
              return (
                <div
                  key={idx}
                  style={{
                    width: 176,
                    height: 164,
                    borderRadius: 22,
                    background: isStar ? '#FEF9C3' : isVisited ? '#ECFDF5' : CPJ.white,
                    border: `3.5px solid ${isBikoHere ? CPJ.teal : CPJ.charcoal}`,
                    boxShadow: isBikoHere ? `0 0 0 5px ${CPJ.sunnyBright}` : undefined,
                    ...centerCol,
                  }}
                >
                  {isBikoHere ? (
                    isStar ? (
                      <div style={{ ...row, gap: 6 }}>
                        <BikoTokenSvg size={68} />
                        <StarSvg size={58} />
                      </div>
                    ) : (
                      <BikoTokenSvg size={78} />
                    )
                  ) : isStar ? (
                    <StarSvg size={74} />
                  ) : idx === 6 ? (
                    <ArrowIconSvg dir="right" size={44} color={CPJ.teal} />
                  ) : idx === 7 && step >= 1 ? (
                    <ArrowIconSvg dir="up" size={44} color={CPJ.sky} />
                  ) : null}
                </div>
              );
            })}
          </div>

          <div style={{ ...row, gap: 18 }}>
            {(
              [
                { s: 0 as const, label: 'Mulai' },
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
                    padding: '14px 32px',
                    borderRadius: 18,
                    background: active ? CPJ.teal : CPJ.white,
                    color: active ? CPJ.white : CPJ.charcoal,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: active ? `0 0 0 4px ${CPJ.tealLight}` : CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 25,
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
      descTitle="1 Panah = 1 Kotak"
      bullets={[
        <>
          Langkah 1: <InlineHighlight color={CPJ.tealLight}>1 Kanan</InlineHighlight>
        </>,
        <>
          Langkah 2: <InlineHighlight color={CPJ.skyLight}>1 Atas</InlineHighlight>
        </>,
        <>
          Sampai ke <InlineHighlight>Bintang</InlineHighlight>!
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Komandan: Biar Tidak Nyasar!
// ============================================================================
const Slide08JurusKomando: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia Biar <Highlight>Tidak Nyasar!</Highlight>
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
            padding: 30,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700 }}>
            1. Hitung Kotaknya
          </span>
          <div
            style={{
              width: '100%',
              background: CPJ.white,
              borderRadius: 24,
              border: `2.5px solid ${CPJ.sky}`,
              padding: '44px 20px',
              ...row,
              justifyContent: 'center',
              gap: 14,
            }}
          >
            <div style={{ width: 92, height: 92, borderRadius: 18, background: '#EFF6FF', border: `3px solid ${CPJ.charcoal}`, ...centerCol }}>
              <BikoTokenSvg size={58} />
            </div>
            <StepArrowConnector color={CPJ.sky} size={28} />
            <div style={{ width: 92, height: 92, borderRadius: 18, background: '#FEF9C3', border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 40, fontWeight: 700, ...centerCol }}>
              1
            </div>
            <StepArrowConnector color={CPJ.sky} size={28} />
            <div style={{ width: 92, height: 92, borderRadius: 18, background: '#ECFDF5', border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 40, fontWeight: 700, ...centerCol }}>
              2
            </div>
          </div>
          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.muted }}>
            Tunjuk satu per satu
          </span>
        </div>

        <div
          style={{
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3px solid ${CPJ.tealLight}`,
            padding: 30,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700 }}>
            2. Susun Panahnya
          </span>
          <div
            style={{
              width: '100%',
              background: CPJ.white,
              borderRadius: 24,
              border: `2.5px solid ${CPJ.teal}`,
              padding: '36px 20px',
              ...row,
              justifyContent: 'center',
              gap: 20,
            }}
          >
            <ArrowCommandBlock dir="right" size={98} label="Kanan" />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 42, fontWeight: 700 }}>+</span>
            <ArrowCommandBlock dir="up" size={98} label="Atas" />
          </div>
          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.muted }}>
            Pasang blok berurutan
          </span>
        </div>
      </div>
    }
    descTitle="Tips Komandan:"
    bullets={[
      <>
        Hitung kotak <InlineHighlight color={CPJ.skyLight}>pelan-pelan</InlineHighlight>
      </>,
      <>
        Susun panah <InlineHighlight color={CPJ.tealLight}>berurutan</InlineHighlight>
      </>,
      <>Cek lagi sebelum jalan</>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Bantu Biko Ambil Bintang! (Interactive Grid Game)
// ============================================================================
const Slide09MisiAmbilBintang: Page = () => {
  const [commands, setCommands] = useState<(Dir | null)[]>([null, null, null]);
  const [bikoPos, setBikoPos] = useState<{ r: number; c: number }>({ r: 2, c: 0 });
  const [status, setStatus] = useState<'idle' | 'won' | 'oops'>('idle');

  const addCommand = (dir: Dir) => {
    const emptyIdx = commands.findIndex((c) => c === null);
    if (emptyIdx === -1) return;
    const next = [...commands];
    next[emptyIdx] = dir;
    setCommands(next);
    setStatus('idle');
    setBikoPos({ r: 2, c: 0 });
  };

  const handleDropSlot = (e: DragEvent<HTMLButtonElement>, slotIdx: number) => {
    e.preventDefault();
    const dir = e.dataTransfer.getData('text/plain') as Dir;
    if (!DIR_META[dir]) return;
    const next = [...commands];
    next[slotIdx] = dir;
    setCommands(next);
    setStatus('idle');
    setBikoPos({ r: 2, c: 0 });
  };

  const clearSlot = (slotIdx: number) => {
    const next = [...commands];
    next[slotIdx] = null;
    setCommands(next);
    setStatus('idle');
    setBikoPos({ r: 2, c: 0 });
  };

  const runCommands = () => {
    let r = 2;
    let c = 0;
    for (const cmd of commands) {
      if (!cmd) continue;
      if (cmd === 'up') r = Math.max(0, r - 1);
      if (cmd === 'down') r = Math.min(2, r + 1);
      if (cmd === 'left') c = Math.max(0, c - 1);
      if (cmd === 'right') c = Math.min(2, c + 1);
    }
    setBikoPos({ r, c });
    setStatus(r === 1 && c === 2 ? 'won' : 'oops');
  };

  const resetGame = () => {
    setCommands([null, null, null]);
    setBikoPos({ r: 2, c: 0 });
    setStatus('idle');
  };

  const bikoIdx = bikoPos.r * 3 + bikoPos.c;

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight>Ambil Bintang Emas!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: 'linear-gradient(180deg, #EFF6FF 0%, #FFFBEB 100%)',
            padding: 26,
            display: 'grid',
            gridTemplateColumns: '420px 1fr',
            gap: 32,
            alignItems: 'center',
          }}
        >
          {/* Left: 3x3 Adventure Map */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 128px)', gap: 12, justifyContent: 'center' }}>
            {Array.from({ length: 9 }).map((_, idx) => {
              const isBiko = idx === bikoIdx;
              const isStar = idx === 5;
              const isObstacle = idx === 3;
              return (
                <div
                  key={idx}
                  style={{
                    width: 128,
                    height: 128,
                    borderRadius: 20,
                    background: isStar ? '#FEF9C3' : isObstacle ? '#E2E8F0' : CPJ.white,
                    border: `3px solid ${isBiko ? CPJ.teal : CPJ.charcoal}`,
                    boxShadow: isBiko ? `0 0 0 4px ${CPJ.sunnyBright}` : undefined,
                    ...centerCol,
                  }}
                >
                  {isBiko && isStar ? (
                    <div style={{ ...row, gap: 4 }}>
                      <BikoTokenSvg size={52} />
                      <StarSvg size={46} />
                    </div>
                  ) : isBiko ? (
                    <BikoTokenSvg size={68} />
                  ) : isStar ? (
                    <StarSvg size={64} />
                  ) : isObstacle ? (
                    <RockSvg size={58} />
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Right: Command Builder + Run */}
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '16px 0' }}>
            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, marginBottom: 14 }}>
                1. Pilih Blok Panah:
              </div>
              <div style={{ ...row, gap: 14 }}>
                {(['up', 'down', 'left', 'right'] as Dir[]).map((d) => (
                  <ArrowCommandBlock
                    key={d}
                    dir={d}
                    size={86}
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', d)}
                    onClick={() => addCommand(d)}
                  />
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.muted, marginBottom: 14 }}>
                2. Urutan Perintah (Klik untuk Hapus):
              </div>
              <div style={{ ...row, gap: 16 }}>
                {commands.map((cmd, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="cpj-card-btn"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => handleDropSlot(e, idx)}
                    onClick={() => clearSlot(idx)}
                    style={{
                      width: 118,
                      height: 98,
                      borderRadius: 22,
                      background: cmd ? DIR_META[cmd].color : CPJ.white,
                      border: cmd ? `3.5px solid ${CPJ.charcoal}` : `3.5px dashed #94A3B8`,
                      boxShadow: cmd ? CPJ.softShadow : 'none',
                      ...centerCol,
                      fontFamily: 'var(--osd-font-display)',
                      fontSize: 30,
                      fontWeight: 700,
                      color: CPJ.muted,
                    }}
                  >
                    {cmd ? <ArrowIconSvg dir={cmd} size={46} /> : idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div
                style={{
                  ...row,
                  gap: 10,
                  padding: '14px 20px',
                  borderRadius: 18,
                  background: status === 'won' ? '#ECFDF5' : status === 'oops' ? '#FEF2F2' : '#FEF9C3',
                  border: `2.5px solid ${status === 'won' ? CPJ.teal : status === 'oops' ? CPJ.coral : CPJ.charcoal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                {status === 'won' && (
                  <>
                    <CheckBadgeSvg size={24} />
                    <span>Yeay! Biko dapat Bintang!</span>
                  </>
                )}
                {status === 'oops' && <span>Belum pas! Coba: 2x Kanan, 1x Atas!</span>}
                {status === 'idle' && <span>Petunjuk: 2x Kanan, 1x Atas!</span>}
              </div>

              <div style={{ ...row, gap: 14 }}>
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={runCommands}
                  style={{
                    flex: 1,
                    ...row,
                    justifyContent: 'center',
                    gap: 10,
                    padding: '15px 26px',
                    borderRadius: 18,
                    background: CPJ.teal,
                    color: CPJ.white,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 26,
                    fontWeight: 700,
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
                    ...row,
                    gap: 8,
                    padding: '15px 24px',
                    borderRadius: 18,
                    background: CPJ.white,
                    color: CPJ.charcoal,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 23,
                    fontWeight: 700,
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
          1. Lihat letak <InlineHighlight>bintang</InlineHighlight>
        </>,
        <>
          2. Susun <InlineHighlight color={CPJ.skyLight}>blok panah</InlineHighlight>
        </>,
        <>
          3. Klik tombol <InlineHighlight color={CPJ.tealLight}>Jalan!</InlineHighlight>
        </>,
      ]}
      mascot={status === 'won' ? 'jump' : 'wave'}
    />
  );
};

// ============================================================================
// SLIDE 10 — Penutup (Lencana Komandan Arah)
// ============================================================================
const Slide10Lencana: Page = () => (
  <StandardSlide
    theme="celebrate"
    title={
      <>
        Hebat! Kamu <Highlight color={CPJ.sunnyBright}>Komandan Arah!</Highlight>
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
            <path d="M130 42 L140 72 L130 66 L120 72 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinejoin="round" />
            <path d="M130 154 L140 124 L130 130 L120 124 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinejoin="round" />
            <path d="M74 98 L104 88 L98 98 L104 108 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinejoin="round" />
            <path d="M186 98 L156 88 L162 98 L156 108 Z" fill={CPJ.lavender} stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinejoin="round" />
            <path
              d="M130 78 L136 90 L149 92 L139 101 L142 114 L130 107 L118 114 L121 101 L111 92 L124 90 Z"
              fill={CPJ.white}
              stroke={CPJ.charcoal}
              strokeWidth={3}
              strokeLinejoin="round"
            />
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
            Lencana Komandan Panah
          </div>
        </div>

        <div
          style={{
            borderRadius: 28,
            background: '#EFF6FF',
            border: `3px solid ${CPJ.skyLight}`,
            padding: 32,
            ...centerCol,
            gap: 28,
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>
            4 Jurus Panah Ajaib
          </span>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            <ArrowCommandBlock dir="up" size={96} label="Atas" />
            <ArrowCommandBlock dir="down" size={96} label="Bawah" />
            <ArrowCommandBlock dir="left" size={96} label="Kiri" />
            <ArrowCommandBlock dir="right" size={96} label="Kanan" />
          </div>
          <div style={{ ...row, gap: 12 }}>
            <BikoTokenSvg size={52} />
            <StepArrowConnector color={CPJ.teal} size={28} />
            <StarSvg size={50} />
          </div>
        </div>
      </div>
    }
    descTitle="Kamu Hebat!"
    bullets={[
      <>
        Kenal <InlineHighlight color={CPJ.skyLight}>4 arah panah</InlineHighlight>
      </>,
      <>
        Bisa hitung <InlineHighlight color={CPJ.tealLight}>kotak peta</InlineHighlight>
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
  `Halo Code Explorer cilik! Di Pertemuan 5 ini, Biko memakai topi petualang dan kompas emas!
Kita akan belajar Komando Panah Ajaib untuk mengarahkan Biko ke Atas, Bawah, Kiri, dan Kanan.`,

  `Ada dua misi kita hari ini:
1. Mengenal 4 arah panah ajaib: Atas, Bawah, Kiri, dan Kanan.
2. Membantu Biko melangkah di peta kotak sampai ke bintang emas!`,

  `Ini 4 Panah Ajaib kita!
Klik masing-masing tombol panah di layar: Atas (naik), Bawah (turun), Kiri, dan Kanan.`,

  `Jurus Arah #1: Atas dan Bawah!
Panah ATAS artinya melangkah naik (seperti naik tangga ke awan). Panah BAWAH artinya melangkah turun (seperti meluncur ke peti harta karun).`,

  `Jurus Arah #2: Kiri dan Kanan!
Arah kiri dan kanan mengikuti pandangan anak di depan layar ya: KIRI jalan ke kiri layar, KANAN jalan ke kanan layar!`,

  `Permainan Cepat! Lihat peta di atas: Biko di kiri, ada 1 kotak kosong, lalu Bintang di kanan.
Biko harus jalan ke mana — Pilihan A (Ke Kiri) atau Pilihan B (Ke Kanan)?`,

  `Sekarang kita kenalan dengan Peta Kotak!
Ingat aturan emasnya: 1 Panah = Jalan 1 Kotak. Hitung kotaknya pelan-pelan ya: 1 Kanan lalu 1 Atas!`,

  `Tips Komandan supaya tidak nyasar:
1. Hitung jumlah kotak dari tempat Biko berdiri.
2. Susun blok panahnya satu per satu seperti puzzle!`,

  `Waktunya praktik Game Ambil Bintang Emas!
Klik atau geser blok panah ke slot 1, 2, 3 (petunjuk: Kanan, Kanan, Atas), lalu klik tombol Jalan!`,

  `Selamat untuk semua Komandan Arah cilik!
Kalian resmi meraih Lencana Komandan Panah Ajaib! Sampai jumpa di petualangan berikutnya bersama Biko!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 5 — Komando Panah Ajaib',
  createdAt: '2026-11-13T10:00:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03CrossPad,
  Slide04AtasBawah,
  Slide05KiriKanan,
  Slide06TebakArah,
  Slide07PetaKotak,
  Slide08JurusKomando,
  Slide09MisiAmbilBintang,
  Slide10Lencana,
] satisfies Page[];
