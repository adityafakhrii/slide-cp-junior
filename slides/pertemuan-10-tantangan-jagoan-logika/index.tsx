import { useEffect, useRef, useState, type CSSProperties, type DragEvent, type ReactNode } from 'react';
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
import imgArrowUp from '../../assets/pertemuan-5/arrow-up.png';
import imgArrowDown from '../../assets/pertemuan-5/arrow-down.png';
import imgArrowLeft from '../../assets/pertemuan-5/arrow-left.png';
import imgArrowRight from '../../assets/pertemuan-5/arrow-right.png';
import imgBatu from '../../assets/pertemuan-6/batu.png';
import imgKaktus from '../../assets/pertemuan-7/kaktus.png';
import imgPetiHarta from '../../assets/pertemuan-7/peti-harta.png';
import imgStar from '../../assets/pertemuan-8/bintang.png';
import imgMagnifier from '../../assets/pertemuan-8/kaca-pembesar.png';
import imgSlide21 from '../../Gambar/slide 2.1.png';
import imgSlide51 from '../../Gambar/slide 5.1.png';
import imgAnakJuara from '../../Gambar/download (89).jpg';
import imgAnakLogika from '../../Gambar/فوائد الحساب الذهني للأطفال في تنمية الذكاء والتركيز.jpg';
import imgAnakCodingBoleh from '../../Gambar/Programming is like giving a computer clear instructions to follow_.jpg';
import imgAnakStresJangan from '../../Gambar/Das 10-Minuten-Ritual bei Reizüberflutung.jpg';

// ============================================================================
// Scoped Keyframes (only those needed by interactive visuals)
// ============================================================================
const SLIDE_ID = 'pertemuan-10-tantangan-jagoan-logika';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj10-shake {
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

const row: CSSProperties = { display: 'flex', alignItems: 'center' };
const centerCol: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
};

// ============================================================================
// Pertemuan 10 Clean Visual Assets
// ============================================================================
type Dir = 'up' | 'down' | 'left' | 'right';

const DIR_META: Record<Dir, { label: string; color: string; rot: number; img: string }> = {
  up: { label: 'Atas', color: CPJ.teal, rot: -90, img: imgArrowUp },
  down: { label: 'Bawah', color: CPJ.coral, rot: 90, img: imgArrowDown },
  left: { label: 'Kiri', color: CPJ.sunny, rot: 180, img: imgArrowLeft },
  right: { label: 'Kanan', color: CPJ.sky, rot: 0, img: imgArrowRight },
};

const ScratchJrBlockImg = ({ dir, size = 76, active = false, style }: { dir: Dir; size?: number; active?: boolean; style?: CSSProperties }) => (
  <img
    src={DIR_META[dir].img}
    alt={`Blok panah ScratchJr ${DIR_META[dir].label}`}
    draggable={false}
    style={{
      width: size,
      height: Math.round(size * 1.07),
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
      filter: active
        ? 'drop-shadow(0 0 10px #FDE047) drop-shadow(0 3px 5px rgba(15,23,42,0.18))'
        : 'drop-shadow(0 3px 5px rgba(15,23,42,0.16))',
      transform: active ? 'scale(1.08)' : undefined,
      transition: 'transform 160ms ease, filter 160ms ease',
      ...style,
    }}
  />
);

const ConnectedScratchJrChain = ({ dirs, size = 74 }: { dirs: Dir[]; size?: number }) => {
  const overlap = Math.round(size * 0.17);
  return (
    <div style={{ ...row, alignItems: 'center', justifyContent: 'center' }}>
      {dirs.map((d, idx) => (
        <div key={`${d}-${idx}`} style={{ marginLeft: idx > 0 ? -overlap : 0, zIndex: dirs.length - idx }}>
          <ScratchJrBlockImg dir={d} size={size} />
        </div>
      ))}
    </div>
  );
};

const RockPhoto = ({ size = 64 }: { size?: number }) => (
  <img src={imgBatu} alt="Batu rintangan" draggable={false} style={{ width: size, height: Math.round(size * 0.72), objectFit: 'contain', display: 'block', filter: 'drop-shadow(0 3px 4px rgba(15,23,42,0.18))' }} />
);

const CactusPhoto = ({ size = 64 }: { size?: number }) => (
  <img src={imgKaktus} alt="Kaktus berduri" draggable={false} style={{ width: Math.round(size * 0.68), height: size, objectFit: 'contain', display: 'block', filter: 'drop-shadow(0 3px 4px rgba(15,23,42,0.16))' }} />
);

const ChestPhoto = ({ size = 68 }: { size?: number }) => (
  <img src={imgPetiHarta} alt="Peti harta karun" draggable={false} style={{ width: size, height: Math.round(size * 0.93), objectFit: 'contain', display: 'block', filter: 'drop-shadow(0 3px 5px rgba(15,23,42,0.2))' }} />
);

const StarPhoto = ({ size = 64 }: { size?: number }) => (
  <img src={imgStar} alt="Bintang emas" draggable={false} style={{ width: size, height: size, objectFit: 'contain', display: 'block', filter: 'drop-shadow(0 3px 5px rgba(15,23,42,0.18))' }} />
);

