import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react';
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
import imgP12TopFlag from '../../Gambar/pekan 12/P-12_00.png';
import imgP12MotionBlocks from '../../Gambar/pekan 12/p-12_01.png';
import imgFullGridRight1 from '../../Gambar/pekan 12/Screenshot 2026-12-10 115132.png';
import imgFullRunStep6 from '../../Gambar/pekan 12/Screenshot 2026-12-10 115648.png';
import imgFullRunStep4 from '../../Gambar/pekan 12/Screenshot 2026-12-10 115733.png';
import imgBlockFlagOnly from '../../Gambar/pekan 12/Screenshot 2026-12-10 120058.png';
import imgPaletteFlag from '../../Gambar/pekan 12/Screenshot 2026-12-10 120118.png';
import imgBlocksFlagRight1 from '../../Gambar/pekan 12/Screenshot 2026-12-10 120143.png';
import imgPaletteFlagRight1 from '../../Gambar/pekan 12/Screenshot 2026-12-10 120156.png';
import imgBlocksSnapped from '../../Gambar/pekan 12/Screenshot 2026-12-10 120547.png';
import imgBlocksSeparated from '../../Gambar/pekan 12/Screenshot 2026-12-10 120556.png';
import imgFullGridKeypad from '../../Gambar/pekan 12/Screenshot 2026-12-10 120836.png';
import imgTicPng from '../../assets/scratchjr/tic-character.png';
import imgParkBgClean from '../../assets/scratchjr/park-bg-clean.png';
import imgParkGridClean from '../../assets/scratchjr/park-grid-clean.png';
import imgBlockMoveRight from '../../assets/scratchjr/block-move-right.png';
import imgBlockMoveLeft from '../../assets/scratchjr/block-move-left.png';
import imgBikoVictoryBadge from '../../assets/biko/biko-victory-badge.png';

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const SLIDE_ID = 'pertemuan-12-satu-dua-tiga-jalan';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const ANIM_CSS = `
@keyframes cpj12-shake {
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

const IconArrowRight = ({ size = 28, color = CPJ.charcoal }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path d="M5 14 H21 M15 8 L22 14 L15 20" stroke={color} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconArrowLeft = ({ size = 28, color = CPJ.white }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path d="M23 14 H7 M13 8 L6 14 L13 20" stroke={color} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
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

const IconQuestion = ({ size = 48 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="20" fill={CPJ.sunnyLight} stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M18 19 C18 14.5, 29 14.5, 29 19.5 C29 23, 24 24, 24 28" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
    <circle cx="24" cy="34.5" r="2.4" fill={CPJ.charcoal} />
  </svg>
);

const IconPuzzle = ({ size = 36 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <rect x="6" y="10" width="24" height="18" rx="5" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <circle cx="18" cy="9" r="4" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={2.4} />
  </svg>
);

const TicCatSvg = ({
  size = 140,
  waving = false,
  facingLeft = false,
  confused = false,
  style,
}: {
  size?: number;
  waving?: boolean;
  facingLeft?: boolean;
  confused?: boolean;
  style?: CSSProperties;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 140 140"
    fill="none"
    style={{ transform: facingLeft ? 'scaleX(-1)' : undefined, ...style }}
  >
    <ellipse cx="70" cy="126" rx="34" ry="7" fill="rgba(30,30,44,0.14)" />
    <path
      d="M96 98 C118 96, 126 76, 114 66 C106 60, 100 68, 104 75 C106 80, 100 88, 92 88"
      fill={CPJ.orange}
      stroke={CPJ.charcoal}
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <ellipse cx="56" cy="118" rx="11" ry="7" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="84" cy="118" rx="11" ry="7" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="70" cy="95" rx="27" ry="24" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} />
    <ellipse cx="70" cy="97" rx="16" ry="15" fill="#FEF9C3" />
    <path
      d={waving ? 'M44 82 C26 74, 22 58, 30 52 C37 47, 45 58, 46 72' : 'M45 86 C32 90, 32 104, 42 104 C48 104, 50 96, 48 88'}
      fill={CPJ.orange}
      stroke={CPJ.charcoal}
      strokeWidth={3.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M94 86 C107 90, 107 104, 97 104 C91 104, 89 96, 91 88"
      fill={CPJ.orange}
      stroke={CPJ.charcoal}
      strokeWidth={3.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M38 50 L36 18 L60 36 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
    <path d="M42 44 L41 25 L54 36 Z" fill="#FDBA74" />
    <path d="M102 50 L104 18 L80 36 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
    <path d="M98 44 L99 25 L86 36 Z" fill="#FDBA74" />
    <ellipse cx="70" cy="57" rx="34" ry="29" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} />
    <path d="M64 31 V39 M70 29 V41 M76 31 V39" stroke="#C2410C" strokeWidth={3.5} strokeLinecap="round" />
    <ellipse cx="70" cy="66" rx="22" ry="15" fill={CPJ.white} />
    <circle cx="57" cy="53" r="5" fill={CPJ.charcoal} />
    <circle cx="83" cy="53" r="5" fill={CPJ.charcoal} />
    <circle cx="58.5" cy="51.2" r="1.8" fill={CPJ.white} />
    <circle cx="84.5" cy="51.2" r="1.8" fill={CPJ.white} />
    <polygon points="66,60 74,60 70,65" fill={CPJ.coral} />
    {confused ? (
      <path d="M62 71 Q70 65 78 71" stroke={CPJ.coral} strokeWidth={3.2} strokeLinecap="round" fill="none" />
    ) : (
      <path d="M62 67 Q70 74 78 67" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" fill="none" />
    )}
    <path
      d="M42 58 L28 55 M42 64 L27 66 M98 58 L112 55 M98 64 L113 66"
      stroke={CPJ.charcoal}
      strokeWidth={2.8}
      strokeLinecap="round"
    />
  </svg>
);

const PlaygroundBackdropSvg = ({
  width = 420,
  height = 240,
}: {
  width?: number | string;
  height?: number | string;
}) => (
  <svg width={width} height={height} viewBox="0 0 420 240" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="420" height="240" fill="#BAE6FD" />
    <circle cx="358" cy="48" r="24" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M48 56 C40 56, 38 44, 46 40 C48 30, 62 28, 69 34 C77 30, 88 36, 86 45 C92 48, 90 56, 82 56 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M188 44 C182 44, 180 35, 187 32 C189 24, 200 23, 206 28 C213 24, 222 29, 220 36 C225 38, 223 44, 217 44 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.2} />
    <path d="M0 156 Q110 128 220 152 Q320 174 420 144 V240 H0 Z" fill="#4ADE80" stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M0 178 Q160 162 420 178 V240 H0 Z" fill="#22C55E" />
    <rect x="46" y="106" width="16" height="58" rx="4" fill="#B45309" stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="54" cy="92" r="28" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="38" cy="100" r="18" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="70" cy="100" r="18" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
    <rect x="308" y="96" width="8" height="66" rx="3" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <path d="M294 98 H326" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" />
    <path d="M324 98 C346 98, 356 144, 388 152" stroke={CPJ.coral} strokeWidth={11} strokeLinecap="round" />
    <path d="M324 98 C346 98, 356 144, 388 152" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" />
    <circle cx="136" cy="196" r="5" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2} />
    <circle cx="248" cy="206" r="5" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2} />
  </svg>
);

/**
 * Authentic ScratchJr-styled Notched Jigsaw Block SVG (Green Flag Trigger OR Blue Arrow Motion)
 */
const ScratchJrJigsawBlock = ({
  kind,
  stepNum = 1,
  scale = 1,
  highlightRightNotch = false,
  highlightNumber = false,
  onNumberClick,
  onClick,
}: {
  kind: 'green-flag' | 'move-right' | 'move-left';
  stepNum?: number;
  scale?: number;
  highlightRightNotch?: boolean;
  highlightNumber?: boolean;
  onNumberClick?: () => void;
  onClick?: () => void;
}) => {
  const isFlag = kind === 'green-flag';
  const fill = isFlag ? CPJ.sunny : CPJ.sky;
  const width = Math.round(136 * scale);
  const height = Math.round((isFlag ? 118 : 138) * scale);

  const bodyPath = isFlag
    ? 'M32 10 H106 C112 10, 116 14, 116 20 V42 C126 42, 130 48, 130 57 C130 66, 126 72, 116 72 V96 C116 102, 112 106, 106 106 H32 C16 106, 8 88, 8 58 C8 28, 16 10, 32 10 Z'
    : 'M14 10 H106 C112 10, 116 14, 116 20 V42 C126 42, 130 48, 130 57 C130 66, 126 72, 116 72 V96 C116 102, 112 106, 106 106 H14 C10 106, 8 102, 8 96 V72 C18 72, 22 66, 22 57 C22 48, 18 42, 8 42 V20 C8 14, 10 10, 14 10 Z';

  const svgGraphic = (
    <svg width={width} height={Math.round(118 * scale)} viewBox="0 0 136 118" fill="none">
      <path d={bodyPath} fill={fill} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />

      {isFlag ? (
        <>
          <rect x="44" y="27" width="7" height="62" rx="3.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} />
          <circle cx="47.5" cy="25" r="4.5" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.4} />
          <path
            d="M51 30 C64 25, 76 37, 94 31 L90 58 C75 63, 64 52, 51 56 Z"
            fill={CPJ.teal}
            stroke={CPJ.charcoal}
            strokeWidth={3.2}
            strokeLinejoin="round"
          />
        </>
      ) : (
        <g transform={kind === 'move-left' ? 'rotate(180 68 58)' : undefined}>
          <path
            d="M36 47 H70 V32 L100 58 L70 84 V69 H36 Z"
            fill={CPJ.white}
            stroke={CPJ.charcoal}
            strokeWidth={3.6}
            strokeLinejoin="round"
          />
        </g>
      )}

      {highlightRightNotch && (
        <circle
          cx="122"
          cy="57"
          r="16"
          fill="none"
          stroke={CPJ.coral}
          strokeWidth={4}
          strokeDasharray="6 4"
        />
      )}
    </svg>
  );

  const numBoxStyle: CSSProperties = {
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
  };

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
          {svgGraphic}
        </button>
      ) : (
        svgGraphic
      )}

      {!isFlag &&
        (onNumberClick ? (
          <button
            type="button"
            className="cpj-card-btn"
            onClick={(e) => {
              e.stopPropagation();
              onNumberClick();
            }}
            style={{
              ...numBoxStyle,
              boxShadow: highlightNumber ? '0 0 0 5px rgba(251,191,36,0.45)' : `0 3px 0 ${CPJ.charcoal}`,
            }}
          >
            {stepNum}
          </button>
        ) : (
          <div style={numBoxStyle}>{stepNum}</div>
        ))}
    </div>
  );
};

// ============================================================================
// SLIDE 01 — Sampul Pertemuan (Judul di Tengah + Stage Penuh Interaktif)
// ============================================================================
const Slide01Cover: Page = () => {
  const [step, setStep] = useState(0);

  return (
    <CleanCanvas theme="cover">
      <div
        style={{
          ...abs(96, 86, 1728, 900),
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 24,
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
          Satu, Dua, Tiga,{' '}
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
            Jalan!
          </span>
        </h1>

        <div
          onClick={() => setStep((s) => (s >= 3 ? 0 : s + 1))}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') setStep((s) => (s >= 3 ? 0 : s + 1));
          }}
          style={{
            position: 'relative',
            width: 960,
            height: 550,
            borderRadius: 24,
            overflow: 'hidden',
            cursor: 'pointer',
            filter: 'drop-shadow(0 14px 28px rgba(30,30,44,0.14))',
          }}
        >
          <img
            src={imgParkBgClean}
            alt="Stage penuh taman bermain ScratchJr"
            draggable={false}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
          <img
            src={imgTicPng}
            alt="Karakter Tic"
            draggable={false}
            style={{
              position: 'absolute',
              left: 165 + step * 165,
              bottom: 108,
              height: 185,
              width: 'auto',
              objectFit: 'contain',
              transition: 'left 360ms cubic-bezier(0.22, 1, 0.36, 1)',
              pointerEvents: 'none',
            }}
          />
        </div>

        <button
          type="button"
          className="cpj-card-btn"
          onClick={() => setStep((s) => (s >= 3 ? 0 : s + 1))}
          style={{
            padding: '12px 30px',
            borderRadius: 18,
            background: CPJ.teal,
            color: CPJ.white,
            border: `2.5px solid ${CPJ.charcoal}`,
            boxShadow: `0 4px 0 ${CPJ.charcoal}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 23,
            fontWeight: 700,
            ...row,
            gap: 10,
          }}
        >
          <IconArrowRight size={24} color={CPJ.white} />
          <span>{step >= 3 ? 'Ulangi dari Awal (3/3)' : `Jalan ke Kanan (${step}/3 Langkah)`}</span>
        </button>
      </div>

      <BikoCorner pose="wave" alt="Biko menyapa" width={295} right={34} bottom={16} />
    </CleanCanvas>
  );
};

