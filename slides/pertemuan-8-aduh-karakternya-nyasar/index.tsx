import { useEffect, useRef, useState, type CSSProperties, type DragEvent } from 'react';
import type { Page, SlideMeta } from '@open-slide/core';
import {
  BikoCorner,
  CLEAN_DESIGN,
  CLEAN_TRANSITION,
  CPJ,
  CleanCanvas,
  Highlight,
  InlineHighlight,
  StandardSlide,
  WhiteBox,
  abs,
} from '../../components/CleanSlideKit';
import imgBug from '../../assets/pertemuan-8/kumbang-bug.png';
import imgMagnifier from '../../assets/pertemuan-8/kaca-pembesar.png';
import imgTrash from '../../assets/pertemuan-8/tong-sampah.png';
import imgStar from '../../assets/pertemuan-8/bintang.png';
import imgAnakJuara from '../../assets/pertemuan-8/anak-juara.jpg';
import imgBatu from '../../assets/pertemuan-6/batu.png';
import imgKelinci from '../../assets/pertemuan-6/kelinci.png';
import imgWortel from '../../assets/pertemuan-6/wortel.png';
import imgKaktus from '../../assets/pertemuan-7/kaktus.png';
import imgBendera from '../../assets/pertemuan-7/bendera-finis.png';
import imgArrowUp from '../../assets/pertemuan-5/arrow-up.png';
import imgArrowDown from '../../assets/pertemuan-5/arrow-down.png';
import imgArrowLeft from '../../assets/pertemuan-5/arrow-left.png';
import imgArrowRight from '../../assets/pertemuan-5/arrow-right.png';

