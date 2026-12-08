import { Fragment, useEffect, useId, useRef, useState, type CSSProperties, type DragEvent } from 'react';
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

import imgSlide21 from '../../Gambar/slide 2.1.png';
import imgSlide3 from '../../Gambar/slide 3.png';
import imgSlide4 from '../../Gambar/slide 4.png';
import imgSlide51 from '../../Gambar/slide 5.1.png';
import imgSlide52 from '../../Gambar/slide 5.2.png';
import imgSlide61 from '../../Gambar/slide 6.1.png';
import imgSlide62 from '../../Gambar/slide 6.2.png';

// ============================================================================
// Scoped Keyframes (only those needed by interactive visuals)
// ============================================================================
const SLIDE_ID = 'pertemuan-9-jurus-kode-ringkas';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj9-shake {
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

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const CORAL_SOFT = '#FEF2F2';
const TEAL_SOFT = '#ECFDF5';
const SUNNY_SOFT = '#FEF9C3';
const SKY_SOFT = '#EFF6FF';
const CARD_BORDER = '#CBD5E1';
const SPACE_DARK = '#1E293B';

const row: CSSProperties = { display: 'flex', alignItems: 'center' };
const centerCol: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
};

// ============================================================================
// Pertemuan 9 Clean Visual Assets & ScratchJr Blocks
// ============================================================================
type Dir = 'up' | 'down' | 'left' | 'right';

const DIR_ORDER: Dir[] = ['right', 'left', 'up', 'down'];

const DIR_META: Record<Dir, { label: string; rot: number }> = {
  right: { label: 'Kanan', rot: 0 },
  left: { label: 'Kiri', rot: 180 },
  up: { label: 'Atas', rot: -90 },
  down: { label: 'Bawah', rot: 90 },
};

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
      strokeWidth={3.6}
      strokeLinecap="round"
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

const ScratchImageFrame = ({
  src,
  alt,
  caption,
  bg = 'transparent',
  borderColor = 'transparent',
  padding = 0,
  imgStyle,
  style,
}: {
  src: string;
  alt: string;
  caption?: string;
  bg?: string;
  borderColor?: string;
  padding?: number;
  imgStyle?: CSSProperties;
  style?: CSSProperties;
}) => (
  <figure
    style={{
      margin: 0,
      background: bg,
      borderRadius: 16,
      border: borderColor === 'transparent' ? 'none' : `2.5px solid ${borderColor}`,
      padding,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      boxSizing: 'border-box',
      ...style,
    }}
  >
    <img
      src={src}
      alt={alt}
      style={{
        display: 'block',
        maxWidth: '100%',
        maxHeight: '100%',
        objectFit: 'contain',
        borderRadius: 12,
        ...imgStyle,
      }}
    />
    {caption && (
      <figcaption
        style={{
          fontSize: 17,
          fontWeight: 800,
          color: CPJ.muted,
          textAlign: 'center',
        }}
      >
        {caption}
      </figcaption>
    )}
  </figure>
);

const LoopArrowBlock = ({
  dir,
  size = 76,
  stepNum = 1,
  active = false,
  labelText,
  onClick,
}: {
  dir: Dir;
  size?: number;
  stepNum?: number | null;
  active?: boolean;
  labelText?: string;
  onClick?: () => void;
}) => {
  const m = DIR_META[dir];
  const w = Math.round(size * 1.12);
  const h = size;
  const rawUid = useId();
  const uid = rawUid.replace(/:/g, '');

  const svgGraphic = (
    <svg
      width={w}
      height={h}
      viewBox="0 0 104 92"
      fill="none"
      style={{ display: 'block', overflow: 'visible' }}
    >
      <defs>
        <linearGradient id={`sjr-blue-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5CD3FF" />
          <stop offset="100%" stopColor="#18A4F8" />
        </linearGradient>
      </defs>

      {active && (
        <rect
          x={4}
          y={2}
          width={92}
          height={86}
          rx={18}
          fill="none"
          stroke={CPJ.sunny}
          strokeWidth={5}
        />
      )}

      <path
        d="M 18 8 H 76 Q 84 8 84 16 V 24 C 98 20 98 52 84 48 V 56 Q 84 64 76 64 H 18 Q 10 64 10 56 V 48 C 23 52 23 20 10 24 V 16 Q 10 8 18 8 Z"
        fill={`url(#sjr-blue-${uid})`}
        stroke="#0369A1"
        strokeWidth={3.2}
        strokeLinejoin="round"
      />
      <path d="M 20 12.5 H 74" stroke="rgba(255,255,255,0.55)" strokeWidth={2.5} strokeLinecap="round" />

      <g transform={`rotate(${m.rot} 49 36)`}>
        <rect x="24" y="29" width="5.5" height="14" rx="2.75" fill={CPJ.white} />
        <rect x="33" y="28" width="6.5" height="16" rx="3" fill={CPJ.white} />
        <path
          d="M 43 30 H 56 V 22 L 73 36 L 56 50 V 42 H 43 Z"
          fill={CPJ.white}
          stroke="#0369A1"
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
      </g>

      {stepNum !== null && (
        <g>
          <rect
            x="29"
            y="57"
            width="40"
            height="24"
            rx="12"
            fill={CPJ.white}
            stroke="#94A3B8"
            strokeWidth={2.5}
          />
          <text
            x="49"
            y="74"
            textAnchor="middle"
            fill="#475569"
            fontSize="15"
            fontWeight="800"
            fontFamily="var(--osd-font-body), sans-serif"
          >
            {stepNum}
          </text>
        </g>
      )}
    </svg>
  );

  const wrapperStyle: CSSProperties = {
    display: 'inline-flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
    padding: 0,
    border: 'none',
    background: 'transparent',
    flexShrink: 0,
  };

  const labelEl = labelText ? (
    <span
      style={{
        fontSize: 13,
        fontWeight: 800,
        color: active ? '#0369A1' : CPJ.muted,
        lineHeight: 1.1,
      }}
    >
      {labelText}
    </span>
  ) : null;

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="cpj-card-btn"
        style={wrapperStyle}
        aria-label={`Pilih blok ${m.label}`}
      >
        {svgGraphic}
        {labelEl}
      </button>
    );
  }

  return (
    <div style={wrapperStyle} aria-label={`Blok ScratchJr ${m.label}`}>
      {svgGraphic}
      {labelEl}
    </div>
  );
};