// ============================================================================
// SLIDE 03 — Blok Kuning Bendera Hijau
// ============================================================================
const Slide03BenderaHijau: Page = () => {
  const [triggered, setTriggered] = useState(false);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Ini Namanya <Highlight color={CPJ.sunnyBright}>Bendera Hijau!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', ...centerCol, justifyContent: 'space-between', gap: 18 }}>
          <div
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 26,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            {triggered ? 'Bendera Hijau diklik — Pertunjukan kode dimulai!' : 'Lihat tombol Bendera Hijau di ScratchJr!'}
          </div>

          <div style={{ width: '100%', flex: 1, ...centerCol }}>
            <img
              src={triggered ? imgFullGridRight1 : imgP12TopFlag}
              alt={triggered ? 'Layar penuh ScratchJr saat Bendera Hijau dijalankan' : 'Tombol Bendera Hijau ScratchJr'}
              style={{
                width: '100%',
                maxHeight: 430,
                objectFit: 'contain',
                borderRadius: 22,
              }}
            />
          </div>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setTriggered((t) => !t)}
            style={{
              padding: '14px 32px',
              borderRadius: 18,
              background: triggered ? CPJ.teal : CPJ.sunnyBright,
              color: triggered ? CPJ.white : CPJ.charcoal,
              border: `2.5px solid ${CPJ.charcoal}`,
              boxShadow: `0 4px 0 ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
              ...row,
              gap: 10,
            }}
          >
            <IconFlag size={26} />
            <span>{triggered ? 'Pertunjukan Dimulai!' : 'Coba Tekan Bendera Hijau'}</span>
          </button>
        </div>
      }
      descTitle="Bendera Hijau"
      bullets={[
        <>
          Tombol <InlineHighlight color={CPJ.tealLight}>Mulai</InlineHighlight> kode
        </>,
        <>
          Taruh paling <InlineHighlight>depan</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk blok bendera hijau"
    />
  );
};

// ============================================================================
// SLIDE 04 — Blok Gerakan Biru: Maju & Mundur
// ============================================================================
const Slide04MajuMundur: Page = () => {
  const [rightStep, setRightStep] = useState(0);
  const [leftStep, setLeftStep] = useState(0);

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Blok Biru <Highlight color={CPJ.skyLight}>Maju &amp; Mundur</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          {/* Maju */}
          <div
            style={{
              borderRadius: 28,
              background: '#EFF6FF',
              border: `3px solid ${CPJ.charcoal}`,
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div style={{ ...row, gap: 14, alignItems: 'center' }}>
              <img
                src={imgBlockMoveRight}
                alt="Blok biru Panah Kanan"
                style={{ height: 112, width: 'auto', objectFit: 'contain', borderRadius: 12 }}
              />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
                Panah Kanan = Maju
              </div>
            </div>

            <div
              style={{
                width: '100%',
                height: 225,
                borderRadius: 20,
                border: `3px solid ${CPJ.charcoal}`,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <img
                src={imgParkBgClean}
                alt="Latar taman ScratchJr"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <img
                src={imgTicPng}
                alt="Karakter Tic maju ke kanan"
                style={{
                  position: 'absolute',
                  left: 36 + rightStep * 92,
                  bottom: 24,
                  height: 122,
                  width: 'auto',
                  objectFit: 'contain',
                  transition: 'left 320ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </div>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setRightStep((s) => (s >= 3 ? 0 : s + 1))}
              style={{
                padding: '10px 24px',
                borderRadius: 18,
                background: CPJ.sky,
                color: CPJ.white,
                border: `2.5px solid ${CPJ.charcoal}`,
                boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
                ...row,
                gap: 8,
              }}
            >
              <IconArrowRight size={24} color={CPJ.white} />
              <span>Coba Maju ({rightStep})</span>
            </button>
          </div>

          {/* Mundur */}
          <div
            style={{
              borderRadius: 28,
              background: '#ECFDF5',
              border: `3px solid ${CPJ.charcoal}`,
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div style={{ ...row, gap: 14, alignItems: 'center' }}>
              <img
                src={imgBlockMoveLeft}
                alt="Blok biru Panah Kiri"
                style={{ height: 112, width: 'auto', objectFit: 'contain', borderRadius: 12 }}
              />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
                Panah Kiri = Mundur
              </div>
            </div>

            <div
              style={{
                width: '100%',
                height: 225,
                borderRadius: 20,
                border: `3px solid ${CPJ.charcoal}`,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <img
                src={imgParkBgClean}
                alt="Latar taman ScratchJr"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <img
                src={imgTicPng}
                alt="Karakter Tic mundur ke kiri"
                style={{
                  position: 'absolute',
                  left: 310 - leftStep * 92,
                  bottom: 24,
                  height: 122,
                  width: 'auto',
                  objectFit: 'contain',
                  transform: 'scaleX(-1)',
                  transition: 'left 320ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </div>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setLeftStep((s) => (s >= 3 ? 0 : s + 1))}
              style={{
                padding: '10px 24px',
                borderRadius: 18,
                background: CPJ.teal,
                color: CPJ.white,
                border: `2.5px solid ${CPJ.charcoal}`,
                boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
                ...row,
                gap: 8,
              }}
            >
              <IconArrowLeft size={24} />
              <span>Coba Mundur ({leftStep})</span>
            </button>
          </div>
        </div>
      }
      descTitle="Arah Panah Biru"
      bullets={[
        <>
          Panah kanan: <InlineHighlight color={CPJ.skyLight}>Maju</InlineHighlight>
        </>,
        <>
          Panah kiri: <InlineHighlight color={CPJ.tealLight}>Mundur</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk blok panah biru"
    />
  );
};

// ============================================================================
// SLIDE 05 — Angka Ajaib di Bawah Blok Panah
// ============================================================================
const Slide05AngkaAjaib: Page = () => {
  const [num, setNum] = useState(3);
  const [facingLeft, setFacingLeft] = useState(false);

  const handleSelectNum = (n: number) => {
    if (n < num) setFacingLeft(true);
    else if (n > num) setFacingLeft(false);
    setNum(n);
  };

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Atur <Highlight color={CPJ.lavenderLight}>Jumlah Langkah!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
          <div style={{ ...row, justifyContent: 'space-around', alignItems: 'center' }}>
            <div style={{ ...centerCol, gap: 10 }}>
              <img
                src={imgP12MotionBlocks}
                alt="Angka langkah di bawah blok panah ScratchJr"
                style={{
                  width: 470,
                  height: 175,
                  objectFit: 'contain',
                  borderRadius: 18,
                }}
              />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: '#92400E' }}>
                Angka di bawah blok menunjukkan jumlah langkah!
              </span>
            </div>

            <div
              style={{
                ...centerCol,
                gap: 16,
              }}
            >
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
                Pilih Angka Langkah:
              </div>
              <div style={{ ...row, gap: 12 }}>
                {[1, 2, 3, 4, 5].map((n) => {
                  const active = num === n;
                  return (
                    <button
                      key={n}
                      type="button"
                      className="cpj-card-btn"
                      onClick={() => handleSelectNum(n)}
                      style={{
                        width: 68,
                        height: 70,
                        borderRadius: 18,
                        background: active ? CPJ.sunnyBright : CPJ.white,
                        border: `3px solid ${CPJ.charcoal}`,
                        boxShadow: active ? `0 0 0 4px ${CPJ.sky}` : `0 4px 0 ${CPJ.charcoal}`,
                        fontFamily: 'var(--osd-font-display)',
                        fontSize: 32,
                        fontWeight: 700,
                      }}
                    >
                      {n}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Step Ruler on Real Grid Stage */}
          <div
            style={{
              height: 250,
              borderRadius: 24,
              border: `3px solid ${CPJ.charcoal}`,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <img
              src={imgParkGridClean}
              alt="Stage grid ScratchJr"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 70%', display: 'block' }}
            />
            {[1, 2, 3, 4, 5].map((tile) => (
              <div
                key={tile}
                style={{
                  position: 'absolute',
                  left: 70 + (tile - 1) * 185,
                  bottom: 12,
                  width: 76,
                  height: 40,
                  borderRadius: 12,
                  background: tile <= num ? CPJ.sunny : CPJ.white,
                  border: `2.5px solid ${CPJ.charcoal}`,
                  ...centerCol,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                {tile}
              </div>
            ))}
            <img
              src={imgTicPng}
              alt="Karakter Tic bergerak di grid"
              style={{
                position: 'absolute',
                left: 62 + (num - 1) * 185,
                bottom: 52,
                height: 145,
                width: 'auto',
                objectFit: 'contain',
                transform: facingLeft ? 'scaleX(-1)' : 'none',
                transition: 'left 320ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          </div>
        </div>
      }
      descTitle="Angka Langkah"
      bullets={[
        <>
          Ketuk <InlineHighlight>angka bawah</InlineHighlight> blok
        </>,
        <>
          Pilih <InlineHighlight color={CPJ.skyLight}>1 sampai 5</InlineHighlight> langkah
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk pengatur angka langkah"
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Blok Apa yang Kurang?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [choice, setChoice] = useState<'A' | 'B' | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Blok Apa di <Highlight color={CPJ.pinkLight}>Depan?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div style={{ ...centerCol }}>
            <img
              src={imgP12MotionBlocks}
              alt="Susunan blok di area kode ScratchJr"
              style={{
                width: '72%',
                maxHeight: 155,
                objectFit: 'contain',
                borderRadius: 18,
              }}
            />
          </div>

          {/* 2 Choices */}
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
                padding: 20,
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  padding: '6px 22px',
                  borderRadius: 99,
                  background: '#FEF9C3',
                  border: `2px solid ${CPJ.charcoal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                PILIHAN A
              </span>
              <img
                src={imgBlockFlagOnly}
                alt="Blok Bendera Hijau"
                style={{ width: '82%', height: 145, objectFit: 'contain', borderRadius: 14 }}
              />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>Bendera Hijau</span>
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
                padding: 20,
                ...centerCol,
                justifyContent: 'space-between',
                animation: choice === 'B' ? 'cpj12-shake 380ms ease' : undefined,
              }}
            >
              <span
                style={{
                  padding: '6px 22px',
                  borderRadius: 99,
                  background: '#EFF6FF',
                  border: `2px solid ${CPJ.charcoal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                PILIHAN B
              </span>
              <img
                src={imgP12MotionBlocks}
                alt="Blok Panah Biru"
                style={{ width: '92%', height: 145, objectFit: 'contain', borderRadius: 14 }}
              />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>Panah Mundur</span>
            </button>
          </div>

          <div
            style={{
              padding: '8px 18px',
              ...row,
              justifyContent: 'center',
              gap: 12,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 25,
              fontWeight: 700,
              color: choice === 'A' ? '#047857' : choice === 'B' ? '#B91C1C' : CPJ.charcoal,
            }}
          >
            {choice === 'A' && <IconCheck size={30} />}
            <span>
              {choice === 'A'
                ? 'Hebat! Bendera Hijau selalu dipasang paling depan!'
                : choice === 'B'
                  ? 'Ups! Panah Mundur tidak memulai kode. Coba pilih A!'
                  : 'Pilih blok yang benar untuk memulai kode!'}
            </span>
          </div>
        </div>
      }
      descTitle="Ayo Tebak!"
      bullets={[
        <>
          Cari blok <InlineHighlight>Mulai</InlineHighlight>
        </>,
        <>Klik A atau B</>,
      ]}
      mascot={choice === 'A' ? 'thumbs-up' : 'thinking'}
      mascotAlt="Biko bertanya blok di depan"
    />
  );
};

// ============================================================================
// SLIDE 07 — Rangkai Kode Pertama
// ============================================================================
const Slide07RangkaiKode: Page = () => {
  const [stageStep, setStageStep] = useState<1 | 2 | 3>(3);
  const [catWalked, setCatWalked] = useState(true);

  const steps: Array<{ num: 1 | 2 | 3; color: string; soft: string; label: string }> = [
    { num: 1, color: CPJ.sunny, soft: '#FEF9C3', label: 'Pasang Bendera' },
    { num: 2, color: CPJ.sky, soft: '#EFF6FF', label: 'Tempel Maju (3)' },
    { num: 3, color: CPJ.teal, soft: '#ECFDF5', label: 'Klik Bendera!' },
  ];

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Rangkai <Highlight color={CPJ.tealLight}>Kode Pertama!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          <div style={{ ...row, justifyContent: 'space-between', gap: 14 }}>
            {steps.map((s, idx) => {
              const active = stageStep === s.num;
              return (
                <Fragment key={s.num}>
                  <button
                    type="button"
                    className="cpj-card-btn"
                    onClick={() => {
                      setStageStep(s.num);
                      setCatWalked(s.num === 3);
                    }}
                    style={{
                      flex: 1,
                      height: 120,
                      borderRadius: 22,
                      background: s.soft,
                      border: `3.5px solid ${CPJ.charcoal}`,
                      boxShadow: active ? `0 0 0 5px ${CPJ.sunny}, 0 5px 0 ${CPJ.charcoal}` : `0 5px 0 ${CPJ.charcoal}`,
                      padding: '14px 18px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      textAlign: 'left',
                    }}
                  >
                    <span
                      style={{
                        padding: '3px 14px',
                        borderRadius: 99,
                        background: s.color,
                        color: s.color === CPJ.sunny ? CPJ.charcoal : CPJ.white,
                        border: `2px solid ${CPJ.charcoal}`,
                        fontFamily: 'var(--osd-font-display)',
                        fontSize: 18,
                        fontWeight: 700,
                      }}
                    >
                      Langkah {s.num}
                    </span>
                    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700 }}>{s.label}</span>
                  </button>
                  {idx < 2 && <IconArrowRight size={28} />}
                </Fragment>
              );
            })}
          </div>

          <div
            style={{
              flex: 1,
              ...centerCol,
            }}
          >
            {stageStep === 1 ? (
              <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: 22, alignItems: 'center' }}>
                <img
                  src={imgBlockFlagOnly}
                  alt="Blok Bendera Hijau"
                  style={{ width: '100%', maxHeight: 360, objectFit: 'contain', borderRadius: 20 }}
                />
                <img
                  src={imgPaletteFlag}
                  alt="Pasang blok Bendera Hijau di area kode"
                  style={{ width: '100%', maxHeight: 360, objectFit: 'contain', borderRadius: 20 }}
                />
              </div>
            ) : stageStep === 2 ? (
              <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '0.85fr 1.15fr', gap: 22, alignItems: 'center' }}>
                <img
                  src={imgBlocksFlagRight1}
                  alt="2 blok kode Bendera Hijau dan Panah Kanan"
                  style={{ width: '100%', maxHeight: 360, objectFit: 'contain', borderRadius: 20 }}
                />
                <img
                  src={imgPaletteFlagRight1}
                  alt="Tempel blok Panah Kanan di sebelah Bendera Hijau"
                  style={{ width: '100%', maxHeight: 360, objectFit: 'contain', borderRadius: 20 }}
                />
              </div>
            ) : (
              <img
                src={imgFullGridRight1}
                alt="Klik Bendera Hijau untuk menjalankan Kucing Tic"
                style={{
                  width: '100%',
                  maxHeight: 430,
                  objectFit: 'contain',
                  borderRadius: 22,
                }}
              />
            )}
          </div>
        </div>
      }
      descTitle="Cara Rangkai:"
      bullets={[
        <>
          1. Geser <InlineHighlight>Bendera</InlineHighlight>
        </>,
        <>
          2. Tempel <InlineHighlight color={CPJ.skyLight}>Maju (3)</InlineHighlight>
        </>,
        <>
          3. Klik <InlineHighlight color={CPJ.tealLight}>Bendera!</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk rangkaian kode"
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Jagoan ScratchJr (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsJagoan: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia Kucing Tic <Highlight color={CPJ.sunnyBright}>Bisa Jalan!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
        {/* BOLEH */}
        <div
          style={{
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3.5px solid ${CPJ.teal}`,
            padding: 26,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 12 }}>
            <IconCheck size={34} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#065F46' }}>
              BOLEH (BERHASIL!)
            </span>
          </div>

          <div style={{ ...centerCol }}>
            <img
              src={imgBlocksSnapped}
              alt="Blok terpasang rapat ke Bendera Hijau"
              style={{ width: '96%', height: 270, objectFit: 'contain', borderRadius: 18 }}
            />
          </div>

          <div
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 26,
              fontWeight: 700,
              textAlign: 'center',
              color: '#065F46',
            }}
          >
            Tempel Rapat ke Bendera Hijau!
          </div>
        </div>

        {/* JANGAN */}
        <div
          style={{
            borderRadius: 28,
            background: '#FEF2F2',
            border: `3.5px solid ${CPJ.coral}`,
            padding: 26,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 12 }}>
            <IconCross size={34} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#991B1B' }}>
              JANGAN (DIAM!)
            </span>
          </div>

          <div style={{ ...centerCol }}>
            <img
              src={imgBlocksSeparated}
              alt="Blok terpisah tidak tersambung ke Bendera Hijau"
              style={{ width: '96%', height: 270, objectFit: 'contain', borderRadius: 18 }}
            />
          </div>

          <div
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 26,
              fontWeight: 700,
              textAlign: 'center',
              color: '#991B1B',
            }}
          >
            Blok Terpisah tidak bisa jalan!
          </div>
        </div>
      </div>
    }
    descTitle="Tips Jagoan:"
    bullets={[
      <>
        <InlineHighlight color={CPJ.tealLight}>Tempel rapat</InlineHighlight> semua blok
      </>,
      <>
        Pasang <InlineHighlight>Bendera Hijau</InlineHighlight>
      </>,
    ]}
    mascot="thumbs-up"
    mascotAlt="Biko menunjukkan tips berhasil"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Jalan-Jalan di Taman!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [seqStep, setSeqStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef<number | null>(null);

  const totalSteps = 5;

  const stopTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => stopTimer(), []);

  const handlePlay = () => {
    stopTimer();
    setSeqStep(0);
    setPlaying(true);
    let idx = 0;
    timerRef.current = window.setInterval(() => {
      idx += 1;
      if (idx > totalSteps) {
        stopTimer();
        setPlaying(false);
        return;
      }
      setSeqStep(idx);
    }, 560);
  };

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Misi <Highlight color={CPJ.tealLight}>Tic Jalan-Jalan!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
          <div style={{ width: '100%', flex: 1, ...centerCol }}>
            <img
              src={seqStep === 0 ? imgFullGridKeypad : seqStep <= 3 ? imgFullRunStep6 : imgFullRunStep4}
              alt="Tampilan penuh ScratchJr dengan kode Maju 6 dan Mundur 2"
              style={{
                width: '100%',
                maxHeight: 515,
                objectFit: 'contain',
                borderRadius: 20,
              }}
            />
          </div>

          <div
            style={{
              width: '100%',
              ...row,
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <div
              style={{
                fontFamily: 'var(--osd-font-display)',
                fontSize: 25,
                fontWeight: 700,
                color: seqStep === 5 ? '#047857' : CPJ.charcoal,
              }}
            >
              {seqStep === 0 && 'Siap di Kotak 1!'}
              {seqStep >= 1 && seqStep <= 3 && `Maju ke kanan! (Langkah ${seqStep}/3)`}
              {seqStep >= 4 && `Mundur ke kiri! (Langkah ${seqStep - 3}/2)`}
            </div>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={handlePlay}
              style={{
                padding: '12px 26px',
                borderRadius: 18,
                background: CPJ.teal,
                color: CPJ.white,
                border: `3px solid ${CPJ.charcoal}`,
                boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                ...row,
                gap: 10,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              <IconFlag size={26} />
              <span>{playing ? 'Berjalan...' : 'Klik Bendera Hijau!'}</span>
            </button>
          </div>
        </div>
      }
      descTitle="Langkah Praktik:"
      bullets={[
        <>
          1. Pasang <InlineHighlight>Bendera Hijau</InlineHighlight>
        </>,
        <>
          2. Maju <InlineHighlight color={CPJ.skyLight}>3</InlineHighlight> lalu Mundur <InlineHighlight color={CPJ.tealLight}>2</InlineHighlight>
        </>,
        <>3. Klik Bendera Hijau!</>,
      ]}
      mascot="thumbs-up"
      mascotAlt="Biko menyemangati praktik jalan-jalan"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 12
// ============================================================================
const Slide10Lencana: Page = () => {
  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kucing Tic <Highlight color={CPJ.sunnyBright}>Bisa Jalan!</Highlight>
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
            gap: 20,
          }}
        >
          <div style={{ ...centerCol, width: '100%' }}>
            <img
              src={imgBikoVictoryBadge}
              alt="Biko memakai lencana kemenangan dengan pose tangan mengangkat ke atas"
              style={{
                width: 440,
                height: 460,
                objectFit: 'contain',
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
            Lencana Penggerak Kucing Tic
          </div>
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>
          Jago pakai <InlineHighlight>Bendera Hijau</InlineHighlight>
        </>,
        <>
          Bisa atur <InlineHighlight color={CPJ.skyLight}>Maju &amp; Mundur</InlineHighlight>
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
  `Selamat datang di Pertemuan 12 — Satu, Dua, Tiga, Jalan!
Hari ini kita akan membuat Kucing Tic benar-benar berjalan di ScratchJr memakai Bendera Hijau dan Blok Panah Biru!`,

  `Rahasia Coder #1 — Blok Kuning Bendera Hijau:
Bendera Hijau selalu ditaruh paling depan! Ujung kanannya punya lekukan tempat blok lain menempel untuk memulai pertunjukan kode.`,

  `Blok Gerakan Biru:
Panah Kanan artinya Kucing Tic berjalan Maju, sedangkan Panah Kiri artinya berjalan Mundur! Coba klik tombol di slide untuk melihat langkahnya.`,

  `Angka Ajaib di bawah Blok Panah:
Ketuk angka di bawah blok biru untuk memilih jumlah langkah (1, 2, 3, 4, atau 5)! Biko mengetuk angka 3 supaya Tic berjalan 3 langkah!`,

  `Permainan Cepat! Ayo tebak blok apa yang kurang di depan [ Maju 3 ]:
Apakah Pilihan A (Bendera Hijau) atau Pilihan B (Panah Mundur)?`,

  `Ayo rangkai kode pertama Kucing Tic:
1. Geser Bendera Hijau ke area kode. 2. Tempel Blok Maju (3) tepat di sebelahnya. 3. Klik Bendera Hijau di pojok kanan atas panggung!`,

  `Tips Jagoan ScratchJr:
BOLEH menempel rapat balok ke Bendera Hijau lalu tekan Bendera Hijau di atas layar.
JANGAN membiarkan balok terpisah atau lupa memasang Bendera Hijau di depan!`,

  `Waktunya Misi Praktik: Jalan-Jalan di Taman!
1. Pasang Bendera Hijau di awal. 2. Sambung Maju 3 lalu Mundur 2. 3. Klik Bendera Hijau dan lihat Kucing Tic berjalan maju lalu mundur!`,

  `Hore! Kucing Tic sudah bisa berjalan!
Selamat untuk seluruh Jagoan Coding cilik yang berhasil meraih Lencana Penggerak Kucing Tic!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 12 — Satu, Dua, Tiga, Jalan!',
  createdAt: '2026-11-14T15:00:00.000Z',
};

export default [
  Slide01Cover,
  Slide03BenderaHijau,
  Slide04MajuMundur,
  Slide05AngkaAjaib,
  Slide06AyoTebak,
  Slide07RangkaiKode,
  Slide08TipsJagoan,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
