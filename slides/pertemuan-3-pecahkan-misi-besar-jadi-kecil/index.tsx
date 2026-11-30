import { Fragment, useEffect, useState, type CSSProperties, type DragEvent, type ReactNode } from 'react';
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
// Scoped Keyframe Styles (only animations needed by interactive visuals)
// ============================================================================
const SLIDE_ID = 'pertemuan-3-pecahkan-misi-besar-jadi-kecil';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj3-drag-slide {
  0%, 100% { transform: translate(0px, 0px) scale(1); }
  45%, 65% { transform: translate(118px, -18px) scale(1.04); }
}
@keyframes cpj3-pulse-ring {
  0%, 100% { transform: scale(1); opacity: 0.9; }
  50% { transform: scale(1.14); opacity: 0.45; }
}
`;

function useP03Styles() {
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

// ============================================================================
// Design System & Transition (Aligned 100% with CleanSlideKit / Pertemuan 1)
// ============================================================================
export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const CHOCO = '#78350F';
const BREAD_CRUST = '#D97706';
const BREAD_INNER = '#FEF3C7';

const centerCol: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
};

const rowCenter: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

// ============================================================================
// Clean Vector Illustrations (Arrows, Hand Cursor, Puzzle, Toothbrush, Bread)
// ============================================================================
const ArrowBadgeSvg = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 44 44" fill="none" style={{ flexShrink: 0 }}>
    <circle cx="22" cy="22" r="20" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M13 22 H29 M23 15 L31 22 L23 29" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CheckCircleSvg = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ flexShrink: 0 }}>
    <circle cx="16" cy="16" r="14" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M10 16.5 L14.2 20.5 L22.5 11.5" stroke={CPJ.white} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const StepNumberBadge = ({
  num,
  color,
  size = 56,
}: {
  num: number | string;
  color: string;
  size?: number;
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.3),
      background: color,
      border: `3px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(size * 0.52),
      fontWeight: 700,
      color: color === CPJ.sunny ? CPJ.charcoal : CPJ.white,
      ...centerCol,
      flexShrink: 0,
    }}
  >
    {num}
  </div>
);

const CursorHandSvg = ({
  grabbing = false,
  size = 56,
  style,
}: {
  grabbing?: boolean;
  size?: number;
  style?: CSSProperties;
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" style={{ display: 'block', ...style }}>
    {grabbing ? (
      <g>
        <rect x="14" y="22" width="36" height="30" rx="14" fill="#FDE68A" stroke={CPJ.charcoal} strokeWidth={4} />
        <path d="M18 24 C18 14, 26 12, 28 22" fill="#FDE68A" stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinecap="round" />
        <path d="M26 22 C26 12, 34 12, 36 22" fill="#FDE68A" stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinecap="round" />
        <path d="M34 22 C34 13, 42 13, 44 24" fill="#FDE68A" stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinecap="round" />
        <path d="M10 34 C6 28, 12 22, 18 28" fill="#FDE68A" stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinecap="round" />
      </g>
    ) : (
      <path
        d="M14 8 L50 30 L32 35 L42 51 L34 55 L24 39 L14 49 Z"
        fill={CPJ.white}
        stroke={CPJ.charcoal}
        strokeWidth={4}
        strokeLinejoin="round"
      />
    )}
  </svg>
);

const ToothbrushStepArt = ({ step, size = 140 }: { step: 1 | 2 | 3; size?: number }) => {
  if (step === 1) {
    return (
      <svg width={size} height={size} viewBox="0 0 150 150" fill="none">
        <rect x="24" y="88" width="102" height="18" rx="9" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={3.5} />
        <rect x="86" y="70" width="36" height="18" rx="6" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} />
        <line x1="94" y1="70" x2="94" y2="88" stroke={CPJ.sky} strokeWidth={2.5} />
        <line x1="104" y1="70" x2="104" y2="88" stroke={CPJ.sky} strokeWidth={2.5} />
        <line x1="114" y1="70" x2="114" y2="88" stroke={CPJ.sky} strokeWidth={2.5} />
        <path
          d="M84 68 C86 52, 108 50, 120 60 C124 64, 120 70, 110 70 H88 Z"
          fill={CPJ.teal}
          stroke={CPJ.charcoal}
          strokeWidth={3}
        />
        <g transform="translate(22, 18) rotate(-22)">
          <rect x="0" y="10" width="58" height="28" rx="8" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.5} />
          <rect x="56" y="16" width="12" height="16" rx="4" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} />
          <circle cx="24" cy="24" r="6" fill={CPJ.sunny} />
        </g>
      </svg>
    );
  }
  if (step === 2) {
    return (
      <svg width={size} height={size} viewBox="0 0 150 150" fill="none">
        <path
          d="M42 42 C42 26, 62 24, 75 34 C88 24, 108 26, 108 42 C112 68, 104 114, 92 118 C82 120, 80 96, 75 96 C70 96, 68 120, 58 118 C46 114, 38 68, 42 42 Z"
          fill={CPJ.white}
          stroke={CPJ.charcoal}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <circle cx="62" cy="58" r="4" fill={CPJ.charcoal} />
        <circle cx="88" cy="58" r="4" fill={CPJ.charcoal} />
        <path d="M64 72 Q75 82 86 72" stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinecap="round" />
        <circle cx="34" cy="56" r="14" fill="#E0F2FE" stroke={CPJ.charcoal} strokeWidth={3} />
        <circle cx="48" cy="36" r="11" fill="#E0F2FE" stroke={CPJ.charcoal} strokeWidth={3} />
        <circle cx="114" cy="50" r="13" fill="#E0F2FE" stroke={CPJ.charcoal} strokeWidth={3} />
        <circle cx="104" cy="32" r="10" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} />
        <rect x="14" y="78" width="74" height="14" rx="7" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} transform="rotate(-14 14 78)" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 150 150" fill="none">
      <path d="M22 52 H72 L65 120 H29 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
      <path d="M26 76 H68 L63 116 H31 Z" fill={CPJ.sky} />
      <path d="M48 22 C54 32, 58 38, 48 44 C38 38, 42 32, 48 22 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2.5} />
      <path
        d="M84 54 C84 42, 98 40, 108 48 C118 40, 132 42, 132 54 C134 74, 128 106, 120 110 C114 112, 112 96, 108 96 C104 96, 102 112, 96 110 C88 106, 82 74, 84 54 Z"
        fill={CPJ.white}
        stroke={CPJ.charcoal}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      <path d="M98 76 Q108 86 118 76" stroke={CPJ.teal} strokeWidth={3.5} strokeLinecap="round" />
      <path d="M124 22 L128 32 L138 36 L128 40 L124 50 L120 40 L110 36 L120 32 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2} />
    </svg>
  );
};