// ============================================================================
// Scoped Keyframes (only those needed for interactive bug feedback)
// ============================================================================
const SLIDE_ID = 'pertemuan-8-aduh-karakternya-nyasar';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj8-bug-bob {
  0%, 100% { transform: translateY(0) rotate(-6deg); }
  50% { transform: translateY(-5px) rotate(6deg); }
}
@keyframes cpj8-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-2deg); }
  75% { transform: translateX(7px) rotate(2deg); }
}
`;

function useScopedStyles() {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    let style = document.getElementById(STYLE_ID);
    if (!style) {
      style = document.createElement('style');
      style.id = STYLE_ID;
      document.head.appendChild(style);
    }
    if (style.textContent !== SCOPED_CSS) style.textContent = SCOPED_CSS;
  }, []);
}

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const CORAL_SOFT = '#FEF2F2';
const TEAL_SOFT = '#ECFDF5';
const SUNNY_SOFT = '#FEF9C3';
const SKY_SOFT = '#EFF6FF';

const row: CSSProperties = { display: 'flex', alignItems: 'center' };
const centerCol: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
};

// ============================================================================
// Shared Real-Photo Cutouts & ScratchJr Connected Block Helpers
// ============================================================================
type Dir = 'up' | 'down' | 'left' | 'right';

const DIR_META: Record<Dir, { label: string; color: string; img: string; dr: number; dc: number; rot: number }> = {
  up: { label: 'Atas', color: CPJ.teal, img: imgArrowUp, dr: -1, dc: 0, rot: -90 },
  down: { label: 'Bawah', color: CPJ.coral, img: imgArrowDown, dr: 1, dc: 0, rot: 90 },
  left: { label: 'Kiri', color: CPJ.sunny, img: imgArrowLeft, dr: 0, dc: -1, rot: 180 },
  right: { label: 'Kanan', color: CPJ.sky, img: imgArrowRight, dr: 0, dc: 1, rot: 0 },
};

const ScratchJrBlockImg = ({
  dir,
  size = 76,
  bugOverlay = false,
  style,
}: {
  dir: Dir;
  size?: number;
  bugOverlay?: boolean;
  style?: CSSProperties;
}) => (
  <div style={{ position: 'relative', display: 'inline-flex', flexShrink: 0, ...style }}>
    <img
      src={DIR_META[dir].img}
      alt={`Blok panah ScratchJr ${DIR_META[dir].label}`}
      draggable={false}
      style={{
        width: size,
        height: Math.round(size * 1.07),
        objectFit: 'contain',
        display: 'block',
        filter: bugOverlay
          ? 'drop-shadow(0 0 8px rgba(244,91,73,0.65)) drop-shadow(0 3px 5px rgba(15,23,42,0.18))'
          : 'drop-shadow(0 3px 5px rgba(15,23,42,0.18))',
      }}
    />
    {bugOverlay && (
      <img
        src={imgBug}
        alt="Bug pada blok salah"
        draggable={false}
        style={{
          position: 'absolute',
          top: -Math.round(size * 0.2),
          right: -Math.round(size * 0.14),
          width: Math.round(size * 0.56),
          height: 'auto',
          objectFit: 'contain',
          pointerEvents: 'none',
          animation: 'cpj8-bug-bob 1.5s ease-in-out infinite',
          filter: 'drop-shadow(0 2px 4px rgba(15,23,42,0.28))',
        }}
      />
    )}
  </div>
);

/** Interlocking horizontal ScratchJr block sequence without boxes */
const ConnectedBlockChain = ({
  dirs,
  size = 86,
  bugIndex,
}: {
  dirs: Dir[];
  size?: number;
  bugIndex?: number;
}) => {
  const overlap = Math.round(size * 0.17);
  return (
    <div style={{ ...row, alignItems: 'center', justifyContent: 'center' }}>
      {dirs.map((d, idx) => (
        <ScratchJrBlockImg
          key={`${d}-${idx}`}
          dir={d}
          size={size}
          bugOverlay={bugIndex === idx}
          style={{
            zIndex: dirs.length - idx + (bugIndex === idx ? 5 : 0),
            marginLeft: idx > 0 ? -overlap : 0,
          }}
        />
      ))}
    </div>
  );
};

const BugPhoto = ({ size = 68, style }: { size?: number; style?: CSSProperties }) => (
  <img
    src={imgBug}
    alt="Kumbang Bug kesalahan kode"
    draggable={false}
    style={{
      width: size,
      height: size,
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
      filter: 'drop-shadow(0 3px 5px rgba(15,23,42,0.2))',
      ...style,
    }}
  />
);

const MagnifierPhoto = ({ size = 76 }: { size?: number }) => (
  <img
    src={imgMagnifier}
    alt="Kaca pembesar detektif"
    draggable={false}
    style={{
      width: Math.round(size * 0.85),
      height: size,
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
      filter: 'drop-shadow(0 3px 5px rgba(15,23,42,0.18))',
    }}
  />
);

const TrashPhoto = ({ size = 78 }: { size?: number }) => (
  <img
    src={imgTrash}
    alt="Tong sampah untuk membuang blok salah"
    draggable={false}
    style={{
      width: Math.round(size * 0.65),
      height: size,
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
      filter: 'drop-shadow(0 3px 5px rgba(15,23,42,0.18))',
    }}
  />
);

const StarPhoto = ({ size = 72 }: { size?: number }) => (
  <img
    src={imgStar}
    alt="Bintang emas target"
    draggable={false}
    style={{
      width: size,
      height: size,
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
      filter: 'drop-shadow(0 3px 5px rgba(15,23,42,0.18))',
    }}
  />
);

const BunnyPhoto = ({ size = 86 }: { size?: number }) => (
  <img
    src={imgKelinci}
    alt="Kelinci lucu"
    draggable={false}
    style={{
      width: Math.round(size * 0.78),
      height: size,
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
      filter: 'drop-shadow(0 3px 5px rgba(15,23,42,0.16))',
    }}
  />
);

const CarrotPhoto = ({ size = 78 }: { size?: number }) => (
  <img
    src={imgWortel}
    alt="Wortel segar"
    draggable={false}
    style={{
      width: size,
      height: Math.round(size * 0.56),
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
      filter: 'drop-shadow(0 3px 5px rgba(15,23,42,0.16))',
    }}
  />
);

const RockPhoto = ({ size = 72 }: { size?: number }) => (
  <img
    src={imgBatu}
    alt="Batu rintangan"
    draggable={false}
    style={{
      width: size,
      height: Math.round(size * 0.72),
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
      filter: 'drop-shadow(0 3px 4px rgba(15,23,42,0.18))',
    }}
  />
);

const CactusPhoto = ({ size = 72 }: { size?: number }) => (
  <img
    src={imgKaktus}
    alt="Kaktus berduri"
    draggable={false}
    style={{
      width: Math.round(size * 0.68),
      height: size,
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
      filter: 'drop-shadow(0 3px 4px rgba(15,23,42,0.18))',
    }}
  />
);

const FlagPhoto = ({ size = 76 }: { size?: number }) => (
  <img
    src={imgBendera}
    alt="Bendera finis"
    draggable={false}
    style={{
      width: Math.round(size * 0.74),
      height: size,
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
      filter: 'drop-shadow(0 3px 4px rgba(15,23,42,0.18))',
    }}
  />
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

const CheckBadgeSvg = ({ size = 26 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <circle cx="14" cy="14" r="12" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M8.5 14.5 L12.2 18.2 L19.8 10.2" stroke={CPJ.white} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CrossBadgeSvg = ({ size = 26 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <circle cx="14" cy="14" r="12" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M9.5 9.5 L18.5 18.5 M18.5 9.5 L9.5 18.5" stroke={CPJ.white} strokeWidth={3} strokeLinecap="round" />
  </svg>
);

const SimpleArrowSvg = ({ dir, size = 28, color = CPJ.charcoal }: { dir: Dir; size?: number; color?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    style={{ transform: `rotate(${DIR_META[dir].rot}deg)`, flexShrink: 0 }}
  >
    <path
      d="M5 16 H24 M17 8 L26 16 L17 24"
      stroke={color}
      strokeWidth={3.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const BikoDetectiveToken = ({
  size = 64,
  confused = false,
  style,
}: {
  size?: number;
  confused?: boolean;
  style?: CSSProperties;
}) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={{ display: 'block', flexShrink: 0, ...style }}>
    <circle cx="20" cy="28" r="9" fill="#D97706" stroke={CPJ.charcoal} strokeWidth={3.2} />
    <circle cx="60" cy="28" r="9" fill="#D97706" stroke={CPJ.charcoal} strokeWidth={3.2} />
    <circle cx="40" cy="44" r="24" fill="#F59E0B" stroke={CPJ.charcoal} strokeWidth={3.4} />
    <ellipse cx="40" cy="49" rx="17" ry="14" fill="#FEF3C7" />
    <path d="M22 28 C22 14, 58 14, 58 28 Z" fill="#92400E" stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M20 29 Q40 22 62 29 L66 33 Q40 29 18 33 Z" fill="#78350F" stroke={CPJ.charcoal} strokeWidth={2.5} />
    <circle cx="32" cy="43" r="3.4" fill={CPJ.charcoal} />
    <circle cx="48" cy="43" r="3.4" fill={CPJ.charcoal} />
    <circle cx="33" cy="41.8" r="1.1" fill={CPJ.white} />
    <circle cx="49" cy="41.8" r="1.1" fill={CPJ.white} />
    <ellipse cx="40" cy="49" rx="4.5" ry="3.2" fill={CPJ.charcoal} />
    {confused ? (
      <path d="M33 56 Q37 53 40 56 T47 56" stroke={CPJ.coral} strokeWidth={2.8} strokeLinecap="round" />
    ) : (
      <path d="M34 54.5 Q40 60 46 54.5" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinecap="round" />
    )}
  </svg>
);

const actionBtnStyle = (bg: string, color = CPJ.white): CSSProperties => ({
  padding: '11px 22px',
  borderRadius: 16,
  background: bg,
  color,
  border: `3px solid ${CPJ.charcoal}`,
  boxShadow: CPJ.softShadow,
  fontFamily: 'var(--osd-font-display)',
  fontSize: 22,
  fontWeight: 700,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
});

// ============================================================================
// SLIDE 01 — Cover (Judul Besar & Foto Asli Detektif Bug + Blok Nyambung)
// ============================================================================
const Slide01Cover: Page = () => {
  useScopedStyles();

  const previews = [
    {
      label: 'Cari Bug',
      borderColor: CPJ.coral,
      visual: (
        <div style={{ ...row, gap: 10 }}>
          <MagnifierPhoto size={60} />
          <BugPhoto size={54} />
        </div>
      ),
    },
    {
      label: 'Lepas & Buang',
      borderColor: CPJ.sunny,
      visual: (
        <div style={{ ...row, gap: 8 }}>
          <ScratchJrBlockImg dir="down" size={50} />
          <TrashPhoto size={60} />
        </div>
      ),
    },
    {
      label: 'Sambung Benar',
      borderColor: CPJ.teal,
      visual: (
        <div style={{ ...row, gap: 10 }}>
          <ScratchJrBlockImg dir="up" size={52} />
          <StarPhoto size={54} />
        </div>
      ),
    },
  ];

  return (
    <CleanCanvas theme="cover">
      <div
        style={{
          ...abs(96, 112, 720, 860),
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 28,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 94,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: '-0.025em',
            color: CPJ.charcoal,
            textShadow: '0 4px 0 rgba(255,255,255,0.9)',
          }}
        >
          Aduh, Karakter
          <br />
          <span
            style={{
              display: 'inline-block',
              marginTop: 6,
              background: CPJ.sunnyBright,
              padding: '4px 28px 10px',
              borderRadius: 24,
              border: `4.5px solid ${CPJ.charcoal}`,
              boxShadow: '0 8px 0 rgba(30,30,44,0.16)',
            }}
          >
            Nyasar!
          </span>
        </h1>

        <p
          style={{
            margin: 0,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 34,
            fontWeight: 700,
            color: '#0F766E',
            lineHeight: 1.3,
          }}
        >
          Cari &amp; Perbaiki Blok yang Salah
        </p>

        <div style={{ display: 'flex', gap: 18, marginTop: 4 }}>
          {previews.map((item) => (
            <div
              key={item.label}
              style={{
                background: CPJ.white,
                borderRadius: 24,
                border: `4px solid ${item.borderColor}`,
                boxShadow: CPJ.softShadow,
                padding: 12,
                width: 184,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <div style={{ width: 150, height: 100, ...centerCol }}>{item.visual}</div>
              <span
                style={{
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 21,
                  fontWeight: 700,
                  color: CPJ.charcoal,
                  textAlign: 'center',
                }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <WhiteBox
        left={846}
        top={156}
        width={615}
        height={750}
        padding={34}
        borderColor={CPJ.sunny}
        style={{ borderRadius: 44, display: 'flex', flexDirection: 'column', justifyContent: 'space-around', alignItems: 'center' }}
      >
        <div style={{ ...centerCol, gap: 14 }}>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: CPJ.muted }}>
            Cek Barisan Kode:
          </span>
          <ConnectedBlockChain dirs={['right', 'up', 'down']} size={102} bugIndex={2} />
        </div>

        <div style={{ ...row, gap: 22, alignItems: 'center' }}>
          <MagnifierPhoto size={126} />
          <BikoDetectiveToken size={156} confused />
        </div>

        <div
          style={{
            padding: '12px 26px',
            borderRadius: 20,
            background: CORAL_SOFT,
            border: `3px solid ${CPJ.coral}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 26,
            fontWeight: 700,
            color: '#B91C1C',
            ...row,
            gap: 12,
          }}
        >
          <BugPhoto size={40} />
          <span>Tangkap Bug &amp; Debugging!</span>
        </div>
      </WhiteBox>

      <BikoCorner pose="wave" alt="Biko menyapa" width={390} right={52} bottom={20} />
    </CleanCanvas>
  );
};