const MagnifierPhoto = ({ size = 68 }: { size?: number }) => (
  <img src={imgMagnifier} alt="Kaca pembesar" draggable={false} style={{ width: Math.round(size * 0.85), height: size, objectFit: 'contain', display: 'block', filter: 'drop-shadow(0 3px 5px rgba(15,23,42,0.18))' }} />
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
      strokeWidth={3.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const HeroArrowBlock = ({
  dir,
  size = 80,
  showRightTab = false,
  active = false,
}: {
  dir: Dir;
  size?: number;
  showRightTab?: boolean;
  active?: boolean;
}) => {
  const m = DIR_META[dir];
  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.24),
        background: m.color,
        border: `3px solid ${CPJ.charcoal}`,
        boxShadow: active ? `0 0 0 5px ${CPJ.sunny}` : CPJ.softShadow,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
      aria-label={`Blok panah ${m.label}`}
    >
      {showRightTab && (
        <span
          aria-hidden
          style={{
            position: 'absolute',
            right: -11,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 16,
            height: 28,
            borderRadius: '0 10px 10px 0',
            background: m.color,
            border: `3px solid ${CPJ.charcoal}`,
            borderLeft: 'none',
            zIndex: 2,
          }}
        />
      )}
      <svg
        width={Math.round(size * 0.56)}
        height={Math.round(size * 0.56)}
        viewBox="0 0 48 48"
        fill="none"
        style={{ transform: `rotate(${m.rot}deg)` }}
      >
        <path
          d="M8 18 H26 V9 L42 24 L26 39 V30 H8 Z"
          fill={CPJ.white}
          stroke={CPJ.charcoal}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

const RepeatIconSvg = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path d="M7 14 A9 9 0 0 1 24 10" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" />
    <path d="M21 6 L26 11 L19 13" fill={CPJ.charcoal} />
    <path d="M25 18 A9 9 0 0 1 8 22" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" />
    <path d="M11 26 L6 21 L13 19" fill={CPJ.charcoal} />
  </svg>
);

const RepeatHugBlock = ({
  count,
  dir = 'right',
  scale = 1,
  showRightTab = false,
  detached = false,
  onCountClick,
}: {
  count: number;
  dir?: Dir;
  scale?: number;
  showRightTab?: boolean;
  detached?: boolean;
  onCountClick?: () => void;
}) => {
  const w = Math.round(210 * scale);
  return (
    <div
      style={{
        position: 'relative',
        width: w,
        padding: `${Math.round(11 * scale)}px ${Math.round(13 * scale)}px`,
        borderRadius: Math.round(22 * scale),
        background: 'linear-gradient(135deg, #FBBF24 0%, #FB923C 100%)',
        border: `3.5px solid ${CPJ.charcoal}`,
        display: 'flex',
        flexDirection: 'column',
        gap: Math.round(8 * scale),
        flexShrink: 0,
      }}
    >
      {showRightTab && (
        <span
          aria-hidden
          style={{
            position: 'absolute',
            right: -13,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 18,
            height: 32,
            borderRadius: '0 12px 12px 0',
            background: CPJ.orange,
            border: `3.5px solid ${CPJ.charcoal}`,
            borderLeft: 'none',
            zIndex: 2,
          }}
        />
      )}
      <div style={{ ...row, justifyContent: 'space-between', gap: 6 }}>
        <span style={{ ...row, gap: 6, fontFamily: 'var(--osd-font-display)', fontSize: Math.round(20 * scale), fontWeight: 700 }}>
          <RepeatIconSvg size={Math.round(20 * scale)} />
          <span>Ulangi</span>
        </span>
        {onCountClick ? (
          <button
            type="button"
            className="cpj-card-btn"
            onClick={(e) => {
              e.stopPropagation();
              onCountClick();
            }}
            style={{
              padding: '2px 12px',
              borderRadius: Math.round(10 * scale),
              background: CPJ.white,
              border: `2.5px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: Math.round(20 * scale),
              fontWeight: 700,
              cursor: 'pointer',
            }}
            title="Klik untuk ubah angka ulangi"
          >
            {count}
          </button>
        ) : (
          <span
            style={{
              padding: '2px 10px',
              borderRadius: Math.round(10 * scale),
              background: CPJ.white,
              border: `2.5px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: Math.round(20 * scale),
              fontWeight: 700,
            }}
          >
            {count}
          </span>
        )}
      </div>
      <div
        style={{
          marginLeft: Math.round(14 * scale),
          padding: Math.round(8 * scale),
          minHeight: Math.round(68 * scale),
          borderRadius: Math.round(16 * scale),
          background: CPJ.white,
          border: `2.5px dashed ${CPJ.charcoal}`,
          ...centerCol,
        }}
      >
        {detached ? (
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: Math.round(18 * scale), fontWeight: 700, color: CPJ.muted }}>
            Kosong
          </span>
        ) : (
          <ScratchJrBlockImg dir={dir} size={Math.round(60 * scale)} />
        )}
      </div>
    </div>
  );
};

