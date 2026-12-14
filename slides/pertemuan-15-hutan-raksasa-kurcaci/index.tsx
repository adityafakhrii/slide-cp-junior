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
import imgStageFrogBig from '../../Gambar/pekan 15/Screenshot 2026-12-14 120740.png';
import imgCatsPurple from '../../Gambar/pekan 15/Screenshot 2026-12-14 120957.png';
import imgBlockGrow from '../../Gambar/pekan 15/Screenshot 2026-12-14 121026.png';
import imgBlockShrink from '../../Gambar/pekan 15/Screenshot 2026-12-14 121038.png';
import imgBlockResetSize from '../../Gambar/pekan 15/Screenshot 2026-12-14 121048.png';
import imgPanelAndStage from '../../Gambar/pekan 15/Screenshot 2026-12-14 122159.png';
import imgStageFrogTiny from '../../Gambar/pekan 15/Screenshot 2026-12-14 123029.png';
import imgStageFrogGiant from '../../Gambar/pekan 15/Screenshot 2026-12-14 123046.png';
import imgStageRabbitBig from '../../Gambar/pekan 15/Screenshot 2026-12-14 123238.png';
import imgStageRabbitTiny from '../../Gambar/pekan 15/Screenshot 2026-12-14 123254.png';
import imgCodeRabbitShrink from '../../Gambar/pekan 15/Screenshot 2026-12-14 123717.png';
import imgCodeFrogGrow from '../../Gambar/pekan 15/Screenshot 2026-12-14 123741.png';
import imgStageNormalBoth from '../../Gambar/pekan 15/Screenshot 2026-12-14 123750.png';
import imgStageFinalBoth from '../../Gambar/pekan 15/Screenshot 2026-12-14 123822.png';
import imgPurplePaletteBar from '../../assets/scratchjr/purple-palette-bar.png';
import imgBikoVictoryBadge from '../../assets/biko/biko-victory-badge.png';

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const SLIDE_ID = 'pertemuan-15-hutan-raksasa-kurcaci';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const ANIM_CSS = `
@keyframes cpj15-shake {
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

const IconWarning = ({ size = 34 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <path d="M18 5 L33 30 H3 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
    <path d="M18 14 V22" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" />
    <circle cx="18" cy="26" r="1.8" fill={CPJ.charcoal} />
  </svg>
);

const ElephantSvg = ({
  size = 150,
  style,
}: {
  size?: number;
  style?: CSSProperties;
}) => (
  <svg width={size} height={size} viewBox="0 0 160 150" fill="none" style={{ transition: 'all 420ms cubic-bezier(0.22, 1, 0.36, 1)', ...style }}>
    <ellipse cx="80" cy="138" rx="48" ry="8" fill="rgba(30,30,44,0.16)" />
    <path d="M28 96 Q12 104 18 118" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" fill="none" />
    <rect x="40" y="102" width="22" height="32" rx="9" fill="#94A3B8" stroke={CPJ.charcoal} strokeWidth={3.8} />
    <rect x="78" y="102" width="22" height="32" rx="9" fill="#94A3B8" stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="70" cy="88" rx="44" ry="34" fill="#94A3B8" stroke={CPJ.charcoal} strokeWidth={4} />
    <ellipse cx="78" cy="58" rx="22" ry="27" fill="#CBD5E1" stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="78" cy="60" rx="13" ry="17" fill="#FBCFE8" />
    <circle cx="106" cy="58" r="28" fill="#94A3B8" stroke={CPJ.charcoal} strokeWidth={4} />
    <path d="M130 60 C148 64, 152 88, 138 94 C131 97, 126 90, 130 85" fill="none" stroke={CPJ.charcoal} strokeWidth={14} strokeLinecap="round" />
    <path d="M130 60 C148 64, 152 88, 138 94 C131 97, 126 90, 130 85" fill="none" stroke="#94A3B8" strokeWidth={7.5} strokeLinecap="round" />
    <circle cx="112" cy="49" r="4.5" fill={CPJ.charcoal} />
    <circle cx="113.5" cy="47.5" r="1.6" fill={CPJ.white} />
    <path d="M124 72 Q132 76 135 69" stroke={CPJ.white} strokeWidth={4.5} strokeLinecap="round" />
    <path d="M104 68 Q112 73 118 68" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
  </svg>
);

const BirdSvg = ({
  size = 90,
  style,
}: {
  size?: number;
  style?: CSSProperties;
}) => (
  <svg width={size} height={size} viewBox="0 0 120 110" fill="none" style={{ transition: 'all 420ms cubic-bezier(0.22, 1, 0.36, 1)', ...style }}>
    <path d="M24 58 L6 44 L14 60 L6 70 L28 66 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M52 84 V98 M46 98 H58 M68 84 V98 M62 98 H74" stroke={CPJ.sunny} strokeWidth={3.8} strokeLinecap="round" />
    <ellipse cx="58" cy="58" rx="34" ry="29" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={4} />
    <ellipse cx="64" cy="64" rx="20" ry="16" fill="#E0F2FE" />
    <path d="M40 52 C32 42, 46 32, 58 46 C62 52, 56 64, 44 62 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.4} />
    <polygon points="89,48 110,55 89,62" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.4} strokeLinejoin="round" />
    <path d="M54 29 Q58 14 66 26" stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinecap="round" fill="none" />
    <circle cx="75" cy="46" r="4.5" fill={CPJ.charcoal} />
    <circle cx="76.5" cy="44.5" r="1.5" fill={CPJ.white} />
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

const ForestBackdropSvg = ({
  width = 480,
  height = 260,
}: {
  width?: number | string;
  height?: number | string;
}) => (
  <svg width={width} height={height} viewBox="0 0 480 260" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="480" height="260" fill="#DBEAFE" />
    <circle cx="420" cy="40" r="22" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M0 165 Q130 120 260 155 Q370 185 480 140 V260 H0 Z" fill="#86EFAC" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <rect x="50" y="88" width="22" height="88" rx="5" fill="#92400E" stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="61" cy="70" r="40" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="36" cy="84" r="26" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="86" cy="84" r="26" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
    <rect x="378" y="96" width="22" height="82" rx="5" fill="#92400E" stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="389" cy="78" r="38" fill="#16A34A" stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="364" cy="90" r="24" fill="#16A34A" stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="414" cy="90" r="24" fill="#16A34A" stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M0 180 Q240 160 480 180 V260 H0 Z" fill="#22C55E" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <circle cx="195" cy="212" r="5" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2} />
    <circle cx="290" cy="222" r="5" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2} />
  </svg>
);

const ScratchJrLooksBlock = ({
  kind,
  stepNum = 4,
  scale = 1,
  highlightNumber = false,
  onClick,
}: {
  kind: 'green-flag' | 'grow' | 'shrink' | 'reset-size';
  stepNum?: number;
  scale?: number;
  highlightNumber?: boolean;
  onClick?: () => void;
}) => {
  const isFlag = kind === 'green-flag';
  const fill = isFlag ? CPJ.sunny : CPJ.lavender;
  const width = Math.round(136 * scale);
  const height = Math.round((kind === 'grow' || kind === 'shrink' ? 138 : 118) * scale);

  const bodyPath = isFlag
    ? 'M32 10 H106 C112 10, 116 14, 116 20 V42 C126 42, 130 48, 130 57 C130 66, 126 72, 116 72 V96 C116 102, 112 106, 106 106 H32 C16 106, 8 88, 8 58 C8 28, 16 10, 32 10 Z'
    : 'M14 10 H106 C112 10, 116 14, 116 20 V42 C126 42, 130 48, 130 57 C130 66, 126 72, 116 72 V96 C116 102, 112 106, 106 106 H14 C10 106, 8 102, 8 96 V72 C18 72, 22 66, 22 57 C22 48, 18 42, 8 42 V20 C8 14, 10 10, 14 10 Z';

  const svgBody = (
    <svg width={width} height={Math.round(118 * scale)} viewBox="0 0 136 118" fill="none">
      <path d={bodyPath} fill={fill} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />

      {kind === 'green-flag' && (
        <>
          <rect x="44" y="27" width="7" height="62" rx="3.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} />
          <circle cx="47.5" cy="25" r="4.5" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.4} />
          <path d="M51 30 C64 25, 76 37, 94 31 L90 58 C75 63, 64 52, 51 56 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
        </>
      )}

      {kind === 'grow' && (
        <>
          <circle cx="68" cy="40" r="11" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
          <path d="M50 84 C50 64, 86 64, 86 84 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
          <path d="M32 34 V24 H42 M94 24 H104 V34 M32 76 V86 H42 M94 86 H104 V76" fill="none" stroke={CPJ.sunny} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}

      {kind === 'shrink' && (
        <>
          <circle cx="68" cy="48" r="7.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.5} />
          <path d="M56 78 C56 64, 80 64, 80 78 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.5} />
          <path d="M34 28 L48 42 M102 28 L88 42 M34 84 L48 70 M102 84 L88 70" fill="none" stroke={CPJ.sunny} strokeWidth={4.5} strokeLinecap="round" />
        </>
      )}

      {kind === 'reset-size' && (
        <>
          <circle cx="68" cy="44" r="9.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
          <path d="M53 80 C53 62, 83 62, 83 80 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
          <line x1="36" y1="58" x2="46" y2="58" stroke={CPJ.sunny} strokeWidth={4.5} strokeLinecap="round" />
          <line x1="90" y1="58" x2="100" y2="58" stroke={CPJ.sunny} strokeWidth={4.5} strokeLinecap="round" />
        </>
      )}
    </svg>
  );

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        userSelect: 'none',
      }}
    >
      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          className="cpj-card-btn"
          style={{ background: 'transparent', border: 'none', padding: 0, display: 'block' }}
        >
          {svgBody}
        </button>
      ) : (
        svgBody
      )}

      {(kind === 'grow' || kind === 'shrink') && (
        <div
          style={{
            marginTop: Math.round(-16 * scale),
            minWidth: Math.round(52 * scale),
            height: Math.round(36 * scale),
            borderRadius: Math.round(12 * scale),
            background: CPJ.white,
            border: `${highlightNumber ? 4 : 3}px solid ${highlightNumber ? CPJ.sunny : CPJ.charcoal}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: Math.round(22 * scale),
            fontWeight: 700,
            color: CPJ.charcoal,
            ...centerCol,
            padding: '0 10px',
            zIndex: 2,
          }}
        >
          {stepNum}
        </div>
      )}
    </div>
  );
};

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
        Kodok Raksasa{' '}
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
          dan Kelinci!
        </span>
      </h1>

      <img
        src={imgStageFrogBig}
        alt="Kodok raksasa dan kelinci kecil di hutan ScratchJr"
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

    <BikoCorner pose="wave" alt="Biko menyapa" width={295} right={34} bottom={16} />
  </CleanCanvas>
);