// ============================================================================
// SLIDE 02 — Apa Itu Bug? (Statis, Tanpa Kotak Berlebih, Penjelasan Sederhana)
// ============================================================================
const Slide02ApaItuBug: Page = () => {
  useScopedStyles();

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Apa Itu <Highlight color={CPJ.sunnyBright}>Bug?</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'grid',
            gridTemplateColumns: '500px 1fr',
            gap: 28,
            alignItems: 'center',
          }}
        >
          {/* Left: Simple 3x3 Labyrinth Map showing Biko going off-course */}
          <div style={{ ...centerCol, gap: 14 }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: CPJ.charcoal }}>
              Biko Nyasar ke Kaktus!
            </span>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 152px)',
                gridTemplateRows: 'repeat(3, 148px)',
                gap: 10,
              }}
            >
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => {
                  const isStart = r === 1 && c === 0;
                  const isMid = r === 1 && c === 1;
                  const isWrong = r === 2 && c === 1;
                  const isGoal = r === 0 && c === 2;

                  return (
                    <div
                      key={`${r}-${c}`}
                      style={{
                        borderRadius: 18,
                        background: isWrong ? CORAL_SOFT : isGoal ? SUNNY_SOFT : isStart ? SKY_SOFT : '#F8FAFC',
                        border: isWrong ? `3.5px solid ${CPJ.coral}` : `2.5px solid ${CPJ.charcoal}`,
                        ...centerCol,
                        position: 'relative',
                      }}
                    >
                      {isStart && (
                        <>
                          <BikoDetectiveToken size={74} />
                          <span style={{ fontSize: 14, fontWeight: 800, color: '#1D4ED8' }}>START</span>
                        </>
                      )}
                      {isMid && (
                        <div style={{ ...centerCol, gap: 4 }}>
                          <SimpleArrowSvg dir="right" size={30} color={CPJ.sky} />
                          <SimpleArrowSvg dir="down" size={34} color={CPJ.coral} />
                        </div>
                      )}
                      {isWrong && (
                        <div style={{ ...row, gap: 6 }}>
                          <BikoDetectiveToken size={64} confused />
                          <CactusPhoto size={72} />
                        </div>
                      )}
                      {isGoal && <FlagPhoto size={86} />}
                    </div>
                  );
                }),
              )}
            </div>
          </div>

          {/* Right: Clean Open Static Explanation (zero button-like boxes) */}
          <div style={{ ...centerCol, gap: 28, padding: '10px 12px' }}>
            <div style={{ ...row, gap: 16 }}>
              <BugPhoto size={86} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 38, fontWeight: 800, color: '#B91C1C' }}>
                  Bug = Salah Kode
                </span>
                <span style={{ fontSize: 23, fontWeight: 700, color: CPJ.muted }}>
                  Panah salah bikin nyasar
                </span>
              </div>
            </div>

            <div style={{ ...centerCol, gap: 12 }}>
              <ConnectedBlockChain dirs={['right', 'down']} size={112} bugIndex={1} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#B91C1C' }}>
                Panah Bawah salah arah!
              </span>
            </div>

            <div
              style={{
                width: '100%',
                borderTop: '3px dashed #CBD5E1',
                paddingTop: 18,
                ...row,
                justifyContent: 'center',
                gap: 12,
              }}
            >
              <FlagPhoto size={54} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: '#047857' }}>
                Harusnya naik ke Atas menuju Finis!
              </span>
            </div>
          </div>
        </div>
      }
      descTitle="Apa Itu Bug?"
      bullets={[
        <>
          <InlineHighlight color={CPJ.coralLight}>Bug</InlineHighlight> = kode salah
        </>,
        <>
          Bikin karakter <InlineHighlight>nyasar</InlineHighlight>
        </>,
        <>Ayo perbaiki!</>,
      ]}
      mascot="thinking"
      mascotAlt="Biko berpikir mencari bug"
    />
  );
};