const BikoHeroToken = ({ size = 64, style }: { size?: number; style?: CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={style}>
    <path d="M18 46 L8 70 L72 70 L62 46 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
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

const LaptopCodeSvg = ({ size = 140 }: { size?: number }) => (
  <svg width={size} height={Math.round(size * 0.78)} viewBox="0 0 160 124" fill="none">
    <rect x="20" y="14" width="120" height="78" rx="12" fill="#E0F2FE" stroke={CPJ.charcoal} strokeWidth={4} />
    <rect x="30" y="24" width="100" height="58" rx="6" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <rect x="40" y="38" width="24" height="24" rx="6" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <rect x="68" y="38" width="24" height="24" rx="6" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <rect x="96" y="38" width="24" height="24" rx="6" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M8 94 H152 L144 112 H16 Z" fill="#CBD5E1" stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
    <rect x="64" y="99" width="32" height="6" rx="3" fill={CPJ.white} />
  </svg>
);

const TrophySvg = ({ size = 68 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <path d="M22 20 H10 C10 36, 18 42, 24 42" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" />
    <path d="M58 20 H70 C70 36, 62 42, 56 42" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" />
    <path
      d="M22 14 H58 V34 C58 48, 49 54, 40 54 C31 54, 22 48, 22 34 Z"
      fill={CPJ.sunny}
      stroke={CPJ.charcoal}
      strokeWidth={3.5}
      strokeLinejoin="round"
    />
    <rect x="35" y="54" width="10" height="10" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} />
    <rect x="24" y="64" width="32" height="8" rx="4" fill="#B45309" stroke={CPJ.charcoal} strokeWidth={3} />
    <path
      d="M40 23 L42.5 29 L49 29.5 L44 33.5 L45.5 40 L40 36.5 L34.5 40 L36 33.5 L31 29.5 L37.5 29 Z"
      fill={CPJ.white}
      stroke={CPJ.charcoal}
      strokeWidth={2}
    />
  </svg>
);

const PalmTreeSvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <ellipse cx="40" cy="68" rx="22" ry="5" fill="#FDE68A" />
    <path d="M37 66 Q38 44 43 28 L49 30 Q44 46 44 66 Z" fill="#B45309" stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M44 28 C28 18, 16 24, 14 34 C24 30, 34 30, 44 28 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
    <path d="M44 28 C58 16, 68 22, 68 34 C58 30, 50 30, 44 28 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
    <path d="M44 28 C34 10, 48 8, 52 24 Z" fill="#22C55E" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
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

const RockSvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <ellipse cx="40" cy="66" rx="28" ry="6.5" fill="#D6CEC2" />
    <path d="M14 60 L18 34 L34 20 L56 24 L67 44 L64 60 Z" fill="#94A3B8" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinejoin="round" />
    <path d="M20 56 L24 38 L36 27 L48 29 L40 44 L36 56 Z" fill="#CBD5E1" />
  </svg>
);

const CactusSvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <ellipse cx="40" cy="67" rx="22" ry="5.5" fill="#FDE68A" />
    <path d="M33 65 V22 C33 16, 47 16, 47 22 V65 Z" fill="#22C55E" stroke={CPJ.charcoal} strokeWidth={3.4} />
    <path d="M33 44 H22 C18 44, 18 30, 22 30 C26 30, 26 37, 26 37 H33" fill="#22C55E" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
    <path d="M47 40 H58 C62 40, 62 26, 58 26 C54 26, 54 33, 54 33 H47" fill="#22C55E" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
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

const MagnifierSvg = ({ size = 60 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <line x1="48" y1="48" x2="68" y2="68" stroke={CPJ.charcoal} strokeWidth={10} strokeLinecap="round" />
    <line x1="48" y1="48" x2="68" y2="68" stroke="#D97706" strokeWidth={5} strokeLinecap="round" />
    <circle cx="34" cy="34" r="22" fill="#E0F2FE" stroke={CPJ.charcoal} strokeWidth={4.5} />
    <path d="M23 24 Q28 18 36 18" stroke={CPJ.white} strokeWidth={4} strokeLinecap="round" />
  </svg>
);

const PlayTriangleSvg = ({ size = 60 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <circle cx="40" cy="40" r="32" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.5} />
    <path d="M32 24 L58 40 L32 56 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
  </svg>
);

const EyeMapSvg = ({ size = 60 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <path d="M8 40 Q40 12 72 40 Q40 68 8 40 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
    <circle cx="40" cy="40" r="14" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="40" cy="40" r="6" fill={CPJ.charcoal} />
    <circle cx="44" cy="36" r="2.5" fill={CPJ.white} />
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
// SLIDE 01 — Cover (Fokus Judul Besar + Gambar Asli & Blok Kode ScratchJr)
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
          fontSize: 96,
          fontWeight: 800,
          lineHeight: 1.06,
          letterSpacing: '-0.025em',
          color: CPJ.charcoal,
          textShadow: '0 4px 0 rgba(255,255,255,0.9)',
        }}
      >
        Tantangan
        <br />
        <span
          style={{
            display: 'inline-block',
            marginTop: 10,
            background: CPJ.sunnyBright,
            padding: '4px 28px 12px',
            borderRadius: 24,
            border: `4.5px solid ${CPJ.charcoal}`,
            boxShadow: '0 8px 0 rgba(30,30,44,0.16)',
          }}
        >
          Jagoan Logika!
        </span>
      </h1>
    </div>

    <WhiteBox
      left={846}
      top={156}
      width={615}
      height={750}
      padding={30}
      borderColor={CPJ.sunny}
      style={{ borderRadius: 44, ...centerCol, justifyContent: 'space-between', gap: 18 }}
    >
      <img
        src={imgAnakLogika}
        alt="Anak berpikir logika dengan penuh semangat"
        draggable={false}
        style={{
          width: '100%',
          height: 350,
          objectFit: 'cover',
          borderRadius: 28,
          display: 'block',
        }}
      />

      <div style={{ ...row, gap: 14, alignItems: 'center' }}>
        <ConnectedScratchJrChain dirs={['right', 'up', 'right']} size={82} />
        <StarPhoto size={72} />
      </div>

      <img
        src={imgSlide21}
        alt="Blok Repeat 3 memeluk panah kanan di ScratchJr"
        draggable={false}
        style={{
          width: 320,
          height: 126,
          objectFit: 'contain',
          display: 'block',
        }}
      />
    </WhiteBox>

    <BikoCorner pose="wave" alt="Biko menyapa" width={390} right={52} bottom={20} />
  </CleanCanvas>
);

// ============================================================================
// SLIDE 03 — Bekal Petualangan: 4 Jurus Hebatmu! (Aset Asli & Blok Terhubung)
// ============================================================================
const Slide03BekalPetualangan: Page = () => {
  const [selected, setSelected] = useState<number>(0);

  const powers: {
    key: string;
    label: string;
    desc: string;
    color: string;
    soft: string;
    tip: string;
    icon: ReactNode;
  }[] = [
    {
      key: 'arah',
      label: '1. Arah',
      desc: 'Atas, Bawah, Kiri, Kanan',
      color: CPJ.sky,
      soft: SKY_SOFT,
      tip: 'Ingat arah langkah di peta!',
      icon: <ScratchJrBlockImg dir="right" size={72} />,
    },
    {
      key: 'urutan',
      label: '2. Urutan Rapi',
      desc: 'Susun blok berurutan & terhubung',
      color: CPJ.sunny,
      soft: SUNNY_SOFT,
      tip: 'Tempel blok satu per satu sampai menyatu!',
      icon: <ConnectedScratchJrChain dirs={['right', 'up', 'right']} size={60} />,
    },
    {
      key: 'ulangi',
      label: '3. Blok Ulangi',
      desc: 'Pendekkan langkah lurus',
      color: CPJ.teal,
      soft: TEAL_SOFT,
      tip: 'Pakai Ulangi biar kode pendek!',
      icon: (
        <img
          src={imgSlide21}
          alt="Blok Repeat 3 di ScratchJr"
          draggable={false}
          style={{ width: 174, height: 94, objectFit: 'contain', display: 'block' }}
        />
      ),
    },
    {
      key: 'debug',
      label: '4. Cek & Perbaiki',
      desc: 'Cari blok salah lalu ganti',
      color: CPJ.coral,
      soft: CORAL_SOFT,
      tip: 'Salah itu biasa, ayo perbaiki!',
      icon: <MagnifierPhoto size={72} />,
    },
  ];

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Ingat <Highlight color={CPJ.sunnyBright}>4 Jurus</Highlight> Hebatmu!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div
            style={{
              flex: 1,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gridTemplateRows: '1fr 1fr',
              gap: 20,
            }}
          >
            {powers.map((p, idx) => {
              const active = selected === idx;
              return (
                <button
                  key={p.key}
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setSelected(idx)}
                  style={{
                    borderRadius: 24,
                    background: p.soft,
                    border: `3.5px solid ${active ? CPJ.charcoal : p.color}`,
                    boxShadow: active ? `0 0 0 5px ${CPJ.sunny}` : CPJ.softShadow,
                    padding: '20px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 16,
                    textAlign: 'left',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
                      {p.label}
                    </span>
                    <span style={{ fontSize: 21, fontWeight: 700, color: CPJ.muted }}>{p.desc}</span>
                  </div>
                  <div style={{ flexShrink: 0 }}>{p.icon}</div>
                </button>
              );
            })}
          </div>

          <div
            style={{
              padding: '8px 12px',
              fontFamily: 'var(--osd-font-display)',
              fontSize: 26,
              fontWeight: 700,
              color: CPJ.charcoal,
              textAlign: 'center',
            }}
          >
            {powers[selected].tip}
          </div>
        </div>
      }
      descTitle={powers[selected].label}
      bullets={[
        <>{powers[selected].desc}</>,
        <>{powers[selected].tip}</>,
      ]}
      mascot="thumbs-up"
      mascotAlt="Biko memberi jempol"
    />
  );
};