const BreadStepArt = ({ step, size = 140 }: { step: 1 | 2 | 3; size?: number }) => {
  if (step === 1) {
    return (
      <svg width={size} height={size} viewBox="0 0 150 150" fill="none">
        <ellipse cx="75" cy="112" rx="58" ry="18" fill="#E2E8F0" stroke={CPJ.charcoal} strokeWidth={3.5} />
        <path
          d="M34 52 C34 32, 116 32, 116 52 C116 58, 110 62, 110 68 V104 C110 110, 104 114, 98 114 H52 C46 114, 40 110, 40 104 V68 C40 62, 34 58, 34 52 Z"
          fill={BREAD_CRUST}
          stroke={CPJ.charcoal}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path
          d="M44 54 C44 42, 106 42, 106 54 C106 58, 102 62, 102 66 V102 H48 V66 C48 62, 44 58, 44 54 Z"
          fill={BREAD_INNER}
        />
        <circle cx="66" cy="76" r="3.5" fill={CPJ.charcoal} />
        <circle cx="84" cy="76" r="3.5" fill={CPJ.charcoal} />
        <path d="M68 88 Q75 94 82 88" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" />
      </svg>
    );
  }
  if (step === 2) {
    return (
      <svg width={size} height={size} viewBox="0 0 150 150" fill="none">
        <ellipse cx="75" cy="116" rx="58" ry="16" fill="#E2E8F0" stroke={CPJ.charcoal} strokeWidth={3.5} />
        <path
          d="M34 54 C34 34, 116 34, 116 54 C116 60, 110 64, 110 70 V106 C110 112, 104 116, 98 116 H52 C46 116, 40 112, 40 106 V70 C40 64, 34 60, 34 54 Z"
          fill={BREAD_CRUST}
          stroke={CPJ.charcoal}
          strokeWidth={4}
        />
        <path
          d="M44 56 C44 44, 106 44, 106 56 C106 60, 102 64, 102 68 V104 H48 V68 C48 64, 44 60, 44 56 Z"
          fill={BREAD_INNER}
        />
        <path
          d="M50 66 C56 54, 94 54, 100 66 C102 78, 96 98, 75 98 C54 98, 48 80, 50 66 Z"
          fill={CHOCO}
          stroke={CPJ.charcoal}
          strokeWidth={3}
        />
        <g transform="translate(86, 18) rotate(26)">
          <rect x="0" y="24" width="12" height="44" rx="6" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} />
          <ellipse cx="6" cy="16" rx="11" ry="16" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} />
        </g>
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 150 150" fill="none">
      <ellipse cx="75" cy="118" rx="60" ry="16" fill="#E2E8F0" stroke={CPJ.charcoal} strokeWidth={3.5} />
      <rect x="28" y="88" width="94" height="24" rx="10" fill={BREAD_CRUST} stroke={CPJ.charcoal} strokeWidth={4} />
      <path d="M28 84 Q52 94 75 84 Q98 94 122 84 V92 H28 Z" fill={CHOCO} stroke={CPJ.charcoal} strokeWidth={3} />
      <path
        d="M28 66 C28 48, 122 48, 122 66 V84 H28 Z"
        fill={BREAD_INNER}
        stroke={CPJ.charcoal}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <path d="M28 66 C28 48, 122 48, 122 66" stroke={BREAD_CRUST} strokeWidth={8} strokeLinecap="round" />
      <path d="M124 26 L128 35 L137 39 L128 43 L124 52 L120 43 L111 39 L120 35 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2} />
      <circle cx="32" cy="36" r="7" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.5} />
    </svg>
  );
};