const RepeatHugBlock = ({
  count,
  dir = 'right',
  scale = 1,
  detached = false,
  wrongNumber = false,
  onCountClick,
}: {
  count: number;
  dir?: Dir;
  scale?: number;
  detached?: boolean;
  wrongNumber?: boolean;
  onCountClick?: () => void;
}) => {
  const m = DIR_META[dir];
  const w = Math.round(238 * scale);
  const h = Math.round(118 * scale);
  const rawUid = useId();
  const uid = rawUid.replace(/:/g, '');

  return (
    <div
      style={{
        position: 'relative',
        width: w,
        height: h,
        flexShrink: 0,
      }}
      aria-label={`Blok ScratchJr Ulangi ${count} kali arah ${m.label}`}
    >
      <svg
        width={w}
        height={h}
        viewBox="0 0 238 118"
        fill="none"
        style={{ display: 'block', overflow: 'visible' }}
      >
        <defs>
          <linearGradient id={`sjr-orange-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={wrongNumber ? '#FDA4AF' : '#FFD43B'} />
            <stop offset="100%" stopColor={wrongNumber ? '#F43F5E' : '#F59E0B'} />
          </linearGradient>
          <linearGradient id={`sjr-inner-blue-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5CD3FF" />
            <stop offset="100%" stopColor="#18A4F8" />
          </linearGradient>
        </defs>

        <path
          d="M 22 10 H 204 Q 214 10 214 20 V 35 C 230 31 230 63 214 59 V 72 Q 214 82 204 82 H 146 Q 138 82 138 72 V 63 C 152 67 152 35 138 39 V 30 Q 138 22 130 22 H 58 Q 50 22 50 30 V 39 C 62 35 62 67 50 63 V 72 Q 50 82 42 82 H 22 Q 12 82 12 72 V 59 C 26 63 26 31 12 35 V 20 Q 12 10 22 10 Z"
          fill={`url(#sjr-orange-${uid})`}
          stroke={wrongNumber ? '#9F1239' : '#B45309'}
          strokeWidth={3.2}
          strokeLinejoin="round"
        />
        <path d="M 24 14.5 H 202" stroke="rgba(255,255,255,0.5)" strokeWidth={2.5} strokeLinecap="round" />

        {detached ? (
          <g>
            <rect
              x="54"
              y="26"
              width="82"
              height="52"
              rx="10"
              fill="rgba(255,255,255,0.8)"
              stroke="#B91C1C"
              strokeWidth={2.4}
              strokeDasharray="6 4"
            />
            <text
              x="95"
              y="57"
              textAnchor="middle"
              fill="#B91C1C"
              fontSize="15"
              fontWeight="800"
              fontFamily="var(--osd-font-display), sans-serif"
            >
              Kosong!
            </text>
          </g>
        ) : (
          <g>
            <path
              d="M 56 23 H 132 Q 140 23 140 31 V 39 C 154 35 154 67 140 63 V 71 Q 140 79 132 79 H 56 Q 48 79 48 71 V 63 C 62 67 62 35 48 39 V 31 Q 48 23 56 23 Z"
              fill={`url(#sjr-inner-blue-${uid})`}
              stroke="#0369A1"
              strokeWidth={3}
              strokeLinejoin="round"
            />
            <path d="M 58 27.5 H 130" stroke="rgba(255,255,255,0.5)" strokeWidth={2.2} strokeLinecap="round" />
            <g transform={`rotate(${m.rot} 97 51)`}>
              <rect x="72" y="44" width="5.5" height="14" rx="2.75" fill={CPJ.white} />
              <rect x="81" y="43" width="6.5" height="16" rx="3" fill={CPJ.white} />
              <path
                d="M 91 45 H 104 V 37 L 121 51 L 104 65 V 57 H 91 Z"
                fill={CPJ.white}
                stroke="#0369A1"
                strokeWidth={1.6}
                strokeLinejoin="round"
              />
            </g>
            <rect x="74" y="72" width="44" height="24" rx="12" fill={CPJ.white} stroke="#94A3B8" strokeWidth={2.5} />
            <text
              x="96"
              y="89"
              textAnchor="middle"
              fill="#475569"
              fontSize="15"
              fontWeight="800"
              fontFamily="var(--osd-font-body), sans-serif"
            >
              1
            </text>
          </g>
        )}

        <path
          d="M 176 62 C 194 62 197 34 176 34 H 171 V 26 L 156 38.5 L 171 51 V 43 H 176 C 186 43 185 53 176 53 H 168"
          fill={CPJ.white}
          stroke={wrongNumber ? '#9F1239' : '#B45309'}
          strokeWidth={2}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>

      {onCountClick ? (
        <button
          type="button"
          onClick={onCountClick}
          className="cpj-card-btn"
          style={{
            position: 'absolute',
            left: Math.round(154 * scale),
            top: Math.round(70 * scale),
            width: Math.round(48 * scale),
            height: Math.round(28 * scale),
            borderRadius: 99,
            background: '#0EA5E9',
            border: `2.5px solid ${CPJ.charcoal}`,
            boxShadow: CPJ.softShadow,
            fontFamily: 'var(--osd-font-display)',
            fontSize: Math.round(17 * scale),
            fontWeight: 700,
            color: CPJ.white,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 0,
          }}
          aria-label={`Ubah angka ulangi (${count})`}
        >
          {count}
        </button>
      ) : (
        <div
          style={{
            position: 'absolute',
            left: Math.round(154 * scale),
            top: Math.round(70 * scale),
            width: Math.round(48 * scale),
            height: Math.round(28 * scale),
            borderRadius: 99,
            background: CPJ.white,
            border: `2.5px solid ${wrongNumber ? '#B91C1C' : '#94A3B8'}`,
            fontFamily: 'var(--osd-font-body)',
            fontSize: Math.round(16 * scale),
            fontWeight: 800,
            color: wrongNumber ? '#B91C1C' : '#475569',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxSizing: 'border-box',
          }}
        >
          {count}
        </div>
      )}
    </div>
  );
};

const BikoTokenSvg = ({
  size = 64,
  tired = false,
  style,
}: {
  size?: number;
  tired?: boolean;
  style?: CSSProperties;
}) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={style}>
    <circle cx="20" cy="28" r="9" fill="#D97706" stroke={CPJ.charcoal} strokeWidth={3.2} />
    <circle cx="60" cy="28" r="9" fill="#D97706" stroke={CPJ.charcoal} strokeWidth={3.2} />
    <circle cx="40" cy="44" r="24" fill="#F59E0B" stroke={CPJ.charcoal} strokeWidth={3.4} />
    <ellipse cx="40" cy="49" rx="17" ry="14" fill="#FEF3C7" />
    <circle cx="32" cy="43" r="3.4" fill={CPJ.charcoal} />
    <circle cx="48" cy="43" r="3.4" fill={CPJ.charcoal} />
    <circle cx="33" cy="41.8" r="1.1" fill={CPJ.white} />
    <circle cx="49" cy="41.8" r="1.1" fill={CPJ.white} />
    <ellipse cx="40" cy="49" rx="4.5" ry="3.2" fill={CPJ.charcoal} />
    {tired ? (
      <>
        <path d="M58 26 Q66 32 62 38 Q56 36 58 26 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2} />
        <path d="M33 57 Q40 52 47 57" stroke={CPJ.coral} strokeWidth={2.8} strokeLinecap="round" />
      </>
    ) : (
      <path d="M34 54.5 Q40 60 46 54.5" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinecap="round" />
    )}
  </svg>
);

const StarSvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <path
      d="M40 10 L48 30 L70 32 L53 46 L58 68 L40 56 L22 68 L27 46 L10 32 L32 30 Z"
      fill={CPJ.sunny}
      stroke={CPJ.charcoal}
      strokeWidth={3.8}
      strokeLinejoin="round"
    />
  </svg>
);

const ChestSvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <ellipse cx="40" cy="67" rx="26" ry="5.5" fill="#FDE68A" />
    <rect x="14" y="34" width="52" height="30" rx="8" fill="#B45309" stroke={CPJ.charcoal} strokeWidth={3.4} />
    <path d="M14 36 C14 20, 66 20, 66 36 Z" fill="#D97706" stroke={CPJ.charcoal} strokeWidth={3.4} />
    <rect x="24" y="24" width="8" height="40" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <rect x="48" y="24" width="8" height="40" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <rect x="34" y="36" width="12" height="14" rx="4" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2.6} />
  </svg>
);

const RockSvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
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