// ============================================================================
// SLIDE 04 — Cara Main Sendiri di Laptop (Aset Asli + Tekan Run/Jalan)
// ============================================================================
const Slide04JurusMandiri: Page = () => {
  const [step, setStep] = useState(0);

  const steps: {
    num: string;
    title: string;
    desc: string;
    color: string;
    soft: string;
    visual: ReactNode;
  }[] = [
    {
      num: '1',
      title: 'Lihat Peta',
      desc: 'Cari jalan aman',
      color: CPJ.sky,
      soft: SKY_SOFT,
      visual: <MagnifierPhoto size={86} />,
    },
    {
      num: '2',
      title: 'Susun Blok',
      desc: 'Rangkai arah & ulangi',
      color: CPJ.sunny,
      soft: SUNNY_SOFT,
      visual: <ConnectedScratchJrChain dirs={['right', 'up']} size={76} />,
    },
    {
      num: '3',
      title: 'Tekan Run / Jalan',
      desc: 'Cek sampai Finis',
      color: CPJ.teal,
      soft: TEAL_SOFT,
      visual: <PlayTriangleSvg size={82} />,
    },
  ];

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Cara Main <Highlight color={CPJ.tealLight}>Sendiri</Highlight> di Laptop!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22, flex: 1 }}>
            {steps.map((s, idx) => {
              const active = step === idx;
              return (
                <button
                  key={s.num}
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setStep(idx)}
                  style={{
                    borderRadius: 26,
                    background: s.soft,
                    border: `3.5px solid ${active ? CPJ.charcoal : s.color}`,
                    boxShadow: active ? `0 0 0 5px ${CPJ.sunny}` : CPJ.softShadow,
                    padding: '24px 20px',
                    ...centerCol,
                    justifyContent: 'space-between',
                    gap: 14,
                  }}
                >
                  <span
                    style={{
                      fontSize: 19,
                      fontWeight: 800,
                      color: s.color === CPJ.sunny ? '#92400E' : s.color === CPJ.sky ? '#1D4ED8' : '#047857',
                      letterSpacing: '0.06em',
                    }}
                  >
                    LANGKAH {s.num}
                  </span>

                  <div style={{ ...centerCol, minHeight: 96 }}>{s.visual}</div>

                  <div style={{ ...centerCol, gap: 6 }}>
                    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal, textAlign: 'center' }}>
                      {s.title}
                    </span>
                    <span style={{ fontSize: 20, fontWeight: 700, color: CPJ.muted }}>{s.desc}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            style={{
              ...centerCol,
              padding: '6px 12px',
              textAlign: 'center',
              gap: 4,
            }}
          >
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
              Duduk Tenang &amp; Fokus!
            </span>
            <span style={{ fontSize: 21, fontWeight: 700, color: CPJ.muted }}>
              Gerakkan mouse pelan dan ikuti 3 langkah satu per satu.
            </span>
          </div>
        </div>
      }
      descTitle="3 Langkah Mandiri:"
      bullets={[
        <>
          1. <InlineHighlight color={CPJ.skyLight}>Lihat peta</InlineHighlight> aman
        </>,
        <>
          2. <InlineHighlight>Susun blok</InlineHighlight> rapi
        </>,
        <>
          3. <InlineHighlight color={CPJ.tealLight}>Tekan Run / Jalan</InlineHighlight>
        </>,
      ]}
      mascot="laptop"
      mascotAlt="Biko belajar di laptop"
    />
  );
};