// ============================================================================
// SLIDE 01 — Sampul Pertemuan 3
// ============================================================================
const Slide01Cover: Page = () => {
  useP03Styles();
  return (
    <CoverSlide
      title={
        <>
          Pecahkan <Highlight color={CPJ.sunnyBright}>Misi Besar</Highlight>
          <br />
          Jadi Kecil!
        </>
      }
      subtitle="Susun Urutan Sikat Gigi &amp; Buat Roti di Layar"
      previews={[
        {
          label: 'Pecah Misi',
          borderColor: CPJ.coral,
          visual: (
            <svg width={116} height={82} viewBox="0 0 120 85" fill="none">
              <rect x="24" y="6" width="72" height="24" rx="8" fill="#FEF2F2" stroke={CPJ.coral} strokeWidth={3} />
              <path d="M60 30 V46 M60 38 H24 V46 M60 38 H96 V46" stroke={CPJ.charcoal} strokeWidth={3} strokeDasharray="4 3" />
              <rect x="10" y="48" width="28" height="28" rx="8" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2.5} />
              <rect x="46" y="48" width="28" height="28" rx="8" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.5} />
              <rect x="82" y="48" width="28" height="28" rx="8" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.5} />
            </svg>
          ),
        },
        {
          label: 'Sikat Gigi',
          borderColor: CPJ.sky,
          visual: <ToothbrushStepArt step={1} size={86} />,
        },
        {
          label: 'Buat Roti',
          borderColor: CPJ.teal,
          visual: <BreadStepArt step={3} size={86} />,
        },
      ]}
      heroVisual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 30,
            background: 'linear-gradient(180deg, #ECFDF5 0%, #FFFDF5 65%, #FEF9C3 100%)',
            border: `3px solid ${CPJ.tealLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
            Susun Urutan 1, 2, 3!
          </span>

          {/* Animated Drag & Drop Puzzle Board Preview */}
          <div
            style={{
              width: '100%',
              background: CPJ.white,
              borderRadius: 26,
              border: `3px solid ${CPJ.skyLight}`,
              boxShadow: CPJ.softShadow,
              padding: 24,
              ...centerCol,
              gap: 22,
            }}
          >
            <div style={{ ...rowCenter, gap: 20 }}>
              <div
                style={{
                  position: 'relative',
                  width: 112,
                  height: 112,
                  borderRadius: 24,
                  background: '#EFF6FF',
                  border: `3px solid ${CPJ.charcoal}`,
                  ...centerCol,
                  animation: 'cpj3-drag-slide 3.2s ease-in-out infinite',
                  zIndex: 3,
                }}
              >
                <ToothbrushStepArt step={1} size={82} />
                <div style={{ position: 'absolute', right: -16, bottom: -16 }}>
                  <CursorHandSvg grabbing size={44} />
                </div>
              </div>

              <ArrowBadgeSvg size={38} />

              <div
                style={{
                  width: 116,
                  height: 116,
                  borderRadius: 24,
                  background: '#ECFDF5',
                  border: `3.5px dashed ${CPJ.teal}`,
                  ...centerCol,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 42,
                  fontWeight: 700,
                  color: CPJ.teal,
                }}
              >
                1
              </div>
            </div>

            <div style={{ ...rowCenter, gap: 16 }}>
              <StepNumberBadge num={1} color={CPJ.sky} size={52} />
              <ArrowBadgeSvg size={32} />
              <StepNumberBadge num={2} color={CPJ.sunny} size={52} />
              <ArrowBadgeSvg size={32} />
              <StepNumberBadge num={3} color={CPJ.teal} size={52} />
            </div>
          </div>

          <div
            style={{
              padding: '10px 24px',
              borderRadius: 16,
              background: CPJ.sunnyBright,
              border: `2.5px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Klik, Tahan, Geser ke Kotak!
          </div>
        </div>
      }
      mascot="wave"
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
            height: '86%',
            borderRadius: 28,
            background: '#EFF6FF',
            border: `3px solid ${CPJ.skyLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#1D4ED8' }}>
            1. Jurus Drag &amp; Drop
          </span>
          <div style={{ background: CPJ.white, borderRadius: 22, border: `2.5px solid ${CPJ.skyLight}`, padding: 18 }}>
            <svg width={270} height={180} viewBox="0 0 260 175" fill="none">
              <rect x="150" y="34" width="90" height="90" rx="20" fill="#ECFDF5" stroke={CPJ.teal} strokeWidth={4} strokeDasharray="10 8" />
              <text x="195" y="90" textAnchor="middle" fontFamily='"Fredoka", sans-serif' fontSize="32" fontWeight="700" fill={CPJ.teal}>
                PAS!
              </text>
              <path d="M98 78 H142" stroke={CPJ.charcoal} strokeWidth={4} strokeDasharray="7 6" strokeLinecap="round" />
              <path d="M132 68 L144 78 L132 88" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
              <rect x="18" y="34" width="82" height="82" rx="20" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={4} />
              <circle cx="59" cy="28" r="13" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={4} />
              <path
                d="M59 54 L63.5 64 L74.5 65.5 L66.5 73 L68.5 84 L59 78.5 L49.5 84 L51.5 73 L43.5 65.5 L54.5 64 Z"
                fill={CPJ.white}
                stroke={CPJ.charcoal}
                strokeWidth={3}
                strokeLinejoin="round"
              />
              <rect x="44" y="102" width="44" height="36" rx="14" fill="#FDE68A" stroke={CPJ.charcoal} strokeWidth={3.5} />
            </svg>
          </div>
          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.charcoal, textAlign: 'center' }}>
            Klik, tahan, lalu geser rapi
          </span>
        </div>

        <div
          style={{
            height: '86%',
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3px solid ${CPJ.tealLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#047857' }}>
            2. Pecah Misi Besar
          </span>
          <div style={{ background: CPJ.white, borderRadius: 22, border: `2.5px solid ${CPJ.tealLight}`, padding: 18 }}>
            <svg width={270} height={180} viewBox="0 0 270 175" fill="none">
              <rect x="14" y="16" width="242" height="48" rx="14" fill="#FEF2F2" stroke={CPJ.coral} strokeWidth={3.5} />
              <text x="135" y="47" textAnchor="middle" fontFamily='"Fredoka", sans-serif' fontSize="22" fontWeight="700" fill={CPJ.charcoal}>
                MISI BESAR
              </text>
              <path d="M135 64 V94 M135 79 H48 V94 M135 79 H222 V94" stroke={CPJ.charcoal} strokeWidth={3.5} strokeDasharray="6 5" />
              {[
                { x: 16, n: '1', bg: CPJ.sky },
                { x: 103, n: '2', bg: CPJ.sunny },
                { x: 190, n: '3', bg: CPJ.teal },
              ].map((b) => (
                <g key={b.n}>
                  <rect x={b.x} y="96" width="64" height="64" rx="16" fill={b.bg} stroke={CPJ.charcoal} strokeWidth={3.5} />
                  <text
                    x={b.x + 32}
                    y="139"
                    textAnchor="middle"
                    fontFamily='"Fredoka", sans-serif'
                    fontSize="32"
                    fontWeight="700"
                    fill={b.n === '2' ? CPJ.charcoal : CPJ.white}
                  >
                    {b.n}
                  </text>
                </g>
              ))}
            </svg>
          </div>
          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.charcoal, textAlign: 'center' }}>
            Bagi tugas jadi 1, 2, lalu 3
          </span>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Klik, tahan, <InlineHighlight color={CPJ.skyLight}>geser</InlineHighlight>
      </>,
      <>
        Pecah tugas jadi <InlineHighlight color={CPJ.tealLight}>kecil</InlineHighlight>
      </>,
      <>
        Susun urut <InlineHighlight>1, 2, lalu 3</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Rahasia Coder #1: Pecah Misi Jadi Kecil!
// ============================================================================
const Slide03PecahMisi: Page = () => {
  const [split, setSplit] = useState(true);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          <Highlight color={CPJ.sunnyBright}>Pecah Misi</Highlight> Jadi Kecil!
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 26,
            background: 'linear-gradient(180deg, #FEF9C3 0%, #ECFDF5 100%)',
            border: `2.5px solid ${CPJ.sunnyLight}`,
            padding: '28px 28px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: CPJ.charcoal }}>
            {split ? 'Dipecah Jadi 3 Langkah Kecil:' : '1 Misi Besar Masih Utuh:'}
          </span>

          <div style={{ ...rowCenter, gap: 18, flex: 1 }}>
            {!split ? (
              <div
                style={{
                  width: 560,
                  height: 300,
                  borderRadius: 28,
                  background: CPJ.coral,
                  border: `4px solid ${CPJ.charcoal}`,
                  boxShadow: CPJ.softShadow,
                  ...centerCol,
                  position: 'relative',
                }}
              >
                <div style={{ position: 'absolute', left: '33%', top: 18, bottom: 18, borderLeft: `4px dashed ${CPJ.white}`, opacity: 0.7 }} />
                <div style={{ position: 'absolute', left: '66%', top: 18, bottom: 18, borderLeft: `4px dashed ${CPJ.white}`, opacity: 0.7 }} />
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 44, fontWeight: 700, color: CPJ.white }}>
                  1 Misi Raksasa!
                </span>
              </div>
            ) : (
              <div style={{ ...rowCenter, gap: 16 }}>
                {(
                  [
                    { n: 1, color: CPJ.sky, text: 'Siapkan' },
                    { n: 2, color: CPJ.sunny, text: 'Gosok' },
                    { n: 3, color: CPJ.teal, text: 'Kumur' },
                  ] as const
                ).map((item, idx) => (
                  <Fragment key={item.n}>
                    <div
                      style={{
                        width: 225,
                        height: 310,
                        borderRadius: 26,
                        background: CPJ.white,
                        border: `3.5px solid ${item.color}`,
                        boxShadow: CPJ.softShadow,
                        padding: 20,
                        ...centerCol,
                        justifyContent: 'space-between',
                      }}
                    >
                      <StepNumberBadge num={item.n} color={item.color} size={56} />
                      <ToothbrushStepArt step={item.n} size={135} />
                      <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
                        {item.text}
                      </span>
                    </div>
                    {idx < 2 && <ArrowBadgeSvg size={42} />}
                  </Fragment>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setSplit((s) => !s)}
            style={{
              padding: '14px 32px',
              borderRadius: 18,
              background: split ? CPJ.sunnyBright : CPJ.teal,
              color: split ? CPJ.charcoal : CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: CPJ.softShadow,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {split ? 'Lihat Misi Utuh' : 'Pecah Jadi 3 Langkah!'}
          </button>
        </div>
      }
      descTitle="Rahasia Coder:"
      bullets={[
        <>
          Misi besar terasa <InlineHighlight color="#FEE2E2">sulit</InlineHighlight>
        </>,
        <>
          Pecah jadi <InlineHighlight color={CPJ.tealLight}>langkah kecil</InlineHighlight>
        </>,
        <>
          Mulai dari <InlineHighlight>nomor 1</InlineHighlight> dulu
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 04 — Jurus Tangkas Baru: Drag & Drop!
// ============================================================================
const DRAG_STEPS = [
  { num: 1 as const, color: CPJ.sky, soft: '#EFF6FF', title: 'Klik & Tahan', desc: 'Tombol kiri' },
  { num: 2 as const, color: CPJ.sunny, soft: '#FEF9C3', title: 'Geser Pelan', desc: 'Ke kotak tujuan' },
  { num: 3 as const, color: CPJ.teal, soft: '#ECFDF5', title: 'Lepas Jari', desc: 'Masuk pas!' },
];

const Slide04DragDrop: Page = () => {
  useP03Styles();
  const [phase, setPhase] = useState<1 | 2 | 3>(2);

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Jurus <Highlight color={CPJ.tealLight}>Drag &amp; Drop!</Highlight>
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
          {/* 3 Interactive Step Buttons */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 18 }}>
            {DRAG_STEPS.map((st) => {
              const active = phase === st.num;
              return (
                <button
                  key={st.num}
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setPhase(st.num)}
                  style={{
                    borderRadius: 22,
                    background: active ? st.soft : CPJ.white,
                    border: `3.5px solid ${active ? st.color : '#CBD5E1'}`,
                    boxShadow: active ? `0 0 0 3px ${st.color}, ${CPJ.softShadow}` : CPJ.softShadow,
                    padding: '14px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    textAlign: 'left',
                  }}
                >
                  <StepNumberBadge num={st.num} color={st.color} size={50} />
                  <div>
                    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
                      {st.title}
                    </div>
                    <div style={{ fontSize: 19, fontWeight: 700, color: CPJ.muted }}>{st.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 3 Interactive Visual Demonstration Cards */}
          <div
            style={{
              flex: 1,
              borderRadius: 24,
              background: '#FFFDF7',
              border: `2.5px dashed #CBD5E1`,
              padding: 20,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: 20,
              minHeight: 0,
            }}
          >
            {/* Phase 1 */}
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setPhase(1)}
              style={{
                borderRadius: 22,
                background: phase === 1 ? '#EFF6FF' : CPJ.white,
                border: `3.5px solid ${phase === 1 ? CPJ.sky : '#CBD5E1'}`,
                boxShadow: phase === 1 ? `0 0 0 3px ${CPJ.sky}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: 16,
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <svg width={190} height={190} viewBox="0 0 210 185" fill="none">
                <rect x="52" y="28" width="106" height="142" rx="53" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4} />
                <path d="M55 88 C55 52, 76 31, 105 31 V94 H55 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.5} />
                <path d="M155 88 C155 52, 134 31, 105 31 V94 H155 Z" fill="#F1F5F9" stroke={CPJ.charcoal} strokeWidth={3.5} />
                <rect x="97" y="46" width="16" height="30" rx="8" fill={CPJ.charcoal} />
                <rect x="66" y="4" width="32" height="66" rx="16" fill="#FDE68A" stroke={CPJ.charcoal} strokeWidth={3.5} />
                <circle
                  cx="82"
                  cy="62"
                  r="24"
                  stroke={CPJ.coral}
                  strokeWidth={3.5}
                  strokeDasharray="6 5"
                  style={{ transformOrigin: '82px 62px', animation: 'cpj3-pulse-ring 1.5s infinite' }}
                />
              </svg>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: CPJ.charcoal }}>
                1. Tekan &amp; Tahan
              </span>
            </button>

            {/* Phase 2 */}
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setPhase(2)}
              style={{
                borderRadius: 22,
                background: phase === 2 ? '#FEF9C3' : CPJ.white,
                border: `3.5px solid ${phase === 2 ? CPJ.sunny : '#CBD5E1'}`,
                boxShadow: phase === 2 ? `0 0 0 3px ${CPJ.sunny}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: 16,
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <svg width={220} height={190} viewBox="0 0 260 185" fill="none">
                <path d="M50 112 Q130 58 206 86" stroke={CPJ.sky} strokeWidth={6} strokeDasharray="10 8" strokeLinecap="round" />
                <rect x="174" y="44" width="72" height="72" rx="18" fill="#ECFDF5" stroke={CPJ.teal} strokeWidth={3.5} strokeDasharray="8 6" />
                <g transform="translate(86, 48)">
                  <rect x="0" y="0" width="66" height="66" rx="16" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.5} />
                  <path
                    d="M33 14 L38 25 L50 27 L41 35 L43 47 L33 41 L23 47 L25 35 L16 27 L28 25 Z"
                    fill={CPJ.white}
                    stroke={CPJ.charcoal}
                    strokeWidth={2.8}
                    strokeLinejoin="round"
                  />
                  <rect x="26" y="48" width="34" height="28" rx="12" fill="#FDE68A" stroke={CPJ.charcoal} strokeWidth={3} />
                </g>
              </svg>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: CPJ.charcoal }}>
                2. Geser Pelan
              </span>
            </button>

            {/* Phase 3 */}
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setPhase(3)}
              style={{
                borderRadius: 22,
                background: phase === 3 ? '#ECFDF5' : CPJ.white,
                border: `3.5px solid ${phase === 3 ? CPJ.teal : '#CBD5E1'}`,
                boxShadow: phase === 3 ? `0 0 0 3px ${CPJ.teal}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: 16,
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <svg width={210} height={190} viewBox="0 0 240 185" fill="none">
                <rect x="74" y="46" width="92" height="92" rx="22" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} />
                <rect x="84" y="56" width="72" height="72" rx="16" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} />
                <path
                  d="M120 71 L126 84 L140 86 L130 96 L132 110 L120 103 L108 110 L110 96 L100 86 L114 84 Z"
                  fill={CPJ.white}
                  stroke={CPJ.charcoal}
                  strokeWidth={3}
                  strokeLinejoin="round"
                />
                <path d="M180 28 L184 38 L194 42 L184 46 L180 56 L176 46 L166 42 L176 38 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2} />
                <text x="52" y="44" fontFamily='"Fredoka", sans-serif' fontSize="24" fontWeight="700" fill={CPJ.teal}>
                  PAS!
                </text>
              </svg>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#047857' }}>
                3. Lepas: Pas!
              </span>
            </button>
          </div>
        </div>
      }
      descTitle="Urutan 1 - 2 - 3:"
      bullets={[
        <>
          1. <InlineHighlight color={CPJ.skyLight}>Klik &amp; tahan</InlineHighlight> kiri
        </>,
        <>
          2. <InlineHighlight>Geser</InlineHighlight> ke kotak
        </>,
        <>
          3. <InlineHighlight color={CPJ.tealLight}>Lepas jari</InlineHighlight> pas!
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 05 — Latihan Logika #1: Urutan Sikat Gigi
// ============================================================================
const TOOTH_STEPS = [
  { num: 1 as const, color: CPJ.sky, soft: '#EFF6FF', title: 'Siapkan Sikat' },
  { num: 2 as const, color: CPJ.sunny, soft: '#FEF9C3', title: 'Gosok Gigi' },
  { num: 3 as const, color: CPJ.teal, soft: '#ECFDF5', title: 'Kumur Air' },
];

const Slide05SikatGigi: Page = () => (
  <StandardSlide
    theme="lavenderPeach"
    title={
      <>
        Urutan <Highlight color={CPJ.lavenderLight}>Sikat Gigi</Highlight> Pagi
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
        <div style={{ flex: 1, ...rowCenter, gap: 14, minHeight: 0 }}>
          {TOOTH_STEPS.map((item, idx) => (
            <Fragment key={item.num}>
              <div
                style={{
                  flex: 1,
                  height: '92%',
                  borderRadius: 28,
                  background: item.soft,
                  border: `3px solid ${item.color}`,
                  padding: 22,
                  ...centerCol,
                  justifyContent: 'space-between',
                }}
              >
                <StepNumberBadge num={item.num} color={item.color} size={62} />
                <div
                  style={{
                    width: 195,
                    height: 195,
                    borderRadius: 24,
                    background: CPJ.white,
                    border: `2.5px solid ${item.color}`,
                    ...centerCol,
                  }}
                >
                  <ToothbrushStepArt step={item.num} size={160} />
                </div>
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
                  {item.title}
                </span>
              </div>
              {idx < 2 && <ArrowBadgeSvg size={42} />}
            </Fragment>
          ))}
        </div>

        <div
          style={{
            alignSelf: 'center',
            padding: '12px 30px',
            borderRadius: 18,
            background: '#FEF9C3',
            border: `2.5px solid ${CPJ.sunny}`,
            ...rowCenter,
            gap: 14,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 27,
            fontWeight: 700,
          }}
        >
          <span>Urutan selalu 1</span>
          <ArrowBadgeSvg size={28} />
          <span>2</span>
          <ArrowBadgeSvg size={28} />
          <span>3 supaya bersih!</span>
        </div>
      </div>
    }
    descTitle="Urutan Sikat Gigi:"
    bullets={[
      <>
        1. Taruh <InlineHighlight color={CPJ.skyLight}>pasta gigi</InlineHighlight>
      </>,
      <>
        2. Gosok sampai <InlineHighlight>berbusa</InlineHighlight>
      </>,
      <>
        3. Kumur <InlineHighlight color={CPJ.tealLight}>bersih</InlineHighlight>
      </>,
    ]}
    mascot="thumbs-up"
    mascotAlt="Biko memberi jempol"
  />
);

// ============================================================================
// SLIDE 06 — Permainan Cepat: Ayo Tebak Urutannya!
// ============================================================================
const Slide06TebakUrutan: Page = () => {
  const [choice, setChoice] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Mana Langkah <Highlight color={CPJ.pinkLight}>Pertama</Highlight> Sikat Gigi?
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
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, minHeight: 0 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('A')}
              style={{
                borderRadius: 28,
                background: choice === 'A' ? '#FEF2F2' : CPJ.white,
                border: `4px solid ${choice === 'A' ? CPJ.coral : CPJ.skyLight}`,
                boxShadow: choice === 'A' ? `0 0 0 4px ${CPJ.coral}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '24px 28px',
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  padding: '6px 20px',
                  borderRadius: 99,
                  background: '#EFF6FF',
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                PILIHAN A
              </span>

              <ToothbrushStepArt step={3} size={185} />

              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 36, fontWeight: 700, color: CPJ.charcoal }}>
                Kumur Air
              </span>
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('B')}
              style={{
                borderRadius: 28,
                background: choice === 'B' ? '#ECFDF5' : CPJ.white,
                border: `4px solid ${choice === 'B' ? CPJ.teal : CPJ.sunny}`,
                boxShadow: choice === 'B' ? `0 0 0 4px ${CPJ.teal}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '24px 28px',
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  padding: '6px 20px',
                  borderRadius: 99,
                  background: '#FEF9C3',
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                PILIHAN B
              </span>

              <ToothbrushStepArt step={1} size={185} />

              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 36, fontWeight: 700, color: CPJ.charcoal }}>
                Siapkan Sikat
              </span>
            </button>
          </div>

          <div
            style={{
              ...rowCenter,
              gap: 14,
              padding: '18px 28px',
              borderRadius: 22,
              background: choice === 'B' ? '#ECFDF5' : choice === 'A' ? '#FEF2F2' : '#FEF9C3',
              border: `3px solid ${choice === 'B' ? CPJ.teal : choice === 'A' ? CPJ.coral : CPJ.sunny}`,
            }}
          >
            {choice === 'B' && <CheckCircleSvg size={32} />}
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
              {choice === 'B'
                ? 'BENAR! Siapkan Sikat dulu!'
                : choice === 'A'
                  ? 'Kumur Air itu langkah terakhir!'
                  : 'Klik gambar langkah ke-1 ya!'}
            </span>
          </div>
        </div>
      }
      descTitle="Ayo Tebak:"
      bullets={[
        <>
          Pilih langkah <InlineHighlight>paling awal</InlineHighlight>
        </>,
        <>
          Sebelum gosok, <InlineHighlight color={CPJ.tealLight}>siapkan</InlineHighlight> dulu
        </>,
      ]}
      mascot={choice === 'B' ? 'thumbs-up' : 'thinking'}
      mascotAlt={choice === 'B' ? 'Biko memberi jempol' : 'Biko berpikir'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Latihan Logika #2: Ayo Buat Roti Enak!
// ============================================================================
const BREAD_STEPS = [
  { num: 1 as const, color: CPJ.sky, soft: '#EFF6FF', title: 'Ambil Roti' },
  { num: 2 as const, color: CPJ.sunny, soft: '#FEF9C3', title: 'Oles Selai' },
  { num: 3 as const, color: CPJ.teal, soft: '#ECFDF5', title: 'Tutup Roti' },
];

const Slide07BuatRoti: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Ayo <Highlight color={CPJ.tealLight}>Buat Roti</Highlight> Enak!
      </>
    }
    visual={
      <div
        style={{
          width: '100%',
          height: '100%',
          ...rowCenter,
          gap: 14,
        }}
      >
        {BREAD_STEPS.map((item, idx) => (
          <Fragment key={item.num}>
            <div
              style={{
                flex: 1,
                height: '86%',
                borderRadius: 28,
                background: item.soft,
                border: `3px solid ${item.color}`,
                padding: 24,
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <StepNumberBadge num={item.num} color={item.color} size={64} />
              <div
                style={{
                  width: 205,
                  height: 205,
                  borderRadius: 24,
                  background: CPJ.white,
                  border: `2.5px solid ${item.color}`,
                  ...centerCol,
                }}
              >
                <BreadStepArt step={item.num} size={165} />
              </div>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                {item.title}
              </span>
            </div>
            {idx < 2 && <ArrowBadgeSvg size={42} />}
          </Fragment>
        ))}
      </div>
    }
    descTitle="Urutan Buat Roti:"
    bullets={[
      <>
        1. Siapkan <InlineHighlight color={CPJ.skyLight}>roti tawar</InlineHighlight>
      </>,
      <>
        2. Oles <InlineHighlight>selai cokelat</InlineHighlight>
      </>,
      <>
        3. Tutup, <InlineHighlight color={CPJ.tealLight}>siap makan</InlineHighlight>!
      </>,
    ]}
    mascot="thumbs-up"
    mascotAlt="Biko memberi jempol"
  />
);

// ============================================================================
// SLIDE 08 — Tips Jagoan Drag & Drop (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsDragDrop: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia Geser Biar <Highlight color={CPJ.skyLight}>Pas!</Highlight>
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
        }}
      >
        {/* BOLEH */}
        <div
          style={{
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3px solid ${CPJ.tealLight}`,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: '#047857', textAlign: 'center' }}>
            <InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> Dilakukan
          </span>

          <div
            style={{
              background: CPJ.white,
              borderRadius: 22,
              border: `2.5px solid ${CPJ.tealLight}`,
              padding: 22,
              ...centerCol,
              gap: 14,
            }}
          >
            <svg width={240} height={125} viewBox="0 0 240 115" fill="none">
              <path d="M24 58 H118" stroke={CPJ.teal} strokeWidth={5} strokeDasharray="8 6" strokeLinecap="round" />
              <path d="M108 48 L120 58 L108 68" stroke={CPJ.teal} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
              <rect x="132" y="14" width="88" height="88" rx="22" fill={CPJ.white} stroke={CPJ.teal} strokeWidth={4} />
              <rect x="142" y="24" width="68" height="68" rx="16" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.5} />
              <path
                d="M176 38 L181 50 L194 52 L185 61 L187 74 L176 68 L165 74 L167 61 L158 52 L171 50 Z"
                fill={CPJ.white}
                stroke={CPJ.charcoal}
                strokeWidth={3}
                strokeLinejoin="round"
              />
            </svg>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#047857' }}>
              Masuk Tepat!
            </span>
          </div>

          <div
            style={{
              background: CPJ.white,
              borderRadius: 18,
              padding: '16px 20px',
              fontSize: 24,
              fontWeight: 700,
              color: CPJ.charcoal,
              textAlign: 'center',
            }}
          >
            Tahan tombol &amp; geser pelan
          </div>
        </div>

        {/* JANGAN */}
        <div
          style={{
            borderRadius: 28,
            background: '#FEF2F2',
            border: `3px solid ${CPJ.coralLight}`,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: '#B91C1C', textAlign: 'center' }}>
            <InlineHighlight color="#FECACA">JANGAN</InlineHighlight> Dilakukan
          </span>

          <div
            style={{
              background: CPJ.white,
              borderRadius: 22,
              border: `2.5px solid ${CPJ.coralLight}`,
              padding: 22,
              ...centerCol,
              gap: 14,
            }}
          >
            <svg width={240} height={125} viewBox="0 0 240 115" fill="none">
              <rect x="136" y="14" width="84" height="84" rx="22" fill={CPJ.white} stroke={CPJ.coral} strokeWidth={4} strokeDasharray="8 6" />
              <g transform="translate(22, 34) rotate(-14)">
                <rect x="0" y="0" width="66" height="66" rx="16" fill="#FEE2E2" stroke={CPJ.charcoal} strokeWidth={3.5} />
                <path d="M21 21 L45 45 M45 21 L21 45" stroke={CPJ.coral} strokeWidth={6} strokeLinecap="round" />
              </g>
              <path d="M96 42 L124 72" stroke={CPJ.coral} strokeWidth={4} strokeDasharray="5 5" strokeLinecap="round" />
            </svg>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#B91C1C' }}>
              Jatuh di Luar!
            </span>
          </div>

          <div
            style={{
              background: CPJ.white,
              borderRadius: 18,
              padding: '16px 20px',
              fontSize: 24,
              fontWeight: 700,
              color: CPJ.charcoal,
              textAlign: 'center',
            }}
          >
            Lepas tombol di tengah jalan
          </div>
        </div>
      </div>
    }
    descTitle="Tips Geser Rapi:"
    bullets={[
      <>
        <InlineHighlight color={CPJ.tealLight}>Tahan tombol</InlineHighlight> saat geser
      </>,
      <>
        Geser <InlineHighlight color={CPJ.skyLight}>pelan</InlineHighlight> ke kotak
      </>,
      <>
        Jangan lepas <InlineHighlight color="#FECACA">di tengah</InlineHighlight>
      </>,
    ]}
    mascot="thumbs-up"
    mascotAlt="Biko memberi jempol"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Game Susun Puzzle Urutan!