// ============================================================================
// SLIDE 03 — Cara Debugging (Statis: Cari, Lepas dari Rangkaian, & Buang!)
// ============================================================================
const Slide03JurusDebugging: Page = () => {
  useScopedStyles();

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Cara <Highlight color={CPJ.tealLight}>Perbaiki Kode!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 20,
            alignItems: 'stretch',
          }}
        >
          {/* Step 1: Cari Blok Bug */}
          <div
            style={{
              borderRadius: 28,
              background: SKY_SOFT,
              padding: '26px 18px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ ...row, gap: 10 }}>
              <span
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 99,
                  background: CPJ.sky,
                  border: `3px solid ${CPJ.charcoal}`,
                  color: CPJ.white,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 24,
                  fontWeight: 700,
                  ...centerCol,
                }}
              >
                1
              </span>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>
                Cari Bug
              </span>
            </div>

            <div style={{ ...centerCol, gap: 22 }}>
              <MagnifierPhoto size={108} />
              <ConnectedBlockChain dirs={['right', 'down']} size={96} bugIndex={1} />
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, color: '#1D4ED8', textAlign: 'center' }}>
              Temukan panah salah
            </span>
          </div>

          {/* Step 2: Lepas & Buang */}
          <div
            style={{
              borderRadius: 28,
              background: CORAL_SOFT,
              padding: '26px 18px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ ...row, gap: 10 }}>
              <span
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 99,
                  background: CPJ.coral,
                  border: `3px solid ${CPJ.charcoal}`,
                  color: CPJ.white,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 24,
                  fontWeight: 700,
                  ...centerCol,
                }}
              >
                2
              </span>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>
                Lepas &amp; Buang
              </span>
            </div>

            {/* Visual detachment: Right separated from Down + Arrow down into Trashbin */}
            <div style={{ ...centerCol, gap: 10 }}>
              <div style={{ ...row, alignItems: 'center', gap: 28 }}>
                <ScratchJrBlockImg dir="right" size={88} />
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <ScratchJrBlockImg dir="down" size={88} bugOverlay style={{ transform: 'rotate(12deg)' }} />
                  <SimpleArrowSvg dir="down" size={28} color={CPJ.coral} />
                  <TrashPhoto size={104} />
                </div>
              </div>
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, color: '#B91C1C', textAlign: 'center' }}>
              Lepaskan lalu buang
            </span>
          </div>

          {/* Step 3: Sambung Blok Benar */}
          <div
            style={{
              borderRadius: 28,
              background: TEAL_SOFT,
              padding: '26px 18px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ ...row, gap: 10 }}>
              <span
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 99,
                  background: CPJ.teal,
                  border: `3px solid ${CPJ.charcoal}`,
                  color: CPJ.white,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 24,
                  fontWeight: 700,
                  ...centerCol,
                }}
              >
                3
              </span>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>
                Pasang Benar
              </span>
            </div>

            <div style={{ ...centerCol, gap: 22 }}>
              <div style={{ ...row, gap: 10 }}>
                <CheckBadgeSvg size={44} />
                <StarPhoto size={96} />
              </div>
              <ConnectedBlockChain dirs={['right', 'up']} size={100} />
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, color: '#047857', textAlign: 'center' }}>
              Sambung panah tepat!
            </span>
          </div>
        </div>
      }
      descTitle="3 Langkah Debugging:"
      bullets={[
        <>
          1. <InlineHighlight color={CPJ.skyLight}>Cari</InlineHighlight> blok bug
        </>,
        <>
          2. <InlineHighlight color={CPJ.coralLight}>Lepas &amp; buang</InlineHighlight>
        </>,
        <>
          3. <InlineHighlight color={CPJ.tealLight}>Sambung</InlineHighlight> blok benar
        </>,
      ]}
      mascot="detective"
      mascotAlt="Biko detektif menjelaskan debugging"
    />
  );
};

// ============================================================================
// SLIDE 04 — Kasus Detektif #1: Langkahnya Kebanyakan! (Kelinci & Wortel Asli)
// ============================================================================
const Slide04Kasus1: Page = () => {
  useScopedStyles();
  const [fixed, setFixed] = useState(false);

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Langkahnya <Highlight color={CPJ.lavenderLight}>Kebanyakan!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div style={{ ...row, justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Kelinci ke Wortel
            </span>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setFixed((f) => !f)}
              style={actionBtnStyle(fixed ? CPJ.coral : CPJ.teal)}
            >
              {fixed ? <ResetIconSvg size={20} color={CPJ.white} /> : <PlayTriangleSvg size={18} />}
              <span>{fixed ? 'Lihat Bug' : 'Buang & Perbaiki!'}</span>
            </button>
          </div>

          {/* 4-Step Track */}
          <div
            style={{
              flex: 1,
              ...row,
              justifyContent: 'center',
              gap: 18,
              background: '#F8FAFC',
              padding: '24px 18px',
              borderRadius: 24,
            }}
          >
            <div style={{ width: 185, height: 200, borderRadius: 22, background: SKY_SOFT, border: `2.5px solid ${CPJ.charcoal}`, ...centerCol, gap: 6 }}>
              <BunnyPhoto size={108} />
              <span style={{ fontSize: 17, fontWeight: 800, color: '#1D4ED8' }}>START</span>
            </div>

            <div style={{ width: 185, height: 200, borderRadius: 22, background: TEAL_SOFT, border: `2.5px dashed ${CPJ.teal}`, ...centerCol, gap: 8 }}>
              <SimpleArrowSvg dir="right" size={40} color="#047857" />
              <span style={{ fontSize: 19, fontWeight: 800, color: '#047857' }}>Langkah 1</span>
            </div>

            <div
              style={{
                width: 196,
                height: 200,
                borderRadius: 22,
                background: SUNNY_SOFT,
                border: fixed ? `4px solid ${CPJ.teal}` : `2.5px solid ${CPJ.charcoal}`,
                ...centerCol,
                gap: 6,
              }}
            >
              {fixed ? (
                <>
                  <div style={{ ...row, gap: 4 }}>
                    <BunnyPhoto size={86} />
                    <CarrotPhoto size={74} />
                  </div>
                  <span style={{ fontSize: 18, fontWeight: 800, color: '#047857' }}>PAS! (2x Kanan)</span>
                </>
              ) : (
                <>
                  <CarrotPhoto size={108} />
                  <span style={{ fontSize: 17, fontWeight: 800, color: '#B45309' }}>WORTEL</span>
                </>
              )}
            </div>

            {!fixed && (
              <div
                style={{
                  width: 178,
                  height: 200,
                  borderRadius: 22,
                  background: CORAL_SOFT,
                  border: `3px dashed ${CPJ.coral}`,
                  ...centerCol,
                  gap: 6,
                }}
              >
                <BunnyPhoto size={86} />
                <span style={{ fontSize: 17, fontWeight: 800, color: '#B91C1C' }}>BABLAS!</span>
              </div>
            )}
          </div>

          {/* Connected ScratchJr Code Bar (no boxes around blocks) */}
          <div
            style={{
              padding: '14px 26px',
              borderRadius: 22,
              background: fixed ? TEAL_SOFT : CORAL_SOFT,
              border: `2.5px solid ${fixed ? CPJ.teal : CPJ.coral}`,
              ...row,
              justifyContent: 'space-between',
            }}
          >
            <div style={{ ...row, gap: 18 }}>
              <ConnectedBlockChain dirs={fixed ? ['right', 'right'] : ['right', 'right']} size={84} />
              {!fixed && (
                <div style={{ ...row, gap: 10 }}>
                  <ScratchJrBlockImg dir="right" size={84} bugOverlay />
                  <TrashPhoto size={64} />
                </div>
              )}
            </div>

            <div style={{ ...row, gap: 10 }}>
              {fixed ? <CheckBadgeSvg size={28} /> : <CrossBadgeSvg size={28} />}
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: fixed ? '#047857' : '#B91C1C' }}>
                {fixed ? 'Pas 2 langkah!' : 'Panah ke-3 dibuang!'}
              </span>
            </div>
          </div>
        </div>
      }
      descTitle={fixed ? 'Kode Pas!' : 'Kasus #1:'}
      bullets={[
        <>
          Cuma butuh <InlineHighlight>2 kanan</InlineHighlight>
        </>,
        <>
          Buang <InlineHighlight color={CPJ.coralLight}>1 panah</InlineHighlight> berlebih
        </>,
      ]}
      mascot="thumbs-up"
      mascotAlt="Biko memberi jempol"
    />
  );
};