const MagicWandSvg = ({ size = 50 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <line x1="16" y1="64" x2="52" y2="28" stroke={CPJ.charcoal} strokeWidth={9} strokeLinecap="round" />
    <line x1="16" y1="64" x2="52" y2="28" stroke={CPJ.lavender} strokeWidth={4.5} strokeLinecap="round" />
    <path
      d="M54 8 L58 20 L70 22 L61 30 L63 42 L54 36 L45 42 L47 30 L38 22 L50 20 Z"
      fill={CPJ.sunny}
      stroke={CPJ.charcoal}
      strokeWidth={3.2}
      strokeLinejoin="round"
    />
  </svg>
);

const actionBtnStyle = (bg: string, color = CPJ.white): CSSProperties => ({
  padding: '10px 22px',
  borderRadius: 16,
  background: bg,
  color,
  border: `2.5px solid ${CPJ.charcoal}`,
  boxShadow: CPJ.softShadow,
  fontFamily: 'var(--osd-font-display)',
  fontSize: 21,
  fontWeight: 700,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
});

// ============================================================================
// SLIDE 01 — Cover (Fokus Judul Besar + Blok Ulangi ScratchJr)
// ============================================================================
const Slide01Cover: Page = () => (
  <CleanCanvas theme="cover">
    <div
      style={{
        ...abs(96, 112, 720, 860),
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <h1
        style={{
          margin: 0,
          fontFamily: 'var(--osd-font-display)',
          fontSize: 120,
          fontWeight: 800,
          lineHeight: 1.04,
          letterSpacing: '-0.025em',
          color: CPJ.charcoal,
          textShadow: '0 4px 0 rgba(255,255,255,0.9)',
        }}
      >
        Jurus Kode
        <br />
        <span
          style={{
            display: 'inline-block',
            marginTop: 10,
            background: CPJ.sunnyBright,
            padding: '4px 30px 12px',
            borderRadius: 24,
            border: `4.5px solid ${CPJ.charcoal}`,
            boxShadow: '0 8px 0 rgba(30,30,44,0.16)',
          }}
        >
          Ringkas!
        </span>
      </h1>
    </div>

    <WhiteBox
      left={846}
      top={156}
      width={615}
      height={750}
      padding={34}
      borderColor={CPJ.sunny}
      style={{ borderRadius: 44, ...centerCol, justifyContent: 'space-around', gap: 20 }}
    >
      <ScratchImageFrame
        src={imgSlide4}
        alt="Blok Repeat 4 dengan keypad angka di ScratchJr"
        caption="Blok Ulangi & Keypad Angka di ScratchJr"
        imgStyle={{ maxHeight: 240 }}
        style={{ width: '100%' }}
      />

      <ScratchImageFrame
        src={imgSlide21}
        alt="Blok Repeat 3 memeluk blok panah kanan"
        caption="Pelukan Oranye: Ulangi Gerak Kanan 3 Kali"
        imgStyle={{ maxHeight: 210 }}
        style={{ width: '92%' }}
      />
    </WhiteBox>

    <BikoCorner pose="wave" alt="Biko menyapa" width={390} right={52} bottom={20} />
  </CleanCanvas>
);

// ============================================================================
// SLIDE 03 — Wah, Kodenya Kepanjangan! (Uses slide 3.png + Interactive Track)
// ============================================================================
const Slide03Masalah: Page = () => {
  const [step, setStep] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const walkFive = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setStep(0);
    const tick = (s: number) => {
      timerRef.current = window.setTimeout(() => {
        setStep(s);
        if (s < 5) tick(s + 1);
      }, 340);
    };
    tick(1);
  };

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Wah, Kodenya <Highlight color={CPJ.sunnyBright}>Kepanjangan!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
          <ScratchImageFrame
            src={imgSlide3}
            alt="Tampilan ScratchJr tema luar angkasa dengan 5 blok panah kanan"
            imgStyle={{ width: '100%', height: 310, objectFit: 'contain' }}
            style={{ width: '100%' }}
          />

          <div
            style={{
              padding: '8px 4px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              flex: 1,
              justifyContent: 'space-between',
            }}
          >
            <div style={{ ...row, justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700 }}>
                Simulasi 5 Langkah ke Bintang
              </span>
              <button
                type="button"
                className="cpj-card-btn"
                onClick={walkFive}
                style={actionBtnStyle(CPJ.sky)}
              >
                <span>Jalan 5 Langkah</span>
              </button>
            </div>

            <div
              style={{
                ...row,
                justifyContent: 'space-between',
                gap: 10,
                background: '#0F172A',
                padding: '10px 14px',
                borderRadius: 16,
                border: `2.5px solid ${CPJ.charcoal}`,
              }}
            >
              {[0, 1, 2, 3, 4, 5].map((idx) => {
                const isHeroHere = step === idx;
                const isStar = idx === 5;
                const visited = idx > 0 && idx <= step;
                return (
                  <div
                    key={idx}
                    style={{
                      flex: 1,
                      height: 76,
                      borderRadius: 12,
                      background: isStar ? SUNNY_SOFT : visited ? '#CCFBF1' : '#1E293B',
                      border: `2px solid ${visited || isStar ? CPJ.charcoal : '#475569'}`,
                      ...centerCol,
                    }}
                  >
                    {isHeroHere && <BikoTokenSvg size={54} tired={step >= 3 && step < 5} />}
                    {isStar && !isHeroHere && <StarSvg size={54} />}
                    {!isHeroHere && !isStar && (
                      <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 18, color: '#94A3B8' }}>
                        {idx === 0 ? 'START' : idx}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div style={{ ...row, justifyContent: 'center' }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <div key={n} style={{ marginLeft: n === 1 ? 0 : -11 }}>
                  <LoopArrowBlock dir="right" size={68} stepNum={1} active={step === n} />
                </div>
              ))}
            </div>
          </div>
        </div>
      }
      descTitle="Kenapa Repot?"
      bullets={[
        <>
          Butuh <InlineHighlight>5 langkah kanan</InlineHighlight>
        </>,
        <>
          Layar penuh &amp; <InlineHighlight color={CPJ.coralLight}>capek</InlineHighlight>
        </>,
        <>Bisa jadi 1 blok?</>,
      ]}
      mascot="thinking"
      mascotAlt="Biko berpikir mencari cara ringkas"
    />
  );
};

// ============================================================================
// SLIDE 04 — Ini Namanya Blok Ulangi! (Uses slide 4.png + Keypad Demo)
// ============================================================================
const Slide04BlokUlangi: Page = () => {
  const [count, setCount] = useState(4);
  const [demoDir, setDemoDir] = useState<Dir>('right');

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Ini Namanya <Highlight color={CPJ.tealLight}>Blok Ulangi!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'grid',
            gridTemplateColumns: '340px 1fr',
            gap: 28,
            padding: '12px 0',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              height: '100%',
              padding: 12,
              ...centerCol,
              gap: 22,
            }}
          >
            <RepeatHugBlock count={count} dir={demoDir} scale={1.36} onCountClick={() => setCount((c) => (c >= 8 ? 1 : c + 1))} />
            <div
              style={{
                fontFamily: 'var(--osd-font-display)',
                fontSize: 26,
                fontWeight: 700,
                color: CPJ.charcoal,
                textAlign: 'center',
              }}
            >
              Jalan {DIR_META[demoDir].label} {count} kali
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', height: '100%', gap: 16 }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 27, fontWeight: 700 }}>
              Atur Angka &amp; Arah Blok Ulangi:
            </span>

            <div style={{ ...row, gap: 18, flexWrap: 'wrap' }}>
              <div style={{ ...row, gap: 12 }}>
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setCount((c) => Math.max(1, c - 1))}
                  style={{ ...actionBtnStyle(CPJ.coral), width: 54, height: 54, padding: 0, fontSize: 30 }}
                  aria-label="Kurangi angka ulangi"
                >
                  -
                </button>
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, minWidth: 84, textAlign: 'center' }}>
                  {count} Kali
                </span>
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setCount((c) => Math.min(8, c + 1))}
                  style={{ ...actionBtnStyle(CPJ.teal), width: 54, height: 54, padding: 0, fontSize: 30 }}
                  aria-label="Tambah angka ulangi"
                >
                  +
                </button>
              </div>

              <div style={{ width: 2, height: 48, background: CARD_BORDER }} />

              <div style={{ ...row, gap: 10 }}>
                {DIR_ORDER.map((d) => (
                  <LoopArrowBlock
                    key={d}
                    dir={d}
                    size={60}
                    active={demoDir === d}
                    labelText={DIR_META[d].label}
                    onClick={() => setDemoDir(d)}
                  />
                ))}
              </div>
            </div>

            <div
              style={{
                padding: '8px 0',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <span style={{ fontSize: 21, fontWeight: 800, color: '#0369A1' }}>
                Sama dengan {count} blok {DIR_META[demoDir].label} berderet:
              </span>
              <div style={{ ...row, flexWrap: 'wrap' }}>
                {Array.from({ length: count }).map((_, i) => (
                  <div key={i} style={{ marginLeft: i === 0 ? 0 : -13 }}>
                    <LoopArrowBlock dir={demoDir} size={76} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      }
      descTitle="Cara Kerja:"
      bullets={[
        <>
          Peluk <InlineHighlight color={CPJ.skyLight}>1 blok arah</InlineHighlight>
        </>,
        <>
          Pilih angka di <InlineHighlight>keypad</InlineHighlight>
        </>,
        <>
          Layar jadi <InlineHighlight color={CPJ.tealLight}>rapi</InlineHighlight>
        </>,
      ]}
      mascot="thumbs-up"
      mascotAlt="Biko memberi jempol"
    />
  );
};

// ============================================================================
// SLIDE 05 — Sulap Kode: 5 Langkah Panjang vs Ringkas! (Uses slide 5.2 & 5.1)
// ============================================================================
const Slide05SulapKode: Page = () => {
  const [transformed, setTransformed] = useState(false);

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Ubah 5 Blok Jadi <Highlight color={CPJ.lavenderLight}>Super Ringkas!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div
            style={{
              flex: 1,
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr',
              gap: 24,
              alignItems: 'center',
            }}
          >
            {/* Left: Kode Lama (Panjang) */}
            <div style={{ ...centerCol, gap: 18, padding: '8px 12px', textAlign: 'center' }}>
              <span style={{ fontSize: 18, fontWeight: 800, color: '#B91C1C', letterSpacing: '0.05em' }}>
                KODE LAMA (PANJANG)
              </span>
              <h4 style={{ margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>
                5 Panah Berderet
              </h4>
              <ScratchImageFrame
                src={imgSlide52}
                alt="5 blok panah kanan berderet di ScratchJr"
                imgStyle={{ width: '100%', height: 185, objectFit: 'contain' }}
              />
              <span style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>
                Menyusun 5 blok bikin penuh!
              </span>
            </div>

            {/* Vertical Divider */}
            <div style={{ width: 0, height: '82%', borderLeft: '3.5px dashed #CBD5E1' }} />

            {/* Right: Kode Baru (Ringkas!) */}
            <div
              style={{
                ...centerCol,
                gap: 18,
                padding: '8px 12px',
                textAlign: 'center',
                opacity: transformed ? 1 : 0.25,
                filter: transformed ? 'none' : 'grayscale(0.45) brightness(0.86)',
                transition: 'opacity 220ms ease, filter 220ms ease',
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 800, color: '#047857', letterSpacing: '0.05em' }}>
                KODE BARU (RINGKAS!)
              </span>
              <h4 style={{ margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>
                Cuma 1 Blok Ulangi 5
              </h4>
              <ScratchImageFrame
                src={imgSlide51}
                alt="1 blok Repeat 5 memeluk blok panah kanan di ScratchJr"
                imgStyle={{ width: '100%', height: 185, objectFit: 'contain' }}
              />
              <span style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>
                Tetap maju 5 langkah kanan!
              </span>
            </div>
          </div>

          <div style={{ ...row, justifyContent: 'center', gap: 18 }}>
            <MagicWandSvg size={44} />
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setTransformed((t) => !t)}
              style={{ ...actionBtnStyle(CPJ.lavender), padding: '12px 28px', fontSize: 23 }}
            >
              <span>{transformed ? 'Sembunyikan Perbandingan' : 'Bandingkan Kode Ringkas!'}</span>
            </button>
            <MagicWandSvg size={44} />
          </div>
        </div>
      }
      descTitle="Sulap Kode:"
      bullets={[
        <>
          Dulu susun <InlineHighlight color={CPJ.coralLight}>5 blok</InlineHighlight>
        </>,
        <>
          Kini cuma <InlineHighlight color={CPJ.tealLight}>1 Blok Ulangi</InlineHighlight>
        </>,
        <>Gerak tetap 5 langkah!</>,
      ]}
      mascot="thumbs-up"
      mascotAlt="Biko senang melihat kode ringkas"
    />
  );
};

// ============================================================================
// SLIDE 06 — Ayo Tebak: Harus Diulang Berapa Kali? (Uses slide 6.1 & 6.2)
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [choice, setChoice] = useState<2 | 3 | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Harus Diulang <Highlight color={CPJ.pinkLight}>Berapa Kali?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div
            style={{
              padding: '8px 0',
              ...centerCol,
              gap: 12,
            }}
          >
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700 }}>
              Hitung langkah dari Start ke Bintang:
            </span>
            <div style={{ ...row, justifyContent: 'center', gap: 14 }}>
              {[0, 1, 2, 3].map((idx) => (
                <Fragment key={idx}>
                  <div
                    style={{
                      width: 175,
                      height: 100,
                      borderRadius: 18,
                      background: idx === 0 ? SKY_SOFT : idx === 3 ? SUNNY_SOFT : TEAL_SOFT,
                      border: `2.5px solid ${CPJ.charcoal}`,
                      ...centerCol,
                    }}
                  >
                    {idx === 0 && <BikoTokenSvg size={68} />}
                    {idx === 3 && <StarSvg size={68} />}
                    {(idx === 1 || idx === 2) && (
                      <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, color: '#047857' }}>
                        Langkah {idx}
                      </span>
                    )}
                  </div>
                  {idx < 3 && <SimpleArrowSvg dir="right" size={26} />}
                </Fragment>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, flex: 1 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice(2)}
              style={{
                borderRadius: 26,
                background: choice === 2 ? CORAL_SOFT : CPJ.white,
                border: `3.5px solid ${choice === 2 ? CPJ.coral : CPJ.sky}`,
                boxShadow: choice === 2 ? `0 0 0 5px ${CPJ.coral}` : CPJ.softShadow,
                padding: 20,
                ...centerCol,
                justifyContent: 'space-between',
                animation: choice === 2 ? 'cpj9-shake 0.35s ease' : undefined,
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 800, color: '#1D4ED8', letterSpacing: '0.05em' }}>
                PILIHAN A
              </span>
              <ScratchImageFrame
                src={imgSlide61}
                alt="Blok Repeat 2 di ScratchJr"
                imgStyle={{ width: 320, height: 155 }}
              />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
                Ulangi 2 Kali {choice === 2 ? '(Kurang 1)' : ''}
              </span>
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice(3)}
              style={{
                borderRadius: 26,
                background: choice === 3 ? TEAL_SOFT : CPJ.white,
                border: `3.5px solid ${choice === 3 ? CPJ.teal : CPJ.tealLight}`,
                boxShadow: choice === 3 ? `0 0 0 5px ${CPJ.teal}` : CPJ.softShadow,
                padding: 20,
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 800, color: '#047857', letterSpacing: '0.05em' }}>
                PILIHAN B
              </span>
              <ScratchImageFrame
                src={imgSlide62}
                alt="Blok Repeat 3 di ScratchJr"
                imgStyle={{ width: 320, height: 155 }}
              />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
                Ulangi 3 Kali
              </span>
            </button>
          </div>

          <div
            style={{
              padding: '8px 12px',
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
              color: choice === 3 ? '#047857' : choice === 2 ? '#B91C1C' : CPJ.charcoal,
              textAlign: 'center',
            }}
          >
            {choice === 3
              ? 'Hebat! Ulangi 3 kali ke kanan pas mencapai Bintang!'
              : choice === 2
                ? 'Kurang 1 langkah lagi! Coba hitung dari Start ke Bintang.'
                : 'Hitung jumlah kotaknya, lalu klik Pilihan A atau Pilihan B!'}
          </div>
        </div>
      }
      descTitle={choice === 3 ? 'Benar! 3 Kali!' : choice === 2 ? 'Kurang 1 Lagi!' : 'Ayo Hitung!'}
      bullets={[
        <>
          Hitung kotak ke <InlineHighlight>Bintang</InlineHighlight>
        </>,
        <>
          Pilih angka <InlineHighlight color={CPJ.tealLight}>yang pas</InlineHighlight>
        </>,
        <>Klik Pilihan A atau B</>,
      ]}
      mascot={choice === 3 ? 'thumbs-up' : 'thinking'}
      mascotAlt="Biko menunggu tebakanmu"
    />
  );
};