// ============================================================================
type PuzzleItem = {
  id: string;
  order: 1 | 2 | 3;
  kind: 'gigi' | 'roti';
  label: string;
  color: string;
};

const PUZZLE_SETS: Record<'gigi' | 'roti', { title: string; items: PuzzleItem[] }> = {
  gigi: {
    title: 'Urutan Sikat Gigi',
    items: [
      { id: 'g2', order: 2, kind: 'gigi', label: 'Gosok Gigi', color: '#FEF9C3' },
      { id: 'g3', order: 3, kind: 'gigi', label: 'Kumur Air', color: '#ECFDF5' },
      { id: 'g1', order: 1, kind: 'gigi', label: 'Siapkan Sikat', color: '#EFF6FF' },
    ],
  },
  roti: {
    title: 'Urutan Buat Roti',
    items: [
      { id: 'r3', order: 3, kind: 'roti', label: 'Tutup Roti', color: '#ECFDF5' },
      { id: 'r1', order: 1, kind: 'roti', label: 'Ambil Roti', color: '#EFF6FF' },
      { id: 'r2', order: 2, kind: 'roti', label: 'Oles Selai', color: '#FEF9C3' },
    ],
  },
};

const PuzzleItemArt = ({ item, size }: { item: PuzzleItem; size: number }) =>
  item.kind === 'gigi' ? <ToothbrushStepArt step={item.order} size={size} /> : <BreadStepArt step={item.order} size={size} />;