// ============================================================================
// SLIDE 05 — Ayo Tebak: Blok Mana yang Salah? (Target Bintang Asli!)
// ============================================================================
const Slide05AyoTebak: Page = () => {
  useScopedStyles();
  const [choice, setChoice] = useState<'b1' | 'b2' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Blok Mana yang <Highlight color={CPJ.pinkLight}>Salah?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          {/* Top Map + Connected Code Sequence (clear non-button layout) */}
          <div
            style={{
              ...row,
              justifyContent: 'center',
              gap: 38,
              padding: '14px 24px',
              borderRadius: 22,
              background: '#F8FAFC',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 98px)',
                gridTemplateRows: 'repeat(3, 62px)',
                gap: 8,
              }}
            >
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => {
                  const isStart = r === 1 && c === 0;
                  const isAfterRight = r === 1 && c === 1;
                  const isWrongDown = r === 2 && c === 1;
                  const isStar = r === 0 && c === 2;

                  return (
                    <div
                      key={`${r}-${c}`}
                      style={{
                        borderRadius: 12,
                        background: isWrongDown ? CORAL_SOFT : isStar ? SUNNY_SOFT : isStart ? SKY_SOFT : CPJ.white,
                        border: `2px solid ${CPJ.charcoal}`,
                        ...centerCol,
                      }}
                    >
                      {isStart && <BikoDetectiveToken size={46} />}
                      {isAfterRight && <SimpleArrowSvg dir="right" size={24} />}
                      {isWrongDown && <SimpleArrowSvg dir="down" size={24} color={CPJ.coral} />}
                      {isStar && <StarPhoto size={48} />}
                    </div>
                  );
                }),
              )}
            </div>

            <div style={{ ...centerCol, gap: 10 }}>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
                Urutan Kode:
              </span>
              <ConnectedBlockChain dirs={['right', 'down']} size={92} bugIndex={choice === 'b2' ? 1 : undefined} />
            </div>
          </div>

          {/* Middle 2 Interactive Choice Buttons */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, flex: 1 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('b1')}
              style={{
                borderRadius: 28,
                background: choice === 'b1' ? CORAL_SOFT : CPJ.white,
                border: `4px solid ${choice === 'b1' ? CPJ.coral : CPJ.sky}`,
                boxShadow: choice === 'b1' ? `0 0 0 5px ${CPJ.coral}` : CPJ.softShadow,
                padding: 18,
                ...centerCol,
                justifyContent: 'space-between',
                animation: choice === 'b1' ? 'cpj8-shake 0.35s ease' : undefined,
              }}
            >
              <span style={{ fontSize: 19, fontWeight: 800, color: '#1D4ED8', letterSpacing: '0.05em' }}>
                PILIHAN A
              </span>
              <ScratchJrBlockImg dir="right" size={102} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
                Blok 1 (Kanan)
              </span>
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('b2')}
              style={{
                borderRadius: 28,
                background: choice === 'b2' ? TEAL_SOFT : CPJ.white,
                border: `4px solid ${choice === 'b2' ? CPJ.teal : CPJ.coral}`,
                boxShadow: choice === 'b2' ? `0 0 0 5px ${CPJ.teal}` : CPJ.softShadow,
                padding: 18,
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 19, fontWeight: 800, color: '#B91C1C', letterSpacing: '0.05em' }}>
                PILIHAN B
              </span>
              <ScratchJrBlockImg dir="down" size={102} bugOverlay={choice === 'b2'} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
                Blok 2 (Bawah)
              </span>
            </button>
          </div>

          {/* Bottom Feedback */}
          <div
            style={{
              padding: '13px 24px',
              borderRadius: 18,
              background: choice === 'b2' ? TEAL_SOFT : choice === 'b1' ? CORAL_SOFT : SUNNY_SOFT,
              border: `2.5px solid ${choice === 'b2' ? CPJ.teal : choice === 'b1' ? CPJ.coral : CPJ.sunny}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
              ...row,
              justifyContent: 'center',
              gap: 10,
            }}
          >
            {choice === 'b2' && <CheckBadgeSvg size={26} />}
            {choice === 'b1' && <CrossBadgeSvg size={26} />}
            <span>
              {choice === 'b2'
                ? 'Betul! Blok 2 salah turun — harusnya panah Atas!'
                : choice === 'b1'
                  ? 'Blok 1 sudah benar! Coba cek blok ke-2!'
                  : 'Klik Pilihan A atau B yang merupakan Bug!'}
            </span>
          </div>
        </div>
      }
      descTitle={choice === 'b2' ? 'Tepat!' : 'Ayo Tebak!'}
      bullets={[
        <>
          Biko malah <InlineHighlight color={CPJ.coralLight}>turun</InlineHighlight>
        </>,
        <>
          Menjauhi <InlineHighlight>Bintang</InlineHighlight>
        </>,
      ]}
      mascot={choice === 'b2' ? 'thumbs-up' : 'thinking'}
      mascotAlt="Biko menunggu tebakanmu"
    />
  );
};

// ============================================================================
// SLIDE 06 — Kasus Detektif #2: Salah Belok Nabrak Batu! (Foto Asli)
// ============================================================================
const Slide06Kasus2: Page = () => {
  useScopedStyles();
  const [fixed, setFixed] = useState(false);

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Salah Belok <Highlight color={CPJ.tealLight}>Nabrak Batu!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
          <div style={{ ...row, justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Peta Labirin 3×3
            </span>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setFixed((f) => !f)}
              style={actionBtnStyle(fixed ? CPJ.coral : CPJ.teal)}
            >
              {fixed ? <ResetIconSvg size={20} color={CPJ.white} /> : <PlayTriangleSvg size={18} />}
              <span>{fixed ? 'Lihat Bug' : 'Ganti Blok!'}</span>
            </button>
          </div>

          <div
            style={{
              flex: 1,
              ...row,
              gap: 32,
              justifyContent: 'center',
              alignItems: 'center',
              background: '#F8FAFC',
              borderRadius: 24,
              padding: 18,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 148px)',
                gridTemplateRows: 'repeat(3, 134px)',
                gap: 10,
              }}
            >
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => {
                  const isStart = r === 1 && c === 0;
                  const isRock = r === 1 && c === 1;
                  const isDetour = r === 0 && c === 0;
                  const isFlag = r === 0 && c === 1;
                  const isCactus = r === 2 && c === 2;

                  return (
                    <div
                      key={`${r}-${c}`}
                      style={{
                        borderRadius: 18,
                        background: isRock
                          ? CORAL_SOFT
                          : fixed && (isDetour || isFlag)
                            ? TEAL_SOFT
                            : isFlag
                              ? SUNNY_SOFT
                              : CPJ.white,
                        border: fixed && isDetour ? `3.5px dashed ${CPJ.teal}` : `2.5px solid ${CPJ.charcoal}`,
                        ...centerCol,
                      }}
                    >
                      {isStart && !fixed && <BikoDetectiveToken size={74} confused />}
                      {isStart && fixed && (
                        <div style={{ ...row, gap: 6, fontSize: 17, fontWeight: 800, color: '#047857' }}>
                          <span>START</span>
                          <SimpleArrowSvg dir="up" size={20} color="#047857" />
                        </div>
                      )}
                      {isRock && (
                        <div style={centerCol}>
                          <RockPhoto size={78} />
                          {!fixed && <span style={{ fontSize: 14, fontWeight: 800, color: '#B91C1C' }}>BATU!</span>}
                        </div>
                      )}
                      {isDetour && fixed && <SimpleArrowSvg dir="right" size={34} color="#047857" />}
                      {isFlag && !fixed && <FlagPhoto size={78} />}
                      {isFlag && fixed && (
                        <div style={{ ...row, gap: 4 }}>
                          <BikoDetectiveToken size={62} />
                          <FlagPhoto size={62} />
                        </div>
                      )}
                      {isCactus && <CactusPhoto size={76} />}
                    </div>
                  );
                }),
              )}
            </div>

            {/* Clean Static Code Comparison (no fake button borders) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 26, width: 320, alignItems: 'center' }}>
              <div style={{ ...centerCol, gap: 10 }}>
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: '#B91C1C' }}>
                  Kode Salah:
                </span>
                <ScratchJrBlockImg dir="right" size={90} bugOverlay />
              </div>

              <div style={{ width: '80%', borderTop: '3px dashed #CBD5E1' }} />

              <div style={{ ...centerCol, gap: 10 }}>
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: '#047857' }}>
                  Kode Benar:
                </span>
                <ConnectedBlockChain dirs={['up', 'right']} size={92} />
              </div>
            </div>
          </div>

          <div
            style={{
              padding: '12px 20px',
              borderRadius: 18,
              background: fixed ? TEAL_SOFT : CORAL_SOFT,
              border: `2.5px solid ${fixed ? CPJ.teal : CPJ.coral}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
              color: fixed ? '#047857' : '#B91C1C',
              ...row,
              justifyContent: 'center',
              gap: 10,
            }}
          >
            {fixed ? <CheckBadgeSvg size={26} /> : <CrossBadgeSvg size={26} />}
            <span>{fixed ? 'Naik lalu kanan, aman ke finis!' : 'Langsung kanan nabrak batu!'}</span>
          </div>
        </div>
      }
      descTitle={fixed ? 'Aman ke Finis!' : 'Kasus #2:'}
      bullets={[
        <>
          Langsung kanan <InlineHighlight color={CPJ.coralLight}>nabrak batu</InlineHighlight>
        </>,
        <>
          Ganti <InlineHighlight color={CPJ.tealLight}>atas lalu kanan</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk jalur belok aman"
    />
  );
};

