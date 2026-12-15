import { useEffect, useState, type CSSProperties } from 'react';
import type { Page, SlideMeta } from '@open-slide/core';
import {
  CleanCanvas,
  StandardSlide,
  Highlight,
  InlineHighlight,
  BikoCorner,
  CLEAN_DESIGN,
  CLEAN_TRANSITION,
  CPJ,
  abs,
} from '../../components/CleanSlideKit';
import imgPage1Panel from '../../Gambar/pekan 20/Screenshot 2026-12-15 114309.png';
import imgStageHome from '../../Gambar/pekan 20/Screenshot 2026-12-15 114319.png';
import imgPage1And2Panel from '../../Gambar/pekan 20/Screenshot 2026-12-15 114404.png';
import imgStageLibrary from '../../Gambar/pekan 20/Screenshot 2026-12-15 114412.png';
import imgBlockGoPage2 from '../../Gambar/pekan 20/Screenshot 2026-12-15 114442.png';
import imgBlockGoPage1 from '../../Gambar/pekan 20/Screenshot 2026-12-15 114452.png';
import imgCodeGoPage2 from '../../Gambar/pekan 20/Screenshot 2026-12-15 114702.png';
import imgCodeGoPage1 from '../../Gambar/pekan 20/Screenshot 2026-12-15 114713.png';
import imgBikoVictoryBadge from '../../assets/biko/biko-victory-badge.png';

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const SLIDE_ID = 'pertemuan-20-pindah-panggung-petualangan';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const ANIM_CSS = `
@keyframes cpj20-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-2deg); }
  75% { transform: translateX(7px) rotate(2deg); }
}
@keyframes cpj20-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.07); }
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

const IconFlag = ({ size = 26 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path d="M7 4 V24" stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinecap="round" />
    <path d="M8 5 H22 L19 10 L22 15 H8 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinejoin="round" />
  </svg>
);

const IconArrowRight = ({ size = 38 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path d="M5 16 H25 M18 9 L26 16 L18 23" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconPlusCircle = ({ size = 56 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="20" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.2} />
    <path d="M24 14 V34 M14 24 H34" stroke={CPJ.charcoal} strokeWidth={4.2} strokeLinecap="round" />
  </svg>
);

const IconHouseMini = ({ size = 54 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path d="M8 23 L24 9 L40 23 V39 H8 Z" fill={CPJ.sunnyLight} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
    <path d="M6 23 L24 8 L42 23" stroke={CPJ.coral} strokeWidth={4.2} strokeLinecap="round" strokeLinejoin="round" />
    <rect x="19" y="27" width="10" height="12" rx="2" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={2.2} />
  </svg>
);

const IconSchoolMini = ({ size = 54 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect x="8" y="20" width="32" height="20" rx="3" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M6 21 L24 9 L42 21 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
    <circle cx="24" cy="16" r="3.4" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={1.8} />
    <rect x="19" y="28" width="10" height="12" rx="2" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.2} />
  </svg>
);

const HomeStageBackdropSvg = ({
  width = '100%',
  height = '100%',
}: {
  width?: number | string;
  height?: number | string;
}) => (
  <svg width={width} height={height} viewBox="0 0 360 220" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="360" height="220" fill="#DBEAFE" />
    <circle cx="310" cy="36" r="18" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M40 50 C40 42, 54 38, 60 44 C66 36, 84 40, 84 50 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.2} />
    <path d="M0 155 Q120 132 240 154 Q300 165 360 146 V220 H0 Z" fill="#4ADE80" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="75" y="96" width="125" height="78" rx="6" fill={CPJ.sunnyLight} stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M64 100 L138 46 L212 100 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
    <rect x="122" y="126" width="32" height="48" rx="4" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="88" y="114" width="22" height="22" rx="4" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <rect x="166" y="114" width="22" height="22" rx="4" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <rect x="275" y="114" width="16" height="52" rx="4" fill="#92400E" stroke={CPJ.charcoal} strokeWidth={2.5} />
    <circle cx="283" cy="96" r="28" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.8} />
  </svg>
);

const SchoolStageBackdropSvg = ({
  width = '100%',
  height = '100%',
}: {
  width?: number | string;
  height?: number | string;
}) => (
  <svg width={width} height={height} viewBox="0 0 360 220" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="360" height="220" fill="#E0F2FE" />
    <circle cx="52" cy="36" r="18" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M230 46 C230 38, 244 34, 250 40 C256 32, 274 36, 274 46 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.2} />
    <path d="M0 155 Q120 135 240 154 Q300 165 360 148 V220 H0 Z" fill="#86EFAC" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="92" y="84" width="176" height="90" rx="8" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M80 88 L180 34 L280 88 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
    <circle cx="180" cy="64" r="14" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <path d="M180 56 V64 L186 67" stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    <rect x="160" y="128" width="40" height="46" rx="4" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <line x1="180" y1="128" x2="180" y2="174" stroke={CPJ.charcoal} strokeWidth={2.2} />
    <rect x="108" y="106" width="36" height="26" rx="4" fill={CPJ.sunnyLight} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <rect x="216" y="106" width="36" height="26" rx="4" fill={CPJ.sunnyLight} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <line x1="56" y1="88" x2="56" y2="174" stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinecap="round" />
    <polygon points="58,90 86,98 58,107" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinejoin="round" />
  </svg>
);

const TicCatSvg = ({
  size = 135,
  waving = false,
  sayCaption,
}: {
  size?: number;
  waving?: boolean;
  sayCaption?: string;
}) => (
  <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
    {sayCaption && (
      <div
        style={{
          marginBottom: 6,
          padding: '6px 16px',
          borderRadius: 18,
          background: CPJ.white,
          border: `3px solid ${CPJ.charcoal}`,
          fontFamily: 'var(--osd-font-display)',
          fontSize: 19,
          fontWeight: 700,
          color: CPJ.charcoal,
          whiteSpace: 'nowrap',
        }}
      >
        {sayCaption}
      </div>
    )}
    <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
      <ellipse cx="70" cy="126" rx="34" ry="7" fill="rgba(30,30,44,0.14)" />
      <path
        d="M96 98 C118 96, 126 76, 114 66 C106 60, 100 68, 104 75 C106 80, 100 88, 92 88"
        fill={CPJ.orange}
        stroke={CPJ.charcoal}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <ellipse cx="56" cy="118" rx="11" ry="7" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.6} />
      <ellipse cx="84" cy="118" rx="11" ry="7" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.6} />
      <ellipse cx="70" cy="95" rx="27" ry="24" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} />
      <ellipse cx="70" cy="97" rx="16" ry="15" fill={CPJ.sunnyLight} />
      <path
        d={waving ? 'M44 82 C26 74, 22 58, 30 52 C37 47, 45 58, 46 72' : 'M45 86 C32 90, 32 104, 42 104 C48 104, 50 96, 48 88'}
        fill={CPJ.orange}
        stroke={CPJ.charcoal}
        strokeWidth={3.8}
        strokeLinecap="round"
      />
      <path
        d="M94 86 C107 90, 107 104, 97 104 C91 104, 89 96, 91 88"
        fill={CPJ.orange}
        stroke={CPJ.charcoal}
        strokeWidth={3.8}
        strokeLinecap="round"
      />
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
  </div>
);

type PageBlockKind = 'start-flag' | 'move-right' | 'say' | 'go-page-2' | 'end-plain';

const ScratchJrBlock = ({
  kind,
  num = 6,
  sayText = 'Sampai!',
  scale = 1,
  activeGlow = false,
}: {
  kind: PageBlockKind;
  num?: number;
  sayText?: string;
  scale?: number;
  activeGlow?: boolean;
}) => {
  const isTrigger = kind === 'start-flag';
  const isEndCap = kind === 'go-page-2' || kind === 'end-plain';
  const fill =
    kind === 'start-flag'
      ? CPJ.sunny
      : kind === 'move-right'
        ? CPJ.sky
        : kind === 'say'
          ? CPJ.lavender
          : CPJ.coral;

  const w = Math.round(134 * scale);
  const h = Math.round(118 * scale);

  const pathData = isTrigger
    ? 'M30 16 H110 C118 16 124 22 124 30 V48 C134 48 134 74 124 74 V92 C124 100 118 106 110 106 H24 C14 106 8 98 8 88 V38 C8 25 18 16 30 16 Z'
    : isEndCap
      ? 'M14 16 H104 C118 16 128 26 128 40 V82 C128 96 118 106 104 106 H14 V74 C24 74 24 48 14 48 V16 Z'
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
        <path d={pathData} fill={fill} stroke={CPJ.charcoal} strokeWidth={5} strokeLinejoin="round" />

        {kind === 'start-flag' && (
          <>
            <line x1="48" y1="30" x2="48" y2="90" stroke={CPJ.charcoal} strokeWidth={5.5} strokeLinecap="round" />
            <path
              d="M50 33 C68 27, 84 40, 98 35 V62 C84 68, 68 54, 50 61 Z"
              fill={CPJ.teal}
              stroke={CPJ.charcoal}
              strokeWidth={3.2}
              strokeLinejoin="round"
            />
          </>
        )}

        {kind === 'move-right' && (
          <path
            d="M36 53 H72 V38 L104 60 L72 82 V67 H36 Z"
            fill={CPJ.white}
            stroke={CPJ.charcoal}
            strokeWidth={3.2}
            strokeLinejoin="round"
          />
        )}

        {kind === 'say' && (
          <>
            <path
              d="M34 32 H104 C109 32 113 36 113 41 V71 C113 76 109 80 104 80 H64 L48 93 V80 H34 C29 80 25 76 25 71 V41 C25 36 29 32 34 32 Z"
              fill={CPJ.white}
              stroke={CPJ.charcoal}
              strokeWidth={3.2}
              strokeLinejoin="round"
            />
            <text
              x="69"
              y="62"
              textAnchor="middle"
              fill={CPJ.charcoal}
              fontSize={sayText.length > 6 ? '12' : '17'}
              fontWeight="800"
              fontFamily="Fredoka, sans-serif"
            >
              {sayText}
            </text>
          </>
        )}

        {kind === 'go-page-2' && (
          <>
            <rect x="40" y="30" width="60" height="58" rx="9" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} />
            <rect x="46" y="36" width="48" height="22" rx="4" fill="#E0F2FE" stroke={CPJ.charcoal} strokeWidth={2} />
            <path d="M56 54 L70 43 L84 54" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={1.8} />
            <circle cx="88" cy="76" r="14" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.5} />
            <text x="88" y="82" textAnchor="middle" fill={CPJ.charcoal} fontSize="17" fontWeight="800" fontFamily="Fredoka, sans-serif">
              2
            </text>
          </>
        )}

        {kind === 'end-plain' && (
          <circle cx="70" cy="60" r="14" fill="rgba(255,255,255,0.28)" stroke={CPJ.white} strokeWidth={3.2} />
        )}
      </svg>

      {kind === 'move-right' && (
        <div
          style={{
            marginTop: Math.round(-16 * scale),
            minWidth: Math.round(48 * scale),
            height: Math.round(34 * scale),
            borderRadius: Math.round(12 * scale),
            background: CPJ.white,
            border: `3px solid ${CPJ.charcoal}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: Math.round(21 * scale),
            fontWeight: 700,
            color: CPJ.charcoal,
            ...centerCol,
            padding: '0 10px',
            zIndex: 2,
          }}
        >
          {num}
        </div>
      )}

      {kind === 'say' && (
        <div
          style={{
            marginTop: Math.round(-16 * scale),
            minWidth: Math.round(78 * scale),
            height: Math.round(34 * scale),
            borderRadius: Math.round(12 * scale),
            background: CPJ.white,
            border: `3px solid ${CPJ.charcoal}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: Math.round(16 * scale),
            fontWeight: 700,
            color: CPJ.charcoal,
            ...centerCol,
            padding: '0 10px',
            zIndex: 2,
          }}
        >
          {sayText}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// SLIDE 01 — Sampul Pertemuan (Cover)
// ============================================================================
const Slide01Cover: Page = () => (
  <CleanCanvas theme="cover">
    <div
      style={{
        ...abs(96, 86, 1728, 900),
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 28,
      }}
    >
      <h1
        style={{
          margin: 0,
          textAlign: 'center',
          fontFamily: 'var(--osd-font-display)',
          fontSize: 72,
          fontWeight: 800,
          lineHeight: 1.12,
          letterSpacing: '-0.025em',
          color: CPJ.charcoal,
          textShadow: '0 4px 0 rgba(255,255,255,0.9)',
        }}
      >
        Pindah{' '}
        <span
          style={{
            display: 'inline-block',
            background: CPJ.sunnyBright,
            padding: '2px 24px 10px',
            borderRadius: 22,
            border: `4.5px solid ${CPJ.charcoal}`,
            boxShadow: '0 8px 0 rgba(30,30,44,0.16)',
          }}
        >
          Panggung Petualangan!
        </span>
      </h1>

      <img
        src={imgStageHome}
        alt="Karakter di panggung Halaman 1 Rumah ScratchJr"
        draggable={false}
        style={{
          width: 980,
          height: 590,
          objectFit: 'contain',
          borderRadius: 24,
          filter: 'drop-shadow(0 14px 28px rgba(30,30,44,0.14))',
          display: 'block',
        }}
      />
    </div>
    <BikoCorner pose="wave" />
  </CleanCanvas>
);

// ============================================================================
// SLIDE 03 — Langkah #1: Tambah Halaman Baru!
// ============================================================================
const Slide03HalamanBaru: Page = () => {
  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Tambah <Highlight>Halaman 2</Highlight> di Kanan!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', gap: 32, alignItems: 'center' }}>
          <div style={{ flex: 1, height: '100%', display: 'flex', flexDirection: 'column', gap: 18, justifyContent: 'center' }}>
            <div style={{ width: '100%', height: 390, borderRadius: 24, border: `3.5px solid ${CPJ.charcoal}`, overflow: 'hidden', background: CPJ.white }}>
              <img src={imgStageHome} alt="Panggung Aktif Halaman 1 Rumah" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            <div style={{ padding: '16px 24px', borderRadius: 20, background: CPJ.sunnyLight, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, textAlign: 'center', color: CPJ.charcoal }}>
              Lihat panel halaman di sebelah kanan panggung!
            </div>
          </div>

          <div
            style={{
              width: 340,
              height: '100%',
              borderRadius: 26,
              background: '#FFFDF7',
              border: `3.5px solid ${CPJ.charcoal}`,
              padding: 18,
              ...centerCol,
            }}
          >
            <img src={imgPage1And2Panel} alt="Panel Halaman 1, Halaman 2, dan tombol Plus" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 14 }} />
          </div>
        </div>
      }
      descTitle="Cara Tambah Halaman"
      bullets={['Klik tombol Plus di kanan', 'Halaman 1 latar Rumah', 'Halaman 2 latar Perpustakaan']}
      bulletColor={CPJ.sunny}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 04 — Kenalan Sama Blok Merah Ajaib!
// ============================================================================
const Slide04BlokMerah: Page = () => {
  const dots = [
    { color: CPJ.sunny, label: 'Kuning' },
    { color: CPJ.sky, label: 'Biru' },
    { color: CPJ.lavender, label: 'Ungu' },
    { color: CPJ.teal, label: 'Hijau' },
  ];

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Ini Namanya <Highlight>Blok Merah!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
          {/* ScratchJr Palette Dots with Red Highlighted */}
          <div style={{ padding: '20px 28px', borderRadius: 24, background: CPJ.coralLight, border: `3px solid ${CPJ.charcoal}`, ...row, justifyContent: 'space-around' }}>
            {dots.map((d) => (
              <div key={d.label} style={{ opacity: 0.45, ...centerCol, gap: 6 }}>
                <div style={{ width: 48, height: 48, borderRadius: 99, background: d.color, border: `3px solid ${CPJ.charcoal}` }} />
              </div>
            ))}
            <div style={{ padding: '10px 22px', borderRadius: 99, background: CPJ.white, border: `3.5px solid ${CPJ.coral}`, ...row, gap: 12 }}>
              <div style={{ width: 48, height: 48, borderRadius: 99, background: CPJ.coral, border: `3px solid ${CPJ.charcoal}` }} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#991B1B' }}>
                AKHIR!
              </span>
            </div>
          </div>

          <div style={{ flex: 1, borderRadius: 26, background: '#FFFDF7', border: `3px solid ${CPJ.charcoal}`, ...row, justifyContent: 'space-around', padding: '0 36px' }}>
            <div style={{ ...centerCol, gap: 16 }}>
              <img src={imgBlockGoPage2} alt="Blok Merah Pindah Halaman 2" style={{ height: 180, objectFit: 'contain' }} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#991B1B' }}>
                Blok Pindah Halaman 2
              </span>
            </div>

            <div style={{ width: 340, height: 260, borderRadius: 22, border: `3px solid ${CPJ.charcoal}`, overflow: 'hidden', position: 'relative', background: CPJ.white }}>
              <img src={imgStageLibrary} alt="Tujuan Halaman 2 Perpustakaan" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', left: 16, top: 16, padding: '6px 16px', borderRadius: 99, background: CPJ.sunny, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
                Tujuan: Halaman 2
              </div>
            </div>
          </div>
        </div>
      }
      descTitle="Kategori Akhir Cerita"
      bullets={['Klik lingkaran warna Merah', 'Muncul setelah buat Hal. 2', 'Pindahkan cerita ke halaman lain']}
      bulletColor={CPJ.coral}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 05 — Jurus Pindah Panggung: 3 Langkah Mudah!
// ============================================================================
const Slide05JurusPindah: Page = () => (
  <StandardSlide
    theme="mintSky"
    title={
      <>
        Cara Pindah <Highlight>Antar-Halaman!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
        <div style={{ display: 'flex', gap: 20 }}>
          {[
            { num: '1', bg: CPJ.skyLight, badge: CPJ.sky, text: 'Buat Hal. 2 Perpustakaan' },
            { num: '2', bg: CPJ.sunnyLight, badge: CPJ.sunny, text: 'Kembali ke Hal. 1' },
            { num: '3', bg: CPJ.coralLight, badge: CPJ.coral, text: 'Pasang Blok Halaman 2' },
          ].map((item) => (
            <div key={item.num} style={{ flex: 1, borderRadius: 22, background: item.bg, border: `3px solid ${CPJ.charcoal}`, padding: '18px 20px', ...row, gap: 14 }}>
              <div style={{ width: 52, height: 52, borderRadius: 16, background: item.badge, color: item.num === '2' ? CPJ.charcoal : CPJ.white, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, ...centerCol, flexShrink: 0 }}>
                {item.num}
              </div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal, lineHeight: 1.25 }}>
                {item.text}
              </div>
            </div>
          ))}
        </div>

        <div style={{ flex: 1, borderRadius: 26, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, padding: '20px 30px', ...centerCol, gap: 18 }}>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
            Rangkaian Kode di Halaman 1 (Rumah):
          </div>

          <img src={imgCodeGoPage2} alt="Rangkaian kode Bendera, Jalan Kiri 10, dan Pindah Halaman 2" style={{ width: '100%', maxHeight: 180, objectFit: 'contain' }} />

          <div style={{ padding: '12px 26px', borderRadius: 99, background: CPJ.tealLight, border: `2.5px solid ${CPJ.teal}`, fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, color: '#065F46' }}>
            Jalan 10 langkah, lalu panggung langsung pindah ke Halaman 2!
          </div>
        </div>
      </div>
    }
    descTitle="3 Langkah Mudah"
    bullets={['Siapkan Halaman 2 dulu', 'Susun gerak di Halaman 1', 'Tutup pakai Blok Halaman 2']}
    bulletColor={CPJ.teal}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 06 — Permainan Cepat: Blok Apa untuk Pindah Halaman?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Blok Mana untuk Pindah ke <Highlight>Halaman 2?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 26 }}>
          <div style={{ padding: '14px 24px', borderRadius: 22, background: CPJ.sunnyLight, border: `3px solid ${CPJ.charcoal}`, ...row, justifyContent: 'center', gap: 18 }}>
            <ScratchJrBlock kind="start-flag" scale={0.78} />
            <IconArrowRight size={30} />
            <ScratchJrBlock kind="move-right" num={6} scale={0.78} />
            <IconArrowRight size={30} />
            <div style={{ width: 98, height: 78, borderRadius: 16, background: CPJ.white, border: `3.5px dashed ${CPJ.coral}`, ...centerCol, fontFamily: 'var(--osd-font-display)', fontSize: 38, fontWeight: 700, color: CPJ.coral }}>
              ?
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', gap: 28 }}>
            <button
              type="button"
              onClick={() => setPicked('A')}
              className="cpj-card-btn"
              style={{
                flex: 1,
                borderRadius: 28,
                background: picked === 'A' ? CPJ.tealLight : CPJ.white,
                border: `4px solid ${picked === 'A' ? CPJ.teal : CPJ.charcoal}`,
                boxShadow: `0 8px 0 ${picked === 'A' ? CPJ.teal : CPJ.charcoal}`,
                padding: 24,
                ...centerCol,
                gap: 16,
                position: 'relative',
              }}
            >
              <div style={{ ...abs(20, 20), padding: '6px 16px', borderRadius: 99, background: CPJ.sunnyLight, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
                PILIHAN A
              </div>
              <div style={{ marginTop: 18 }}>
                <img src={imgBlockGoPage2} alt="Blok Pindah Halaman 2" style={{ height: 140, objectFit: 'contain' }} />
              </div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Pindah Halaman 2
              </div>
              {picked === 'A' && (
                <div style={{ ...row, gap: 8, padding: '8px 18px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontSize: 19, fontWeight: 800 }}>
                  <IconCheck size={22} />
                  <span>Benar! Ada angka 2!</span>
                </div>
              )}
            </button>

            <button
              type="button"
              onClick={() => setPicked('B')}
              className="cpj-card-btn"
              style={{
                flex: 1,
                borderRadius: 28,
                background: picked === 'B' ? CPJ.coralLight : CPJ.white,
                border: `4px solid ${picked === 'B' ? CPJ.coral : CPJ.charcoal}`,
                boxShadow: `0 8px 0 ${picked === 'B' ? CPJ.coral : CPJ.charcoal}`,
                padding: 24,
                ...centerCol,
                gap: 16,
                position: 'relative',
                animation: picked === 'B' ? 'cpj20-shake 0.35s ease' : undefined,
              }}
            >
              <div style={{ ...abs(20, 20), padding: '6px 16px', borderRadius: 99, background: CPJ.coralLight, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
                PILIHAN B
              </div>
              <div style={{ marginTop: 18 }}>
                <img src={imgBlockGoPage1} alt="Blok Pindah Halaman 1" style={{ height: 140, objectFit: 'contain' }} />
              </div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Pindah Halaman 1
              </div>
              {picked === 'B' && (
                <div style={{ ...row, gap: 8, padding: '8px 18px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontSize: 19, fontWeight: 800 }}>
                  <IconCross size={22} />
                  <span>Ini kembali ke Halaman 1!</span>
                </div>
              )}
            </button>
          </div>
        </div>
      }
      descTitle="Ayo Tebak!"
      bullets={['Lihat ujung rangkaian kode', 'Pilih blok bergambar halaman', 'Klik kartumu untuk tes']}
      bulletColor={CPJ.lavender}
      mascot="thinking"
    />
  );
};

// ============================================================================
// SLIDE 07 — Lanjutkan Cerita di Halaman 2!
// ============================================================================
const Slide07CeritaSekolah: Page = () => {
  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Sampai di <Highlight>Halaman 2!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div style={{ width: '100%', height: 370, borderRadius: 24, border: `3.5px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden', background: CPJ.white }}>
            <img src={imgStageLibrary} alt="Halaman 2 Perpustakaan" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', left: 20, top: 18, padding: '6px 18px', borderRadius: 99, background: CPJ.sunny, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
              HALAMAN 2: PERPUSTAKAAN
            </div>
          </div>

          <div style={{ flex: 1, borderRadius: 24, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, padding: '12px 24px', ...centerCol, gap: 8 }}>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: CPJ.charcoal }}>
              Rangkaian Kode di Halaman 2:
            </div>
            <img src={imgCodeGoPage1} alt="Kode di Halaman 2 untuk kembali ke Halaman 1" style={{ width: '100%', maxHeight: 115, objectFit: 'contain' }} />
          </div>
        </div>
      }
      descTitle="Cerita Halaman 2"
      bullets={['Pasang Bendera Hijau lagi', 'Jalan di Halaman 2', 'Bisa kembali ke Hal. 1']}
      bulletColor={CPJ.teal}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Jagoan Pindah Panggung (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsPindah: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Rahasia Perjalanan <Highlight>Mulus!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', gap: 26 }}>
        {/* Kolom Kiri — BOLEH */}
        <div style={{ flex: 1, borderRadius: 26, background: CPJ.tealLight, border: `3.5px solid ${CPJ.teal}`, padding: 26, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ alignSelf: 'flex-start', padding: '8px 24px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, ...row, gap: 10 }}>
            <IconCheck size={26} />
            <span>BOLEH</span>
          </div>

          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal, lineHeight: 1.35 }}>
            Buat Halaman 2 dulu, lalu jalankan dari Halaman 1!
          </div>

          <div style={{ borderRadius: 20, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, padding: 14, ...row, justifyContent: 'space-around', gap: 10 }}>
            <img src={imgStageHome} alt="Halaman 1 Rumah" style={{ width: 150, height: 115, objectFit: 'cover', borderRadius: 12, border: `2.5px solid ${CPJ.charcoal}` }} />
            <IconArrowRight size={32} />
            <img src={imgStageLibrary} alt="Halaman 2 Perpustakaan" style={{ width: 150, height: 115, objectFit: 'cover', borderRadius: 12, border: `2.5px solid ${CPJ.charcoal}` }} />
          </div>
        </div>

        {/* Kolom Kanan — JANGAN */}
        <div style={{ flex: 1, borderRadius: 26, background: CPJ.coralLight, border: `3.5px solid ${CPJ.coral}`, padding: 26, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ alignSelf: 'flex-start', padding: '8px 24px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, ...row, gap: 10 }}>
            <IconCross size={26} />
            <span>JANGAN</span>
          </div>

          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal, lineHeight: 1.35 }}>
            Mencari blok pindah sebelum Halaman 2 dibuat!
          </div>

          <div style={{ borderRadius: 20, background: CPJ.white, border: `3px dashed ${CPJ.coral}`, padding: 14, ...row, justifyContent: 'center', gap: 14 }}>
            <img src={imgPage1Panel} alt="Hanya ada 1 halaman" style={{ height: 125, objectFit: 'contain', borderRadius: 10 }} />
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700, color: '#991B1B', textAlign: 'left' }}>
              Cuma 1 halaman? Blok Hal. 2 belum muncul!
            </div>
          </div>
        </div>
      </div>
    }
    descTitle="Tips Anti Gagal"
    bullets={['Buat 2 halaman dahulu', 'Blok merah selalu di ujung', 'Mulai tes dari Halaman 1']}
    bulletColor={CPJ.teal}
    mascot="detective"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Perjalanan dari Rumah ke Sekolah!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [journeyPhase, setJourneyPhase] = useState<'idle' | 'page1' | 'page2'>('idle');

  useEffect(() => {
    if (journeyPhase === 'idle') return;
    if (journeyPhase === 'page1') {
      const t = setTimeout(() => setJourneyPhase('page2'), 1200);
      return () => clearTimeout(t);
    }
    if (journeyPhase === 'page2') {
      const t = setTimeout(() => setJourneyPhase('idle'), 1600);
      return () => clearTimeout(t);
    }
  }, [journeyPhase]);

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight>Dari Rumah ke Sekolah!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
          <div style={{ ...row, gap: 22, alignItems: 'center', flex: 1 }}>
            {/* Page 1 Rumah */}
            <div
              style={{
                flex: 1,
                height: 360,
                borderRadius: 24,
                border: `4px solid ${journeyPhase === 'page1' ? CPJ.sunny : CPJ.charcoal}`,
                boxShadow: journeyPhase === 'page1' ? `0 0 0 5px ${CPJ.sunny}` : undefined,
                position: 'relative',
                overflow: 'hidden',
                background: CPJ.white,
              }}
            >
              <img src={imgStageHome} alt="Halaman 1 Rumah" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', left: 16, top: 16, padding: '6px 16px', borderRadius: 99, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
                Halaman 1: Rumah
              </div>
            </div>

            <IconArrowRight size={44} />

            {/* Page 2 Perpustakaan */}
            <div
              style={{
                flex: 1,
                height: 360,
                borderRadius: 24,
                border: `4px solid ${journeyPhase === 'page2' ? CPJ.teal : CPJ.charcoal}`,
                boxShadow: journeyPhase === 'page2' ? `0 0 0 5px ${CPJ.teal}` : undefined,
                position: 'relative',
                overflow: 'hidden',
                background: CPJ.white,
              }}
            >
              <img src={imgStageLibrary} alt="Halaman 2 Perpustakaan" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', left: 16, top: 16, padding: '6px 16px', borderRadius: 99, background: CPJ.sunny, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
                Halaman 2: Perpustakaan
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setJourneyPhase('page1')}
            className="cpj-card-btn"
            style={{
              padding: '20px 32px',
              borderRadius: 22,
              background: CPJ.teal,
              color: CPJ.white,
              border: `3.5px solid ${CPJ.charcoal}`,
              boxShadow: `0 6px 0 ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 28,
              fontWeight: 700,
              ...row,
              justifyContent: 'center',
              gap: 14,
            }}
          >
            <IconFlag size={32} />
            <span>Klik Bendera Hijau di Halaman 1!</span>
          </button>
        </div>
      }
      descTitle="Ayo Praktik!"
      bullets={['Siapkan Rumah dan Sekolah', 'Sambung Maju + Pindah Hal. 2', 'Klik Bendera Hijau']}
      bulletColor={CPJ.teal}
      mascot="laptop"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 20
// ============================================================================
const Slide10Lencana: Page = () => {
  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hebat! Kamu <Highlight>Sutradara Petualangan!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', ...centerCol, justifyContent: 'center', textAlign: 'center' }}>
          <img
            src={imgBikoVictoryBadge}
            alt="Biko merayakan kemenangan dengan lencana"
            style={{ height: 480, objectFit: 'contain' }}
          />
        </div>
      }
      descTitle="Misi Selesai!"
      bullets={['Bisa tambah Halaman 2', 'Jago pakai Blok Merah', 'Cerita Multi-Halaman sukses']}
      bulletColor={CPJ.sunny}
      mascot={null}
    />
  );
};

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 20 — Pindah Panggung Petualangan! 🏫
Hari ini kita akan membuat cerita perjalanan dari Halaman 1 (Rumah) pindah otomatis ke Halaman 2 (Perpustakaan)!`,

  `Langkah #1 — Tambah Halaman Baru:
Ajak anak-anak mencari panel halaman di sisi kanan layar ScratchJr, lalu tekan tombol Plus (+) untuk membuat Halaman 2 berlatar Sekolah!`,

  `Kenalan sama Blok Merah Ajaib:
Klik kategori berwarna Merah (Akhir Cerita). Jika Halaman 2 sudah dibuat, di dalamnya akan muncul blok spesial bergambar miniatur Halaman 2!`,

  `Jurus Pindah Panggung 3 Langkah Mudah:
1. Buat Halaman 2 (Sekolah) dulu. 2. Kembali ke Halaman 1 & rangkai jalan. 3. Pasang Blok Merah Pindah Halaman 2 di paling ujung!`,

  `Permainan Cepat! Ayo tebak bersama:
Blok mana untuk pindah ke Halaman 2 setelah Maju 6 — Pilihan A (Pindah Halaman 2) atau Pilihan B (Blok Selesai polos)?`,

  `Lanjutkan Cerita di Halaman 2:
Buka Halaman 2 (Sekolah), lalu pasang Bendera Hijau + Maju 3 + Say "Hore, sampai sekolah!" supaya saat Tic tiba di sekolah langsung menyapa ceria!`,

  `Tips Jagoan Pindah Panggung:
BOLEH buat Halaman 2 dulu sebelum mencari blok merahnya, dan mulai cerita dari Halaman 1.
JANGAN mencari blok pindah halaman sebelum membuat Halaman 2, atau menaruh blok merah di tengah kode!`,

  `Waktunya Misi Praktik Dari Rumah ke Sekolah:
1. Siapkan Halaman 1 (Rumah) & Halaman 2 (Sekolah). 2. Sambung Maju + Blok Pindah Halaman 2. 3. Klik Bendera Hijau di Halaman 1!`,

  `Selamat untuk semua Sutradara Petualangan! 🎉
Kalian berhasil membuat cerita Multi-Halaman dan meraih Lencana Penjelajah Antar-Halaman di Pertemuan 20!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 20 — Pindah Panggung Petualangan!',
  createdAt: '2026-11-14T16:20:00.000Z',
};

export default [
  Slide01Cover,
  Slide03HalamanBaru,
  Slide04BlokMerah,
  Slide05JurusPindah,
  Slide06AyoTebak,
  Slide07CeritaSekolah,
  Slide08TipsPindah,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
