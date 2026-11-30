import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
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

const DIR_META: Record<Dir, { label: string; color: string; rot: number }> = {
  up: { label: 'Atas', color: CPJ.teal, rot: -90 },
  down: { label: 'Bawah', color: CPJ.coral, rot: 90 },
  left: { label: 'Kiri', color: CPJ.sunny, rot: 180 },
  right: { label: 'Kanan', color: CPJ.sky, rot: 0 },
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
}: {
  count: number;
  dir?: Dir;
  scale?: number;
  showRightTab?: boolean;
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
      </div>
      <div
        style={{
          marginLeft: Math.round(14 * scale),
          padding: Math.round(8 * scale),
          borderRadius: Math.round(16 * scale),
          background: CPJ.white,
          border: `2.5px dashed ${CPJ.charcoal}`,
          ...centerCol,
        }}
      >
        <HeroArrowBlock dir={dir} size={Math.round(58 * scale)} />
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
// SLIDE 01 — Cover
// ============================================================================
const Slide01Cover: Page = () => (
  <CoverSlide
    title={
      <>
        Tantangan
        <br />
        <Highlight color={CPJ.sunnyBright}>Jagoan Logika!</Highlight>
      </>
    }
    subtitle="Misi Mandiri Urutan & Arah di Laptop"
    previews={[
      { label: 'Arah', borderColor: CPJ.sky, visual: <HeroArrowBlock dir="right" size={64} /> },
      { label: 'Ulangi', borderColor: CPJ.sunny, visual: <RepeatHugBlock count={3} dir="right" scale={0.62} /> },
      { label: 'Juara', borderColor: CPJ.teal, visual: <TrophySvg size={72} /> },
    ]}
    heroVisual={
      <div style={{ ...centerCol, gap: 26, width: '100%', height: '100%' }}>
        <div
          style={{
            background: CPJ.white,
            borderRadius: 28,
            border: `3px solid ${CPJ.skyLight}`,
            boxShadow: CPJ.softShadow,
            padding: '20px 26px',
            ...centerCol,
            gap: 14,
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.muted }}>
            Peta Petualangan:
          </span>
          <div style={{ ...row, gap: 16 }}>
            <HeroArrowBlock dir="right" size={70} showRightTab />
            <HeroArrowBlock dir="up" size={70} showRightTab />
            <HeroArrowBlock dir="right" size={70} />
            <StarSvg size={64} />
          </div>
        </div>

        <div style={{ ...row, gap: 28, alignItems: 'center' }}>
          <BikoHeroToken size={156} />
          <TrophySvg size={130} />
        </div>

        <div
          style={{
            padding: '12px 26px',
            borderRadius: 18,
            background: SUNNY_SOFT,
            border: `2.5px solid ${CPJ.sunny}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 26,
            fontWeight: 700,
            color: CPJ.charcoal,
          }}
        >
          Gabung Semua Jurus Codingmu!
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
            background: SKY_SOFT,
            borderRadius: 28,
            border: `3px solid ${CPJ.skyLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#1D4ED8' }}>
            1. Gabung Jurus Logika
          </span>
          <div style={{ background: CPJ.white, borderRadius: 22, border: `2.5px solid ${CPJ.sky}`, padding: '28px 26px', ...row, gap: 20 }}>
            <HeroArrowBlock dir="right" size={78} showRightTab />
            <RepeatHugBlock count={3} dir="right" scale={0.82} />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, textAlign: 'center' }}>
            Arah + Urutan + Blok Ulangi
          </span>
        </div>

        <div
          style={{
            background: TEAL_SOFT,
            borderRadius: 28,
            border: `3px solid ${CPJ.tealLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#047857' }}>
            2. Main Sendiri di Laptop
          </span>
          <div style={{ background: CPJ.white, borderRadius: 22, border: `2.5px solid ${CPJ.teal}`, padding: '26px 34px', ...centerCol }}>
            <LaptopCodeSvg size={210} />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, textAlign: 'center' }}>
            Susun blok sendiri sampai finis!
          </span>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Gabung <InlineHighlight>arah &amp; ulangi</InlineHighlight>
      </>,
      <>
        Main <InlineHighlight color={CPJ.tealLight}>sendiri</InlineHighlight> di laptop
      </>,
    ]}
    mascot="laptop"
    mascotAlt="Biko bersama laptop"
  />
);

// ============================================================================
// SLIDE 03 — Bekal Petualangan: 4 Jurus Hebatmu!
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
      icon: <HeroArrowBlock dir="right" size={62} />,
    },
    {
      key: 'urutan',
      label: '2. Urutan Rapi',
      desc: 'Susun blok dari awal',
      color: CPJ.sunny,
      soft: SUNNY_SOFT,
      tip: 'Tempel blok satu per satu!',
      icon: (
        <div style={{ ...row, gap: 10 }}>
          <HeroArrowBlock dir="right" size={56} showRightTab />
          <HeroArrowBlock dir="up" size={56} />
        </div>
      ),
    },
    {
      key: 'ulangi',
      label: '3. Blok Ulangi',
      desc: 'Pendekkan langkah lurus',
      color: CPJ.teal,
      soft: TEAL_SOFT,
      tip: 'Pakai Ulangi biar kode pendek!',
      icon: <RepeatHugBlock count={3} dir="right" scale={0.62} />,
    },
    {
      key: 'debug',
      label: '4. Cek & Perbaiki',
      desc: 'Cari blok salah lalu ganti',
      color: CPJ.coral,
      soft: CORAL_SOFT,
      tip: 'Salah itu biasa, ayo perbaiki!',
      icon: <MagnifierSvg size={64} />,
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
              padding: '14px 24px',
              borderRadius: 18,
              background: SUNNY_SOFT,
              border: `2.5px solid ${CPJ.sunny}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 25,
              fontWeight: 700,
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
// SLIDE 04 — Cara Main Sendiri di Laptop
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
      visual: <EyeMapSvg size={72} />,
    },
    {
      num: '2',
      title: 'Susun Blok',
      desc: 'Rangkai arah & ulangi',
      color: CPJ.sunny,
      soft: SUNNY_SOFT,
      visual: (
        <div style={{ ...row, gap: 10 }}>
          <HeroArrowBlock dir="right" size={56} showRightTab />
          <HeroArrowBlock dir="up" size={56} />
        </div>
      ),
    },
    {
      num: '3',
      title: 'Tekan Jalan',
      desc: 'Cek sampai Finis',
      color: CPJ.teal,
      soft: TEAL_SOFT,
      visual: <PlayTriangleSvg size={72} />,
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
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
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

                  <div
                    style={{
                      padding: '18px 24px',
                      borderRadius: 20,
                      background: CPJ.white,
                      border: `2.5px solid ${s.color}`,
                      ...centerCol,
                    }}
                  >
                    {s.visual}
                  </div>

                  <div style={{ ...centerCol, gap: 6 }}>
                    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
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
              ...row,
              justifyContent: 'space-between',
              padding: '16px 26px',
              borderRadius: 20,
              background: '#F8FAFC',
              border: `2.5px solid ${CARD_BORDER}`,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700 }}>
                Duduk Tenang &amp; Fokus!
              </span>
              <span style={{ fontSize: 21, fontWeight: 700, color: CPJ.muted }}>
                Gerakkan mouse pelan dan ikuti 3 langkah satu per satu.
              </span>
            </div>
            <LaptopCodeSvg size={115} />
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
          3. <InlineHighlight color={CPJ.tealLight}>Tekan Jalan</InlineHighlight>
        </>,
      ]}
      mascot="laptop"
      mascotAlt="Biko belajar di laptop"
    />
  );
};