// ============================================================================
// SLIDE 07 — Tips Detektif Kode (Statis, Minim Teks, Tanpa Kotak Menyerupai Tombol)
// ============================================================================
const Slide07Tips: Page = () => {
  useScopedStyles();

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Sikap <Highlight color={CPJ.sunnyBright}>Detektif Hebat!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 28,
            alignItems: 'stretch',
          }}
        >
          <div
            style={{
              background: TEAL_SOFT,
              borderRadius: 28,
              padding: '28px 24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{ ...row, gap: 10 }}>
              <CheckBadgeSvg size={32} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: '#047857' }}>
                BOLEH
              </span>
            </div>

            <div style={{ ...row, gap: 14, alignItems: 'center' }}>
              <MagnifierPhoto size={102} />
              <ConnectedBlockChain dirs={['up', 'right']} size={92} />
            </div>

            <div style={{ ...centerCol, gap: 8, textAlign: 'center' }}>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
                Tetap tenang
              </span>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#047857' }}>
                Cek kode satu-satu
              </span>
            </div>
          </div>

          <div
            style={{
              background: CORAL_SOFT,
              borderRadius: 28,
              padding: '28px 24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{ ...row, gap: 10 }}>
              <CrossBadgeSvg size={32} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: '#B91C1C' }}>
                JANGAN
              </span>
            </div>

            <div style={{ ...row, gap: 14, alignItems: 'center' }}>
              <BikoDetectiveToken size={118} confused />
              <BugPhoto size={86} />
            </div>

            <div style={{ ...centerCol, gap: 8, textAlign: 'center' }}>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
                Jangan sedih
              </span>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#B91C1C' }}>
                Jangan menyerah!
              </span>
            </div>
          </div>
        </div>
      }
      descTitle="Sikap Detektif:"
      bullets={[
        <>
          <InlineHighlight color={CPJ.tealLight}>Tenang</InlineHighlight> cek satu-satu
        </>,
        <>
          Jangan <InlineHighlight color={CPJ.coralLight}>menyerah</InlineHighlight>
        </>,
      ]}
      mascot="thumbs-up"
      mascotAlt="Biko memberi jempol"
    />
  );
};