// ============================================================================
// SLIDE 05 — Pemanasan #1: Bantu Biko ke Pulau Bintang! (4x3 Interaktif Drag & Drop)
// ============================================================================
const Slide05Pemanasan1: Page = () => {
  const [hasRepeat, setHasRepeat] = useState(false);
  const [repeatCount, setRepeatCount] = useState(3);
  const [loopDir, setLoopDir] = useState<Dir | null>(null);
  const [turnDir, setTurnDir] = useState<Dir | null>(null);
  const [bikoPos, setBikoPos] = useState<[number, number]>([1, 0]);
  const [status, setStatus] = useState<'idle' | 'running' | 'win' | 'oops'>('idle');
  const [statusText, setStatusText] = useState('Jalan 3 kali kanan lalu 1 kali atas!');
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
    setBikoPos([1, 0]);
    setStatus('idle');
    setStatusText('Jalan 3 kali kanan lalu 1 kali atas!');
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
    setBikoPos([1, 0]);
    setStatusText('Siap! Klik "Run / Jalankan" di bawah.');
  };

  const runMaze = () => {
    if (status === 'running') return;
    if (!hasRepeat || !loopDir || !turnDir) {
      setStatus('oops');
      setStatusText('Susun dulu Blok Ulangi, panah di dalamnya, dan panah belok!');
      return;
    }
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setStatus('running');
    setBikoPos([1, 0]);
    setStatusText('Biko mulai berjalan...');

    const deltas: Record<Dir, [number, number]> = {
      up: [-1, 0],
      down: [1, 0],
      left: [0, -1],
      right: [0, 1],
    };
    const commands: Dir[] = [...Array(repeatCount).fill(loopDir), turnDir];
    const obstacles = new Set(['0,1', '2,2']);
    let r = 1;
    let c = 0;

    const stepNext = (i: number) => {
      if (i >= commands.length) {
        if (r === 0 && c === 3) {
          setStatus('win');
          setStatusText('Belok Atas — Sampai di Bintang!');
        } else {
          setStatus('oops');
          setStatusText('Belum sampai! Coba 3x Kanan lalu Atas.');
        }
        return;
      }

      const d = commands[i];
      const [dr, dc] = deltas[d];
      r += dr;
      c += dc;

      if (r < 0 || r > 2 || c < 0 || c > 3) {
        setStatus('oops');
        setStatusText('Kelewatan! Cek lagi angkanya.');
        return;
      }

      if (obstacles.has(`${r},${c}`)) {
        setStatus('oops');
        setStatusText('Ups! Nabrak kaktus! Cek arahnya.');
        return;
      }

      setBikoPos([r, c]);

      if (r === 0 && c === 3) {
        setStatus('win');
        setStatusText('Belok Atas — Sampai di Bintang!');
        return;
      }

      setStatusText(`Langkah ke-${i + 1}: ${DIR_META[d].label}`);
      timerRef.current = window.setTimeout(() => stepNext(i + 1), 390);
    };

    timerRef.current = window.setTimeout(() => stepNext(0), 240);
  };

  const paletteDirs: Dir[] = ['up', 'down', 'left', 'right'];

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Bantu Biko ke <Highlight color={CPJ.lavenderLight}>Pulau Bintang!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
          {/* Top Sentence (moved from bottom) */}
          <div
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 25,
              fontWeight: 700,
              color: status === 'win' ? '#047857' : status === 'oops' ? '#B91C1C' : CPJ.charcoal,
              textAlign: 'center',
            }}
          >
            {statusText}
          </div>

          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '450px 1fr', gap: 22, alignItems: 'center' }}>
            {/* Left: 4x3 Island Map */}
            <div style={{ ...centerCol }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 106px)',
                  gridTemplateRows: 'repeat(3, 114px)',
                  gap: 8,
                  justifyContent: 'center',
                  alignContent: 'center',
                }}
              >
                {[0, 1, 2].map((r) =>
                  [0, 1, 2, 3].map((c) => {
                    const isBikoHere = bikoPos[0] === r && bikoPos[1] === c;
                    const isStar = r === 0 && c === 3;
                    const isPalm = (r === 0 && c === 1) || (r === 2 && c === 2);
                    const isPath = r === 1 || isStar;

                    return (
                      <div
                        key={`${r}-${c}`}
                        style={{
                          borderRadius: 16,
                          background: isStar ? SUNNY_SOFT : isPath ? TEAL_SOFT : '#FEF3C7',
                          border: isPath ? `3px dashed ${CPJ.teal}` : `2.5px solid ${CPJ.charcoal}`,
                          ...centerCol,
                          position: 'relative',
                        }}
                      >
                        {isPalm && <CactusPhoto size={64} />}
                        {isStar && !isBikoHere && <StarPhoto size={64} />}
                        {isBikoHere && (
                          <div style={centerCol}>
                            <BikoHeroToken size={70} />
                            {status === 'win' && (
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
            </div>

            {/* Right: Enlarged Interactive Blocks (Drag & Drop + Click Connect/Detach) */}
            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-around', gap: 14 }}>
              <div style={{ ...centerCol, gap: 12 }}>
                <div style={{ ...row, justifyContent: 'center', gap: 18 }}>
                  {paletteDirs.map((d) => (
                    <button
                      key={d}
                      type="button"
                      draggable
                      className="cpj-card-btn"
                      onDragStart={(e) => e.dataTransfer.setData('text/plain', d)}
                      onClick={() => assignPiece(d)}
                      style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'grab', ...centerCol, gap: 4 }}
                      aria-label={`Panah ${DIR_META[d].label}`}
                    >
                      <ScratchJrBlockImg dir={d} size={82} />
                      <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 18, fontWeight: 700, color: DIR_META[d].color }}>
                        {DIR_META[d].label}
                      </span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  draggable
                  className="cpj-card-btn"
                  onDragStart={(e) => e.dataTransfer.setData('text/plain', 'repeat')}
                  onClick={() => assignPiece('repeat')}
                  style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'grab', opacity: hasRepeat ? 0.45 : 1 }}
                  aria-label="Blok Ulangi"
                >
                  <RepeatHugBlock count={repeatCount} detached scale={0.94} />
                </button>
              </div>

              {/* Assembly Drop/Click Slots */}
              <div style={{ ...row, justifyContent: 'center', alignItems: 'center', minHeight: 150 }}>
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e: DragEvent<HTMLDivElement>) => {
                    e.preventDefault();
                    const payload = e.dataTransfer.getData('text/plain');
                    if (payload === 'repeat') {
                      setHasRepeat(true);
                      setStatus('idle');
                      setBikoPos([1, 0]);
                    } else if (DIR_META[payload as Dir]) {
                      setHasRepeat(true);
                      setLoopDir(payload as Dir);
                      setStatus('idle');
                      setBikoPos([1, 0]);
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
                    setBikoPos([1, 0]);
                  }}
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    width: hasRepeat ? 'auto' : 228,
                    height: hasRepeat ? 'auto' : 132,
                    borderRadius: hasRepeat ? 0 : 22,
                    background: hasRepeat ? 'transparent' : 'rgba(255,255,255,0.65)',
                    border: hasRepeat ? 'none' : '3.5px dashed #94A3B8',
                    cursor: hasRepeat ? 'pointer' : 'default',
                    ...centerCol,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 24,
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
                      showRightTab={Boolean(turnDir)}
                      scale={1.08}
                      onCountClick={() => {
                        setRepeatCount((c) => (c >= 4 ? 1 : c + 1));
                        setStatus('idle');
                        setBikoPos([1, 0]);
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
                  onDrop={(e: DragEvent<HTMLButtonElement>) => {
                    e.preventDefault();
                    const dir = e.dataTransfer.getData('text/plain') as Dir;
                    if (DIR_META[dir]) {
                      setTurnDir(dir);
                      setStatus('idle');
                      setBikoPos([1, 0]);
                    }
                  }}
                  onClick={() => {
                    if (!turnDir) return;
                    setTurnDir(null);
                    setStatus('idle');
                    setBikoPos([1, 0]);
                  }}
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    marginLeft: hasRepeat && turnDir ? -10 : 14,
                    padding: 0,
                    width: turnDir ? 'auto' : 108,
                    height: turnDir ? 'auto' : 112,
                    borderRadius: turnDir ? 0 : 20,
                    background: turnDir ? 'transparent' : 'rgba(255,255,255,0.65)',
                    border: turnDir ? 'none' : '3.5px dashed #94A3B8',
                    ...centerCol,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 22,
                    fontWeight: 700,
                    color: CPJ.muted,
                  }}
                  title="Klik untuk melepas blok belok"
                >
                  {turnDir ? (
                    <ScratchJrBlockImg dir={turnDir} size={102} active={status === 'running'} />
                  ) : (
                    'Belok'
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Run / Jalankan + Reset Buttons (moved to bottom) */}
          <div style={{ ...row, justifyContent: 'center', gap: 16 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={runMaze}
              style={{ ...actionBtnStyle(CPJ.teal), minWidth: 280, justifyContent: 'center', fontSize: 25, padding: '12px 28px' }}
            >
              <PlayTriangleSvg size={22} />
              <span>{status === 'running' ? 'Berjalan...' : 'Run / Jalankan'}</span>
            </button>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={resetGame}
              style={{ ...actionBtnStyle(CPJ.white, CPJ.charcoal), fontSize: 23, padding: '12px 24px' }}
            >
              <span>Reset</span>
            </button>
          </div>
        </div>
      }
      descTitle="Pemanasan #1:"
      bullets={[
        <>
          Hindari <InlineHighlight color={CPJ.coralLight}>pohon kelapa</InlineHighlight>
        </>,
        <>
          Ulangi <InlineHighlight color={CPJ.skyLight}>3 kali kanan</InlineHighlight>
        </>,
        <>
          Belok <InlineHighlight color={CPJ.tealLight}>1 kali atas</InlineHighlight>
        </>,
      ]}
      mascot="thumbs-up"
      mascotAlt="Biko memberi jempol"
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Kode Mana yang Sampai ke Bintang?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [choice, setChoice] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Kode Mana yang <Highlight color={CPJ.pinkLight}>Sampai Bintang?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div
            style={{
              ...row,
              justifyContent: 'center',
              gap: 36,
              padding: '8px 12px',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 94px)',
                gridTemplateRows: 'repeat(3, 56px)',
                gap: 8,
              }}
            >
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => {
                  const isBikoStart = r === 1 && c === 0 && choice !== 'B';
                  const isRock = r === 1 && c === 1;
                  const isStar = r === 0 && c === 2;
                  const isSafeUp = r === 0 && c === 0;
                  const isSafeMid = r === 0 && c === 1;

                  return (
                    <div
                      key={`${r}-${c}`}
                      style={{
                        borderRadius: 12,
                        background: isRock
                          ? CORAL_SOFT
                          : isStar
                            ? SUNNY_SOFT
                            : choice === 'B' && (isSafeUp || isSafeMid)
                              ? TEAL_SOFT
                              : r === 1 && c === 0
                                ? SKY_SOFT
                                : CPJ.white,
                        border: `2px solid ${CPJ.charcoal}`,
                        ...centerCol,
                      }}
                    >
                      {isBikoStart && <BikoHeroToken size={44} />}
                      {isRock && <RockPhoto size={46} />}
                      {isStar && choice !== 'B' && <StarPhoto size={44} />}
                      {isStar && choice === 'B' && <BikoHeroToken size={44} />}
                      {choice === 'B' && isSafeUp && <SimpleArrowSvg dir="up" size={22} color="#047857" />}
                      {choice === 'B' && isSafeMid && <SimpleArrowSvg dir="right" size={22} color="#047857" />}
                    </div>
                  );
                }),
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
                Awas Ada Batu!
              </span>
              <span style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>
                Batu ada di sebelah kanan Biko.
              </span>
              <span style={{ fontSize: 22, fontWeight: 700, color: '#047857' }}>
                Pilih jalur aman ke Bintang!
              </span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, flex: 1 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('A')}
              style={{
                borderRadius: 26,
                background: choice === 'A' ? CORAL_SOFT : CPJ.white,
                border: `3.5px solid ${choice === 'A' ? CPJ.coral : CPJ.coralLight}`,
                boxShadow: choice === 'A' ? `0 0 0 5px ${CPJ.coral}` : CPJ.softShadow,
                padding: 22,
                ...centerCol,
                justifyContent: 'space-between',
                animation: choice === 'A' ? 'cpj10-shake 0.35s ease' : undefined,
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 800, color: '#B91C1C', letterSpacing: '0.05em' }}>
                PILIHAN A
              </span>
              <ConnectedScratchJrChain dirs={['right', 'right', 'up']} size={84} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
                {choice === 'A' ? 'Nabrak batu di kanan!' : 'Kanan, Kanan, Atas'}
              </span>
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('B')}
              style={{
                borderRadius: 26,
                background: choice === 'B' ? TEAL_SOFT : CPJ.white,
                border: `3.5px solid ${choice === 'B' ? CPJ.teal : CPJ.tealLight}`,
                boxShadow: choice === 'B' ? `0 0 0 5px ${CPJ.teal}` : CPJ.softShadow,
                padding: 22,
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 800, color: '#047857', letterSpacing: '0.05em' }}>
                PILIHAN B
              </span>
              <ConnectedScratchJrChain dirs={['up', 'right', 'right']} size={84} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
                {choice === 'B' ? 'Naik lalu belok kanan!' : 'Atas, Kanan, Kanan'}
              </span>
            </button>
          </div>

          <div
            style={{
              padding: '8px 12px',
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
              color: choice === 'B' ? '#047857' : choice === 'A' ? '#B91C1C' : CPJ.charcoal,
              textAlign: 'center',
            }}
          >
            {choice === 'B'
              ? 'Hebat! Naik ke atas dulu, lalu 2 kali kanan sampai Bintang!'
              : choice === 'A'
                ? 'Aduh, langsung ke kanan menabrak batu! Coba pilih yang aman.'
                : 'Klik Pilihan A atau Pilihan B yang sampai ke Bintang!'}
          </div>
        </div>
      }
      descTitle={choice === 'B' ? 'Yeay! Benar!' : choice === 'A' ? 'Nabrak Batu!' : 'Ayo Tebak!'}
      bullets={[
        <>
          Ada batu di <InlineHighlight color={CPJ.coralLight}>kanan</InlineHighlight>
        </>,
        <>
          Cari jalan <InlineHighlight color={CPJ.tealLight}>aman</InlineHighlight>
        </>,
        <>Klik Pilihan A atau B</>,
      ]}
      mascot={choice === 'B' ? 'thumbs-up' : 'thinking'}
      mascotAlt="Biko menunggu pilihanmu"
    />
  );
};