// ============================================================================
// SLIDE 07 — Jurus Gabungan: Ulangi & Belok! (Interaktif Drag & Drop / Klik)
// ============================================================================
type GabungPiece = 'repeat3' | 'up';

const Slide07UlangiBelok: Page = () => {
  const [slots, setSlots] = useState<(GabungPiece | null)[]>([null, null]);
  const [step, setStep] = useState(0);
  const [activeSlot, setActiveSlot] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string>('Tarik atau klik blok untuk menyusun urutan!');
  const [status, setStatus] = useState<'idle' | 'running' | 'win' | 'oops'>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const placePiece = (piece: GabungPiece, targetIdx?: number) => {
    if (status === 'running') return;
    setSlots((prev) => {
      const next = [...prev];
      const existing = next.indexOf(piece);
      if (existing !== -1) next[existing] = null;
      if (targetIdx !== undefined) {
        next[targetIdx] = piece;
      } else {
        const emptyIdx = next.findIndex((s) => s === null);
        if (emptyIdx !== -1) next[emptyIdx] = piece;
      }
      return next;
    });
    setStep(0);
    setActiveSlot(null);
    setStatus('idle');
    setFeedback('Siap! Klik "Jalankan Kode!" untuk mencoba.');
  };

  const clearSlot = (idx: number) => {
    if (status === 'running') return;
    setSlots((prev) => {
      const next = [...prev];
      next[idx] = null;
      return next;
    });
    setStep(0);
    setActiveSlot(null);
    setStatus('idle');
    setFeedback('Tarik atau klik blok untuk menyusun urutan!');
  };

  const handleDropSlot = (idx: number) => (e: DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const piece = e.dataTransfer.getData('text/plain') as GabungPiece;
    if (piece === 'repeat3' || piece === 'up') {
      placePiece(piece, idx);
    }
  };

  const runCode = () => {
    if (status === 'running') return;
    if (timerRef.current) window.clearTimeout(timerRef.current);

    if (!slots[0] || !slots[1]) {
      setStatus('oops');
      setFeedback('Susun dulu 2 blok ke kotak urutan!');
      return;
    }

    setStep(0);
    setStatus('running');

    if (slots[0] === 'repeat3' && slots[1] === 'up') {
      setFeedback('Ulangi 3 kali kanan, lalu belok atas...');
      const tick = (s: number) => {
        timerRef.current = window.setTimeout(() => {
          setStep(s);
          setActiveSlot(s <= 3 ? 0 : 1);
          if (s < 4) {
            tick(s + 1);
          } else {
            setStatus('win');
            setFeedback('Belok Atas selesai — Dapat Harta!');
          }
        }, 420);
      };
      tick(1);
    } else {
      setActiveSlot(0);
      setStatus('oops');
      setFeedback('Ups! Belok Atas dulu menabrak batu! Susun Ulangi 3 dulu ya.');
    }
  };

  const coords: [number, number][] = [
    [2, 0],
    [2, 1],
    [2, 2],
    [2, 3],
    [1, 3],
  ];
  const [br, bc] = coords[step];

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Jurus Gabungan: <Highlight color={CPJ.tealLight}>Ulangi &amp; Belok!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '460px 1fr', gap: 24, alignItems: 'center' }}>
          {/* Left: 4x3 Maze Map */}
          <div style={{ ...centerCol, gap: 12 }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 108px)',
                gridTemplateRows: 'repeat(3, 108px)',
                gap: 8,
                justifyContent: 'center',
                alignContent: 'center',
              }}
            >
              {[0, 1, 2].map((r) =>
                [0, 1, 2, 3].map((c) => {
                  const isBikoHere = br === r && bc === c;
                  const isChest = r === 1 && c === 3;
                  const isLPath = r === 2 || (r === 1 && c === 3);
                  const isWall = !isLPath;

                  return (
                    <div
                      key={`${r}-${c}`}
                      style={{
                        borderRadius: 16,
                        background: isWall ? '#E2E8F0' : isChest ? SUNNY_SOFT : CPJ.white,
                        border: isLPath ? `2.5px dashed ${CPJ.teal}` : `2px solid ${CPJ.charcoal}`,
                        ...centerCol,
                        position: 'relative',
                      }}
                    >
                      {isWall && <RockSvg size={50} />}
                      {isChest && !isBikoHere && <ChestSvg size={60} />}
                      {!isBikoHere && r === 2 && (c === 1 || c === 2 || c === 3) && (
                        <SimpleArrowSvg dir={c === 3 ? 'up' : 'right'} size={24} color="#047857" />
                      )}
                      {isBikoHere && (
                        <div style={centerCol}>
                          <BikoTokenSvg size={66} tired={status === 'oops'} />
                          {step === 4 && (
                            <span
                              style={{
                                position: 'absolute',
                                top: -8,
                                right: -8,
                                padding: '2px 10px',
                                borderRadius: 99,
                                background: CPJ.sunny,
                                border: `2px solid ${CPJ.charcoal}`,
                                fontFamily: 'var(--osd-font-display)',
                                fontSize: 13,
                                fontWeight: 700,
                              }}
                            >
                              DAPAT!
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                }),
              )}
            </div>

            <div
              style={{
                fontFamily: 'var(--osd-font-display)',
                fontSize: 20,
                fontWeight: 700,
                color: status === 'win' ? '#047857' : status === 'oops' ? '#B91C1C' : CPJ.charcoal,
                textAlign: 'center',
              }}
            >
              {feedback}
            </div>
          </div>

          {/* Right: Enlarged Interactive Drag & Drop Builder */}
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '10px 0' }}>
            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, marginBottom: 10 }}>
                Pilih atau Tarik Blok:
              </div>
              <div style={{ ...row, gap: 22, alignItems: 'center' }}>
                <button
                  type="button"
                  draggable
                  className="cpj-card-btn"
                  onDragStart={(e) => e.dataTransfer.setData('text/plain', 'repeat3')}
                  onClick={() => placePiece('repeat3')}
                  style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'grab', opacity: slots.includes('repeat3') ? 0.45 : 1 }}
                  aria-label="Blok Ulangi 3 kali kanan"
                >
                  <RepeatHugBlock count={3} dir="right" scale={1.06} />
                </button>

                <button
                  type="button"
                  draggable
                  className="cpj-card-btn"
                  onDragStart={(e) => e.dataTransfer.setData('text/plain', 'up')}
                  onClick={() => placePiece('up')}
                  style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'grab', opacity: slots.includes('up') ? 0.45 : 1 }}
                  aria-label="Blok Belok Atas"
                >
                  <LoopArrowBlock dir="up" size={102} stepNum={1} labelText="Belok Atas" />
                </button>
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: CPJ.muted, marginBottom: 10 }}>
                Susun Urutan Kode (Klik untuk Hapus):
              </div>
              <div style={{ ...row, alignItems: 'flex-start', minHeight: 142 }}>
                {slots.map((piece, idx) => {
                  const prevFilled = idx > 0 && slots[0] !== null && piece !== null;
                  const isActive = activeSlot === idx;
                  const overlapPx = slots[0] === 'repeat3' ? -42 : -26;
                  return (
                    <button
                      key={idx}
                      type="button"
                      className="cpj-card-btn"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={handleDropSlot(idx)}
                      onClick={() => clearSlot(idx)}
                      style={{
                        padding: 0,
                        marginLeft: prevFilled ? overlapPx : idx > 0 ? 14 : 0,
                        zIndex: isActive ? 20 : slots.length - idx,
                        width: piece ? 'auto' : idx === 0 ? 248 : 136,
                        height: piece ? 'auto' : 126,
                        borderRadius: piece ? 0 : 20,
                        background: piece ? 'transparent' : 'rgba(255,255,255,0.65)',
                        border: piece ? 'none' : '3.5px dashed #94A3B8',
                        transform: isActive ? 'scale(1.06) translateY(-3px)' : 'none',
                        filter: isActive ? 'drop-shadow(0 0 10px #FDE047)' : 'none',
                        transition: 'transform 0.18s ease, filter 0.18s ease, margin-left 0.18s ease',
                        ...centerCol,
                        fontFamily: 'var(--osd-font-display)',
                        fontSize: 26,
                        fontWeight: 700,
                        color: CPJ.muted,
                      }}
                    >
                      {piece === 'repeat3' ? (
                        <RepeatHugBlock count={3} dir="right" scale={1.15} />
                      ) : piece === 'up' ? (
                        <LoopArrowBlock dir="up" size={136} stepNum={1} />
                      ) : (
                        `Blok ${idx + 1}`
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ ...row, gap: 14 }}>
              <button
                type="button"
                className="cpj-card-btn"
                onClick={runCode}
                style={{ ...actionBtnStyle(CPJ.teal), flex: 1, fontSize: 24, padding: '13px 20px' }}
              >
                <PlayTriangleSvg size={20} />
                <span>{status === 'running' ? 'Berjalan...' : 'Jalankan Kode!'}</span>
              </button>
              <button
                type="button"
                className="cpj-card-btn"
                onClick={() => {
                  if (timerRef.current) window.clearTimeout(timerRef.current);
                  setSlots([null, null]);
                  setStep(0);
                  setActiveSlot(null);
                  setStatus('idle');
                  setFeedback('Tarik atau klik blok untuk menyusun urutan!');
                }}
                style={{ ...actionBtnStyle(CPJ.white, CPJ.charcoal), fontSize: 22, padding: '13px 22px' }}
              >
                <ResetIconSvg size={20} />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>
      }
      descTitle="Gabung Blok:"
      bullets={[
        <>
          Pakai <InlineHighlight>Ulangi 3 kali</InlineHighlight> kanan
        </>,
        <>
          Sambung <InlineHighlight color={CPJ.tealLight}>Belok Atas</InlineHighlight>
        </>,
        <>Cuma 2 blok utama!</>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk kombinasi blok"
    />
  );
};

// ============================================================================
// SLIDE 08 — Rahasia Pakai Blok Ulangi (Reuses slide 2.1.png)
// ============================================================================
const Slide08Tips: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia Pakai <Highlight color={CPJ.sunnyBright}>Blok Ulangi!</Highlight>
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
            padding: '16px 12px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 33, fontWeight: 700, color: '#047857' }}>
            BOLEH Dilakukan
          </span>
          <ScratchImageFrame
            src={imgSlide21}
            alt="Contoh benar Blok Repeat 3 memeluk blok kanan di ScratchJr"
            caption="Panah rapi di dalam pelukan & angka pas"
            imgStyle={{ width: 340, height: 175 }}
            style={{ width: '100%' }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%', textAlign: 'center' }}>
            <div style={{ fontSize: 22, fontWeight: 700 }}>
              <InlineHighlight color={CPJ.tealLight}>Hitung langkah</InlineHighlight> lurus dulu
            </div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>
              Taruh panah <InlineHighlight>di dalam pelukan</InlineHighlight>
            </div>
          </div>
        </div>

        <div
          style={{
            borderLeft: '3px dashed #CBD5E1',
            padding: '16px 12px 16px 32px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 33, fontWeight: 700, color: '#B91C1C' }}>
            JANGAN Dilakukan
          </span>
          <div
            style={{
              width: '100%',
              padding: '12px 8px',
              ...centerCol,
              gap: 14,
            }}
          >
            <div style={{ ...row, gap: 10, alignItems: 'center' }}>
              <RepeatHugBlock count={9} detached wrongNumber scale={0.78} />
              <LoopArrowBlock dir="right" size={56} labelText="Terlepas" />
            </div>
            <div style={{ ...row, gap: 10 }}>
              <BikoTokenSvg size={54} tired />
              <RockSvg size={56} />
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%', textAlign: 'center' }}>
            <div style={{ fontSize: 22, fontWeight: 700 }}>
              Angka <InlineHighlight color={CPJ.coralLight}>kebesaran</InlineHighlight> menabrak!
            </div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>
              Jangan panah <InlineHighlight color={CPJ.coralLight}>terlepas di luar</InlineHighlight>
            </div>
          </div>
        </div>
      </div>
    }
    descTitle="Tips Blok Ulangi:"
    bullets={[
      <>
        Hitung <InlineHighlight color={CPJ.tealLight}>langkah lurus</InlineHighlight> dulu
      </>,
      <>
        Panah masuk <InlineHighlight>pelukan</InlineHighlight>
      </>,
      <>
        Jangan <InlineHighlight color={CPJ.coralLight}>kebesaran</InlineHighlight> angka
      </>,
    ]}
    mascot="thumbs-up"
    mascotAlt="Biko memberi jempol"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Labirin Kode Ringkas! (Blok Panah & Repeat Terpisah -> Disambung)
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [hasRepeat, setHasRepeat] = useState(false);
  const [repeatCount, setRepeatCount] = useState(3);
  const [loopDir, setLoopDir] = useState<Dir | null>(null);
  const [turnDir, setTurnDir] = useState<Dir | null>(null);
  const [bikoPos, setBikoPos] = useState<[number, number]>([2, 0]);
  const [status, setStatus] = useState<'idle' | 'running' | 'win' | 'oops'>('idle');
  const [message, setMessage] = useState('');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const resetGame = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setHasRepeat(false);
    setRepeatCount(3);
    setLoopDir(null);
    setTurnDir(null);
    setBikoPos([2, 0]);
    setStatus('idle');
    setMessage('');
  };

  const assignPiece = (piece: 'repeat' | Dir) => {
    if (status === 'running') return;
    if (piece === 'repeat') {
      setHasRepeat(true);
    } else if (!hasRepeat) {
      setTurnDir(piece);
    } else if (!loopDir) {
      setLoopDir(piece);
    } else {
      setTurnDir(piece);
    }
    setStatus('idle');
    setBikoPos([2, 0]);
    setMessage('');
  };

  const runMaze = () => {
    if (status === 'running') return;
    if (!hasRepeat || !loopDir || !turnDir) {
      setStatus('oops');
      setMessage('Susun dulu Blok Ulangi, panah di dalamnya, dan panah belok!');
      return;
    }
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setStatus('running');
    setBikoPos([2, 0]);
    setMessage('');

    const commands: Dir[] = [...Array(repeatCount).fill(loopDir), turnDir];
    const walls = new Set(['0,0', '0,1', '0,2', '0,3', '1,0', '1,1', '1,2']);
    let r = 2;
    let c = 0;

    const stepNext = (i: number) => {
      if (i >= commands.length) {
        if (r === 1 && c === 3) {
          setStatus('win');
          setMessage('Hore! Dapat Harta Karun!');
        } else {
          setStatus('oops');
          setMessage('Belum sampai! Cek lagi angka atau arahnya.');
        }
        return;
      }

      const d = commands[i];
      if (d === 'up') r -= 1;
      if (d === 'down') r += 1;
      if (d === 'left') c -= 1;
      if (d === 'right') c += 1;

      if (r < 0 || r > 2 || c < 0 || c > 3) {
        setStatus('oops');
        setMessage('Kelewatan! Angka terlalu besar.');
        return;
      }

      if (walls.has(`${r},${c}`)) {
        setStatus('oops');
        setMessage('Nabrak batu! Cek arah beloknya.');
        return;
      }

      setBikoPos([r, c]);

      if (r === 1 && c === 3) {
        setStatus('win');
        setMessage('Hore! Dapat Harta Karun!');
        return;
      }

      timerRef.current = window.setTimeout(() => stepNext(i + 1), 390);
    };

    timerRef.current = window.setTimeout(() => stepNext(0), 260);
  };

  const paletteDirs: Dir[] = ['up', 'down', 'left', 'right'];

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight color={CPJ.skyLight}>Labirin Kode Ringkas!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'grid',
            gridTemplateColumns: '420px 1fr',
            gap: 20,
            alignItems: 'center',
          }}
        >
          {/* Left: 4x3 Maze */}
          <div style={{ ...centerCol }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 98px)',
                gridTemplateRows: 'repeat(3, 120px)',
                gap: 8,
              }}
            >
              {[0, 1, 2].map((r) =>
                [0, 1, 2, 3].map((c) => {
                  const hasBiko = bikoPos[0] === r && bikoPos[1] === c;
                  const isChest = r === 1 && c === 3;
                  const isPath = r === 2 || isChest;
                  const isWall = !isPath;

                  return (
                    <div
                      key={`${r}-${c}`}
                      style={{
                        borderRadius: 16,
                        background: isWall ? '#E2E8F0' : isChest ? SUNNY_SOFT : CPJ.white,
                        border: hasBiko ? `3.5px solid ${CPJ.sky}` : `2px solid ${CPJ.charcoal}`,
                        ...centerCol,
                      }}
                    >
                      {isWall && <RockSvg size={50} />}
                      {isChest && !hasBiko && <ChestSvg size={60} />}
                      {hasBiko && (
                        <BikoTokenSvg
                          size={70}
                          tired={status === 'oops'}
                          style={{ animation: status === 'win' ? 'cpj-hop 1s ease-in-out infinite' : undefined }}
                        />
                      )}
                      {r === 2 && c === 0 && !hasBiko && (
                        <span style={{ fontSize: 14, fontWeight: 800, color: CPJ.muted }}>START</span>
                      )}
                    </div>
                  );
                }),
              )}
            </div>
          </div>

          {/* Right: Enlarged Separated Blocks (2 neat rows, no clipping) + Interactive Connected Track */}
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '8px 0' }}>
            <div style={{ ...centerCol, gap: 14 }}>
              <div style={{ ...row, justifyContent: 'center', gap: 20, alignItems: 'center' }}>
                {paletteDirs.map((d) => (
                  <div
                    key={d}
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', d)}
                    style={{ cursor: 'grab' }}
                  >
                    <LoopArrowBlock
                      dir={d}
                      size={90}
                      labelText={DIR_META[d].label}
                      onClick={() => assignPiece(d)}
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                draggable
                className="cpj-card-btn"
                onDragStart={(e) => e.dataTransfer.setData('text/plain', 'repeat')}
                onClick={() => assignPiece('repeat')}
                style={{
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  cursor: 'grab',
                  opacity: hasRepeat ? 0.45 : 1,
                }}
                aria-label="Blok Ulangi"
              >
                <RepeatHugBlock count={repeatCount} detached scale={1.08} />
              </button>
            </div>

            {/* Interactive Connect / Detach Workspace (Flush Puzzle Interlock) */}
            <div style={{ ...row, justifyContent: 'center', alignItems: 'flex-start', minHeight: 142 }}>
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const payload = e.dataTransfer.getData('text/plain');
                  if (payload === 'repeat') {
                    setHasRepeat(true);
                    setStatus('idle');
                    setBikoPos([2, 0]);
                    setMessage('');
                  } else if (DIR_META[payload as Dir]) {
                    setHasRepeat(true);
                    setLoopDir(payload as Dir);
                    setStatus('idle');
                    setBikoPos([2, 0]);
                    setMessage('');
                  }
                }}
                onClick={() => {
                  if (!hasRepeat) return;
                  if (loopDir) {
                    setLoopDir(null);
                  } else {
                    setHasRepeat(false);
                  }
                  setStatus('idle');
                  setBikoPos([2, 0]);
                  setMessage('');
                }}
                style={{
                  position: 'relative',
                  zIndex: 2,
                  width: hasRepeat ? 'auto' : 248,
                  height: hasRepeat ? 'auto' : 126,
                  borderRadius: hasRepeat ? 0 : 22,
                  background: hasRepeat ? 'transparent' : 'rgba(255,255,255,0.65)',
                  border: hasRepeat ? 'none' : '3.5px dashed #94A3B8',
                  cursor: hasRepeat ? 'pointer' : 'default',
                  ...centerCol,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 26,
                  fontWeight: 700,
                  color: CPJ.muted,
                }}
                title={hasRepeat ? 'Klik angka untuk ubah, klik blok untuk lepas' : 'Tarik Blok Ulangi ke sini'}
              >
                {hasRepeat ? (
                  <RepeatHugBlock
                    count={repeatCount}
                    dir={loopDir ?? 'right'}
                    detached={!loopDir}
                    scale={1.15}
                    onCountClick={() => {
                      setRepeatCount((c) => (c >= 4 ? 1 : c + 1));
                      setStatus('idle');
                      setBikoPos([2, 0]);
                    }}
                  />
                ) : (
                  'Ulangi'
                )}
              </div>

              <button
                type="button"
                className="cpj-card-btn"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const dir = e.dataTransfer.getData('text/plain') as Dir;
                  if (DIR_META[dir]) {
                    setTurnDir(dir);
                    setStatus('idle');
                    setBikoPos([2, 0]);
                    setMessage('');
                  }
                }}
                onClick={() => {
                  if (!turnDir) return;
                  setTurnDir(null);
                  setStatus('idle');
                  setBikoPos([2, 0]);
                  setMessage('');
                }}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  marginLeft: hasRepeat && turnDir ? -42 : 14,
                  padding: 0,
                  width: turnDir ? 'auto' : 126,
                  height: turnDir ? 'auto' : 126,
                  borderRadius: turnDir ? 0 : 20,
                  background: turnDir ? 'transparent' : 'rgba(255,255,255,0.65)',
                  border: turnDir ? 'none' : '3.5px dashed #94A3B8',
                  transition: 'margin-left 0.18s ease',
                  ...centerCol,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 24,
                  fontWeight: 700,
                  color: CPJ.muted,
                }}
                title="Klik untuk melepas blok belok"
              >
                {turnDir ? (
                  <LoopArrowBlock dir={turnDir} size={136} active={status === 'running'} />
                ) : (
                  'Belok'
                )}
              </button>
            </div>

            {/* Minimal Controls */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {message && (
                <div
                  style={{
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 21,
                    fontWeight: 700,
                    color: status === 'win' ? '#047857' : status === 'oops' ? '#B91C1C' : CPJ.charcoal,
                    textAlign: 'center',
                  }}
                >
                  {message}
                </div>
              )}

              <div style={{ ...row, gap: 12 }}>
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={runMaze}
                  style={{ ...actionBtnStyle(CPJ.teal), flex: 1, fontSize: 24, padding: '12px 18px' }}
                >
                  <PlayTriangleSvg size={20} />
                  <span>{status === 'running' ? 'Berjalan...' : 'Jalan!'}</span>
                </button>
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={resetGame}
                  style={{ ...actionBtnStyle(CPJ.white, CPJ.charcoal), fontSize: 22, padding: '12px 20px' }}
                >
                  <ResetIconSvg size={20} />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      }
      descTitle="Ingat di ScratchJr:"
      bullets={[
        <>
          Butuh <InlineHighlight>3 langkah</InlineHighlight> kanan
        </>,
        <>
          Lalu belok <InlineHighlight color={CPJ.tealLight}>1 kali atas</InlineHighlight>
        </>,
        <>Tekan Jalan!</>,
      ]}
      mascot={status === 'win' ? 'jump' : 'thumbs-up'}
      mascotAlt="Biko menyemangati bermain labirin"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 9 (Reuses slide 5.1.png)
