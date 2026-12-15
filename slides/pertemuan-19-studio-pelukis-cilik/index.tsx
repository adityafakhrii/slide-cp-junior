import { useState, type CSSProperties } from 'react';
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
import imgPaintSketchFull from '../../Gambar/pekan 19/Screenshot 2026-12-15 110127.png';
import imgShapesBar from '../../Gambar/pekan 19/Screenshot 2026-12-15 110148.png';
import imgThicknessBar from '../../Gambar/pekan 19/Screenshot 2026-12-15 110154.png';
import imgRightToolsMove from '../../Gambar/pekan 19/Screenshot 2026-12-15 110203.png';
import imgFillActiveBtn from '../../Gambar/pekan 19/Screenshot 2026-12-15 110225.png';
import imgMonsterColored from '../../Gambar/pekan 19/Screenshot 2026-12-15 110337.png';
import imgPaintColoredFull from '../../Gambar/pekan 19/Screenshot 2026-12-15 110351.png';
import imgMonsterBrushBtn from '../../Gambar/pekan 19/Screenshot 2026-12-15 112224.png';
import imgColorPaletteBar from '../../Gambar/pekan 19/Screenshot 2026-12-15 112252.png';
import imgHouseBrushBtn from '../../Gambar/pekan 19/Screenshot 2026-12-15 113232.png';
import imgHouseColored from '../../Gambar/pekan 19/Screenshot 2026-12-15 113254.png';
import imgHouseEditorFull from '../../Gambar/pekan 19/Screenshot 2026-12-15 113303.png';
import imgHouseSketch from '../../Gambar/pekan 19/Screenshot 2026-12-15 113404.png';
import imgBikoPaintbrushBadge from '../../assets/biko/biko-paintbrush-badge.png';

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const SLIDE_ID = 'pertemuan-19-studio-pelukis-cilik';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const ANIM_CSS = `
@keyframes cpj19-shake {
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

const IconFlag = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path d="M7 4 V24" stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinecap="round" />
    <path d="M8 5 H22 L19 10 L22 15 H8 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinejoin="round" />
  </svg>
);

const IconPlusCircle = ({ size = 36 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <circle cx="20" cy="20" r="16" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M20 12 V28 M12 20 H28" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
  </svg>
);

const IconArrowRight = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path d="M5 14 H21 M15 8 L22 14 L15 20" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconLandscape = ({ size = 48 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <rect x="3" y="5" width="26" height="22" rx="4" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <circle cx="22" cy="11" r="3.2" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={1.8} />
    <path d="M4 24 L12 14 L18 20 L22 16 L28 24 V26 H4 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2} strokeLinejoin="round" />
  </svg>
);

const IconPaintbrush = ({ size = 56 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path d="M32 6 L42 16 L22 36 L12 26 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
    <path d="M12 26 C6 28, 6 38, 12 40 C17 42, 22 38, 22 36 Z" fill={CPJ.lavender} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
  </svg>
);

const IconPaintBucket = ({ size = 56 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path d="M12 22 L24 10 L36 22 L24 34 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
    <path d="M17 17 C17 9, 27 9, 27 17" stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinecap="round" fill="none" />
    <path d="M36 27 C40 31, 41 37, 36 39 C31 39, 32 31, 36 27 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.4} />
  </svg>
);

const IconScissors = ({ size = 56 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="15" cy="34" r="6" fill={CPJ.white} stroke={CPJ.coral} strokeWidth={3.2} />
    <circle cx="33" cy="34" r="6" fill={CPJ.white} stroke={CPJ.coral} strokeWidth={3.2} />
    <path d="M19 29 L32 10 M29 29 L16 10" stroke={CPJ.charcoal} strokeWidth={3.4} strokeLinecap="round" />
  </svg>
);

const IconPencil = ({ size = 34 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <path d="M8 28 L10 20 L24 6 L30 12 L16 26 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinejoin="round" />
  </svg>
);

const CuteMonsterSvg = ({
  size = 150,
  bodyColor = CPJ.lavender,
  bellyColor = '#FEF9C3',
  sketchOnly = false,
}: {
  size?: number;
  bodyColor?: string;
  bellyColor?: string;
  sketchOnly?: boolean;
}) => (
  <svg width={size} height={size} viewBox="0 0 160 160" fill="none">
    {!sketchOnly && <ellipse cx="80" cy="148" rx="44" ry="7" fill="rgba(30,30,44,0.16)" />}
    <path d="M48 44 L34 16 L62 32 Z" fill={sketchOnly ? CPJ.white : CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
    <path d="M112 44 L126 16 L98 32 Z" fill={sketchOnly ? CPJ.white : CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx="58" cy="138" rx="14" ry="8" fill={sketchOnly ? CPJ.white : bodyColor} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="102" cy="138" rx="14" ry="8" fill={sketchOnly ? CPJ.white : bodyColor} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="30" cy="92" rx="14" ry="9" transform="rotate(-24 30 92)" fill={sketchOnly ? CPJ.white : bodyColor} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="130" cy="92" rx="14" ry="9" transform="rotate(24 130 92)" fill={sketchOnly ? CPJ.white : bodyColor} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <rect x="34" y="34" width="92" height="100" rx="42" fill={sketchOnly ? CPJ.white : bodyColor} stroke={CPJ.charcoal} strokeWidth={4.2} />
    <ellipse cx="80" cy="104" rx="28" ry="22" fill={sketchOnly ? CPJ.white : bellyColor} stroke={sketchOnly ? CPJ.charcoal : 'none'} strokeWidth={2.5} strokeDasharray={sketchOnly ? '5 4' : undefined} />
    <circle cx="56" cy="68" r="10.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="80" cy="56" r="11.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="104" cy="68" r="10.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="56" cy="68" r="4.5" fill={CPJ.charcoal} />
    <circle cx="80" cy="56" r="5" fill={CPJ.charcoal} />
    <circle cx="104" cy="68" r="4.5" fill={CPJ.charcoal} />
    <path d="M58 84 Q80 98 102 84" stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinecap="round" fill="none" />
    <polygon points="75,88 85,88 80,95" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinejoin="round" />
  </svg>
);

const DreamHouseBackdropSvg = ({
  width = 480,
  height = 240,
  sketchOnly = false,
}: {
  width?: number | string;
  height?: number | string;
  sketchOnly?: boolean;
}) => (
  <svg width={width} height={height} viewBox="0 0 480 240" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="480" height="240" fill={sketchOnly ? CPJ.white : '#DBEAFE'} />
    <circle cx="422" cy="40" r="22" fill={sketchOnly ? CPJ.white : CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M0 165 Q150 138 300 164 Q400 180 480 155 V240 H0 Z" fill={sketchOnly ? '#F8FAFC' : '#4ADE80'} stroke={CPJ.charcoal} strokeWidth={2.8} />
    {!sketchOnly && (
      <>
        <path d="M40 165 A120 110 0 0 1 280 165" fill="none" stroke={CPJ.coral} strokeWidth={8} opacity={0.7} />
        <path d="M52 165 A108 98 0 0 1 268 165" fill="none" stroke={CPJ.sunny} strokeWidth={8} opacity={0.75} />
        <path d="M64 165 A96 86 0 0 1 256 165" fill="none" stroke={CPJ.sky} strokeWidth={8} opacity={0.75} />
      </>
    )}
    <rect x="200" y="96" width="150" height="92" rx="8" fill={sketchOnly ? CPJ.white : '#FEF9C3'} stroke={CPJ.charcoal} strokeWidth={3.5} />
    <path d="M185 102 L275 38 L365 102 Z" fill={sketchOnly ? CPJ.white : CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
    <rect x="255" y="132" width="38" height="56" rx="6" fill={sketchOnly ? CPJ.white : CPJ.orange} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="285" cy="160" r="3" fill={CPJ.charcoal} />
    <rect x="216" y="118" width="26" height="26" rx="5" fill={sketchOnly ? CPJ.white : CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <rect x="308" y="118" width="26" height="26" rx="5" fill={sketchOnly ? CPJ.white : CPJ.lavender} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <rect x="66" y="122" width="18" height="60" rx="4" fill={sketchOnly ? CPJ.white : '#92400E'} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <circle cx="75" cy="104" r="30" fill={sketchOnly ? CPJ.white : CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
  </svg>
);

const TicCatSvg = ({ size = 140, waving = false }: { size?: number; waving?: boolean }) => (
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

// ============================================================================
// SLIDE 01 — Sampul Pertemuan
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
        Studio{' '}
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
          Pelukis Cilik!
        </span>
      </h1>

      <img
        src={imgPaintColoredFull}
        alt="Paint Editor ScratchJr menggambar Monster"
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
// SLIDE 03 — Kenalan Sama Paint Editor!
// ============================================================================
const Slide03PaintEditor: Page = () => (
  <StandardSlide
    theme="sunnySky"
    title={
      <>
        Ini Namanya <Highlight color={CPJ.sunnyBright}>Paint Editor!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
        <div
          style={{
            flex: 1,
            borderRadius: 26,
            background: '#F8FAFC',
            border: `3px solid ${CPJ.charcoal}`,
            padding: 24,
            ...row,
            justifyContent: 'space-around',
            gap: 20,
          }}
        >
          <img src={imgMonsterBrushBtn} alt="Klik ikon Kuas Cat pada karakter Monster" style={{ height: 270, objectFit: 'contain', borderRadius: 18, border: `2.5px solid ${CPJ.charcoal}` }} />

          <IconArrowRight size={48} />

          <img src={imgPaintSketchFull} alt="Tampilan Paint Editor ScratchJr" style={{ height: 270, objectFit: 'contain', borderRadius: 18, border: `2.5px solid ${CPJ.charcoal}` }} />
        </div>

        <div
          style={{
            padding: '20px 30px',
            borderRadius: 22,
            background: '#EFF6FF',
            border: `3px solid ${CPJ.charcoal}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 27,
            fontWeight: 700,
            textAlign: 'center',
          }}
        >
          Klik ikon Kuas Cat untuk menggambar karakter atau latar baru!
        </div>
      </div>
    }
    descTitle="Paint Editor"
    bullets={[
      <>
        Klik ikon <InlineHighlight>Kuas Cat</InlineHighlight>
      </>,
      <>
        Tempat <InlineHighlight color={CPJ.skyLight}>melukis</InlineHighlight> sendiri
      </>,
    ]}
    mascot="point-left"
    mascotAlt="Biko menunjuk ikon kuas cat"
  />
);