// ============================================================================
// SLIDE 07 — Pemanasan #2: Lembah Rintangan (4x4 Adventure Map)
// ============================================================================
const Slide07Pemanasan2: Page = () => {
  const [step, setStep] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const coords: [number, number][] = [
    [3, 0],
    [3, 1],
    [2, 1],
    [2, 2],
    [2, 3],
    [1, 3],
    [0, 3],
  ];

  const replay = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setStep(0);
    const tick = (s: number) => {
      timerRef.current = window.setTimeout(() => {
        setStep(s);
        if (s < coords.length - 1) tick(s + 1);
      }, 360);
    };
    tick(1);
  };

  const [br, bc] = coords[step];

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Lewati <Highlight color={CPJ.tealLight}>Lembah Rintangan!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ ...row, justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 27, fontWeight: 700 }}>
              Peta Petualangan 4x4
            </span>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={replay}
              style={actionBtnStyle(CPJ.teal)}
            >
              <span>Ikuti Jejak Aman!</span>
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 146px)',
              gridTemplateRows: 'repeat(4, 96px)',
              gap: 8,
              justifyContent: 'center',
              alignContent: 'center',
              padding: 8,
            }}
          >
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => {
                const isBikoHere = br === r && bc === c;
                const isChest = r === 0 && c === 3;
                const isRock = (r === 2 && c === 0) || (r === 1 && c === 1) || (r === 3 && c === 2);
                const isCactus = (r === 0 && c === 2) || (r === 3 && c === 3) || (r === 1 && c === 0);
                const isPath = coords.some(([pr, pc]) => pr === r && pc === c);

                return (
                  <div
                    key={`${r}-${c}`}
                    style={{
                      borderRadius: 14,
                      background: isChest ? SUNNY_SOFT : isRock || isCactus ? CORAL_SOFT : isPath ? TEAL_SOFT : CPJ.white,
                      border: isPath ? `2.5px dashed ${CPJ.teal}` : `2px solid ${CPJ.charcoal}`,
                      ...centerCol,
                    }}
                  >
                    {isRock && <RockPhoto size={58} />}
                    {isCactus && <CactusPhoto size={58} />}
                    {isChest && !isBikoHere && <ChestPhoto size={60} />}
                    {isPath && !isBikoHere && !isChest && !(r === 3 && c === 0) && (
                      <span
                        aria-hidden
                        style={{
                          width: 14,
                          height: 14,
                          borderRadius: 99,
                          background: CPJ.teal,
                          opacity: 0.5,
                        }}
                      />
                    )}
                    {isBikoHere && <BikoHeroToken size={64} />}
                  </div>
                );
              }),
            )}
          </div>

          <div
            style={{
              padding: '8px 12px',
              ...row,
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <ConnectedScratchJrChain dirs={['right', 'up', 'right', 'right', 'up', 'up']} size={66} />

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700, color: step === coords.length - 1 ? '#047857' : CPJ.muted, textAlign: 'right' }}>
              {step === coords.length - 1 ? 'Sampai di Peti Harta!' : 'Ikuti titik hijau aman!'}
            </span>
          </div>
        </div>
      }
      descTitle="Pemanasan #2:"
      bullets={[
        <>
          Hindari <InlineHighlight color={CPJ.coralLight}>batu &amp; kaktus</InlineHighlight>
        </>,
        <>
          Gabung <InlineHighlight color={CPJ.tealLight}>belok &amp; ulangi</InlineHighlight>
        </>,
        <>Menuju Peti Harta!</>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk jalur aman"
    />
  );
};