// ============================================================================
// SLIDE 05 — Pemanasan #1: Bantu Biko ke Pulau Bintang! (4x3)
// ============================================================================
const Slide05Pemanasan1: Page = () => {
  const [step, setStep] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const replay = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setStep(0);
    const tick = (s: number) => {
      timerRef.current = window.setTimeout(() => {
        setStep(s);
        if (s < 4) tick(s + 1);
      }, 420);
    };
    tick(1);
  };

  const coords: [number, number][] = [
    [1, 0],
    [1, 1],
    [1, 2],
    [1, 3],
    [0, 3],
  ];
  const [br, bc] = coords[step];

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
          <div style={{ ...row, justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Peta Pulau 4x3
            </span>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={replay}
              style={actionBtnStyle(CPJ.teal)}
            >
              <span>Jalankan!</span>
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 152px)',
              gridTemplateRows: 'repeat(3, 122px)',
              gap: 10,
              justifyContent: 'center',
              alignContent: 'center',
              background: SKY_SOFT,
              padding: 16,
              borderRadius: 22,
              border: `2.5px solid ${CPJ.sky}`,
            }}
          >
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3].map((c) => {
                const isBikoHere = br === r && bc === c;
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
                    {isPalm && <PalmTreeSvg size={72} />}
                    {isStar && !isBikoHere && <StarSvg size={70} />}
                    {isBikoHere && (
                      <div style={centerCol}>
                        <BikoHeroToken size={78} />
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
                              fontSize: 14,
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
              background: SUNNY_SOFT,
              borderRadius: 20,
              border: `2.5px solid ${CPJ.sunny}`,
              padding: '12px 22px',
              ...row,
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div style={{ ...row, gap: 14 }}>
              <RepeatHugBlock count={3} dir="right" scale={0.74} showRightTab />
              <HeroArrowBlock dir="up" size={68} active={step === 4} />
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: step === 4 ? '#047857' : CPJ.muted, textAlign: 'right' }}>
              {step === 0 && 'Jalan 3 kali kanan lalu 1 kali atas!'}
              {step >= 1 && step <= 3 && `Ulangi Kanan ke-${step} dari 3`}
              {step === 4 && 'Belok Atas — Sampai di Bintang!'}
            </span>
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
              padding: '16px 24px',
              borderRadius: 22,
              background: '#F8FAFC',
              border: `2.5px solid ${CARD_BORDER}`,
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
                      {isRock && <RockSvg size={44} />}
                      {isStar && choice !== 'B' && <StarSvg size={44} />}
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
              <div style={{ ...row, gap: 14 }}>
                <HeroArrowBlock dir="right" size={78} showRightTab />
                <HeroArrowBlock dir="right" size={78} showRightTab />
                <HeroArrowBlock dir="up" size={78} />
              </div>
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
              <div style={{ ...row, gap: 14 }}>
                <HeroArrowBlock dir="up" size={78} showRightTab />
                <HeroArrowBlock dir="right" size={78} showRightTab />
                <HeroArrowBlock dir="right" size={78} />
              </div>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
                {choice === 'B' ? 'Naik lalu belok kanan!' : 'Atas, Kanan, Kanan'}
              </span>
            </button>
          </div>

          <div
            style={{
              padding: '14px 24px',
              borderRadius: 18,
              background: choice === 'B' ? TEAL_SOFT : choice === 'A' ? CORAL_SOFT : SUNNY_SOFT,
              border: `2.5px solid ${choice === 'B' ? CPJ.teal : choice === 'A' ? CPJ.coral : CPJ.sunny}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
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
              background: '#FFF7ED',
              padding: 14,
              borderRadius: 22,
              border: `2.5px solid ${CPJ.orange}`,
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
                    {isRock && <RockSvg size={56} />}
                    {isCactus && <CactusSvg size={56} />}
                    {isChest && !isBikoHere && <ChestSvg size={60} />}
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
              background: SUNNY_SOFT,
              borderRadius: 20,
              border: `2.5px solid ${CPJ.sunny}`,
              padding: '10px 20px',
              ...row,
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div style={{ ...row, gap: 10 }}>
              <HeroArrowBlock dir="right" size={56} showRightTab />
              <HeroArrowBlock dir="up" size={56} showRightTab />
              <RepeatHugBlock count={2} dir="right" scale={0.62} showRightTab />
              <RepeatHugBlock count={2} dir="up" scale={0.62} />
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700, color: step === coords.length - 1 ? '#047857' : CPJ.muted, textAlign: 'right' }}>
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
            background: TEAL_SOFT,
            borderRadius: 28,
            border: `3.5px solid ${CPJ.teal}`,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 33, fontWeight: 700, color: '#047857' }}>
            BOLEH Dilakukan
          </span>
          <div style={{ background: CPJ.white, borderRadius: 22, border: `2.5px solid ${CPJ.teal}`, padding: '24px 30px', ...centerCol }}>
            <LaptopCodeSvg size={195} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
            <div style={{ background: CPJ.white, borderRadius: 16, padding: '12px 18px', fontSize: 22, fontWeight: 700 }}>
              <InlineHighlight color={CPJ.tealLight}>Pikir &amp; coba</InlineHighlight> sendiri dulu
            </div>
            <div style={{ background: CPJ.white, borderRadius: 16, padding: '12px 18px', fontSize: 22, fontWeight: 700 }}>
              <InlineHighlight>Perbaiki kode</InlineHighlight> kalau salah
            </div>
          </div>
        </div>

        <div
          style={{
            background: CORAL_SOFT,
            borderRadius: 28,
            border: `3.5px solid ${CPJ.coral}`,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 33, fontWeight: 700, color: '#B91C1C' }}>
            JANGAN Dilakukan
          </span>
          <div style={{ background: CPJ.white, borderRadius: 22, border: `2.5px solid ${CPJ.coral}`, padding: '20px 34px', ...centerCol }}>
            <svg width={200} height={145} viewBox="0 0 210 155" fill="none">
              <path
                d="M44 114 C22 114, 14 90, 32 76 C28 50, 56 34, 80 48 C94 26, 134 28, 144 54 C172 52, 188 76, 174 98 C180 112, 162 116, 148 114 Z"
                fill="#CBD5E1"
                stroke={CPJ.charcoal}
                strokeWidth={4.5}
                strokeLinejoin="round"
              />
              <circle cx="84" cy="76" r="4.5" fill={CPJ.charcoal} />
              <circle cx="118" cy="76" r="4.5" fill={CPJ.charcoal} />
              <path d="M84 96 Q101 84 118 96" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" />
              <circle cx="164" cy="40" r="22" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.5} />
              <path d="M155 31 L173 49 M173 31 L155 49" stroke={CPJ.white} strokeWidth={4.5} strokeLinecap="round" />
            </svg>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
            <div style={{ background: CPJ.white, borderRadius: 16, padding: '12px 18px', fontSize: 22, fontWeight: 700 }}>
              <InlineHighlight color={CPJ.coralLight}>Minta dibuatkan</InlineHighlight> orang lain
            </div>
            <div style={{ background: CPJ.white, borderRadius: 16, padding: '12px 18px', fontSize: 22, fontWeight: 700 }}>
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
// SLIDE 09 — Tantangan Utama: Petualangan Mandiri di Laptop!
// ============================================================================
const Slide09TantanganUtama: Page = () => {
  const [activeLevel, setActiveLevel] = useState<1 | 2 | 3>(1);

  const levels: {
    num: 1 | 2 | 3;
    title: string;
    subtitle: string;
    color: string;
    soft: string;
    hint: string;
    visual: ReactNode;
  }[] = [
    {
      num: 1,
      title: 'LEVEL 1',
      subtitle: 'Jejak Lurus & Belok',
      color: CPJ.sky,
      soft: SKY_SOFT,
      hint: 'Level 1: Susun langkah dasar hindari batu!',
      visual: (
        <div style={{ ...row, gap: 10 }}>
          <HeroArrowBlock dir="right" size={50} showRightTab />
          <HeroArrowBlock dir="up" size={50} />
        </div>
      ),
    },
    {
      num: 2,
      title: 'LEVEL 2',
      subtitle: 'Cari & Perbaiki Bug',
      color: CPJ.sunny,
      soft: SUNNY_SOFT,
      hint: 'Level 2: Cari blok salah lalu perbaiki!',
      visual: (
        <div style={{ ...row, gap: 10 }}>
          <MagnifierSvg size={48} />
          <HeroArrowBlock dir="up" size={50} />
        </div>
      ),
    },
    {
      num: 3,
      title: 'LEVEL 3',
      subtitle: 'Jurus Blok Ulangi',
      color: CPJ.teal,
      soft: TEAL_SOFT,
      hint: 'Level 3: Gabung Blok Ulangi dan belok!',
      visual: <RepeatHugBlock count={4} dir="right" scale={0.58} />,
    },
  ];

  const stepCards = [
    { num: '1', label: 'Buka misi', color: CPJ.sky, soft: SKY_SOFT },
    { num: '2', label: 'Susun blok', color: CPJ.sunny, soft: SUNNY_SOFT },
    { num: '3', label: 'Capai Finis', color: CPJ.teal, soft: TEAL_SOFT },
  ];

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Waktunya <Highlight color={CPJ.skyLight}>Petualangan Mandiri!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
            {stepCards.map((sc) => (
              <div
                key={sc.num}
                style={{
                  background: sc.soft,
                  borderRadius: 18,
                  border: `2.5px solid ${sc.color}`,
                  padding: '12px 16px',
                  ...row,
                  gap: 12,
                }}
              >
                <span
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    background: sc.color,
                    color: sc.color === CPJ.sunny ? CPJ.charcoal : CPJ.white,
                    border: `2px solid ${CPJ.charcoal}`,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 22,
                    fontWeight: 700,
                    ...centerCol,
                    flexShrink: 0,
                  }}
                >
                  {sc.num}
                </span>
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700 }}>
                  {sc.label}
                </span>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, flex: 1 }}>
            {levels.map((lv) => {
              const active = activeLevel === lv.num;
              return (
                <button
                  key={lv.num}
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setActiveLevel(lv.num)}
                  style={{
                    borderRadius: 26,
                    background: lv.soft,
                    border: `3.5px solid ${active ? CPJ.charcoal : lv.color}`,
                    boxShadow: active ? `0 0 0 5px ${CPJ.sunny}` : CPJ.softShadow,
                    padding: '22px 18px',
                    ...centerCol,
                    justifyContent: 'space-between',
                    gap: 12,
                    textAlign: 'center',
                  }}
                >
                  <span
                    style={{
                      fontSize: 19,
                      fontWeight: 800,
                      color: lv.color === CPJ.sunny ? '#92400E' : lv.color === CPJ.sky ? '#1D4ED8' : '#047857',
                      letterSpacing: '0.06em',
                    }}
                  >
                    {lv.title}
                  </span>

                  <div style={{ ...row, gap: 6 }}>
                    <StarSvg size={32} />
                    <StarSvg size={32} />
                    <StarSvg size={32} />
                  </div>

                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
                    {lv.subtitle}
                  </span>

                  <div
                    style={{
                      padding: '12px 16px',
                      borderRadius: 18,
                      background: CPJ.white,
                      border: `2.5px solid ${lv.color}`,
                      ...centerCol,
                    }}
                  >
                    {lv.visual}
                  </div>
                </button>
              );
            })}
          </div>

          <div
            style={{
              padding: '14px 24px',
              borderRadius: 18,
              background: TEAL_SOFT,
              border: `2.5px solid ${CPJ.teal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
              textAlign: 'center',
            }}
          >
            {levels[activeLevel - 1].hint}
          </div>
        </div>
      }
      descTitle="3 Level Tantangan:"
      bullets={[
        <>
          Taklukkan <InlineHighlight color={CPJ.skyLight}>Level 1–3</InlineHighlight>
        </>,
        <>
          Kumpulkan <InlineHighlight>9 Bintang</InlineHighlight>
        </>,
        <>Susun kode sendiri!</>,
      ]}
      mascot="wave"
      mascotAlt="Biko menyemangati tantangan mandiri"
    />
  );
};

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
      <div style={{ ...centerCol, gap: 28, width: '100%', height: '100%' }}>
        <div style={{ ...row, gap: 32, alignItems: 'center' }}>
          <TrophySvg size={220} />
          <svg width={240} height={240} viewBox="0 0 240 240" fill="none">
            <path d="M74 16 L104 94 H136 L166 16 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={5} strokeLinejoin="round" />
            <path d="M94 16 L120 88 L146 16" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
            <circle cx="120" cy="140" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={6} />
            <circle cx="120" cy="140" r="64" fill="#FEF3C7" stroke={CPJ.charcoal} strokeWidth={4} />
            <rect x="82" y="108" width="76" height="50" rx="10" fill={SKY_SOFT} stroke={CPJ.charcoal} strokeWidth={3.8} />
            <path d="M72 162 H168 L160 172 H80 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
            <path
              d="M120 116 L124 127 L136 128 L127 136 L129 148 L120 142 L111 148 L113 136 L104 128 L116 127 Z"
              fill={CPJ.sunny}
              stroke={CPJ.charcoal}
              strokeWidth={2.5}
            />
          </svg>
        </div>

        <div
          style={{
            padding: '14px 32px',
            borderRadius: 20,
            background: SUNNY_SOFT,
            border: `3px solid ${CPJ.sunny}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 32,
            fontWeight: 700,
          }}
        >
          Lencana Jagoan Logika
        </div>

        <div
          style={{
            padding: '14px 28px',
            borderRadius: 20,
            background: TEAL_SOFT,
            border: `2.5px solid ${CPJ.teal}`,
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

  `Dua misi besar hari ini:
1. Menggabungkan semua jurus logika (Arah, Urutan, Blok Ulangi, dan Debugging).
2. Menyelesaikan misi petualangan secara mandiri di laptop masing-masing!`,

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

  `Waktunya Tantangan Utama di laptop!
Buka misi petualangan di laptop kalian, susun blok arah dan Blok Ulangi sendiri, dan taklukkan Level 1 sampai Level 3!`,

  `Luar biasa untuk semua Jagoan Logika cilik!
Kalian resmi lulus tantangan akhir dan meraih Lencana Jagoan Logika!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 10 — Tantangan Jagoan Logika!',
  createdAt: '2026-11-13T17:40:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03BekalPetualangan,
  Slide04JurusMandiri,
  Slide05Pemanasan1,
  Slide06AyoTebak,
  Slide07Pemanasan2,
  Slide08AturanMain,
  Slide09TantanganUtama,
  Slide10Lencana,
] satisfies Page[];