// ============================================================================
// SLIDE 03 — Langkah #1: Tambah Karakter Gajah & Burung
// ============================================================================
const Slide03TambahKarakter: Page = () => {
  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Tambah <Highlight color={CPJ.sunnyBright}>Kodok dan Kelinci!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', ...centerCol }}>
          <img
            src={imgPanelAndStage}
            alt="Tambah karakter Kodok dan Kelinci di panggung Hutan ScratchJr"
            style={{ width: '100%', maxHeight: 540, objectFit: 'contain', borderRadius: 20 }}
          />
        </div>
      }
      descTitle="Tambah Karakter:"
      bullets={[
        <>
          Pasang latar <InlineHighlight color={CPJ.tealLight}>Hutan</InlineHighlight>
        </>,
        <>
          Klik <InlineHighlight color={CPJ.skyLight}>Plus (+)</InlineHighlight> pilih Kodok &amp; Kelinci
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk tombol plus dan karakter"
    />
  );
};

// ============================================================================
// SLIDE 04 — Kenalan Sama Blok Ungu Ajaib!
// ============================================================================
const Slide04BlokUngu: Page = () => {
  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Ini Namanya <Highlight color={CPJ.lavenderLight}>Blok Ungu!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', gap: 18 }}>
          <img
            src={imgCatsPurple}
            alt="Kategori blok warna Ungu (Looks) di ScratchJr"
            style={{ width: '74%', maxHeight: 115, objectFit: 'contain', borderRadius: 16 }}
          />

          <img
            src={imgPurplePaletteBar}
            alt="Deretan turunan blok di dalam kategori Ungu"
            style={{ width: '100%', maxHeight: 92, objectFit: 'contain', borderRadius: 14 }}
          />

          <div
            style={{
              width: '100%',
              flex: 1,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 24,
              alignItems: 'center',
            }}
          >
            <div style={{ ...centerCol, gap: 12 }}>
              <img src={imgBlockGrow} alt="Blok Membesar" style={{ height: 155, width: 'auto', objectFit: 'contain' }} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
                Membesar
              </span>
            </div>
            <div style={{ ...centerCol, gap: 12 }}>
              <img src={imgBlockShrink} alt="Blok Mengecil" style={{ height: 155, width: 'auto', objectFit: 'contain' }} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
                Mengecil
              </span>
            </div>
            <div style={{ ...centerCol, gap: 12 }}>
              <img src={imgBlockResetSize} alt="Blok Ukuran Normal" style={{ height: 155, width: 'auto', objectFit: 'contain' }} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
                Ukuran Normal
              </span>
            </div>
          </div>
        </div>
      }
      descTitle="Kategori Ungu"
      bullets={[
        <>
          Rak untuk <InlineHighlight color={CPJ.lavenderLight}>ubah tampilan</InlineHighlight>
        </>,
        <>
          Bisa <InlineHighlight>membesar</InlineHighlight> &amp; mengecil
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk kategori blok ungu"
    />
  );
};