const Slide09MisiPuzzle: Page = () => {
  const [mode, setMode] = useState<'gigi' | 'roti'>('gigi');
  const [slots, setSlots] = useState<(PuzzleItem | null)[]>([null, null, null]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ done?: boolean; text: string }>({
    text: 'Geser atau klik gambar ke kotak 1, 2, 3!',
  });

  const currentItems = PUZZLE_SETS[mode].items;
  const placedIds = new Set(slots.filter((s): s is PuzzleItem => s !== null).map((s) => s.id));
  const remainingItems = currentItems.filter((item) => !placedIds.has(item.id));
  const completed = slots.every((s, idx) => s !== null && s.order === idx + 1);

  const switchMode = (next: 'gigi' | 'roti') => {
    setMode(next);
    setSlots([null, null, null]);
    setSelectedId(null);
    setFeedback({ text: 'Geser atau klik gambar ke kotak 1, 2, 3!' });
  };

  const resetPuzzle = () => {
    setSlots([null, null, null]);
    setSelectedId(null);
    setFeedback({ text: 'Susun dari nomor 1, 2, lalu 3!' });
  };

  const placeItemInSlot = (item: PuzzleItem, slotIdx: number) => {
    if (item.order === slotIdx + 1) {
      const next = [...slots];
      next[slotIdx] = item;
      setSlots(next);
      setSelectedId(null);
      const isDone = next.every((s, i) => s !== null && s.order === i + 1);
      setFeedback(
        isDone
          ? { done: true, text: 'Yeay! Semua urutan PAS!' }
          : { done: true, text: `Pas! ${item.label} di kotak ${slotIdx + 1}!` },
      );
    } else {
      setFeedback({ text: `Bukan kotak ${slotIdx + 1}! Cek lagi ya!` });
    }
  };

  const handleDragStart = (e: DragEvent<HTMLButtonElement>, itemId: string) => {
    e.dataTransfer.setData('text/plain', itemId);
    setSelectedId(itemId);
  };

  const handleDrop = (e: DragEvent<HTMLButtonElement>, slotIdx: number) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain') || selectedId;
    const item = currentItems.find((x) => x.id === id);
    if (item) placeItemInSlot(item, slotIdx);
  };

  const handleSlotClick = (slotIdx: number) => {
    if (!selectedId) return;
    const item = currentItems.find((x) => x.id === selectedId);
    if (item) placeItemInSlot(item, slotIdx);
  };

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Misi Susun <Highlight color={CPJ.sunnyBright}>Puzzle Urutan!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: 'linear-gradient(180deg, #F0FDF4 0%, #FFFBEB 100%)',
            border: `2.5px solid ${CPJ.tealLight}`,
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 18,
          }}
        >
          {/* Mode Tabs & Reset */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 14 }}>
              <button
                type="button"
                className="cpj-card-btn"
                onClick={() => switchMode('gigi')}
                style={{
                  padding: '10px 22px',
                  borderRadius: 16,
                  background: mode === 'gigi' ? CPJ.sky : CPJ.white,
                  color: mode === 'gigi' ? CPJ.white : CPJ.charcoal,
                  border: `2.5px solid ${CPJ.charcoal}`,
                  boxShadow: CPJ.softShadow,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                Sikat Gigi
              </button>
              <button
                type="button"
                className="cpj-card-btn"
                onClick={() => switchMode('roti')}
                style={{
                  padding: '10px 22px',
                  borderRadius: 16,
                  background: mode === 'roti' ? CPJ.sunnyBright : CPJ.white,
                  color: CPJ.charcoal,
                  border: `2.5px solid ${CPJ.charcoal}`,
                  boxShadow: CPJ.softShadow,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                Buat Roti
              </button>
            </div>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={resetPuzzle}
              style={{
                padding: '10px 22px',
                borderRadius: 16,
                background: CPJ.white,
                color: CPJ.charcoal,
                border: `2.5px solid ${CPJ.charcoal}`,
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              Ulang
            </button>
          </div>

          {/* 3 Numbered Target Drop Slots */}
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 22, minHeight: 0 }}>
            {[0, 1, 2].map((idx) => {
              const placed = slots[idx];
              return (
                <button
                  key={idx}
                  type="button"
                  className="cpj-card-btn"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => handleDrop(e, idx)}
                  onClick={() => handleSlotClick(idx)}
                  style={{
                    height: '100%',
                    borderRadius: 24,
                    background: placed ? placed.color : CPJ.white,
                    border: placed ? `3.5px solid ${CPJ.teal}` : `3.5px dashed ${selectedId ? CPJ.sky : '#94A3B8'}`,
                    boxShadow: placed ? CPJ.softShadow : 'none',
                    padding: 18,
                    ...centerCol,
                    gap: 12,
                  }}
                >
                  {placed ? (
                    <>
                      <PuzzleItemArt item={placed} size={130} />
                      <div style={{ ...rowCenter, gap: 8 }}>
                        <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
                          {idx + 1}. {placed.label}
                        </span>
                        <CheckCircleSvg size={26} />
                      </div>
                    </>
                  ) : (
                    <>
                      <span
                        style={{
                          width: 62,
                          height: 62,
                          borderRadius: 18,
                          background: '#E2E8F0',
                          fontFamily: 'var(--osd-font-display)',
                          fontSize: 34,
                          fontWeight: 700,
                          color: CPJ.charcoal,
                          ...centerCol,
                        }}
                      >
                        {idx + 1}
                      </span>
                      <span style={{ fontSize: 22, fontWeight: 800, color: CPJ.muted }}>Langkah {idx + 1}</span>
                    </>
                  )}
                </button>
              );
            })}
          </div>

          {/* Piece Tray + Feedback */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {remainingItems.map((item) => {
                const isSelected = selectedId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    draggable
                    className="cpj-card-btn"
                    onDragStart={(e) => handleDragStart(e, item.id)}
                    onClick={() => setSelectedId(isSelected ? null : item.id)}
                    style={{
                      padding: '10px 18px',
                      borderRadius: 18,
                      background: isSelected ? CPJ.sunnyBright : CPJ.white,
                      border: `3px solid ${isSelected ? CPJ.coral : CPJ.charcoal}`,
                      boxShadow: CPJ.softShadow,
                      ...rowCenter,
                      gap: 10,
                    }}
                  >
                    <PuzzleItemArt item={item} size={42} />
                    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: CPJ.charcoal }}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
              {remainingItems.length === 0 && (
                <div
                  style={{
                    padding: '10px 20px',
                    borderRadius: 16,
                    background: '#ECFDF5',
                    border: `2.5px solid ${CPJ.teal}`,
                    ...rowCenter,
                    gap: 8,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 22,
                    fontWeight: 700,
                    color: '#047857',
                  }}
                >
                  <CheckCircleSvg size={24} />
                  <span>{PUZZLE_SETS[mode].title} Selesai!</span>
                </div>
              )}
            </div>

            <div
              style={{
                padding: '12px 20px',
                borderRadius: 16,
                background: completed ? '#ECFDF5' : feedback.done ? '#EFF6FF' : '#FEF9C3',
                border: `2.5px solid ${completed ? CPJ.teal : CPJ.charcoal}`,
                fontSize: 20,
                fontWeight: 800,
                color: CPJ.charcoal,
              }}
            >
              {feedback.text}
            </div>
          </div>
        </div>
      }
      descTitle="Cara Main:"
      bullets={[
        <>
          1. <InlineHighlight color={CPJ.skyLight}>Klik &amp; tahan</InlineHighlight> gambar
        </>,
        <>
          2. <InlineHighlight>Geser</InlineHighlight> ke kotak 1, 2, 3
        </>,
        <>
          3. <InlineHighlight color={CPJ.tealLight}>Lepas</InlineHighlight> sampai pas!
        </>,
      ]}
      mascot={completed ? 'jump' : 'wave'}
      mascotAlt={completed ? 'Biko melompat gembira' : 'Biko menyemangati'}
    />
  );
};

// ============================================================================
// SLIDE 10 — Penutup (Lencana Jagoan Puzzle)
// ============================================================================
const Slide10Lencana: Page = () => (
  <StandardSlide
    theme="celebrate"
    title={
      <>
        Keren! Kamu <Highlight color={CPJ.sunnyBright}>Jagoan Puzzle!</Highlight>
      </>
    }
    visual={
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 28,
          background: 'radial-gradient(circle, #FEF9C3 0%, #FFFDF5 62%, #ECFDF5 100%)',
          ...centerCol,
          gap: 24,
        }}
      >
        <svg width={300} height={290} viewBox="0 0 260 250" fill="none">
          <path d="M90 156 L66 238 L104 218 L122 240 L122 156 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
          <path d="M170 156 L194 238 L156 218 L138 240 L138 156 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
          <circle cx="130" cy="98" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
          <circle cx="130" cy="98" r="64" fill="#FEF3C7" stroke={CPJ.charcoal} strokeWidth={3.5} />
          <rect x="94" y="64" width="72" height="72" rx="18" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} />
          <circle cx="130" cy="59" r="11" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} />
          <path
            d="M130 74 L135 86 L148 88 L138 97 L141 110 L130 103 L119 110 L122 97 L112 88 L125 86 Z"
            fill={CPJ.sunny}
            stroke={CPJ.charcoal}
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
          <path
            d="M142 106 L172 126 L156 130 L163 144 L156 148 L149 134 L142 142 Z"
            fill={CPJ.sky}
            stroke={CPJ.charcoal}
            strokeWidth={3}
            strokeLinejoin="round"
          />
        </svg>

        <div
          style={{
            padding: '12px 30px',
            borderRadius: 20,
            background: '#FEF9C3',
            border: `3px solid ${CPJ.sunny}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 30,
            fontWeight: 700,
            color: CPJ.charcoal,
          }}
        >
          Lencana Jagoan Puzzle
        </div>

        <div style={{ ...rowCenter, gap: 16 }}>
          <StepNumberBadge num={1} color={CPJ.sky} size={52} />
          <ArrowBadgeSvg size={32} />
          <StepNumberBadge num={2} color={CPJ.sunny} size={52} />
          <ArrowBadgeSvg size={32} />
          <StepNumberBadge num={3} color={CPJ.teal} size={52} />
        </div>
      </div>
    }
    descTitle="Kamu Hebat!"
    bullets={[
      <>
        Pintar <InlineHighlight>pecah misi</InlineHighlight> besar
      </>,
      <>
        Susun urut <InlineHighlight color={CPJ.tealLight}>1, 2, 3</InlineHighlight>
      </>,
      <>
        Jago <InlineHighlight color={CPJ.skyLight}>Klik-Tahan-Geser</InlineHighlight>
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
  `Halo Code Explorer cilik! Di Pertemuan 3 hari ini, Biko membawa misi seru: Pecahkan Misi Besar Jadi Kecil!
Kita akan bermain Puzzle Drag & Drop untuk menyusun urutan Sikat Gigi dan Buat Roti.`,

  `Ada dua misi kita hari ini:
1. Jago jurus Klik, Tahan, dan Geser (Drag & Drop) pakai mouse atau trackpad.
2. Belajar memecah misi besar menjadi langkah kecil yang urut 1-2-3!`,

  `Ini Rahasia Coder #1: Kalau ada misi besar yang terasa sulit, jangan bingung!
Pecah menjadi langkah-langkah kecil bernomor 1, 2, 3 supaya gampang dikerjakan!`,

  `Bagaimana cara jurus Drag & Drop?
1. Klik & Tahan tombol kiri (jangan dilepas dulu ya!).
2. Geser gambar pelan-pelan ke kotak tujuan.
3. Lepas jari kalau sudah sampai di kotak: "Pas!"`,

  `Latihan Logika #1: Urutan Sikat Gigi Pagi!
Langkah 1: Siapkan sikat dan pasta gigi.
Langkah 2: Gosok gigi sampai bersih berbusa.
Langkah 3: Kumur air bersih & senyum kinclong!`,

  `Permainan Cepat! Ayo tebak ya:
Mana langkah PERTAMA sebelum sikat gigi — Pilihan A (Kumur Air) atau Pilihan B (Siapkan Sikat)? Coba tunjuk di layar!`,

  `Latihan Logika #2: Ayo Buat Roti Enak bersama Koki Biko!
Langkah 1: Ambil roti tawar.
Langkah 2: Oles selai cokelat manis.
Langkah 3: Tutup roti, siap dimakan!`,

  `Ingat Tips Jagoan Drag & Drop:
BOLEH tahan tombol saat menggeser dan geser pelan-pelan agar rapi.
JANGAN lepas tombol di tengah jalan atau menggeser terlalu cepat supaya puzzle tidak jatuh di luar kotak!`,

  `Waktunya praktik langsung!
Ikuti blok 1-2-3: Klik & Tahan gambar, Geser ke kotak nomor 1, 2, 3, lalu Lepas sampai semua pas! Mentor bisa coba drag & drop langsung di layar.`,

  `Selamat! Kalian luar biasa hari ini!
Semua resmi mendapatkan Lencana Jagoan Drag & Drop karena sudah mahir Klik-Tahan-Geser dan pintar Memecah Misi Besar!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 3 — Pecahkan Misi Besar Jadi Kecil',
  createdAt: '2026-11-13T09:00:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03PecahMisi,
  Slide04DragDrop,
  Slide05SikatGigi,
  Slide06TebakUrutan,
  Slide07BuatRoti,
  Slide08TipsDragDrop,
  Slide09MisiPuzzle,
  Slide10Lencana,
] satisfies Page[];