// ============================================================================
// SLIDE 08 — Misi Praktik: Game Tangkap Semua Bug! (Blok Nyambung Tanpa Kotak)
// ============================================================================
const Slide08MisiPraktik: Page = () => {
  useScopedStyles();
  const [slots, setSlots] = useState<(Dir | null)[]>(['right', 'down', 'up']);
  const [bikoPos, setBikoPos] = useState<[number, number]>([2, 0]);
  const [trail, setTrail] = useState<Record<string, Dir>>({});
  const [activeSlot, setActiveSlot] = useState<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'running' | 'win' | 'bug'>('idle');
  const [message, setMessage] = useState('Klik blok Bug (tengah) untuk buang, lalu ganti!');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const isBugInSlot = (idx: number, dir: Dir | null) => idx === 1 && dir === 'down';

  const replaceEmptyOrBug = (dir: Dir) => {
    if (status === 'running') return;
    const emptyIdx = slots.findIndex((s) => s === null);
    if (emptyIdx !== -1) {
      const next = [...slots];
      next[emptyIdx] = dir;
      setSlots(next);
      setStatus('idle');
      setBikoPos([2, 0]);
      setTrail({});
      setActiveSlot(null);
      setMessage('Blok tersambung! Klik "Jalan!" ya.');
      return;
    }
    if (slots[1] === 'down') {
      const next = [...slots];
      next[1] = dir;
      setSlots(next);
      setStatus('idle');
      setBikoPos([2, 0]);
      setTrail({});
      setActiveSlot(null);
      setMessage('Blok ke-2 diganti! Klik "Jalan!"');
    }
  };

  const removeSlot = (idx: number) => {
    if (status === 'running') return;
    const next = [...slots];
    next[idx] = null;
    setSlots(next);
    setStatus('idle');
    setBikoPos([2, 0]);
    setTrail({});
    setActiveSlot(null);
    setMessage(`Blok ${idx + 1} dibuang! Pilih panah pengganti.`);
  };

  const resetBug = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setSlots(['right', 'down', 'up']);
    setBikoPos([2, 0]);
    setTrail({});
    setActiveSlot(null);
    setStatus('idle');
    setMessage('Klik blok Bug (tengah) untuk buang, lalu ganti!');
  };

  const handleDropSlot = (idx: number) => (e: DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (status === 'running') return;
    const dir = e.dataTransfer.getData('text/plain') as Dir;
    if (!DIR_META[dir]) return;
    const next = [...slots];
    next[idx] = dir;
    setSlots(next);
    setStatus('idle');
    setBikoPos([2, 0]);
    setTrail({});
    setActiveSlot(null);
    setMessage('Blok terpasang! Klik "Jalan!"');
  };

  const runDebugCode = () => {
    if (status === 'running') return;
    const activeSteps = slots
      .map((dir, slotIdx) => (dir ? { dir, slotIdx } : null))
      .filter((x): x is { dir: Dir; slotIdx: number } => x !== null);

    if (activeSteps.length === 0) {
      setMessage('Pasang blok panah dulu ya!');
      return;
    }

    if (timerRef.current) window.clearTimeout(timerRef.current);
    setStatus('running');
    setBikoPos([2, 0]);
    setTrail({});
    setActiveSlot(null);
    setMessage('Detektif Biko berjalan...');

    const obstacles = new Set(['1,0', '2,2']);
    let r = 2;
    let c = 0;
    const curTrail: Record<string, Dir> = {};

    const stepNext = (i: number) => {
      if (i >= activeSteps.length) {
        setActiveSlot(null);
        if (r === 0 && c === 1) {
          setStatus('win');
          setMessage('Yeay! Bug hilang & sampai Finis!');
        } else {
          setStatus('bug');
          setMessage('Belum sampai Finis! Cek lagi bloknya.');
        }
        return;
      }

      const step = activeSteps[i];
      setActiveSlot(step.slotIdx);
      const nr = r + DIR_META[step.dir].dr;
      const nc = c + DIR_META[step.dir].dc;

      if (nr < 0 || nr > 2 || nc < 0 || nc > 2) {
        setStatus('bug');
        setMessage(`Bug di Blok ${i + 1}: keluar peta!`);
        return;
      }

      if (obstacles.has(`${nr},${nc}`)) {
        setStatus('bug');
        setMessage(`Bug di Blok ${i + 1}: nabrak rintangan!`);
        return;
      }

      curTrail[`${r},${c}`] = step.dir;
      r = nr;
      c = nc;
      setTrail({ ...curTrail });
      setBikoPos([r, c]);

      if (r === 0 && c === 1) {
        timerRef.current = window.setTimeout(() => {
          setActiveSlot(null);
          setStatus('win');
          setMessage('Yeay! Debugging Sukses! Sampai Finis!');
        }, 300);
        return;
      }

      timerRef.current = window.setTimeout(() => stepNext(i + 1), 480);
    };

    timerRef.current = window.setTimeout(() => stepNext(0), 220);
  };

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight color={CPJ.skyLight}>Tangkap Semua Bug!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'grid',
            gridTemplateColumns: '420px 1fr',
            gap: 24,
            alignItems: 'center',
          }}
        >
          {/* Left 3x3 Grid */}
          <div
            style={{
              background: '#F0FDF4',
              borderRadius: 24,
              padding: 16,
              ...centerCol,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 124px)',
                gridTemplateRows: 'repeat(3, 134px)',
                gap: 10,
              }}
            >
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => {
                  const key = `${r},${c}`;
                  const hasBiko = bikoPos[0] === r && bikoPos[1] === c;
                  const isCactus = r === 1 && c === 0;
                  const isRock = r === 2 && c === 2;
                  const isGoal = r === 0 && c === 1;
                  const trailDir = trail[key];

                  return (
                    <div
                      key={key}
                      style={{
                        borderRadius: 18,
                        background: isCactus || isRock ? CORAL_SOFT : isGoal ? SUNNY_SOFT : trailDir ? TEAL_SOFT : CPJ.white,
                        border: hasBiko ? `3.5px solid ${CPJ.sky}` : `2.5px solid ${CPJ.charcoal}`,
                        boxShadow: hasBiko ? `0 0 0 4px ${CPJ.sunnyBright}` : undefined,
                        ...centerCol,
                        position: 'relative',
                      }}
                    >
                      {r === 2 && c === 0 && (
                        <span
                          style={{
                            position: 'absolute',
                            top: 5,
                            left: 7,
                            padding: '1px 7px',
                            borderRadius: 7,
                            background: '#DBEAFE',
                            fontFamily: 'var(--osd-font-display)',
                            fontSize: 12,
                            fontWeight: 700,
                            color: '#1D4ED8',
                          }}
                        >
                          Start
                        </span>
                      )}
                      {isCactus && <CactusPhoto size={78} />}
                      {isRock && <RockPhoto size={76} />}
                      {isGoal && !hasBiko && <FlagPhoto size={84} />}
                      {!hasBiko && trailDir && <ScratchJrBlockImg dir={trailDir} size={50} />}
                      {hasBiko && (
                        <BikoDetectiveToken
                          size={84}
                          confused={status === 'bug'}
                          style={{ animation: status === 'win' ? 'cpj-hop 1s ease-in-out infinite' : undefined }}
                        />
                      )}
                    </div>
                  );
                }),
              )}
            </div>
          </div>

          {/* Right Controls: Connected Box-Free Slots + Bare ScratchJr Palette */}
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '8px 0' }}>
            <div>
              <div style={{ ...row, gap: 10, marginBottom: 10 }}>
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700 }}>
                  1. Klik Blok Salah untuk Buang:
                </span>
                <TrashPhoto size={44} />
              </div>

              {/* Box-Free Connected Slots Track */}
              <div
                style={{
                  minHeight: 132,
                  padding: '14px 20px',
                  borderRadius: 22,
                  background: '#F8FAFC',
                  border: `2.5px solid ${status === 'win' ? CPJ.teal : CPJ.charcoal}`,
                  ...row,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                {slots.map((dir, idx) => {
                  const isActiveSlot = activeSlot === idx;
                  const prevFilled = idx > 0 && slots[idx - 1] !== null && dir !== null;
                  return (
                    <button
                      key={idx}
                      type="button"
                      className="cpj-card-btn"
                      onClick={() => removeSlot(idx)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={handleDropSlot(idx)}
                      aria-label={dir ? `Buang blok ${DIR_META[dir].label} ke-${idx + 1}` : `Slot kosong ${idx + 1}`}
                      style={{
                        position: 'relative',
                        zIndex: isActiveSlot ? 20 : slots.length - idx + (isBugInSlot(idx, dir) ? 4 : 0),
                        marginLeft: prevFilled ? -18 : idx > 0 ? 10 : 0,
                        width: dir ? undefined : 92,
                        height: dir ? undefined : 98,
                        borderRadius: dir ? 0 : 18,
                        background: dir ? 'transparent' : '#E2E8F0',
                        border: dir ? 'none' : '3px dashed #64748B',
                        padding: 0,
                        transform: isActiveSlot ? 'scale(1.1) translateY(-3px)' : undefined,
                        transition: 'margin-left 180ms ease, transform 160ms ease',
                        ...centerCol,
                      }}
                      title="Klik untuk membuang blok"
                    >
                      {dir ? (
                        <ScratchJrBlockImg dir={dir} size={102} bugOverlay={isBugInSlot(idx, dir)} />
                      ) : (
                        <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700, color: '#64748B' }}>
                          {idx + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, display: 'block', marginBottom: 10 }}>
                2. Pilih Panah Pengganti:
              </span>
              <div style={{ ...row, justifyContent: 'center', gap: 18 }}>
                {(['up', 'down', 'left', 'right'] as Dir[]).map((d) => (
                  <button
                    key={d}
                    type="button"
                    draggable
                    className="cpj-card-btn"
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', d)}
                    onClick={() => replaceEmptyOrBug(d)}
                    aria-label={`Pilih panah ${DIR_META[d].label}`}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      padding: 4,
                      ...centerCol,
                      gap: 4,
                    }}
                  >
                    <ScratchJrBlockImg dir={d} size={90} />
                    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 17, fontWeight: 700, color: CPJ.charcoal }}>
                      {DIR_META[d].label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: 16,
                  background: status === 'win' ? TEAL_SOFT : status === 'bug' ? CORAL_SOFT : SUNNY_SOFT,
                  border: `2.5px solid ${status === 'win' ? CPJ.teal : status === 'bug' ? CPJ.coral : CPJ.sunny}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 21,
                  fontWeight: 700,
                  ...row,
                  justifyContent: 'center',
                  gap: 10,
                }}
              >
                {status === 'win' && <CheckBadgeSvg size={24} />}
                {status === 'bug' && <CrossBadgeSvg size={24} />}
                <span>{message}</span>
              </div>

              <div style={{ ...row, gap: 14 }}>
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={runDebugCode}
                  style={{ ...actionBtnStyle(CPJ.teal), flex: 1, fontSize: 24, padding: '13px 20px' }}
                >
                  <PlayTriangleSvg size={20} />
                  <span>{status === 'running' ? 'Berjalan...' : 'Jalan!'}</span>
                </button>
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={resetBug}
                  style={{ ...actionBtnStyle(CPJ.white, CPJ.charcoal), fontSize: 22, padding: '13px 22px' }}
                >
                  <ResetIconSvg size={20} />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      }
      descTitle="3 Langkah:"
      bullets={[
        <>
          Buang blok <InlineHighlight color={CPJ.coralLight}>Bug</InlineHighlight>
        </>,
        <>
          Ganti panah <InlineHighlight color={CPJ.tealLight}>Atas</InlineHighlight>
        </>,
        <>Klik Jalan!</>,
      ]}
      mascot={status === 'win' ? 'jump' : 'detective'}
      mascotAlt="Biko detektif siap membantu"
    />
  );
};

// ============================================================================
// SLIDE 09 — Penutup (Hanya Satu Foto Anak Juara Detektif!)
// ============================================================================
const Slide09Lencana: Page = () => (
  <StandardSlide
    theme="celebrate"
    title={
      <>
        Hebat! Kamu <Highlight color={CPJ.sunnyBright}>Detektif Kode!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', minHeight: 0, ...centerCol }}>
        <div
          style={{
            width: '61%',
            height: '94%',
            minHeight: 0,
            borderRadius: 30,
            background: 'linear-gradient(180deg, #FEF9C3 0%, #ECFDF5 100%)',
            border: `4px solid ${CPJ.sunny}`,
            boxShadow: CPJ.softShadow,
            padding: 18,
            display: 'grid',
            gridTemplateRows: 'minmax(0, 1fr) auto',
            justifyItems: 'center',
            gap: 14,
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 22, overflow: 'hidden', background: CPJ.white }}>
            <img
              src={imgAnakJuara}
              alt="Anak detektif kode meraih piala dan medali"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
            />
          </div>
          <div
            style={{
              padding: '10px 28px',
              borderRadius: 18,
              background: CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 28,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Lencana Detektif Bug!
          </div>
        </div>
      </div>
    }
    descTitle="Kamu Bisa:"
    bullets={[
      <>
        Temukan <InlineHighlight color={CPJ.coralLight}>Bug</InlineHighlight>
      </>,
      <>
        Lepas &amp; buang <InlineHighlight>blok salah</InlineHighlight>
      </>,
      <>
        Perbaiki kode <InlineHighlight color={CPJ.tealLight}>tepat!</InlineHighlight>
      </>,
    ]}
    mascot="jump"
    mascotAlt="Biko melompat gembira"
  />
);

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Halo Detektif Kode Cilik! Di Pertemuan 8 hari ini, misi kita adalah menemukan blok perintah yang salah (Bug), melepaskannya, lalu memperbaikinya (Debugging) supaya karakter sampai ke tujuan!`,

  `Apa itu Bug?
Bug adalah kode panah yang salah di urutan perintah. Contohnya di layar: karena ada panah Bawah yang salah, Biko malah belok dan nyasar ke kaktus, padahal seharusnya naik ke Atas menuju bendera finis!`,

  `Bagaimana cara memperbaiki kode yang ada Bug-nya?
1. Cari blok yang ada Bug-nya.
2. Lepaskan blok salah itu dari rangkaian kode lalu buang ke tong sampah.
3. Sambungkan blok panah yang benar!`,

  `Kasus Detektif #1: Langkahnya Kebanyakan!
Kelinci hanya butuh 2 langkah kanan untuk sampai ke wortel, tapi ada 3 panah sehingga kelinci bablas. Klik "Buang & Perbaiki!" untuk melihat perubahannya.`,

  `Permainan Cepat! Lihat peta Bintang dan barisan kodenya:
Blok 1 (Kanan) atau Blok 2 (Bawah) yang bikin Biko menjauh dari Bintang? Klik Pilihan A atau B!`,

  `Kasus Detektif #2: Salah Belok Nabrak Batu!
Kode langsung kanan bikin Biko menabrak batu. Klik "Ganti Blok!" untuk melihat kode Atas lalu Kanan yang aman melewati batu menuju finis.`,

  `Sikap Detektif Hebat:
Kalau karakter nyasar saat mencoba kode, tetap tenang dan cek blok satu per satu. Jangan sedih dan jangan menyerah ya!`,

  `Waktunya praktik Game Tangkap Semua Bug!
Klik blok ke-2 yang ada kumbang Bug-nya untuk membuangnya, lalu pasang panah Atas sebagai pengganti sehingga rantai kode menjadi Kanan → Atas → Atas, lalu klik Jalan!`,

  `Selamat untuk semua Detektif Kode cilik!
Kamu resmi meraih Lencana Detektif Bug karena sudah pintar mencari dan memperbaiki kode!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 8 — Aduh Karakternya Nyasar!',
  createdAt: '2026-11-13T17:30:00.000Z',
};

export default [
  Slide01Cover,
  Slide02ApaItuBug,
  Slide03JurusDebugging,
  Slide04Kasus1,
  Slide05AyoTebak,
  Slide06Kasus2,
  Slide07Tips,
  Slide08MisiPraktik,
  Slide09Lencana,
] satisfies Page[];