// ============================================================================
// SLIDE 05 — Blok Ungu #1: Membesar (Grow)
// ============================================================================
const Slide05Membesar: Page = () => {
  const [giant, setGiant] = useState(true);

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Blok <Highlight color={CPJ.lavenderLight}>Membesar</Highlight> (Grow)
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', ...centerCol, justifyContent: 'space-between', gap: 18 }}>
          <div style={{ width: '100%', flex: 1, display: 'grid', gridTemplateColumns: '0.75fr 1.25fr', gap: 28, alignItems: 'center' }}>
            <img
              src={imgBlockGrow}
              alt="Blok ungu Membesar"
              onClick={() => setGiant((g) => !g)}
              style={{ width: '100%', maxHeight: 240, objectFit: 'contain', cursor: 'pointer' }}
            />
            <img
              src={giant ? imgStageFrogGiant : imgStageFrogTiny}
              alt={giant ? 'Kodok menjadi raksasa' : 'Kodok berukuran kecil'}
              onClick={() => setGiant((g) => !g)}
              style={{ width: '100%', maxHeight: 420, objectFit: 'contain', borderRadius: 22, cursor: 'pointer' }}
            />
          </div>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setGiant((g) => !g)}
            style={{
              padding: '14px 32px',
              borderRadius: 18,
              background: CPJ.lavender,
              color: CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: `0 4px 0 ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            {giant ? 'Kodok RAKSASA! (Klik Reset)' : 'Kodok Kecil (Klik Membesar!)'}
          </button>
        </div>
      }
      descTitle="Blok Membesar"
      bullets={[
        <>
          Panah <InlineHighlight color={CPJ.lavenderLight}>keluar</InlineHighlight> = membesar
        </>,
        <>
          Ubah Kodok jadi <InlineHighlight>Raksasa!</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk blok membesar"
    />
  );
};

// ============================================================================
// SLIDE 06 — Blok Ungu #2: Mengecil (Shrink)
// ============================================================================
const Slide06Mengecil: Page = () => {
  const [tiny, setTiny] = useState(true);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Blok <Highlight color={CPJ.skyLight}>Mengecil</Highlight> (Shrink)
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', ...centerCol, justifyContent: 'space-between', gap: 18 }}>
          <div style={{ ...row, gap: 36, alignItems: 'center', width: '100%', justifyContent: 'center' }}>
            <div
              style={{
                width: 560,
                height: 360,
                borderRadius: 24,
                overflow: 'hidden',
                border: `3.5px solid ${CPJ.charcoal}`,
                boxShadow: CPJ.softShadow,
                background: CPJ.white,
              }}
            >
              <img
                src={tiny ? imgStageRabbitTiny : imgStageRabbitBig}
                alt={tiny ? 'Kelinci menjadi kecil' : 'Kelinci ukuran normal'}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setTiny((t) => !t)}
              style={{
                padding: 16,
                borderRadius: 24,
                background: CPJ.white,
                border: `3.5px solid ${CPJ.charcoal}`,
                boxShadow: `0 6px 0 ${CPJ.charcoal}`,
                ...centerCol,
              }}
            >
              <img src={imgBlockShrink} alt="Blok Mengecil" style={{ height: 150, objectFit: 'contain' }} />
            </button>
          </div>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setTiny((t) => !t)}
            style={{
              padding: '14px 32px',
              borderRadius: 18,
              background: CPJ.sky,
              color: CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: `0 4px 0 ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            {tiny ? 'Kelinci MUNGIL! (Klik Reset)' : 'Normal (Klik Mengecil!)'}
          </button>
        </div>
      }
      descTitle="Blok Mengecil"
      bullets={[
        <>
          Panah <InlineHighlight color={CPJ.skyLight}>ke dalam</InlineHighlight> = mengecil
        </>,
        <>
          Ubah Kelinci jadi <InlineHighlight>Kurcaci!</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk blok mengecil"
    />
  );
};

// ============================================================================
// SLIDE 07 — Permainan Cepat: Pilih Blok yang Benar!
// ============================================================================
const Slide07AyoTebak: Page = () => {
  const [choice, setChoice] = useState<'A' | 'B' | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Blok Mana Bikin Kodok Jadi <Highlight color={CPJ.tealLight}>Raksasa?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('A')}
              style={{
                borderRadius: 28,
                background: choice === 'A' ? '#ECFDF5' : CPJ.white,
                border: `4px solid ${choice === 'A' ? CPJ.teal : CPJ.charcoal}`,
                boxShadow: choice === 'A' ? `0 0 0 6px ${CPJ.teal}` : `0 6px 0 ${CPJ.charcoal}`,
                padding: 28,
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ padding: '6px 22px', borderRadius: 99, background: '#F3EEFF', border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                PILIHAN A
              </span>
              <img src={imgBlockGrow} alt="Blok Membesar" style={{ height: 150, objectFit: 'contain' }} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>Blok Membesar</span>
            </button>

            <button
              key={shakeKey}
              type="button"
              className="cpj-card-btn"
              onClick={() => {
                setChoice('B');
                setShakeKey((k) => k + 1);
              }}
              style={{
                borderRadius: 28,
                background: choice === 'B' ? '#FEF2F2' : CPJ.white,
                border: `4px solid ${choice === 'B' ? CPJ.coral : CPJ.charcoal}`,
                boxShadow: `0 6px 0 ${CPJ.charcoal}`,
                padding: 28,
                ...centerCol,
                justifyContent: 'space-between',
                animation: choice === 'B' ? 'cpj15-shake 380ms ease' : undefined,
              }}
            >
              <span style={{ padding: '6px 22px', borderRadius: 99, background: '#EFF6FF', border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                PILIHAN B
              </span>
              <img src={imgBlockShrink} alt="Blok Mengecil" style={{ height: 150, objectFit: 'contain' }} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>Blok Mengecil</span>
            </button>
          </div>

          <div
            style={{
              padding: '10px 16px',
              ...row,
              justifyContent: 'center',
              gap: 12,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 26,
              fontWeight: 700,
              color: choice === 'A' ? CPJ.teal : choice === 'B' ? CPJ.coral : CPJ.charcoal,
            }}
          >
            {choice === 'A' && <IconCheck size={30} />}
            <span>
              {choice === 'A'
                ? 'Tepat! Blok Membesar (panah keluar) mengubah Kodok jadi Raksasa!'
                : choice === 'B'
                  ? 'Blok Mengecil bikin karakter jadi kurcaci! Coba pilih A!'
                  : 'Pilih blok dengan panah keluar di layarmu!'}
            </span>
          </div>
        </div>
      }
      descTitle="Ayo Tebak!"
      bullets={[
        <>
          Pilih <InlineHighlight color={CPJ.tealLight}>A atau B</InlineHighlight>
        </>,
        <>Cari panah mengembang keluar</>,
      ]}
      mascot={choice === 'A' ? 'thumbs-up' : 'thinking'}
      mascotAlt="Biko bertanya blok membesar"
    />
  );
};

// ============================================================================
// SLIDE 09 — Misi Praktik: Hutan Raksasa & Kurcaci!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [transformed, setTransformed] = useState(false);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Misi <Highlight color={CPJ.lavenderLight}>Hutan Raksasa &amp; Kurcaci!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div style={{ flex: 1, borderRadius: 24, border: `3.5px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden', background: CPJ.white }}>
            <img
              src={transformed ? imgStageFinalBoth : imgStageNormalBoth}
              alt={transformed ? 'Kodok raksasa dan kelinci kecil di taman' : 'Kodok dan kelinci ukuran normal'}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setTransformed((t) => !t)}
              style={{
                position: 'absolute',
                top: 16,
                right: 18,
                padding: '12px 26px',
                borderRadius: 18,
                background: CPJ.teal,
                color: CPJ.white,
                border: `3px solid ${CPJ.charcoal}`,
                boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                ...row,
                gap: 10,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 23,
                fontWeight: 700,
                zIndex: 3,
              }}
            >
              <IconFlag size={26} />
              <span>{transformed ? 'Reset Normal' : 'Klik Bendera Hijau!'}</span>
            </button>
          </div>

          <div style={{ height: 150, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div style={{ borderRadius: 22, background: '#F3EEFF', border: `3px solid ${CPJ.lavender}`, padding: '10px 22px', ...row, justifyContent: 'space-between', gap: 14 }}>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>Kodok</span>
              <img src={imgCodeFrogGrow} alt="Kode Kodok Membesar" style={{ height: 112, objectFit: 'contain' }} />
            </div>

            <div style={{ borderRadius: 22, background: '#EFF6FF', border: `3px solid ${CPJ.sky}`, padding: '10px 22px', ...row, justifyContent: 'space-between', gap: 14 }}>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>Kelinci</span>
              <img src={imgCodeRabbitShrink} alt="Kode Kelinci Mengecil" style={{ height: 112, objectFit: 'contain' }} />
            </div>
          </div>
        </div>
      }
      descTitle="Langkah Praktik:"
      bullets={[
        <>
          1. Pasang <InlineHighlight color={CPJ.tealLight}>Taman</InlineHighlight> + Kodok &amp; Kelinci
        </>,
        <>
          2. Pasang <InlineHighlight color={CPJ.lavenderLight}>Membesar &amp; Mengecil</InlineHighlight>
        </>,
        <>3. Klik Bendera Hijau!</>,
      ]}
      mascot="thumbs-up"
      mascotAlt="Biko menyemangati praktik ukuran"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 15
// ============================================================================
const Slide10Lencana: Page = () => {
  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hebat! Kamu <Highlight color={CPJ.sunnyBright}>Pesulap Ukuran!</Highlight>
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
            src={imgBikoVictoryBadge}
            alt="Biko merayakan kemenangan dengan lencana"
            style={{ height: 480, objectFit: 'contain' }}
          />
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>
          Bisa pakai <InlineHighlight color={CPJ.lavenderLight}>Membesar</InlineHighlight>
        </>,
        <>
          Bisa pakai <InlineHighlight color={CPJ.skyLight}>Mengecil</InlineHighlight>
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
  `Selamat datang di Pertemuan 15 — Kodok Raksasa dan Kelinci!
Hari ini kita akan bertualang di ScratchJr bersama Kodok Raksasa dan Kelinci menggunakan Blok Ungu!`,

  `Langkah #1 — Tambah Kodok & Kelinci:
Pasang latar Taman lalu klik tombol Plus (+) di kiri layar untuk menambahkan Kodok dan Kelinci, lalu tekan Centang!`,

  `Kenalan dengan Blok Ungu (Looks):
Klik lingkaran kategori berwarna Ungu di palet bawah untuk membuka rak balok pengubah tampilan karakter!`,

  `Blok Ungu #1 — Membesar (Grow):
Ikon panah mengembang keluar! Angka di bawahnya menentukan seberapa besar Kodok tumbuh menjadi Raksasa!`,

  `Blok Ungu #2 — Mengecil (Shrink):
Ikon panah mengarah ke dalam! Cocok sekali untuk menyulap karakter Kelinci menjadi Kurcaci yang mungil!`,

  `Permainan Cepat! Ayo tebak:
Blok mana untuk bikin Kodok menjadi Raksasa — Pilihan A (Blok Membesar) atau Pilihan B (Blok Mengecil)?`,

  `Waktunya Misi Praktik Hutan Raksasa & Kurcaci:
1. Pasang latar Taman + karakter Kodok & Kelinci. 2. Pasang Membesar di Kodok & Mengecil di Kelinci. 3. Klik Bendera Hijau dan lihat perubahannya!`,

  `Hebat sekali untuk semua Pesulap Ukuran!
Kalian berhasil meraih Lencana Pesulap Raksasa & Kurcaci di Pertemuan 15!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 15 — Hutan Raksasa & Kurcaci!',
  createdAt: '2026-11-14T15:52:00.000Z',
};

export default [
  Slide01Cover,
  Slide03TambahKarakter,
  Slide04BlokUngu,
  Slide05Membesar,
  Slide06Mengecil,
  Slide07AyoTebak,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