// ============================================================================
// SLIDE 04 — Jurus Lukis #1: Gambar Monster Lucu!
// ============================================================================
const Slide04JurusMonster: Page = () => {
  const [sketchMode, setSketchMode] = useState(true);

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Gambar <Highlight color={CPJ.lavenderLight}>Monster Lucu!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          <div style={{ flex: 1, display: 'flex', gap: 20 }}>
            <div
              style={{
                width: 150,
                borderRadius: 22,
                background: '#F8FAFC',
                border: `3px solid ${CPJ.charcoal}`,
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-around',
                gap: 8,
              }}
            >
              <img src={imgShapesBar} alt="Alat bentuk Paint Editor" style={{ width: '100%', maxHeight: 165, objectFit: 'contain' }} />
              <img src={imgThicknessBar} alt="Pilihan ketebalan garis" style={{ width: '100%', maxHeight: 165, objectFit: 'contain' }} />
            </div>

            <div
              style={{
                flex: 1,
                borderRadius: 24,
                background: CPJ.white,
                border: `3.5px solid ${CPJ.charcoal}`,
                ...centerCol,
                gap: 12,
                padding: 16,
                overflow: 'hidden',
              }}
            >
              <img
                src={sketchMode ? imgPaintSketchFull : imgMonsterColored}
                alt={sketchMode ? 'Sketsa bentuk Monster' : 'Monster setelah diwarnai'}
                style={{ width: '100%', maxHeight: 300, objectFit: 'contain', borderRadius: 14 }}
              />
              <div
                style={{
                  padding: '8px 22px',
                  borderRadius: 99,
                  background: '#FEF9C3',
                  border: `2.5px solid ${CPJ.charcoal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 23,
                  fontWeight: 700,
                }}
              >
                {sketchMode ? 'Sketsa Bentuk Monster' : 'Monster Setelah Diwarnai!'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSketchMode((s) => !s)}
            className="cpj-card-btn"
            style={{
              padding: '14px 28px',
              borderRadius: 18,
              background: sketchMode ? CPJ.lavender : CPJ.teal,
              color: CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: `0 4px 0 ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            {sketchMode ? 'Lihat Setelah Diwarnai!' : 'Lihat Sketsa Garis Dulu!'}
          </button>
        </div>
      }
      descTitle="Alat Bentuk:"
      bullets={[
        <>
          Pakai <InlineHighlight color={CPJ.skyLight}>Lingkaran</InlineHighlight> &amp; Kotak
        </>,
        <>
          Tambah <InlineHighlight>mata &amp; tanduk</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk kanvas gambar monster"
    />
  );
};

// ============================================================================
// SLIDE 05 — Jurus Lukis #2: Warnai dengan Ember Cat!
// ============================================================================
const Slide05EmberCat: Page = () => {
  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Warnai Pakai <Highlight color={CPJ.skyLight}>Ember Cat!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div
            style={{
              flex: 1,
              borderRadius: 24,
              background: CPJ.white,
              border: `3.5px solid ${CPJ.charcoal}`,
              ...row,
              justifyContent: 'space-around',
              padding: 20,
              gap: 20,
            }}
          >
            <div style={{ ...centerCol, gap: 12 }}>
              <img src={imgFillActiveBtn} alt="Ikon Ember Cat aktif" style={{ width: 130, height: 130, objectFit: 'contain', borderRadius: 20 }} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700 }}>Ember Cat</span>
            </div>

            <img src={imgMonsterColored} alt="Monster berwarna cerah" style={{ height: 290, objectFit: 'contain', borderRadius: 16 }} />
          </div>

          <div
            style={{
              padding: '12px 18px',
              borderRadius: 22,
              background: CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              ...centerCol,
            }}
          >
            <img src={imgColorPaletteBar} alt="Palet warna ScratchJr" style={{ width: '100%', maxHeight: 110, objectFit: 'contain' }} />
          </div>
        </div>
      }
      descTitle="Ember Cat"
      bullets={[
        <>
          Pilih <InlineHighlight>warna cerah</InlineHighlight>
        </>,
        <>
          Ketuk <InlineHighlight color={CPJ.skyLight}>badan monster</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk ember cat dan palet warna"
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Alat Mana untuk Mewarnai?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Alat Mana untuk <Highlight color={CPJ.pinkLight}>Mewarnai Cepat?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
            <button
              type="button"
              onClick={() => setPicked('A')}
              className="cpj-card-btn"
              style={{
                borderRadius: 28,
                background: picked === 'A' ? '#ECFDF5' : CPJ.white,
                border: `4px solid ${picked === 'A' ? CPJ.teal : CPJ.charcoal}`,
                boxShadow: picked === 'A' ? `0 0 0 6px ${CPJ.teal}` : `0 6px 0 ${CPJ.charcoal}`,
                padding: 28,
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ padding: '6px 22px', borderRadius: 99, background: '#EFF6FF', border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                PILIHAN A
              </span>
              <img src={imgFillActiveBtn} alt="Ember Cat" style={{ height: 140, objectFit: 'contain', borderRadius: 18 }} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>Ember Cat</span>
            </button>

            <button
              key={shakeKey}
              type="button"
              onClick={() => {
                setPicked('B');
                setShakeKey((k) => k + 1);
              }}
              className="cpj-card-btn"
              style={{
                borderRadius: 28,
                background: picked === 'B' ? '#FEF2F2' : CPJ.white,
                border: `4px solid ${picked === 'B' ? CPJ.coral : CPJ.charcoal}`,
                boxShadow: `0 6px 0 ${CPJ.charcoal}`,
                padding: 28,
                ...centerCol,
                justifyContent: 'space-between',
                animation: picked === 'B' ? 'cpj19-shake 0.35s ease' : undefined,
              }}
            >
              <span style={{ padding: '6px 22px', borderRadius: 99, background: '#FEF2F2', border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                PILIHAN B
              </span>
              <img src={imgRightToolsMove} alt="Alat Geser dan Putar" style={{ height: 140, objectFit: 'contain' }} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>Geser &amp; Putar</span>
            </button>
          </div>

          <div
            style={{
              padding: '16px 24px',
              borderRadius: 20,
              background: picked === 'A' ? '#ECFDF5' : picked === 'B' ? '#FEF2F2' : '#FEF9C3',
              border: `3px solid ${CPJ.charcoal}`,
              ...row,
              justifyContent: 'center',
              gap: 12,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 25,
              fontWeight: 700,
            }}
          >
            {picked === 'A' && <IconCheck size={30} />}
            <span>
              {picked === 'A'
                ? 'Benar! Ember Cat mewarnai gambar dengan cepat!'
                : picked === 'B'
                  ? 'Ups! Itu tombol untuk Geser & Putar. Coba pilih A!'
                  : 'Tunjuk alat yang benar di layarmu ya!'}
            </span>
          </div>
        </div>
      }
      descTitle="Ayo Tebak!"
      bullets={[
        <>
          Pilih <InlineHighlight color={CPJ.tealLight}>A atau B</InlineHighlight>
        </>,
        <>Cari alat untuk mewarnai</>,
      ]}
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
      mascotAlt="Biko bertanya alat mewarnai"
    />
  );
};

// ============================================================================
// SLIDE 07 — Ayo Hias Latar Rumah Impian!
// ============================================================================
const Slide07RumahImpian: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Warnai <Highlight color={CPJ.sunnyBright}>Rumah Impianmu!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          <div style={{ padding: '16px 18px', borderRadius: 20, background: '#EFF6FF', border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, textAlign: 'center' }}>
            1. Klik Latar + Kuas
          </div>
          <div style={{ padding: '16px 18px', borderRadius: 20, background: '#FEF9C3', border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, textAlign: 'center' }}>
            2. Warnai Rumah
          </div>
          <div style={{ padding: '16px 18px', borderRadius: 20, background: '#ECFDF5', border: `3px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, textAlign: 'center' }}>
            3. Tekan Centang!
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', gap: 18, alignItems: 'center' }}>
          <div style={{ flex: 1, height: '100%', borderRadius: 22, background: '#EFF6FF', border: `3px solid ${CPJ.charcoal}`, padding: 12, ...centerCol, gap: 12 }}>
            <img src={imgHouseBrushBtn} alt="Klik Kuas Cat pada Rumah" style={{ maxHeight: 200, maxWidth: '100%', objectFit: 'contain', borderRadius: 12 }} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>Buka Kanvas</span>
          </div>

          <IconArrowRight size={32} />

          <div style={{ flex: 1.3, height: '100%', borderRadius: 22, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, padding: 14, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center' }}>
            <img src={imgHouseEditorFull} alt="Mewarnai Rumah Impian di Paint Editor" style={{ width: '100%', maxHeight: 225, objectFit: 'contain', borderRadius: 14 }} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, marginTop: 8 }}>Warnai Cantik!</span>
          </div>

          <IconArrowRight size={32} />

          <div style={{ flex: 1, height: '100%', borderRadius: 22, background: '#ECFDF5', border: `3px solid ${CPJ.teal}`, padding: 12, ...centerCol, gap: 12 }}>
            <img src={imgHouseColored} alt="Rumah Impian selesai diwarnai" style={{ maxHeight: 200, maxWidth: '100%', objectFit: 'contain', borderRadius: 12 }} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>Siap Dipakai!</span>
          </div>
        </div>
      </div>
    }
    descTitle="Latar Impian:"
    bullets={[
      <>
        1. Klik <InlineHighlight color={CPJ.skyLight}>Latar</InlineHighlight> + Kuas Cat
      </>,
      <>
        2. Warnai <InlineHighlight>Rumah Impian</InlineHighlight>
      </>,
      <>
        3. Tekan <InlineHighlight color={CPJ.tealLight}>Centang</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
    mascotAlt="Biko menunjuk tahapan menggambar rumah impian"
  />
);

// ============================================================================
// SLIDE 08 — Tips Jagoan Studio Pelukis Cilik
// ============================================================================
const Slide08TipsPelukis: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia Gambarmu <Highlight color={CPJ.sunnyBright}>Makin Keren!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
        <div style={{ borderRadius: 28, background: '#ECFDF5', border: `3.5px solid ${CPJ.teal}`, padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ ...row, gap: 12 }}>
            <IconCheck size={34} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#065F46' }}>
              BOLEH (HEBAT!)
            </span>
          </div>

          <div style={{ height: 260, borderRadius: 22, border: `3px solid ${CPJ.charcoal}`, overflow: 'hidden', background: CPJ.white, ...centerCol }}>
            <img src={imgHouseColored} alt="Rumah Impian sudah diwarnai rapi" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>

          <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, textAlign: 'center' }}>
            Tekan Centang Hijau setelah melukis!
          </div>
        </div>

        <div style={{ borderRadius: 28, background: '#FEF2F2', border: `3.5px solid ${CPJ.coral}`, padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ ...row, gap: 12 }}>
            <IconCross size={34} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#991B1B' }}>
              JANGAN (LUPA SIMPAN!)
            </span>
          </div>

          <div style={{ height: 260, borderRadius: 22, background: CPJ.white, border: `3px dashed ${CPJ.coral}`, overflow: 'hidden', ...centerCol }}>
            <img src={imgHouseSketch} alt="Rumah Impian belum selesai diwarnai" style={{ width: '100%', height: '100%', objectFit: 'contain', opacity: 0.78 }} />
          </div>

          <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, textAlign: 'center' }}>
            Jangan tekan Silang Merah sebelum simpan!
          </div>
        </div>
      </div>
    }
    descTitle="Tips Pelukis:"
    bullets={[
      <>
        Salah coret? Pakai <InlineHighlight>Undo</InlineHighlight>
      </>,
      <>
        Simpan klik <InlineHighlight color={CPJ.tealLight}>Centang</InlineHighlight>
      </>,
    ]}
    mascot="thumbs-up"
    mascotAlt="Biko memberi jempol tips melukis"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Monster & Rumah Impian!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [jumping, setJumping] = useState(false);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Misi <Highlight color={CPJ.lavenderLight}>Monster di Rumah Impian!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          <button
            type="button"
            onClick={() => setJumping((j) => !j)}
            className="cpj-card-btn"
            style={{
              flex: 1,
              borderRadius: 24,
              border: `3.5px solid ${CPJ.charcoal}`,
              position: 'relative',
              overflow: 'hidden',
              padding: 0,
              background: CPJ.white,
            }}
          >
            <img
              src={jumping ? imgPaintColoredFull : imgPaintSketchFull}
              alt={jumping ? 'Monster sudah diwarnai di Paint Editor' : 'Sketsa Monster di Paint Editor'}
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </button>

          <button
            type="button"
            onClick={() => setJumping((j) => !j)}
            className="cpj-card-btn"
            style={{
              padding: '16px 28px',
              borderRadius: 18,
              background: CPJ.teal,
              color: CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: `0 4px 0 ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 25,
              fontWeight: 700,
              ...row,
              justifyContent: 'center',
              gap: 10,
            }}
          >
            <IconFlag size={26} />
            <span>{jumping ? 'Lihat Sketsa Awal!' : 'Warnai Monstermu!'}</span>
          </button>
        </div>
      }
      descTitle="Langkah Praktik:"
      bullets={[
        <>
          1. Lukis <InlineHighlight color={CPJ.lavenderLight}>Monster Lucu</InlineHighlight>
        </>,
        <>
          2. Hias <InlineHighlight>Rumah Impian</InlineHighlight>
        </>,
        <>3. Gerakkan di panggung!</>,
      ]}
      mascot="thumbs-up"
      mascotAlt="Biko menyemangati pelukis cilik"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 19
// ============================================================================
const Slide10Lencana: Page = () => {
  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight color={CPJ.sunnyBright}>Pelukis Cilik Hebat!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            ...centerCol,
            justifyContent: 'center',
            textAlign: 'center',
          }}
        >
          <img
            src={imgBikoPaintbrushBadge}
            alt="Biko memegang kuas cat merayakan kemenangan"
            style={{ height: 480, objectFit: 'contain' }}
          />
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>
          Bisa lukis <InlineHighlight color={CPJ.lavenderLight}>Monster</InlineHighlight> sendiri
        </>,
        <>
          Bisa warnai <InlineHighlight color={CPJ.tealLight}>Rumah Impian</InlineHighlight>
        </>,
        <>Siap petualangan baru!</>,
      ]}
      mascot={null}
    />
  );
};

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 19 — Studio Pelukis Cilik! 🎨
Hari ini anak-anak akan menjadi seniman cilik di Paint Editor ScratchJr untuk menggambar Monster Lucu dan mewarnai Rumah Impian!`,

  `Kenalan sama Paint Editor:
Ajak anak-anak mengetuk ikon Kuas Cat di sebelah slot karakter atau latar kosong untuk masuk ke studio gambar!`,

  `Jurus Lukis #1 — Gambar Monster Lucu:
Pakai alat bentuk Lingkaran, Kotak, atau Garis Bebas untuk membuat badan monster, lalu tambahkan mata besar dan tanduk mini yang lucu!`,

  `Jurus Lukis #2 — Warnai dengan Ember Cat:
Pilih warna cerah di palet bawah lalu ketuk ikon Ember Cat dan sentuh badan monster. Sekali klik langsung terisi warna penuh!`,

  `Permainan Cepat! Ayo tebak bersama:
Alat mana untuk mewarnai cepat — Pilihan A (Ember Cat) atau Pilihan B (Gunting)?`,

  `Ayo Hias Latar Rumah Impian:
1. Klik ikon Latar lalu tekan Kuas Cat. 2. Gambar & warnai Rumah Impian cantik. 3. Tekan Centang Hijau agar tampil di panggung!`,

  `Tips Jagoan Studio Pelukis Cilik:
BOLEH tekan Panah Kembali (Undo) jika salah coret, dan pastikan menekan Centang Hijau saat selesai.
JANGAN tekan Silang Merah sebelum disimpan, dan jangan takut mencoba bentuk lucu!`,

  `Waktunya Misi Praktik Monster di Rumah Impian:
1. Gambar & warnai Monster Lucu sendiri. 2. Hias latar Rumah Impian warna-warni. 3. Pasang Bendera Hijau dan gerakkan monstermu!`,

  `Selamat untuk semua Pelukis Cilik Hebat! 🎉
Kalian berhasil meraih Lencana Seniman Paint Editor di Pertemuan 19!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 19 — Studio Pelukis Cilik!',
  createdAt: '2026-11-14T16:17:00.000Z',
};

export default [
  Slide01Cover,
  Slide03PaintEditor,
  Slide04JurusMonster,
  Slide05EmberCat,
  Slide06AyoTebak,
  Slide07RumahImpian,
  Slide08TipsPelukis,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