// ============================================================================
// SLIDE 08 — Aturan Main Jagoan Mandiri
// ============================================================================
const Slide08AturanMain: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Aku Bisa <Highlight color={CPJ.sunnyBright}>Coba Sendiri!</Highlight>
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
            padding: '20px 14px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 33, fontWeight: 700, color: '#047857' }}>
            BOLEH Dilakukan
          </span>
          <img
            src={imgAnakCodingBoleh}
            alt="Anak belajar coding dengan tenang"
            draggable={false}
            style={{ width: '100%', maxWidth: 340, height: 220, objectFit: 'cover', borderRadius: 22, display: 'block' }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%', textAlign: 'center' }}>
            <div style={{ fontSize: 23, fontWeight: 700 }}>
              <InlineHighlight color={CPJ.tealLight}>Pikir &amp; coba</InlineHighlight> sendiri dulu
            </div>
            <div style={{ fontSize: 23, fontWeight: 700 }}>
              <InlineHighlight>Perbaiki kode</InlineHighlight> kalau salah
            </div>
          </div>
        </div>

        <div
          style={{
            borderLeft: '3px dashed #CBD5E1',
            padding: '20px 14px 20px 32px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 33, fontWeight: 700, color: '#B91C1C' }}>
            JANGAN Dilakukan
          </span>
          <img
            src={imgAnakStresJangan}
            alt="Anak panik dan mudah menyerah di depan layar"
            draggable={false}
            style={{ width: '100%', maxWidth: 340, height: 220, objectFit: 'cover', borderRadius: 22, display: 'block' }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%', textAlign: 'center' }}>
            <div style={{ fontSize: 23, fontWeight: 700 }}>
              <InlineHighlight color={CPJ.coralLight}>Minta dibuatkan</InlineHighlight> orang lain
            </div>
            <div style={{ fontSize: 23, fontWeight: 700 }}>
              <InlineHighlight color={CPJ.coralLight}>Menyerah cepat</InlineHighlight> saat nyasar
            </div>
          </div>
        </div>
      </div>
    }
    descTitle="Aturan Jagoan:"
    bullets={[
      <>
        Coba <InlineHighlight color={CPJ.tealLight}>sendiri</InlineHighlight> dulu
      </>,
      <>
        Perbaiki kalau <InlineHighlight>salah</InlineHighlight>
      </>,
      <>
        Jangan <InlineHighlight color={CPJ.coralLight}>menyerah</InlineHighlight>
      </>,
    ]}
    mascot="laptop"
    mascotAlt="Biko siap mencoba mandiri"
  />
);

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 10
// ============================================================================
const Slide10Lencana: Page = () => (
  <StandardSlide
    theme="celebrate"
    title={
      <>
        Luar Biasa! Kamu <Highlight color={CPJ.sunnyBright}>Jagoan Logika!</Highlight>
      </>
    }
    visual={
      <div
        style={{
          width: '100%',
          height: '100%',
          minHeight: 0,
          display: 'grid',
          gridTemplateRows: 'minmax(0, 1fr) auto auto',
          justifyItems: 'center',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div style={{ ...row, gap: 28, alignItems: 'center', height: '100%', minHeight: 0 }}>
          <img
            src={imgAnakJuara}
            alt="Anak juara meraih piala emas"
            style={{
              height: '92%',
              maxHeight: 420,
              objectFit: 'contain',
              borderRadius: 24,
              display: 'block',
            }}
          />
          <img
            src={imgSlide51}
            alt="Blok Repeat 5 di ScratchJr"
            style={{
              width: 260,
              height: 150,
              objectFit: 'contain',
              display: 'block',
            }}
          />
        </div>

        <div
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 34,
            fontWeight: 700,
            color: CPJ.charcoal,
          }}
        >
          Lencana Jagoan Logika
        </div>

        <div
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 26,
            fontWeight: 700,
            color: '#047857',
          }}
        >
          Lulus Level 1: Code Explorer!
        </div>
      </div>
    }
    descTitle="Kamu Sudah Kuasai:"
    bullets={[
      <>
        Arah &amp; <InlineHighlight>urutan rapi</InlineHighlight>
      </>,
      <>
        Ringkas pakai <InlineHighlight color={CPJ.tealLight}>Blok Ulangi</InlineHighlight>
      </>,
      <>
        Perbaiki <InlineHighlight color={CPJ.skyLight}>blok salah</InlineHighlight>
      </>,
    ]}
    mascot="jump"
    mascotAlt="Biko melompat merayakan kelulusan"
  />
);

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 10 — Tantangan Jagoan Logika!
Hari ini Biko memakai jubah superhero mini karena kalian siap menggabungkan semua jurus coding yang sudah dipelajari selama 10 pertemuan!`,

  `Ayo ingat kembali 4 Jurus Hebat kita:
Arah panah, Urutan yang rapi, Blok Ulangi yang ringkas, dan Cek & Perbaiki (Debug)!`,

  `Bagaimana cara main sendiri di laptop?
1. Lihat Peta dan cari jalan aman dulu. 2. Susun Blok pelan-pelan. 3. Tekan Jalan dan periksa hasilnya!`,

  `Pemanasan #1: Bantu Biko ke Pulau Bintang!
Jalan lurus 3 kotak ke kanan memakai Ulangi 3 Kanan, lalu sambung 1 blok belok Atas sampai di Bintang!`,

  `Permainan Cepat! Di depan Biko ada batu besar!
Mana kode yang sampai ke bintang: Pilihan A (Kanan, Kanan, Atas) atau Pilihan B (Atas, Kanan, Kanan)?`,

  `Pemanasan #2: Lembah Rintangan 4×4!
Awas banyak batu dan kaktus berduri! Gabungkan jurus belok dan Blok Ulangi mengikuti jejak aman menuju peti harta karun!`,

  `Aturan Jagoan Mandiri:
BOLEH berpikir dan mencoba sendiri dulu, serta memperbaiki kode kalau masih ada yang salah.
JANGAN langsung minta dibuatkan atau menyerah ketika karakter nyasar!`,

  `Luar biasa untuk semua Jagoan Logika cilik!
Kalian resmi lulus tantangan akhir dan meraih Lencana Jagoan Logika!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 10 — Tantangan Jagoan Logika!',
  createdAt: '2026-11-13T17:40:00.000Z',
};

export default [
  Slide01Cover,
  Slide03BekalPetualangan,
  Slide04JurusMandiri,
  Slide05Pemanasan1,
  Slide06AyoTebak,
  Slide07Pemanasan2,
  Slide08AturanMain,
  Slide10Lencana,
] satisfies Page[];
