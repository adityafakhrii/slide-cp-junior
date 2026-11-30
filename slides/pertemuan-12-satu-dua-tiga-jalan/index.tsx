import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react';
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
// SLIDE 01 — Sampul Pertemuan
// ============================================================================
const Slide01Cover: Page = () => (
  <CoverSlide
    title={
      <>
        Satu, Dua, Tiga,
        <br />
        <Highlight color={CPJ.sunnyBright}>Jalan!</Highlight>
      </>
    }
    subtitle="Bendera Hijau & Blok Panah Maju-Mundur"
    previews={[
      {
        label: 'Mulai',
        borderColor: CPJ.sunny,
        visual: <ScratchJrJigsawBlock kind="green-flag" scale={0.72} />,
      },
      {
        label: 'Maju',
        borderColor: CPJ.sky,
        visual: <ScratchJrJigsawBlock kind="move-right" stepNum={3} scale={0.62} />,
      },
      {
        label: 'Mundur',
        borderColor: CPJ.teal,
        visual: <ScratchJrJigsawBlock kind="move-left" stepNum={2} scale={0.62} />,
      },
    ]}
    heroVisual={
      <div style={{ width: '100%', height: '100%', ...centerCol, gap: 22 }}>
        <div
          style={{
            width: 500,
            height: 360,
            borderRadius: 28,
            border: `3.5px solid ${CPJ.charcoal}`,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <PlaygroundBackdropSvg width="100%" height="100%" />
          <div style={{ position: 'absolute', left: 95, bottom: 32, ...row, gap: 20 }}>
            <span style={{ width: 16, height: 16, borderRadius: 99, background: CPJ.white, border: `2px solid ${CPJ.charcoal}` }} />
            <span style={{ width: 16, height: 16, borderRadius: 99, background: CPJ.white, border: `2px solid ${CPJ.charcoal}` }} />
            <span style={{ width: 16, height: 16, borderRadius: 99, background: CPJ.sunny, border: `2px solid ${CPJ.charcoal}` }} />
          </div>
          <div style={{ position: 'absolute', right: 65, bottom: 26 }}>
            <TicCatSvg size={190} waving />
          </div>
        </div>
        <div style={{ ...row, gap: 4 }}>
          <ScratchJrJigsawBlock kind="green-flag" scale={0.85} />
          <div style={{ marginLeft: -10 }}>
            <ScratchJrJigsawBlock kind="move-right" stepNum={3} scale={0.85} />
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
              background: '#FEF9C3',
              border: `3.5px solid ${selected === 0 ? CPJ.teal : CPJ.charcoal}`,
              boxShadow: selected === 0 ? `0 0 0 6px ${CPJ.teal}` : CPJ.softShadow,
              padding: '32px 24px',
              ...centerCol,
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span
              style={{
                padding: '6px 22px',
                borderRadius: 99,
                background: CPJ.sunny,
                color: CPJ.charcoal,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              MISI 1
            </span>
            <ScratchJrJigsawBlock kind="green-flag" scale={1.45} />
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
              Kenali Bendera Hijau
            </div>
          </button>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setSelected(1)}
            style={{
              borderRadius: 28,
              background: '#EFF6FF',
              border: `3.5px solid ${selected === 1 ? CPJ.teal : CPJ.charcoal}`,
              boxShadow: selected === 1 ? `0 0 0 6px ${CPJ.teal}` : CPJ.softShadow,
              padding: '32px 24px',
              ...centerCol,
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span
              style={{
                padding: '6px 22px',
                borderRadius: 99,
                background: CPJ.sky,
                color: CPJ.white,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              MISI 2
            </span>
            <div style={{ ...row, gap: 14, alignItems: 'center' }}>
              <ScratchJrJigsawBlock kind="move-right" stepNum={3} scale={1.08} />
              <ScratchJrJigsawBlock kind="move-left" stepNum={2} scale={1.08} />
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
              Jalan Maju &amp; Mundur
            </div>
          </button>
        </div>
      }
      descTitle="Misi Hari Ini:"
      bullets={[
        <>
          Kenali <InlineHighlight color={CPJ.sunnyBright}>Bendera Hijau</InlineHighlight>
        </>,
        <>
          Gerakkan Tic <InlineHighlight color={CPJ.skyLight}>Maju-Mundur</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk misi hari ini"
    />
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
        <div style={{ width: '100%', height: '100%', ...centerCol, justifyContent: 'space-between' }}>
          <div
            style={{
              padding: '10px 26px',
              borderRadius: 99,
              background: '#FEF9C3',
              border: `2.5px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 25,
              fontWeight: 700,
            }}
          >
            Klik Blok Kuning di bawah!
          </div>

          <div
            style={{
              padding: '38px 50px',
              borderRadius: 34,
              background: triggered ? '#ECFDF5' : '#F8FAFC',
              border: `4px dashed ${triggered ? CPJ.teal : CPJ.sunny}`,
              ...row,
              gap: 28,
            }}
          >
            <ScratchJrJigsawBlock
              kind="green-flag"
              scale={1.85}
              highlightRightNotch
              onClick={() => setTriggered((t) => !t)}
            />
            <div
              style={{
                width: 175,
                height: 170,
                borderRadius: 24,
                border: `3.5px dashed ${CPJ.sky}`,
                background: '#EFF6FF',
                ...centerCol,
                gap: 10,
                padding: 12,
                textAlign: 'center',
              }}
            >
              <IconPuzzle size={52} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: '#1E40AF' }}>
                Tempel di Sini!
              </span>
            </div>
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
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{ ...row, gap: 16 }}>
              <ScratchJrJigsawBlock kind="move-right" stepNum={1} scale={0.95} />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>
                Panah Kanan = Maju
              </div>
            </div>

            <div
              style={{
                width: '100%',
                height: 220,
                borderRadius: 22,
                background: CPJ.white,
                border: `3px solid ${CPJ.charcoal}`,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 60, background: '#86EFAC', borderTop: `3px solid ${CPJ.charcoal}` }} />
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: 34 + i * 95,
                    bottom: 16,
                    width: 34,
                    height: 22,
                    borderRadius: 99,
                    background: i <= rightStep ? CPJ.sunny : CPJ.white,
                    border: `2px solid ${CPJ.charcoal}`,
                  }}
                />
              ))}
              <div
                style={{
                  position: 'absolute',
                  left: 12 + rightStep * 95,
                  bottom: 34,
                  transition: 'left 300ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <TicCatSvg size={125} waving={rightStep === 3} />
              </div>
            </div>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setRightStep((s) => (s >= 3 ? 0 : s + 1))}
              style={{
                padding: '12px 26px',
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
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{ ...row, gap: 16 }}>
              <ScratchJrJigsawBlock kind="move-left" stepNum={1} scale={0.95} />
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>
                Panah Kiri = Mundur
              </div>
            </div>

            <div
              style={{
                width: '100%',
                height: 220,
                borderRadius: 22,
                background: CPJ.white,
                border: `3px solid ${CPJ.charcoal}`,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 60, background: '#86EFAC', borderTop: `3px solid ${CPJ.charcoal}` }} />
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: 34 + i * 95,
                    bottom: 16,
                    width: 34,
                    height: 22,
                    borderRadius: 99,
                    background: 3 - i <= leftStep ? CPJ.sunny : CPJ.white,
                    border: `2px solid ${CPJ.charcoal}`,
                  }}
                />
              ))}
              <div
                style={{
                  position: 'absolute',
                  left: 295 - leftStep * 95,
                  bottom: 34,
                  transition: 'left 300ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <TicCatSvg size={125} facingLeft waving={leftStep === 3} />
              </div>
            </div>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setLeftStep((s) => (s >= 3 ? 0 : s + 1))}
              style={{
                padding: '12px 26px',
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
              <ScratchJrJigsawBlock
                kind="move-right"
                stepNum={num}
                scale={1.5}
                highlightNumber
                onNumberClick={() => setNum((n) => (n >= 5 ? 1 : n + 1))}
              />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: '#92400E' }}>
                Ketuk Angka Bawah!
              </span>
            </div>

            <div
              style={{
                padding: '24px 28px',
                borderRadius: 26,
                background: '#F8FAFC',
                border: `3px solid ${CPJ.charcoal}`,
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
                      onClick={() => setNum(n)}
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

          {/* Live Step Ruler */}
          <div
            style={{
              height: 230,
              borderRadius: 24,
              background: '#ECFDF5',
              border: `3px solid ${CPJ.charcoal}`,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 64, background: '#4ADE80', borderTop: `3px solid ${CPJ.charcoal}` }} />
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
            <div
              style={{
                position: 'absolute',
                left: 42 + (num - 1) * 185,
                bottom: 42,
                transition: 'left 320ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <TicCatSvg size={140} waving />
            </div>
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
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          {/* Equation */}
          <div
            style={{
              height: 145,
              borderRadius: 24,
              background: '#F8FAFC',
              border: `3px solid ${CPJ.charcoal}`,
              ...row,
              justifyContent: 'center',
              gap: 18,
            }}
          >
            {choice === 'A' ? (
              <ScratchJrJigsawBlock kind="green-flag" scale={0.9} />
            ) : (
              <div
                style={{
                  width: 120,
                  height: 100,
                  borderRadius: 20,
                  background: '#FEF9C3',
                  border: `3.5px dashed ${CPJ.coral}`,
                  ...centerCol,
                }}
              >
                <IconQuestion size={54} />
              </div>
            )}
            <IconArrowRight size={36} />
            <ScratchJrJigsawBlock kind="move-right" stepNum={3} scale={0.9} />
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
                padding: 24,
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
              <ScratchJrJigsawBlock kind="green-flag" scale={1.2} />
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
                padding: 24,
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
              <ScratchJrJigsawBlock kind="move-left" stepNum={1} scale={1.1} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>Panah Mundur</span>
            </button>
          </div>

          <div
            style={{
              padding: '16px 24px',
              borderRadius: 20,
              background: choice === 'A' ? '#ECFDF5' : choice === 'B' ? '#FEF2F2' : '#FEF9C3',
              border: `3px solid ${CPJ.charcoal}`,
              ...row,
              justifyContent: 'center',
              gap: 12,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 25,
              fontWeight: 700,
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
              borderRadius: 24,
              background: '#F8FAFC',
              border: `3px solid ${CPJ.charcoal}`,
              padding: 22,
              display: 'grid',
              gridTemplateColumns: '0.95fr 1.15fr',
              gap: 24,
              alignItems: 'center',
            }}
          >
            <div style={{ ...centerCol, gap: 14 }}>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, color: CPJ.muted }}>
                Area Kode:
              </div>
              <div
                style={{
                  padding: '24px 28px',
                  borderRadius: 22,
                  background: CPJ.white,
                  border: `3px solid ${CPJ.charcoal}`,
                  ...row,
                  justifyContent: 'center',
                  gap: 2,
                  minHeight: 165,
                }}
              >
                <ScratchJrJigsawBlock kind="green-flag" scale={1.05} />
                {stageStep >= 2 && <ScratchJrJigsawBlock kind="move-right" stepNum={3} scale={1.05} />}
              </div>
            </div>

            <div
              style={{
                height: '100%',
                borderRadius: 22,
                border: `3px solid ${CPJ.charcoal}`,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <PlaygroundBackdropSvg width="100%" height="100%" />
              <button
                type="button"
                className="cpj-card-btn"
                onClick={() => {
                  setStageStep(3);
                  setCatWalked((w) => !w);
                }}
                style={{
                  position: 'absolute',
                  top: 14,
                  right: 16,
                  padding: '10px 20px',
                  borderRadius: 16,
                  background: CPJ.white,
                  border: `3px solid ${CPJ.teal}`,
                  boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                  ...row,
                  gap: 8,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 20,
                  fontWeight: 700,
                  zIndex: 3,
                }}
              >
                <IconFlag size={24} />
                <span>{catWalked ? 'Ulangi!' : 'Klik Jalan!'}</span>
              </button>
              <div
                style={{
                  position: 'absolute',
                  left: catWalked ? '68%' : '22%',
                  top: '62%',
                  transform: 'translate(-50%, -50%)',
                  transition: 'left 550ms cubic-bezier(0.22, 1, 0.36, 1)',
                  zIndex: 2,
                }}
              >
                <TicCatSvg size={140} waving={catWalked} />
              </div>
            </div>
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

          <div
            style={{
              padding: 22,
              borderRadius: 22,
              background: CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              ...centerCol,
              gap: 14,
            }}
          >
            <div style={{ ...row, gap: 0 }}>
              <ScratchJrJigsawBlock kind="green-flag" scale={0.92} />
              <div style={{ marginLeft: -12 }}>
                <ScratchJrJigsawBlock kind="move-right" stepNum={3} scale={0.92} />
              </div>
            </div>
            <TicCatSvg size={120} waving />
          </div>

          <div
            style={{
              padding: '16px 20px',
              borderRadius: 18,
              background: CPJ.white,
              border: `2.5px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
              textAlign: 'center',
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

          <div
            style={{
              padding: 22,
              borderRadius: 22,
              background: CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              ...centerCol,
              gap: 14,
            }}
          >
            <div style={{ ...row, gap: 28 }}>
              <ScratchJrJigsawBlock kind="green-flag" scale={0.85} />
              <ScratchJrJigsawBlock kind="move-right" stepNum={3} scale={0.85} />
            </div>
            <TicCatSvg size={120} confused />
          </div>

          <div
            style={{
              padding: '16px 20px',
              borderRadius: 18,
              background: CPJ.white,
              border: `2.5px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
              textAlign: 'center',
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

  const positions = [1, 2, 3, 4, 3, 2];
  const currentPos = positions[seqStep] ?? 1;
  const facingLeft = seqStep >= 4;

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
      if (idx >= positions.length) {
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
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div
            style={{
              flex: 1,
              borderRadius: 24,
              border: `3.5px solid ${CPJ.charcoal}`,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <PlaygroundBackdropSvg width="100%" height="100%" />
            <button
              type="button"
              className="cpj-card-btn"
              onClick={handlePlay}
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
                fontSize: 24,
                fontWeight: 700,
                zIndex: 3,
              }}
            >
              <IconFlag size={26} />
              <span>{playing ? 'Berjalan...' : 'Klik Bendera Hijau!'}</span>
            </button>

            {[1, 2, 3, 4, 5].map((tile) => (
              <div
                key={tile}
                style={{
                  position: 'absolute',
                  left: 72 + (tile - 1) * 185,
                  bottom: 18,
                  width: 86,
                  height: 44,
                  borderRadius: 14,
                  background: currentPos === tile ? CPJ.sunny : CPJ.white,
                  border: `3px solid ${CPJ.charcoal}`,
                  ...centerCol,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                  zIndex: 2,
                }}
              >
                {tile}
              </div>
            ))}

            <div
              style={{
                position: 'absolute',
                left: 48 + (currentPos - 1) * 185,
                bottom: 54,
                transition: 'left 380ms cubic-bezier(0.22, 1, 0.36, 1)',
                zIndex: 2,
              }}
            >
              <TicCatSvg size={145} facingLeft={facingLeft} waving={seqStep === 5} />
            </div>
          </div>

          <div
            style={{
              height: 160,
              borderRadius: 22,
              background: '#F8FAFC',
              border: `3px solid ${CPJ.charcoal}`,
              padding: '0 24px',
              ...row,
              justifyContent: 'space-between',
            }}
          >
            <div style={{ ...row, gap: 4 }}>
              <ScratchJrJigsawBlock kind="green-flag" scale={0.9} />
              <div style={{ marginLeft: -10, outline: seqStep >= 1 && seqStep <= 3 ? `4px solid ${CPJ.sunny}` : 'none', borderRadius: 16 }}>
                <ScratchJrJigsawBlock kind="move-right" stepNum={3} scale={0.9} />
              </div>
              <div style={{ marginLeft: -10, outline: seqStep >= 4 ? `4px solid ${CPJ.teal}` : 'none', borderRadius: 16 }}>
                <ScratchJrJigsawBlock kind="move-left" stepNum={2} scale={0.9} />
              </div>
            </div>

            <div
              style={{
                padding: '12px 22px',
                borderRadius: 18,
                background: seqStep === 5 ? '#ECFDF5' : '#FEF9C3',
                border: `2.5px solid ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              {seqStep === 0 && 'Siap di Kotak 1!'}
              {seqStep >= 1 && seqStep <= 3 && `Maju langkah ke-${seqStep}!`}
              {seqStep >= 4 && `Mundur langkah ke-${seqStep - 3}!`}
            </div>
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
  const live = useIsActivePage();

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
          }}
        >
          <div style={{ ...row, gap: 36, alignItems: 'center' }}>
            <div style={{ animation: live ? 'cpj-hop 2.4s ease-in-out infinite' : undefined }}>
              <svg width={260} height={260} viewBox="0 0 260 260" fill="none">
                <path d="M84 14 L112 96 H148 L176 14 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={5} strokeLinejoin="round" />
                <path d="M104 14 L130 90 L156 14" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <circle cx="130" cy="150" r="92" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={6} />
                <circle cx="130" cy="150" r="74" fill="#FEF3C7" stroke={CPJ.charcoal} strokeWidth={4} />
                <rect x="92" y="106" width="8" height="82" rx="4" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} />
                <circle cx="96" cy="103" r="5" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.5} />
                <path
                  d="M100 110 C124 102, 146 122, 174 112 L166 152 C142 160, 122 144, 100 150 Z"
                  fill={CPJ.teal}
                  stroke={CPJ.charcoal}
                  strokeWidth={4}
                  strokeLinejoin="round"
                />
                <path d="M132 168 L136 177 L146 178 L138 184 L140 194 L132 189 L124 194 L126 184 L118 178 L128 177 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2.4} />
                <path d="M164 162 L167 169 L174 170 L168 175 L170 182 L164 178 L158 182 L160 175 L154 170 L161 169 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={2.2} />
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
      mascot="jump"
      mascotAlt="Biko melompat gembira"
    />
  );
};

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 12 — Satu, Dua, Tiga, Jalan!
Hari ini kita akan membuat Kucing Tic benar-benar berjalan di ScratchJr memakai Bendera Hijau dan Blok Panah Biru!`,

  `Dua misi seru kita hari ini:
1. Mengenal Blok Kuning Bendera Hijau sebagai tombol Mulai.
2. Menggerakkan Kucing Tic Maju dan Mundur di taman bermain!`,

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
  Slide02Misi,
  Slide03BenderaHijau,
  Slide04MajuMundur,
  Slide05AngkaAjaib,
  Slide06AyoTebak,
  Slide07RangkaiKode,
  Slide08TipsJagoan,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