// ============================================================================
const Slide10Lencana: Page = () => (
  <StandardSlide
    theme="celebrate"
    title={
      <>
        Hebat! Kamu <Highlight color={CPJ.sunnyBright}>Master Kode Ringkas!</Highlight>
      </>
    }
    visual={
      <div style={{ ...centerCol, gap: 24, width: '100%', height: '100%' }}>
        <svg width={250} height={250} viewBox="0 0 240 240" fill="none">
          <path d="M74 16 L104 94 H136 L166 16 Z" fill={CPJ.lavender} stroke={CPJ.charcoal} strokeWidth={5} strokeLinejoin="round" />
          <path d="M94 16 L120 88 L146 16" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
          <circle cx="120" cy="140" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={6} />
          <circle cx="120" cy="140" r="64" fill="#FEF3C7" stroke={CPJ.charcoal} strokeWidth={4} />
          <path d="M92 126 A32 32 0 0 1 148 126" stroke={CPJ.teal} strokeWidth={9} strokeLinecap="round" />
          <path d="M140 112 L152 128 L134 132 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinejoin="round" />
          <path d="M148 154 A32 32 0 0 1 92 154" stroke={CPJ.orange} strokeWidth={9} strokeLinecap="round" />
          <path d="M100 168 L88 152 L106 148 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinejoin="round" />
          <path
            d="M120 124 L124 135 L136 136 L127 144 L129 156 L120 150 L111 156 L113 144 L104 136 L116 135 Z"
            fill={CPJ.sunny}
            stroke={CPJ.charcoal}
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
        </svg>

        <div
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 32,
            fontWeight: 700,
            color: CPJ.charcoal,
          }}
        >
          Lencana Master Blok Ulangi
        </div>

        <ScratchImageFrame
          src={imgSlide51}
          alt="Blok Repeat 5 di ScratchJr"
          caption="Blok andalanmu untuk kode super ringkas!"
          imgStyle={{ width: 320, height: 145 }}
        />
      </div>
    }
    descTitle="Kamu Sudah Bisa:"
    bullets={[
      <>
        Pakai <InlineHighlight>Blok Ulangi</InlineHighlight>
      </>,
      <>
        Atur angka di <InlineHighlight color={CPJ.skyLight}>keypad</InlineHighlight>
      </>,
      <>
        Gabung <InlineHighlight color={CPJ.tealLight}>Ulangi &amp; Belok</InlineHighlight>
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
  `Halo Code Explorer cilik! Di Pertemuan 9 hari ini, Biko punya jurus baru bernama Blok Ulangi (Repeat)!
Kita bisa membuat kode panah yang panjang menjadi super pendek dan ringkas!`,

  `Masalah Coder: Di ScratchJr tema luar angkasa, karakter harus jalan 5 langkah lurus ke kanan menuju Bintang.
Kalau kita menyusun 5 blok panah kanan satu per satu, tangan kita capek dan layarnya penuh!`,

  `Inilah penyelamatnya: Blok Ulangi (Repeat)!
Blok oranye ini memeluk satu blok panah di dalamnya. Ketuk angkanya lalu pilih jumlah langkah di keypad ScratchJr!`,

  `Ayo lihat sulap kodenya!
Kode lama butuh 5 blok panah kanan berderet. Dengan sulap Blok Ulangi [ 5 ] berisi panah kanan, kode langsung menyusut jadi cuma 1 blok saja!`,

  `Permainan Cepat! Hitung kotak dari Biko menuju Bintang: butuh 3 langkah ke kanan.
Jadi mana yang pas: Pilihan A (Ulangi 2 Kali) atau Pilihan B (Ulangi 3 Kali)?`,

  `Sekarang kita gabungkan Ulangi & Belok di peta huruf L!
Pertama: Ulangi [ 3 ] jalan Kanan, lalu sambung dengan blok Belok Atas -> Harta Karun didapat!`,

  `Tips Jagoan Blok Ulangi:
BOLEH hitung dulu langkah lurus yang sama dan taruh panah rapi DI DALAM pelukan blok.
JANGAN asal pasang angka terlalu besar nanti menabrak tembok, dan jangan biarkan panah terlepas di luar!`,

  `Ayo main Game Labirin Kode Ringkas!
Hitung jalur lurus ke kanan di baris bawah (ada 3 kotak!), ganti angka di Blok Ulangi menjadi 3, lalu tekan Jalan!`,

  `Selamat untuk semua Master Kode Ringkas cilik!
Kalian resmi meraih Lencana Master Blok Ulangi!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 9 — Jurus Kode Ringkas!',
  createdAt: '2026-11-13T17:35:00.000Z',
};

export default [
  Slide01Cover,
  Slide03Masalah,
  Slide04BlokUlangi,
  Slide05SulapKode,
  Slide06AyoTebak,
  Slide07UlangiBelok,
  Slide08Tips,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
