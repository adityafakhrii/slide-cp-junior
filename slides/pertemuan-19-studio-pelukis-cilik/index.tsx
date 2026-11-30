import { useState, type CSSProperties } from 'react';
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
const Slide01Cover: Page = () => {
  const live = useIsActivePage();

  return (
    <CoverSlide
      title={
        <>
          Studio
          <br />
          <Highlight color={CPJ.sunnyBright}>Pelukis Cilik!</Highlight>
        </>
      }
      subtitle="Menggambar Monster Lucu & Mewarnai Rumah Impian"
      previews={[
        {
          label: 'Monster',
          borderColor: CPJ.lavender,
          visual: <CuteMonsterSvg size={84} bodyColor={CPJ.lavender} />,
        },
        {
          label: 'Kuas Cat',
          borderColor: CPJ.sunny,
          visual: <IconPaintbrush size={66} />,
        },
        {
          label: 'Ember Cat',
          borderColor: CPJ.sky,
          visual: <IconPaintBucket size={66} />,
        },
      ]}
      heroVisual={
        <div
          style={{
            width: 500,
            height: 440,
            borderRadius: 28,
            border: `3.5px solid ${CPJ.charcoal}`,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <DreamHouseBackdropSvg width="100%" height="100%" />
          <div style={{ position: 'absolute', left: 36, bottom: 16, animation: live ? 'cpj-hop 2.4s ease-in-out infinite' : undefined }}>
            <CuteMonsterSvg size={185} bodyColor={CPJ.lavender} />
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
const Slide02Misi: Page = () => {
  const [selected, setSelected] = useState<number>(0);

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Apa <Highlight color={CPJ.skyLight}>Misi Kita</Highlight> Hari Ini?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setSelected(0)}
            style={{
              borderRadius: 28,
              background: '#EFF6FF',
              border: `3.5px solid ${selected === 0 ? CPJ.sky : CPJ.charcoal}`,
              boxShadow: selected === 0 ? `0 0 0 6px ${CPJ.sunny}` : CPJ.softShadow,
              padding: '32px 24px',
              ...centerCol,
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '6px 22px', borderRadius: 99, background: CPJ.sky, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              MISI 1
            </span>
            <div style={{ ...row, gap: 12 }}>
              <CuteMonsterSvg size={145} bodyColor={CPJ.lavender} />
              <IconPaintbrush size={56} />
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
              Gambar Monster Lucu
            </div>
          </button>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setSelected(1)}
            style={{
              borderRadius: 28,
              background: '#ECFDF5',
              border: `3.5px solid ${selected === 1 ? CPJ.teal : CPJ.charcoal}`,
              boxShadow: selected === 1 ? `0 0 0 6px ${CPJ.sunny}` : CPJ.softShadow,
              padding: '32px 24px',
              ...centerCol,
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '6px 22px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              MISI 2
            </span>
            <div style={{ width: 280, height: 175, borderRadius: 20, border: `3px solid ${CPJ.charcoal}`, overflow: 'hidden' }}>
              <DreamHouseBackdropSvg width="100%" height="100%" />
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
              Warnai Rumah Impian!
            </div>
          </button>
        </div>
      }
      descTitle="Misi Hari Ini:"
      bullets={[
        <>
          Gambar <InlineHighlight color={CPJ.lavenderLight}>Monster</InlineHighlight> sendiri
        </>,
        <>
          Warnai <InlineHighlight color={CPJ.tealLight}>Rumah Impian</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk misi hari ini"
    />
  );
};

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
            padding: 32,
            ...row,
            justifyContent: 'space-around',
          }}
        >
          <div style={{ width: 175, height: 175, borderRadius: 24, background: CPJ.white, border: `3px dashed ${CPJ.muted}`, ...centerCol, gap: 10 }}>
            <IconPlusCircle size={56} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: CPJ.muted }}>Slot Kosong</span>
          </div>

          <IconArrowRight size={48} />

          <div
            style={{
              width: 195,
              height: 195,
              borderRadius: 28,
              background: CPJ.sunnyBright,
              border: `4px solid ${CPJ.charcoal}`,
              ...centerCol,
              gap: 10,
            }}
          >
            <IconPaintbrush size={84} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>KUAS CAT!</span>
          </div>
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
          <div style={{ flex: 1, display: 'flex', gap: 24 }}>
            <div
              style={{
                width: 120,
                borderRadius: 22,
                background: '#F8FAFC',
                border: `3px solid ${CPJ.charcoal}`,
                padding: '18px 0',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-around',
              }}
            >
              <div style={{ width: 70, height: 70, borderRadius: 16, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, ...centerCol }}>
                <IconPencil size={36} />
              </div>
              <div style={{ width: 70, height: 70, borderRadius: 16, background: '#FEF9C3', border: `3px solid ${CPJ.sunny}`, ...centerCol }}>
                <div style={{ width: 34, height: 34, borderRadius: 99, border: `4px solid ${CPJ.charcoal}` }} />
              </div>
              <div style={{ width: 70, height: 70, borderRadius: 16, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, ...centerCol }}>
                <div style={{ width: 32, height: 32, borderRadius: 5, border: `4px solid ${CPJ.charcoal}` }} />
              </div>
              <div style={{ width: 70, height: 70, borderRadius: 16, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, ...centerCol }}>
                <svg width={34} height={34} viewBox="0 0 36 36">
                  <polygon points="18,5 32,31 4,31" fill="none" stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            <div
              style={{
                flex: 1,
                borderRadius: 24,
                backgroundColor: CPJ.white,
                backgroundImage: 'radial-gradient(#CBD5E1 1.5px, transparent 1.5px)',
                backgroundSize: '24px 24px',
                border: `3.5px solid ${CPJ.charcoal}`,
                ...centerCol,
                gap: 18,
              }}
            >
              <CuteMonsterSvg size={320} bodyColor={CPJ.lavender} sketchOnly={sketchMode} />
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
                {sketchMode ? 'Sketsa Bentuk Monster' : 'Monster Bermata Tiga!'}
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
  const paletteColors = [
    { name: 'Ungu', hex: CPJ.lavender },
    { name: 'Kuning', hex: CPJ.sunny },
    { name: 'Biru', hex: CPJ.sky },
    { name: 'Hijau', hex: CPJ.teal },
    { name: 'Coral', hex: CPJ.coral },
  ];
  const [selectedColor, setSelectedColor] = useState(CPJ.lavender);

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Warnai Pakai <Highlight color={CPJ.skyLight}>Ember Cat!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          <div
            style={{
              flex: 1,
              borderRadius: 24,
              backgroundColor: CPJ.white,
              backgroundImage: 'radial-gradient(#E2E8F0 1.5px, transparent 1.5px)',
              backgroundSize: '22px 22px',
              border: `3.5px solid ${CPJ.charcoal}`,
              ...row,
              justifyContent: 'space-around',
              padding: '0 24px',
            }}
          >
            <div style={{ ...centerCol, gap: 12 }}>
              <div style={{ width: 125, height: 125, borderRadius: 26, background: '#EFF6FF', border: `3px solid ${CPJ.charcoal}`, ...centerCol }}>
                <IconPaintBucket size={74} />
              </div>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700 }}>Ember Cat</span>
            </div>

            <CuteMonsterSvg size={295} bodyColor={selectedColor} />
          </div>

          <div
            style={{
              padding: '16px 24px',
              borderRadius: 22,
              background: '#F8FAFC',
              border: `3px solid ${CPJ.charcoal}`,
              ...row,
              justifyContent: 'space-around',
            }}
          >
            {paletteColors.map((col) => {
              const active = selectedColor === col.hex;
              return (
                <button
                  key={col.name}
                  type="button"
                  onClick={() => setSelectedColor(col.hex)}
                  className="cpj-card-btn"
                  style={{
                    width: 78,
                    height: 78,
                    borderRadius: 99,
                    background: col.hex,
                    border: `${active ? 5 : 3}px solid ${CPJ.charcoal}`,
                    boxShadow: active ? `0 0 0 5px ${CPJ.sunny}` : `0 4px 0 ${CPJ.charcoal}`,
                    ...centerCol,
                  }}
                >
                  {active && <IconCheck size={32} />}
                </button>
              );
            })}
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
              <IconPaintBucket size={120} />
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
              <IconScissors size={120} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>Gunting</span>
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
                  ? 'Ups! Gunting untuk menghapus bagian gambar. Coba pilih A!'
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
          <div style={{ flex: 1, height: '100%', borderRadius: 22, background: '#EFF6FF', border: `3px solid ${CPJ.charcoal}`, ...centerCol, gap: 14 }}>
            <div style={{ ...row, gap: 12 }}>
              <IconLandscape size={64} />
              <IconPaintbrush size={60} />
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>Buka Kanvas</span>
          </div>

          <IconArrowRight size={32} />

          <div style={{ flex: 1.3, height: '100%', borderRadius: 22, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, padding: 14, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ width: '100%', flex: 1, borderRadius: 16, border: `2.5px solid ${CPJ.charcoal}`, overflow: 'hidden', position: 'relative' }}>
              <DreamHouseBackdropSvg width="100%" height="100%" />
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, marginTop: 10 }}>Warnai Cantik!</span>
          </div>

          <IconArrowRight size={32} />

          <div style={{ flex: 1, height: '100%', borderRadius: 22, background: '#ECFDF5', border: `3px solid ${CPJ.teal}`, ...centerCol, gap: 14 }}>
            <IconCheck size={74} />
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

          <div style={{ height: 260, borderRadius: 22, border: `3px solid ${CPJ.charcoal}`, overflow: 'hidden', position: 'relative' }}>
            <DreamHouseBackdropSvg width="100%" height="100%" />
            <div style={{ position: 'absolute', left: 32, bottom: 8 }}>
              <CuteMonsterSvg size={120} bodyColor={CPJ.lavender} />
            </div>
          </div>

          <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, textAlign: 'center' }}>
            Tekan Centang Hijau setelah melukis!
          </div>
        </div>

        <div style={{ borderRadius: 28, background: '#FEF2F2', border: `3.5px solid ${CPJ.coral}`, padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ ...row, gap: 12 }}>
            <IconCross size={34} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#991B1B' }}>
              JANGAN (TERHAPUS!)
            </span>
          </div>

          <div style={{ height: 260, borderRadius: 22, background: CPJ.white, border: `3px dashed ${CPJ.coral}`, ...centerCol, gap: 14 }}>
            <IconCross size={72} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: '#991B1B' }}>
              Gambar Terhapus!
            </span>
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
            }}
          >
            <DreamHouseBackdropSvg width="100%" height="100%" />
            <div
              style={{
                position: 'absolute',
                left: 140,
                bottom: jumping ? 95 : 22,
                transition: 'bottom 240ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <CuteMonsterSvg size={220} bodyColor={CPJ.lavender} />
            </div>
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
            <span>{jumping ? 'Turunkan Monster!' : 'Lompatkan Monstermu!'}</span>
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
  const live = useIsActivePage();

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
            justifyContent: 'space-around',
            textAlign: 'center',
          }}
        >
          <div style={{ ...row, gap: 36, alignItems: 'center' }}>
            <div style={{ animation: live ? 'cpj-hop 2.4s ease-in-out infinite' : undefined }}>
              <svg width={260} height={260} viewBox="0 0 240 240" fill="none">
                <path d="M84 152 L66 222 L98 202 L114 224 L118 160 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <path d="M156 152 L174 222 L142 202 L126 224 L122 160 Z" fill={CPJ.lavender} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <circle cx="120" cy="108" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
                <circle cx="120" cy="108" r="68" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={3.5} />
                <path
                  d="M120 62 C86 62, 62 84, 62 110 C62 134, 84 152, 114 152 C126 152, 130 144, 128 136 C126 128, 134 124, 144 128 C160 134, 178 122, 178 104 C178 78, 152 62, 120 62 Z"
                  fill={CPJ.white}
                  stroke={CPJ.charcoal}
                  strokeWidth={3.8}
                />
                <circle cx="88" cy="96" r="8" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.2} />
                <circle cx="108" cy="80" r="8" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2.2} />
                <circle cx="136" cy="82" r="8" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.2} />
                <circle cx="154" cy="102" r="8" fill={CPJ.lavender} stroke={CPJ.charcoal} strokeWidth={2.2} />
                <circle cx="100" cy="122" r="14" fill={CPJ.lavender} stroke={CPJ.charcoal} strokeWidth={2.8} />
                <circle cx="96" cy="120" r="2.2" fill={CPJ.white} />
                <circle cx="104" cy="120" r="2.2" fill={CPJ.white} />
                <path d="M95 127 Q100 131 105 127" stroke={CPJ.white} strokeWidth={2} strokeLinecap="round" fill="none" />
                <path d="M136 144 L176 74 L184 80 L146 148 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
              </svg>
            </div>
            <TicCatSvg size={220} waving />
          </div>

          <div
            style={{
              padding: '16px 38px',
              borderRadius: 99,
              background: CPJ.sunnyBright,
              border: `3.5px solid ${CPJ.charcoal}`,
              boxShadow: CPJ.softShadow,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 34,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Lencana Seniman Paint Editor
          </div>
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
      mascot="jump"
      mascotAlt="Biko melompat gembira"
    />
  );
};

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 19 — Studio Pelukis Cilik! 🎨
Hari ini anak-anak akan menjadi seniman cilik di Paint Editor ScratchJr untuk menggambar Monster Lucu dan mewarnai Rumah Impian!`,

  `Dua misi seru hari ini:
1. Menggambar karakter Monster Lucu buatan sendiri.
2. Mewarnai latar Rumah Impian di Paint Editor!`,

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
  Slide02Misi,
  Slide03PaintEditor,
  Slide04JurusMonster,
  Slide05EmberCat,
  Slide06AyoTebak,
  Slide07RumahImpian,
  Slide08TipsPelukis,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
