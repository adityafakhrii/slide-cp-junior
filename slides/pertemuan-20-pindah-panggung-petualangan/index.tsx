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
  <CoverSlide
    title={
      <>
        Pindah
        <br />
        <Highlight>Panggung Petualangan!</Highlight>
      </>
    }
    subtitle="Perjalanan Kucing Tic dari Rumah ke Sekolah Antar-Halaman!"
    previews={[
      {
        label: 'Halaman 1',
        borderColor: CPJ.sky,
        visual: <IconHouseMini size={56} />,
      },
      {
        label: 'Blok Merah',
        borderColor: CPJ.coral,
        visual: <ScratchJrBlock kind="go-page-2" scale={0.62} />,
      },
      {
        label: 'Halaman 2',
        borderColor: CPJ.teal,
        visual: <IconSchoolMini size={56} />,
      },
    ]}
    heroVisual={
      <div style={{ width: '100%', height: '100%', ...centerCol, gap: 22 }}>
        <div style={{ ...row, gap: 18, width: '100%', justifyContent: 'center' }}>
          <div style={{ width: 225, height: 175, borderRadius: 18, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
            <HomeStageBackdropSvg />
            <div style={{ position: 'absolute', left: 10, top: 10, padding: '4px 12px', borderRadius: 99, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 16, fontWeight: 700 }}>
              Hal. 1: Rumah
            </div>
            <div style={{ position: 'absolute', right: 8, bottom: 6 }}>
              <TicCatSvg size={82} />
            </div>
          </div>

          <IconArrowRight size={36} />

          <div style={{ width: 225, height: 175, borderRadius: 18, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
            <SchoolStageBackdropSvg />
            <div style={{ position: 'absolute', left: 10, top: 10, padding: '4px 12px', borderRadius: 99, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 16, fontWeight: 700 }}>
              Hal. 2: Sekolah
            </div>
            <div style={{ position: 'absolute', left: 16, bottom: 6 }}>
              <TicCatSvg size={82} waving />
            </div>
          </div>
        </div>

        <div style={{ padding: '18px 28px', borderRadius: 24, background: CPJ.coralLight, border: `3px solid ${CPJ.coral}`, ...row, gap: 14 }}>
          <ScratchJrBlock kind="start-flag" scale={0.78} />
          <div style={{ marginLeft: -14 }}>
            <ScratchJrBlock kind="move-right" num={6} scale={0.78} />
          </div>
          <div style={{ marginLeft: -14 }}>
            <ScratchJrBlock kind="go-page-2" scale={0.78} activeGlow />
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
        Apa Misi Kita <Highlight>Hari Ini?</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', gap: 28, alignItems: 'stretch' }}>
        <div
          style={{
            flex: 1,
            borderRadius: 24,
            background: CPJ.skyLight,
            border: `3.5px solid ${CPJ.sky}`,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <div style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.sky, color: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 1
          </div>

          <div style={{ ...row, gap: 18 }}>
            <div style={{ width: 155, height: 185, borderRadius: 22, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, ...centerCol, gap: 8 }}>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#1D4ED8' }}>1</span>
              <IconHouseMini size={66} />
              <span style={{ fontSize: 20, fontWeight: 800 }}>Rumah</span>
            </div>
            <div style={{ width: 155, height: 185, borderRadius: 22, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, ...centerCol, gap: 8 }}>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#047857' }}>2</span>
              <IconSchoolMini size={66} />
              <span style={{ fontSize: 20, fontWeight: 800 }}>Sekolah</span>
            </div>
          </div>

          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: CPJ.charcoal, lineHeight: 1.25 }}>
            Tambah <InlineHighlight color={CPJ.white}>Halaman Baru</InlineHighlight>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            borderRadius: 24,
            background: CPJ.coralLight,
            border: `3.5px solid ${CPJ.coral}`,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <div style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 2
          </div>

          <div style={{ width: 250, height: 195, borderRadius: 28, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, ...centerCol }}>
            <ScratchJrBlock kind="go-page-2" scale={1.3} activeGlow />
          </div>

          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: CPJ.charcoal, lineHeight: 1.25 }}>
            Pindah ke <InlineHighlight color={CPJ.sunnyLight}>Sekolah!</InlineHighlight>
          </div>
        </div>
      </div>
    }
    descTitle="Misi Pindah Panggung"
    bullets={['Tambah Halaman 2 Sekolah', 'Pakai Blok Merah pindah', 'Jalan dari Rumah ke Sekolah']}
    bulletColor={CPJ.sky}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Langkah #1: Tambah Halaman Baru!
// ============================================================================
const Slide03HalamanBaru: Page = () => {
  const live = useIsActivePage();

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
          {/* Simulated Stage Preview on Left */}
          <div style={{ flex: 1, height: '100%', display: 'flex', flexDirection: 'column', gap: 18, justifyContent: 'center' }}>
            <div style={{ width: '100%', height: 390, borderRadius: 24, border: `3.5px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
              <HomeStageBackdropSvg />
              <div style={{ position: 'absolute', left: 18, top: 18, padding: '6px 16px', borderRadius: 99, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                Panggung Aktif: Rumah
              </div>
              <div style={{ position: 'absolute', left: 190, bottom: 16 }}>
                <TicCatSvg size={150} waving />
              </div>
            </div>

            <div style={{ padding: '16px 24px', borderRadius: 20, background: CPJ.sunnyLight, border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, textAlign: 'center', color: CPJ.charcoal }}>
              Lihat panel halaman di sebelah kanan panggung!
            </div>
          </div>

          {/* Right Page Sidebar Mockup */}
          <div
            style={{
              width: 340,
              height: '100%',
              borderRadius: 26,
              background: '#FFFDF7',
              border: `3.5px solid ${CPJ.charcoal}`,
              padding: 22,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-around',
            }}
          >
            <div style={{ width: 250, height: 155, borderRadius: 18, border: `3.5px solid ${CPJ.sky}`, overflow: 'hidden', position: 'relative' }}>
              <HomeStageBackdropSvg />
              <div style={{ position: 'absolute', left: 10, top: 10, padding: '3px 12px', borderRadius: 99, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, fontSize: 17, fontWeight: 800 }}>
                1: Rumah
              </div>
            </div>

            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 99,
                background: CPJ.sunny,
                border: `4px solid ${CPJ.charcoal}`,
                ...centerCol,
                animation: live ? 'cpj20-pulse 1.8s ease-in-out infinite' : undefined,
              }}
            >
              <IconPlusCircle size={58} />
            </div>

            <div style={{ width: 250, height: 155, borderRadius: 18, border: `3.5px solid ${CPJ.teal}`, overflow: 'hidden', position: 'relative' }}>
              <SchoolStageBackdropSvg />
              <div style={{ position: 'absolute', left: 10, top: 10, padding: '3px 12px', borderRadius: 99, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}`, fontSize: 17, fontWeight: 800 }}>
                2: Sekolah
              </div>
            </div>
          </div>
        </div>
      }
      descTitle="Cara Tambah Halaman"
      bullets={['Klik tombol Plus di kanan', 'Halaman 1 latar Rumah', 'Halaman 2 latar Sekolah']}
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

          {/* Big Block Showcase */}
          <div style={{ flex: 1, borderRadius: 26, background: '#FFFDF7', border: `3px solid ${CPJ.charcoal}`, ...row, justifyContent: 'space-around', padding: '0 36px' }}>
            <div style={{ ...centerCol, gap: 16 }}>
              <ScratchJrBlock kind="go-page-2" scale={1.9} activeGlow />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#991B1B' }}>
                Blok Pindah Halaman 2
              </span>
            </div>

            <div style={{ width: 320, height: 260, borderRadius: 22, border: `3px solid ${CPJ.charcoal}`, overflow: 'hidden', position: 'relative' }}>
              <SchoolStageBackdropSvg />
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
            { num: '1', bg: CPJ.skyLight, badge: CPJ.sky, text: 'Buat Hal. 2 Sekolah' },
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

        <div style={{ flex: 1, borderRadius: 26, background: CPJ.skyLight, border: `3px solid ${CPJ.charcoal}`, padding: '24px 30px', ...centerCol, gap: 26 }}>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
            Rangkaian Kode di Halaman 1 (Rumah):
          </div>

          <div style={{ ...row, alignItems: 'flex-start', justifyContent: 'center' }}>
            <ScratchJrBlock kind="start-flag" scale={1.5} />
            <div style={{ marginLeft: -22 }}>
              <ScratchJrBlock kind="move-right" num={6} scale={1.5} />
            </div>
            <div style={{ marginLeft: -22 }}>
              <ScratchJrBlock kind="go-page-2" scale={1.5} activeGlow />
            </div>
          </div>

          <div style={{ padding: '12px 26px', borderRadius: 99, background: CPJ.white, border: `2.5px solid ${CPJ.teal}`, fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, color: '#065F46' }}>
            Jalan 6 langkah, lalu panggung langsung pindah ke Sekolah!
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
                <ScratchJrBlock kind="go-page-2" scale={1.35} />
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
                <ScratchJrBlock kind="end-plain" scale={1.35} />
              </div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Blok Selesai
              </div>
              {picked === 'B' && (
                <div style={{ ...row, gap: 8, padding: '8px 18px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontSize: 19, fontWeight: 800 }}>
                  <IconCross size={22} />
                  <span>Blok ini cuma berhenti!</span>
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
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Sampai di <Highlight>Sekolah!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
          <div style={{ width: '100%', height: 395, borderRadius: 24, border: `3.5px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
            <SchoolStageBackdropSvg />
            <div style={{ position: 'absolute', left: 20, top: 18, padding: '6px 18px', borderRadius: 99, background: CPJ.sunny, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
              HALAMAN 2: SEKOLAH
            </div>
            <div style={{ position: 'absolute', left: 320, bottom: 18, animation: live ? 'cpj-hop 2.2s ease-in-out infinite' : undefined }}>
              <TicCatSvg size={160} waving sayCaption="Hore, sampai sekolah!" />
            </div>
          </div>

          <div style={{ flex: 1, borderRadius: 24, background: CPJ.skyLight, border: `3px solid ${CPJ.charcoal}`, padding: '16px 28px', ...centerCol, gap: 10 }}>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: CPJ.charcoal }}>
              Rangkaian Kode di Halaman 2:
            </div>
            <div style={{ ...row, alignItems: 'flex-start' }}>
              <ScratchJrBlock kind="start-flag" scale={1.15} />
              <div style={{ marginLeft: -14 }}>
                <ScratchJrBlock kind="move-right" num={3} scale={1.15} />
              </div>
              <div style={{ marginLeft: -14 }}>
                <ScratchJrBlock kind="say" sayText="Sampai!" scale={1.15} />
              </div>
            </div>
          </div>
        </div>
      }
      descTitle="Cerita di Sekolah"
      bullets={['Pasang Bendera Hijau lagi', 'Jalan masuk ke sekolah', 'Ucapkan Hore sampai sekolah']}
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

          <div style={{ borderRadius: 20, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, padding: 16, ...row, justifyContent: 'space-around' }}>
            <div style={{ width: 145, height: 110, borderRadius: 14, border: `2.5px solid ${CPJ.charcoal}`, overflow: 'hidden', position: 'relative' }}>
              <HomeStageBackdropSvg />
              <div style={{ position: 'absolute', right: 8, bottom: 2 }}>
                <TicCatSvg size={58} />
              </div>
            </div>
            <IconArrowRight size={32} />
            <div style={{ width: 145, height: 110, borderRadius: 14, border: `2.5px solid ${CPJ.charcoal}`, overflow: 'hidden', position: 'relative' }}>
              <SchoolStageBackdropSvg />
              <div style={{ position: 'absolute', left: 10, bottom: 2 }}>
                <TicCatSvg size={58} waving />
              </div>
            </div>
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

          <div style={{ borderRadius: 20, background: CPJ.white, border: `3px dashed ${CPJ.coral}`, padding: 22, textAlign: 'center', ...centerCol, gap: 10 }}>
            <IconCross size={48} />
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: '#991B1B' }}>
              Cuma ada 1 halaman? Blok merah halaman belum muncul!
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
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <HomeStageBackdropSvg />
              <div style={{ position: 'absolute', left: 16, top: 16, padding: '6px 16px', borderRadius: 99, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
                Halaman 1: Rumah
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: journeyPhase === 'page1' ? 235 : 40,
                  bottom: 16,
                  opacity: journeyPhase === 'page2' ? 0.25 : 1,
                  transition: 'left 900ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease',
                }}
              >
                <TicCatSvg size={135} sayCaption={journeyPhase === 'page1' ? 'Berangkat!' : undefined} />
              </div>
            </div>

            <IconArrowRight size={44} />

            {/* Page 2 Sekolah */}
            <div
              style={{
                flex: 1,
                height: 360,
                borderRadius: 24,
                border: `4px solid ${journeyPhase === 'page2' ? CPJ.teal : CPJ.charcoal}`,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <SchoolStageBackdropSvg />
              <div style={{ position: 'absolute', left: 16, top: 16, padding: '6px 16px', borderRadius: 99, background: CPJ.sunny, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>
                Halaman 2: Sekolah
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: 145,
                  bottom: 16,
                  opacity: journeyPhase === 'page1' ? 0.25 : 1,
                  transform: journeyPhase === 'page2' ? 'translateY(-10px) scale(1.06)' : undefined,
                  transition: 'all 280ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <TicCatSvg
                  size={135}
                  waving={journeyPhase === 'page2'}
                  sayCaption={journeyPhase === 'page2' ? 'Hore, sampai!' : undefined}
                />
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
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hebat! Kamu <Highlight>Sutradara Petualangan!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', ...centerCol, gap: 26, textAlign: 'center' }}>
          <div style={{ animation: live ? 'cpj-hop 2.4s ease-in-out infinite' : undefined }}>
            <svg width={270} height={270} viewBox="0 0 240 240" fill="none">
              <path d="M84 152 L66 222 L98 202 L114 224 L118 160 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <path d="M156 152 L174 222 L142 202 L126 224 L122 160 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="120" cy="108" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
              <circle cx="120" cy="108" r="68" fill={CPJ.sunnyLight} stroke={CPJ.charcoal} strokeWidth={3.5} />
              <rect x="64" y="80" width="44" height="58" rx="8" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} />
              <text x="86" y="102" textAnchor="middle" fill={CPJ.sky} fontSize="18" fontWeight="800" fontFamily="Fredoka, sans-serif">
                1
              </text>
              <path d="M74 122 L86 112 L98 122 V132 H74 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2} />
              <path d="M111 109 H125 M120 103 L127 109 L120 115" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
              <rect x="132" y="80" width="44" height="58" rx="8" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} />
              <text x="154" y="102" textAnchor="middle" fill={CPJ.teal} fontSize="18" fontWeight="800" fontFamily="Fredoka, sans-serif">
                2
              </text>
              <path d="M140 124 L154 113 L168 124 V132 H140 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2} />
              <path
                d="M120 50 L124 60 L135 62 L127 69 L129 80 L120 74 L111 80 L113 69 L105 62 L116 60 Z"
                fill={CPJ.teal}
                stroke={CPJ.charcoal}
                strokeWidth={2}
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div style={{ padding: '14px 36px', borderRadius: 99, background: CPJ.sunny, border: `3.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: CPJ.charcoal }}>
            Lencana Penjelajah Antar-Halaman
          </div>

          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, lineHeight: 1.35, color: CPJ.charcoal }}>
            Kamu jago pindah panggung <InlineHighlight color={CPJ.tealLight}>Multi-Halaman di ScratchJr!</InlineHighlight>
          </div>
        </div>
      }
      descTitle="Misi Selesai!"
      bullets={['Bisa tambah Halaman 2', 'Jago pakai Blok Merah', 'Cerita Rumah ke Sekolah sukses']}
      bulletColor={CPJ.sunny}
      mascot="jump"
    />
  );
};

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 20 — Pindah Panggung Petualangan! 🏫
Hari ini kita akan membuat cerita perjalanan Kucing Tic dari Halaman 1 (Rumah) pindah otomatis ke Halaman 2 (Sekolah)!`,

  `Dua misi seru hari ini:
1. Menambahkan Halaman Baru (Halaman 2) di ScratchJr.
2. Memindahkan karakter Kucing Tic dari Rumah ke Sekolah memakai Blok Merah!`,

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
  Slide02Misi,
  Slide03HalamanBaru,
  Slide04BlokMerah,
  Slide05JurusPindah,
  Slide06AyoTebak,
  Slide07CeritaSekolah,
  Slide08TipsPindah,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
