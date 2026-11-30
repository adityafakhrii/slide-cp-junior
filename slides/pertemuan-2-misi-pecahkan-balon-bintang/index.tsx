import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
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
import imgLaptop from '../../Gambar/laptop.png';
import imgMouse from '../../Gambar/mouse wireles.jpg';
import imgTrackpad from '../../Gambar/trackpad laptop.jpg';

// ============================================================================
// Scoped Keyframe Styles (only animations needed by interactive visuals)
// ============================================================================
const SLIDE_ID = 'pertemuan-2-misi-pecahkan-balon-bintang';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj2-balloon-sway {
  0%, 100% { transform: translateY(0px) rotate(-2deg); }
  50% { transform: translateY(-9px) rotate(2deg); }
}
@keyframes cpj2-pulse-ring {
  0%, 100% { transform: scale(1); opacity: 0.9; }
  50% { transform: scale(1.14); opacity: 0.45; }
}
`;

function useP02Styles() {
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
// Clean Vector Illustrations (Balloons, Cursor, Top-Down Mouse, Check/Hint)
// ============================================================================
const StarBalloonSvg = ({
  color = CPJ.coral,
  width = 110,
  starColor = CPJ.sunny,
  style,
}: {
  color?: string;
  width?: number;
  starColor?: string;
  style?: CSSProperties;
}) => (
  <svg width={width} viewBox="0 0 110 156" fill="none" style={{ display: 'block', ...style }}>
    <path d="M55 112 Q46 130 57 142 Q63 149 54 154" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
    <path d="M47 110 L63 110 L55 101 Z" fill={color} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
    <ellipse cx="55" cy="54" rx="44" ry="50" fill={color} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <path d="M27 38 C28 24, 38 16, 48 15" stroke={CPJ.white} strokeWidth={5} strokeLinecap="round" opacity={0.6} />
    <path
      d="M55 30 L61.5 43.2 L76 45.3 L65.5 55.5 L68 70 L55 63.1 L42 70 L44.5 55.5 L34 45.3 L48.5 43.2 Z"
      fill={starColor}
      stroke={CPJ.charcoal}
      strokeWidth={2.8}
      strokeLinejoin="round"
    />
  </svg>
);

const CursorArrowSvg = ({
  size = 58,
  fill = CPJ.white,
  style,
}: {
  size?: number;
  fill?: string;
  style?: CSSProperties;
}) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" style={{ display: 'block', ...style }}>
    <path
      d="M12 6 L46 28 L29 32 L38 47 L31 51 L22 36 L12 45 Z"
      fill={fill}
      stroke={CPJ.charcoal}
      strokeWidth={4}
      strokeLinejoin="round"
    />
  </svg>
);

const TopMouseVector = ({
  litSide,
  width = 160,
  fingerColor = CPJ.sunny,
}: {
  litSide: 'left' | 'right';
  width?: number;
  fingerColor?: string;
}) => {
  const height = Math.round(width * 1.28);
  return (
    <svg width={width} height={height} viewBox="0 0 180 230" fill="none" style={{ display: 'block' }}>
      <path d="M90 8 C90 22, 90 26, 90 34" stroke={CPJ.charcoal} strokeWidth={5} strokeLinecap="round" />
      <rect x="28" y="34" width="124" height="178" rx="62" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4.5} />
      <path
        d="M30 96 C30 58, 56 36, 90 36 L90 106 L30 106 Z"
        fill={litSide === 'left' ? CPJ.sunny : '#F1F5F9'}
        stroke={CPJ.charcoal}
        strokeWidth={3.5}
      />
      <path
        d="M150 96 C150 58, 124 36, 90 36 L90 106 L150 106 Z"
        fill={litSide === 'right' ? CPJ.lavender : '#F1F5F9'}
        stroke={CPJ.charcoal}
        strokeWidth={3.5}
      />
      <rect x="81" y="56" width="18" height="36" rx="9" fill={CPJ.charcoal} />
      <line x1="90" y1="64" x2="90" y2="82" stroke={CPJ.white} strokeWidth={3} strokeLinecap="round" />
      <path d="M58 152 Q90 172 122 152" stroke="#CBD5E1" strokeWidth={4.5} strokeLinecap="round" />
      <circle cx={litSide === 'left' ? 58 : 122} cy={72} r={14} fill={fingerColor} stroke={CPJ.charcoal} strokeWidth={3.5} />
      <circle cx={litSide === 'left' ? 58 : 122} cy={72} r={22} stroke={CPJ.charcoal} strokeWidth={2.5} strokeDasharray="5 5" />
    </svg>
  );
};

const CheckCircleSvg = ({ size = 30, color = CPJ.teal }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ flexShrink: 0 }}>
    <circle cx="16" cy="16" r="14" fill={color} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M10 16.5 L14.2 20.5 L22.5 11.5" stroke={CPJ.white} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const StarBadgeSvg = ({ size = 26, fill = CPJ.sunny }: { size?: number; fill?: string }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ flexShrink: 0 }}>
    <path
      d="M16 3 L19.9 11.1 L28.8 12.4 L22.4 18.6 L23.9 27.5 L16 23.3 L8.1 27.5 L9.6 18.6 L3.2 12.4 L12.1 11.1 Z"
      fill={fill}
      stroke={CPJ.charcoal}
      strokeWidth={2.5}
      strokeLinejoin="round"
    />
  </svg>
);

// ============================================================================
// SLIDE 01 — Sampul Pertemuan 2
// ============================================================================
const Slide01Cover: Page = () => {
  useP02Styles();
  return (
    <CoverSlide
      title={
        <>
          Misi Pecahkan
          <br />
          <Highlight color={CPJ.sunnyBright}>Balon Bintang!</Highlight>
        </>
      }
      subtitle="Tangkas Klik Mouse &amp; Jaga Mata Sehat"
      previews={[
        {
          label: 'Balon',
          borderColor: CPJ.coral,
          visual: <StarBalloonSvg color={CPJ.coral} width={64} />,
        },
        {
          label: 'Mouse',
          borderColor: CPJ.sky,
          visual: (
            <img
              src={imgMouse}
              alt="Mouse wireless asli"
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          ),
        },
        {
          label: 'Trackpad',
          borderColor: CPJ.teal,
          visual: (
            <img
              src={imgTrackpad}
              alt="Trackpad laptop asli"
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 10 }}
            />
          ),
        },
      ]}
      heroVisual={
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            borderRadius: 30,
            background: 'linear-gradient(180deg, #E0F2FE 0%, #FFFDF5 68%, #DCFCE7 100%)',
            border: `3px solid ${CPJ.skyLight}`,
            overflow: 'hidden',
            ...centerCol,
          }}
        >
          {/* Floating Star Balloons */}
          <div style={{ position: 'absolute', left: 48, top: 38, animation: 'cpj2-balloon-sway 3.1s ease-in-out infinite' }}>
            <StarBalloonSvg color={CPJ.coral} width={118} />
          </div>
          <div style={{ position: 'absolute', right: 54, top: 30, animation: 'cpj2-balloon-sway 3.6s ease-in-out infinite' }}>
            <StarBalloonSvg color={CPJ.sky} width={112} />
          </div>
          <div style={{ position: 'absolute', right: 64, bottom: 205, animation: 'cpj2-balloon-sway 2.8s ease-in-out infinite' }}>
            <StarBalloonSvg color={CPJ.teal} width={96} />
          </div>

          {/* Cursor Aiming at Balloon */}
          <div style={{ position: 'absolute', left: 158, top: 138, zIndex: 3 }}>
            <CursorArrowSvg size={72} fill={CPJ.white} />
          </div>

          {/* Real Laptop & Mouse Showcase at Base */}
          <div
            style={{
              position: 'absolute',
              bottom: 24,
              left: 24,
              right: 24,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              gap: 20,
            }}
          >
            <img
              src={imgLaptop}
              alt="Laptop belajar"
              style={{ width: 290, height: 220, objectFit: 'contain', display: 'block' }}
            />
            <div
              style={{
                background: CPJ.white,
                borderRadius: 22,
                border: `3px solid ${CPJ.skyLight}`,
                boxShadow: CPJ.softShadow,
                padding: 12,
              }}
            >
              <img
                src={imgMouse}
                alt="Mouse wireless asli"
                style={{ width: 112, height: 112, objectFit: 'contain', display: 'block' }}
              />
            </div>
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
            1. Jago Klik Kiri
          </span>
          <div style={{ position: 'relative', ...rowCenter, gap: 16 }}>
            <img
              src={imgMouse}
              alt="Mouse asli untuk belajar klik kiri"
              style={{ width: 195, height: 195, objectFit: 'contain', borderRadius: 20, background: CPJ.white, padding: 12 }}
            />
            <StarBalloonSvg color={CPJ.coral} width={96} />
          </div>
          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.charcoal, textAlign: 'center' }}>
            Arahkan panah &amp; klik balon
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
            2. Jaga Mata Sehat
          </span>
          <svg width={240} height={190} viewBox="0 0 220 175" fill="none">
            <circle cx="78" cy="94" r="50" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4} />
            <circle cx="78" cy="94" r="38" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={2.5} />
            <path d="M40 48 L54 60 M116 48 L102 60" stroke={CPJ.charcoal} strokeWidth={6} strokeLinecap="round" />
            <path d="M78 94 V68 M78 94 L98 104" stroke={CPJ.coral} strokeWidth={5} strokeLinecap="round" />
            <circle cx="78" cy="94" r="5" fill={CPJ.charcoal} />
            <ellipse cx="164" cy="92" rx="46" ry="30" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4} />
            <circle cx="164" cy="92" r="17" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
            <circle cx="164" cy="92" r="8" fill={CPJ.charcoal} />
            <circle cx="170" cy="86" r="4" fill={CPJ.white} />
            <path d="M196 46 L200 56 L210 60 L200 64 L196 74 L192 64 L182 60 L192 56 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2} />
          </svg>
          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.charcoal, textAlign: 'center' }}>
            Atur waktu layar secukupnya
          </span>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Gerakkan <InlineHighlight color={CPJ.skyLight}>panah ajaib</InlineHighlight>
      </>,
      <>
        Tekan <InlineHighlight color={CPJ.tealLight}>klik kiri</InlineHighlight> pelan
      </>,
      <>
        Jaga <InlineHighlight>mata tetap sehat</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Jurus 1: Gerakkan Panah Ajaib (Kursor Interaktif)
// ============================================================================
const BALLOON_TARGETS = [
  { id: 'coral', label: 'Balon Merah', color: CPJ.coral, left: 460, top: 84 },
  { id: 'sky', label: 'Balon Biru', color: CPJ.sky, left: 740, top: 190 },
  { id: 'teal', label: 'Balon Hijau', color: CPJ.teal, left: 510, top: 375 },
];

const Slide03Kursor: Page = () => {
  useP02Styles();
  const [targetIdx, setTargetIdx] = useState(0);
  const currentTarget = BALLOON_TARGETS[targetIdx];

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Gerakkan <Highlight color={CPJ.sunnyBright}>Panah Ajaib</Highlight>
        </>
      }
      visual={
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            borderRadius: 26,
            background: 'linear-gradient(180deg, #E0F2FE 0%, #F0FDF4 100%)',
            border: `2.5px solid ${CPJ.skyLight}`,
            overflow: 'hidden',
          }}
        >
          {/* Direction Compass & Curved Dotted Path */}
          <svg width="100%" height="100%" viewBox="0 0 1000 720" fill="none" style={{ position: 'absolute', inset: 0 }}>
            <path
              d="M210 500 C270 320, 380 245, 515 200"
              stroke={CPJ.sky}
              strokeWidth={7}
              strokeDasharray="16 14"
              strokeLinecap="round"
            />
            <g transform="translate(86, 76)">
              <circle cx="62" cy="62" r="54" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} />
              <path d="M62 24 V100 M24 62 H100" stroke={CPJ.teal} strokeWidth={5.5} strokeLinecap="round" />
              <path
                d="M50 36 L62 22 L74 36 M50 88 L62 102 L74 88 M36 50 L22 62 L36 74 M88 50 L102 62 L88 74"
                stroke={CPJ.charcoal}
                strokeWidth={3.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </svg>

          {/* Real Mouse Photo Card at Bottom-Left */}
          <div
            style={{
              position: 'absolute',
              left: 56,
              bottom: 92,
              background: CPJ.white,
              borderRadius: 24,
              border: `3px solid ${CPJ.skyLight}`,
              boxShadow: CPJ.softShadow,
              padding: '14px 18px',
              ...centerCol,
              gap: 8,
            }}
          >
            <img src={imgMouse} alt="Mouse digeser pelan" style={{ width: 150, height: 120, objectFit: 'contain' }} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: CPJ.charcoal }}>
              Geser Pelan
            </span>
          </div>

          {/* Clickable Star Balloons */}
          {BALLOON_TARGETS.map((item, idx) => {
            const active = idx === targetIdx;
            return (
              <button
                key={item.id}
                type="button"
                className="cpj-card-btn"
                onClick={() => setTargetIdx(idx)}
                aria-label={`Arahkan panah ke ${item.label}`}
                style={{
                  position: 'absolute',
                  left: item.left,
                  top: item.top,
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  transform: active ? 'scale(1.1)' : 'scale(0.95)',
                  opacity: active ? 1 : 0.85,
                }}
              >
                <StarBalloonSvg color={item.color} width={128} />
                {active && (
                  <div
                    style={{
                      position: 'absolute',
                      top: -12,
                      right: -18,
                      padding: '5px 14px',
                      borderRadius: 99,
                      background: CPJ.sunnyBright,
                      border: `2.5px solid ${CPJ.charcoal}`,
                      fontFamily: 'var(--osd-font-display)',
                      fontSize: 19,
                      fontWeight: 700,
                      color: CPJ.charcoal,
                    }}
                  >
                    Target!
                  </div>
                )}
              </button>
            );
          })}

          {/* Smooth Gliding Cursor Arrow */}
          <div
            style={{
              position: 'absolute',
              left: currentTarget.left - 34,
              top: currentTarget.top + 52,
              pointerEvents: 'none',
              transition: 'left 300ms cubic-bezier(0.22, 1, 0.36, 1), top 300ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <CursorArrowSvg size={72} fill={CPJ.white} />
          </div>

          <div
            style={{
              position: 'absolute',
              left: 32,
              bottom: 24,
              padding: '10px 22px',
              borderRadius: 16,
              background: CPJ.white,
              border: `2.5px solid ${CPJ.sunny}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 22,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Klik balon mana saja untuk geser panah!
          </div>
        </div>
      }
      descTitle="Cara Gerakkan:"
      bullets={[
        <>
          Geser <InlineHighlight color={CPJ.skyLight}>mouse</InlineHighlight> pelan
        </>,
        <>
          Arahkan ke <InlineHighlight>balon bintang</InlineHighlight>
        </>,
        <>Kiri, kanan, atas, bawah</>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 04 — Jurus 2: Klik Kiri dengan Mouse (Foto Asli + Simulasi Klik)
// ============================================================================
const Slide04KlikMouse: Page = () => {
  useP02Styles();
  const [clicks, setClicks] = useState(1);

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Ayo Tekan <Highlight color={CPJ.tealLight}>Klik Kiri!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'grid',
            gridTemplateColumns: '0.9fr 1.1fr',
            gap: 28,
            alignItems: 'center',
          }}
        >
          {/* Left: Real Mouse Photo + Click Counter */}
          <div style={{ ...centerCol, gap: 22, height: '100%' }}>
            <div
              style={{
                width: '100%',
                borderRadius: 26,
                background: '#F8FAFC',
                border: `3px solid ${CPJ.tealLight}`,
                padding: 20,
                ...centerCol,
                gap: 12,
              }}
            >
              <img
                src={imgMouse}
                alt="Mouse wireless asli"
                style={{ width: '100%', height: 290, objectFit: 'contain', display: 'block' }}
              />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
                Mouse Asli
              </span>
            </div>

            <div
              style={{
                width: '100%',
                borderRadius: 22,
                background: '#FEF9C3',
                border: `3px solid ${CPJ.sunny}`,
                padding: '16px 24px',
                ...centerCol,
                gap: 4,
              }}
            >
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 44, fontWeight: 700, color: CPJ.coral }}>
                KLIK!
              </span>
              <span style={{ fontSize: 22, fontWeight: 800, color: CPJ.charcoal }}>
                Sudah dicoba: <span style={{ color: CPJ.teal }}>{clicks}x</span>
              </span>
            </div>
          </div>

          {/* Right: Interactive Mouse Left-Click Diagram */}
          <div
            style={{
              height: '94%',
              borderRadius: 28,
              background: '#FFFDF7',
              border: `3px dashed ${CPJ.sunny}`,
              ...centerCol,
              gap: 18,
              position: 'relative',
            }}
          >
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setClicks((c) => c + 1)}
              aria-label="Klik tombol kiri mouse"
              style={{
                background: 'transparent',
                border: 'none',
                padding: 0,
                ...centerCol,
              }}
            >
              <svg width={320} height={375} viewBox="0 0 360 420" fill="none">
                <path d="M180 6 C180 34, 180 42, 180 58" stroke={CPJ.charcoal} strokeWidth={8} strokeLinecap="round" />
                <rect x="64" y="56" width="232" height="332" rx="116" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={6} />
                <path
                  d="M68 176 C68 100, 114 60, 180 60 L180 194 L68 194 Z"
                  fill={CPJ.sunny}
                  stroke={CPJ.charcoal}
                  strokeWidth={5}
                />
                <path
                  d="M292 176 C292 100, 246 60, 180 60 L180 194 L292 194 Z"
                  fill="#F1F5F9"
                  stroke={CPJ.charcoal}
                  strokeWidth={5}
                />
                <rect x="163" y="96" width="34" height="68" rx="17" fill={CPJ.charcoal} />
                <line x1="180" y1="112" x2="180" y2="146" stroke={CPJ.white} strokeWidth={4} strokeLinecap="round" />
                <text x="122" y="148" textAnchor="middle" fontFamily='"Fredoka", sans-serif' fontSize="28" fontWeight="700" fill={CPJ.charcoal}>
                  KIRI
                </text>
                <g transform="translate(88, 12)">
                  <rect x="14" y="0" width="44" height="100" rx="22" fill="#FDE68A" stroke={CPJ.charcoal} strokeWidth={4.5} />
                  <rect x="22" y="68" width="28" height="22" rx="10" fill={CPJ.white} opacity={0.65} />
                </g>
                <circle
                  cx="124"
                  cy="110"
                  r="42"
                  stroke={CPJ.coral}
                  strokeWidth={4}
                  strokeDasharray="8 6"
                  style={{ transformOrigin: '124px 110px', animation: 'cpj2-pulse-ring 1.6s ease-in-out infinite' }}
                />
              </svg>
            </button>

            <div
              style={{
                padding: '10px 24px',
                borderRadius: 16,
                background: CPJ.sunnyBright,
                border: `2.5px solid ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 23,
                fontWeight: 700,
              }}
            >
              Klik tombol kuning di atas!
            </div>
          </div>
        </div>
      }
      descTitle="Cara Klik Kiri:"
      bullets={[
        <>
          Pakai <InlineHighlight>jari telunjuk</InlineHighlight>
        </>,
        <>
          Tekan tombol <InlineHighlight color={CPJ.tealLight}>kiri</InlineHighlight> 1x
        </>,
        <>Bunyi pelan: &ldquo;Klik!&rdquo;</>,
      ]}
      mascot="thumbs-up"
      mascotAlt="Biko memberi jempol"
    />
  );
};

// ============================================================================
// SLIDE 05 — Jurus 3: Klik di Trackpad Laptop (Foto Asli + Area Interaktif)
// ============================================================================
const Slide05KlikTrackpad: Page = () => {
  useP02Styles();
  const [tapCount, setTapCount] = useState(1);

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Klik di <Highlight color={CPJ.lavenderLight}>Trackpad</Highlight> Laptop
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
            alignItems: 'center',
            gap: 20,
          }}
        >
          {/* Top: Real Trackpad Photo + Interactive Palmrest */}
          <div
            style={{
              width: '100%',
              flex: 1,
              display: 'grid',
              gridTemplateColumns: '0.9fr 1.1fr',
              gap: 24,
              alignItems: 'center',
              minHeight: 0,
            }}
          >
            <div
              style={{
                height: '100%',
                borderRadius: 24,
                overflow: 'hidden',
                border: `3px solid ${CPJ.lavenderLight}`,
                position: 'relative',
              }}
            >
              <img
                src={imgTrackpad}
                alt="Trackpad laptop asli disentuh jari"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>

            <div
              style={{
                height: '100%',
                borderRadius: 24,
                background: '#F8FAFC',
                border: `3px solid ${CPJ.lavenderLight}`,
                padding: 22,
                ...centerCol,
                gap: 18,
              }}
            >
              {/* Interactive Trackpad Surface */}
              <button
                type="button"
                className="cpj-card-btn"
                onClick={() => setTapCount((n) => n + 1)}
                aria-label="Klik area kiri bawah trackpad"
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: 430,
                  height: 290,
                  borderRadius: 24,
                  background: CPJ.white,
                  border: `4px solid ${CPJ.charcoal}`,
                  boxShadow: CPJ.softShadow,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: '50%',
                    bottom: 18,
                    width: 3,
                    height: 80,
                    background: '#CBD5E1',
                    borderRadius: 2,
                  }}
                />

                <div
                  style={{
                    position: 'absolute',
                    left: 28,
                    bottom: 24,
                    width: 156,
                    height: 120,
                    borderRadius: 20,
                    background: '#ECFDF5',
                    border: `3.5px solid ${CPJ.teal}`,
                    ...centerCol,
                    gap: 8,
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: '50%',
                      background: CPJ.teal,
                      border: `3px solid ${CPJ.charcoal}`,
                      animation: 'cpj2-pulse-ring 1.6s ease-in-out infinite',
                    }}
                  />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700, color: CPJ.charcoal }}>
                    KIRI BAWAH
                  </span>
                </div>

                <span
                  style={{
                    position: 'absolute',
                    right: 26,
                    top: 26,
                    padding: '8px 18px',
                    borderRadius: 14,
                    background: CPJ.teal,
                    color: CPJ.white,
                    border: `2.5px solid ${CPJ.charcoal}`,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 22,
                    fontWeight: 700,
                  }}
                >
                  KLIK! ({tapCount}x)
                </span>
              </button>

              <div
                style={{
                  padding: '10px 22px',
                  borderRadius: 16,
                  background: '#ECFDF5',
                  border: `2.5px solid ${CPJ.teal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                  color: CPJ.charcoal,
                }}
              >
                Ketuk bagian kiri bawah trackpad!
              </div>
            </div>
          </div>
        </div>
      }
      descTitle="Cara Klik Trackpad:"
      bullets={[
        <>
          Ketuk <InlineHighlight color={CPJ.lavenderLight}>kiri bawah</InlineHighlight>
        </>,
        <>
          Pakai <InlineHighlight>1 jari telunjuk</InlineHighlight>
        </>,
        <>Tekan 1 kali saja</>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Pilih Tombol yang Benar!
// ============================================================================
const Slide06TebakTombol: Page = () => {
  const [choice, setChoice] = useState<'left' | 'right' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Tombol Mana untuk <Highlight color={CPJ.pinkLight}>Klik Kiri?</Highlight>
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
          {/* Two Interactive Choice Cards */}
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, minHeight: 0 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('left')}
              style={{
                borderRadius: 28,
                background: choice === 'left' ? '#ECFDF5' : CPJ.white,
                border: `4px solid ${choice === 'left' ? CPJ.teal : CPJ.sunny}`,
                boxShadow: choice === 'left' ? `0 0 0 4px ${CPJ.teal}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '24px 28px',
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  padding: '6px 18px',
                  borderRadius: 99,
                  background: '#FEF9C3',
                  fontSize: 20,
                  fontWeight: 800,
                  color: '#92400E',
                }}
              >
                PILIHAN A
              </span>

              <TopMouseVector litSide="left" width={155} fingerColor={CPJ.sunny} />

              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: CPJ.charcoal }}>
                Tombol Kiri
              </span>
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('right')}
              style={{
                borderRadius: 28,
                background: choice === 'right' ? '#FEF2F2' : CPJ.white,
                border: `4px solid ${choice === 'right' ? CPJ.coral : CPJ.lavenderLight}`,
                boxShadow: choice === 'right' ? `0 0 0 4px ${CPJ.coral}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '24px 28px',
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  padding: '6px 18px',
                  borderRadius: 99,
                  background: '#F3EEFF',
                  fontSize: 20,
                  fontWeight: 800,
                  color: '#6D28D9',
                }}
              >
                PILIHAN B
              </span>

              <TopMouseVector litSide="right" width={155} fingerColor={CPJ.lavender} />

              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: CPJ.charcoal }}>
                Tombol Kanan
              </span>
            </button>
          </div>

          {/* Bottom Feedback Banner + Real Mouse Hint */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 18,
              padding: '16px 26px',
              borderRadius: 22,
              background: choice === 'left' ? '#ECFDF5' : choice === 'right' ? '#FEF2F2' : '#FEF9C3',
              border: `3px solid ${choice === 'left' ? CPJ.teal : choice === 'right' ? CPJ.coral : CPJ.sunny}`,
            }}
          >
            <img
              src={imgMouse}
              alt="Mouse wireless"
              style={{ width: 58, height: 58, objectFit: 'contain', borderRadius: 12, background: CPJ.white, padding: 4 }}
            />
            {choice === 'left' && <CheckCircleSvg size={32} color={CPJ.teal} />}
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
              {choice === 'left'
                ? 'BENAR! Itu Tombol Kiri!'
                : choice === 'right'
                  ? 'Hampir! Cek sebelah Kiri ya!'
                  : 'Klik Pilihan A atau B!'}
            </span>
          </div>
        </div>
      }
      descTitle="Ayo Tebak:"
      bullets={[
        <>
          Lihat <InlineHighlight color={CPJ.sunnyBright}>jari telunjuk</InlineHighlight>
        </>,
        <>
          Klik kiri ada di <InlineHighlight color={CPJ.tealLight}>sebelah kiri</InlineHighlight>
        </>,
      ]}
      mascot={choice === 'left' ? 'thumbs-up' : 'thinking'}
      mascotAlt={choice === 'left' ? 'Biko memberi jempol' : 'Biko berpikir'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Jagoan Screen Time Sehat #1: Atur Waktu Main
// ============================================================================
const Slide07AturanWaktu: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Jaga Waktu di Depan <Highlight color={CPJ.tealLight}>Layar!</Highlight>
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
        {/* Left: BOLEH */}
        <div
          style={{
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3px solid ${CPJ.tealLight}`,
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: '#047857', textAlign: 'center' }}>
            <InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> Dilakukan
          </div>

          <div
            style={{
              background: CPJ.white,
              borderRadius: 22,
              border: `2.5px solid ${CPJ.tealLight}`,
              padding: 18,
              ...centerCol,
              gap: 10,
            }}
          >
            <svg width={115} height={115} viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="54" r="38" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={4} />
              <path d="M50 54 V30 M50 54 L68 62" stroke={CPJ.teal} strokeWidth={5} strokeLinecap="round" />
              <circle cx="50" cy="54" r="4.5" fill={CPJ.charcoal} />
              <path d="M40 72 Q50 80 60 72" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" />
              <circle cx="38" cy="46" r="3.5" fill={CPJ.charcoal} />
              <circle cx="62" cy="46" r="3.5" fill={CPJ.charcoal} />
            </svg>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700 }}>Main Secukupnya</span>
          </div>

          <div
            style={{
              background: CPJ.white,
              borderRadius: 22,
              border: `2.5px solid ${CPJ.tealLight}`,
              padding: 18,
              ...centerCol,
              gap: 10,
            }}
          >
            <svg width={115} height={115} viewBox="0 0 100 100" fill="none">
              <circle cx="76" cy="24" r="14" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} />
              <rect x="44" y="54" width="14" height="34" rx="4" fill="#B45309" stroke={CPJ.charcoal} strokeWidth={3} />
              <circle cx="51" cy="44" r="26" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.5} />
              <path d="M12 88 H88" stroke={CPJ.teal} strokeWidth={5} strokeLinecap="round" />
            </svg>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700 }}>Main di Luar</span>
          </div>
        </div>

        {/* Right: JANGAN */}
        <div
          style={{
            borderRadius: 28,
            background: '#FEF2F2',
            border: `3px solid ${CPJ.coralLight}`,
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: '#B91C1C', textAlign: 'center' }}>
            <InlineHighlight color="#FECACA">JANGAN</InlineHighlight> Dilakukan
          </div>

          <div
            style={{
              background: CPJ.white,
              borderRadius: 22,
              border: `2.5px solid ${CPJ.coralLight}`,
              padding: 18,
              ...centerCol,
              gap: 10,
            }}
          >
            <svg width={115} height={115} viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="52" r="36" fill="#FEE2E2" stroke={CPJ.charcoal} strokeWidth={4} />
              <path d="M32 40 L42 50 M42 40 L32 50" stroke={CPJ.coral} strokeWidth={4} strokeLinecap="round" />
              <path d="M58 40 L68 50 M68 40 L58 50" stroke={CPJ.coral} strokeWidth={4} strokeLinecap="round" />
              <path d="M36 70 Q50 60 64 70" stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinecap="round" fill="none" />
            </svg>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700 }}>Terlalu Lama</span>
          </div>

          <div
            style={{
              background: CPJ.white,
              borderRadius: 22,
              border: `2.5px solid ${CPJ.coralLight}`,
              padding: 18,
              ...centerCol,
              gap: 10,
            }}
          >
            <svg width={115} height={115} viewBox="0 0 100 100" fill="none">
              <rect x="10" y="10" width="80" height="80" rx="22" fill={CPJ.charcoal} />
              <path
                d="M58 22 C40 24, 30 38, 30 54 C30 70, 44 82, 62 78 C46 72, 42 56, 46 42 C48 32, 54 26, 58 22 Z"
                fill={CPJ.sunny}
              />
              <text x="64" y="42" fontFamily='"Fredoka", sans-serif' fontSize="18" fontWeight="700" fill={CPJ.white}>
                Zzz
              </text>
            </svg>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700 }}>Larut Malam</span>
          </div>
        </div>
      </div>
    }
    descTitle="Screen Time Sehat:"
    bullets={[
      <>
        <InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> main secukupnya
      </>,
      <>
        <InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> main di luar
      </>,
      <>
        <InlineHighlight color="#FECACA">JANGAN</InlineHighlight> sampai malam
      </>,
    ]}
    mascot="thumbs-up"
    mascotAlt="Biko memberi jempol"
  />
);

// ============================================================================
// SLIDE 08 — Jagoan Screen Time Sehat #2: Sayangi Mata Hebatmu!
// ============================================================================
const Slide08SayangiMata: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Sayangi <Highlight color={CPJ.skyLight}>Mata</Highlight> Hebatmu!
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
            1. Lihat Benda Jauh
          </span>
          <svg width={270} height={220} viewBox="0 0 240 190" fill="none">
            <rect x="28" y="16" width="184" height="148" rx="22" fill="#BAE6FD" stroke={CPJ.charcoal} strokeWidth={4.5} />
            <circle cx="166" cy="48" r="18" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} />
            <path d="M56 62 H104 C112 62, 114 48, 102 46 C98 34, 78 34, 74 46 C62 44, 52 54, 56 62 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.5} />
            <path d="M30 132 Q95 96 156 128 Q190 112 210 132 V162 H30 Z" fill="#86EFAC" />
            <rect x="122" y="102" width="12" height="36" fill="#92400E" stroke={CPJ.charcoal} strokeWidth={2.5} />
            <circle cx="128" cy="88" r="26" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
            <line x1="120" y1="16" x2="120" y2="164" stroke={CPJ.white} strokeWidth={5} />
            <line x1="28" y1="90" x2="212" y2="90" stroke={CPJ.white} strokeWidth={5} />
            <rect x="28" y="16" width="184" height="148" rx="22" stroke={CPJ.charcoal} strokeWidth={4.5} />
          </svg>
          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.charcoal, textAlign: 'center' }}>
            Lihat pohon hijau di luar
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
            2. Gerak &amp; Minum Air
          </span>
          <svg width={270} height={220} viewBox="0 0 240 190" fill="none">
            <circle cx="76" cy="56" r="24" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.5} />
            <path d="M52 104 L30 72 M100 104 L122 72" stroke={CPJ.charcoal} strokeWidth={7} strokeLinecap="round" />
            <rect x="54" y="84" width="44" height="58" rx="16" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.5} />
            <path d="M148 56 H204 L196 146 H156 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
            <path d="M153 86 H199 L194 142 H158 Z" fill="#7DD3FC" />
            <circle cx="170" cy="112" r="5" fill={CPJ.white} />
            <circle cx="184" cy="124" r="3.5" fill={CPJ.white} />
          </svg>
          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.charcoal, textAlign: 'center' }}>
            Regangkan badan &amp; minum air
          </span>
        </div>
      </div>
    }
    descTitle="Tips Mata Sehat:"
    bullets={[
      <>
        Istirahat saat <InlineHighlight color={CPJ.skyLight}>mata lelah</InlineHighlight>
      </>,
      <>
        Lihat <InlineHighlight color={CPJ.tealLight}>pohon hijau</InlineHighlight> jauh
      </>,
      <>
        Minum <InlineHighlight>air putih</InlineHighlight> segar
      </>,
    ]}
    mascot="thumbs-up"
    mascotAlt="Biko memberi jempol"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Game Pecahkan Balon Bintang!
// ============================================================================
const INITIAL_BALLOONS = [
  { id: 'b1', color: CPJ.coral, left: '6%', top: 82, popped: false },
  { id: 'b2', color: CPJ.sky, left: '25%', top: 130, popped: true },
  { id: 'b3', color: CPJ.teal, left: '44%', top: 74, popped: false },
  { id: 'b4', color: CPJ.lavender, left: '63%', top: 132, popped: false },
  { id: 'b5', color: CPJ.sunny, left: '81%', top: 80, popped: false },
];

const Slide09MisiBalon: Page = () => {
  const [balloons, setBalloons] = useState(INITIAL_BALLOONS);
  const score = balloons.filter((b) => b.popped).length;

  const popBalloon = (id: string) => {
    setBalloons((prev) => prev.map((b) => (b.id === id ? { ...b, popped: true } : b)));
  };

  const resetGame = () => {
    setBalloons(INITIAL_BALLOONS.map((b) => ({ ...b, popped: false })));
  };

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Misi <Highlight color={CPJ.sunnyBright}>Pecahkan Balon Bintang!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          {/* Top Row: Score + Reset */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <div
              style={{
                padding: '10px 22px',
                borderRadius: 16,
                background: '#FEF9C3',
                border: `2.5px solid ${CPJ.sunny}`,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              <StarBadgeSvg size={28} fill={CPJ.sunny} />
              <span>
                Bintang: {score} / {balloons.length}
              </span>
            </div>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={resetGame}
              style={{
                padding: '10px 24px',
                borderRadius: 16,
                background: CPJ.white,
                border: `2.5px solid ${CPJ.charcoal}`,
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
                color: CPJ.charcoal,
              }}
            >
              Ulang
            </button>
          </div>

          {/* Interactive Game Stage */}
          <div
            style={{
              position: 'relative',
              flex: 1,
              borderRadius: 26,
              background: 'linear-gradient(180deg, #E0F2FE 0%, #FFFBEB 100%)',
              border: `3px solid ${CPJ.skyLight}`,
              overflow: 'hidden',
              minHeight: 0,
            }}
          >
            {balloons.map((b) => (
              <div key={b.id} style={{ position: 'absolute', left: b.left, top: b.top }}>
                {b.popped ? (
                  <div style={{ width: 120, height: 155, ...centerCol, gap: 10 }}>
                    <div
                      style={{
                        padding: '8px 16px',
                        borderRadius: 16,
                        background: CPJ.sunnyBright,
                        border: `2.5px solid ${CPJ.charcoal}`,
                        fontFamily: 'var(--osd-font-display)',
                        fontSize: 28,
                        fontWeight: 700,
                        color: CPJ.coral,
                        transform: 'rotate(-5deg)',
                      }}
                    >
                      DOR!
                    </div>
                    <div
                      style={{
                        ...rowCenter,
                        gap: 6,
                        fontFamily: 'var(--osd-font-display)',
                        fontSize: 28,
                        fontWeight: 700,
                        color: CPJ.teal,
                      }}
                    >
                      <span>+1</span>
                      <StarBadgeSvg size={26} fill={CPJ.sunny} />
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="cpj-card-btn"
                    onClick={() => popBalloon(b.id)}
                    aria-label={`Pecahkan balon ${b.id}`}
                    style={{ background: 'transparent', border: 'none', padding: 0 }}
                  >
                    <StarBalloonSvg color={b.color} width={118} />
                  </button>
                )}
              </div>
            ))}

            <div
              style={{
                position: 'absolute',
                left: 24,
                bottom: 20,
                padding: '10px 22px',
                borderRadius: 16,
                background: CPJ.white,
                border: `2.5px solid ${CPJ.sunny}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
                color: CPJ.charcoal,
              }}
            >
              {score === balloons.length ? 'Menang semua! Klik Ulang untuk main lagi!' : 'Klik semua balon warna-warni!'}
            </div>
          </div>
        </div>
      }
      descTitle="3 Langkah Main:"
      bullets={[
        <>
          1. <InlineHighlight color={CPJ.skyLight}>Arahkan</InlineHighlight> panah
        </>,
        <>
          2. <InlineHighlight>Klik kiri</InlineHighlight> 1 kali
        </>,
        <>
          3. <InlineHighlight color={CPJ.tealLight}>DOR!</InlineHighlight> Dapat bintang
        </>,
      ]}
      mascot="jump"
      mascotAlt="Biko melompat gembira"
    />
  );
};

// ============================================================================
// SLIDE 10 — Penutup (Lencana Jagoan Klik)
// ============================================================================
const Slide10Lencana: Page = () => (
  <StandardSlide
    theme="celebrate"
    title={
      <>
        Hebat! Kamu <Highlight color={CPJ.sunnyBright}>Jagoan Klik!</Highlight>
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
          gap: 28,
        }}
      >
        <svg width={320} height={310} viewBox="0 0 260 250" fill="none">
          <path d="M90 156 L66 238 L104 218 L122 240 L122 156 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
          <path d="M170 156 L194 238 L156 218 L138 240 L138 156 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
          <circle cx="130" cy="98" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
          <circle cx="130" cy="98" r="64" fill="#FEF3C7" stroke={CPJ.charcoal} strokeWidth={3.5} />
          <path
            d="M90 68 Q130 52 170 68 V100 C170 124, 150 140, 130 148 C110 140, 90 124, 90 100 Z"
            fill={CPJ.white}
            stroke={CPJ.charcoal}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          <path
            d="M112 80 L146 102 L129 106 L137 122 L130 126 L122 110 L112 119 Z"
            fill={CPJ.sky}
            stroke={CPJ.charcoal}
            strokeWidth={3}
            strokeLinejoin="round"
          />
          <path
            d="M150 76 L154 83 L162 84 L156 89 L157 97 L150 93 L143 97 L144 89 L138 84 L146 83 Z"
            fill={CPJ.sunny}
            stroke={CPJ.charcoal}
            strokeWidth={2}
          />
        </svg>

        <div
          style={{
            padding: '14px 32px',
            borderRadius: 20,
            background: '#ECFDF5',
            border: `3px solid ${CPJ.teal}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 32,
            fontWeight: 700,
            color: CPJ.charcoal,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <StarBadgeSvg size={30} fill={CPJ.sunny} />
          <span>Lencana Jagoan Klik</span>
        </div>
      </div>
    }
    descTitle="Kamu Hebat!"
    bullets={[
      <>
        Jago <InlineHighlight color={CPJ.skyLight}>gerakkan panah</InlineHighlight>
      </>,
      <>
        Mahir <InlineHighlight color={CPJ.tealLight}>klik kiri</InlineHighlight> pelan
      </>,
      <>
        Pintar jaga <InlineHighlight>mata sehat</InlineHighlight>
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
  `Halo Code Explorer cilik! Hari ini Biko punya misi seru: Misi Pecahkan Balon Bintang!
Kita akan belajar menggerakkan panah ajaib dan menjaga kesehatan mata saat pakai laptop.`,

  `Ada dua misi hari ini:
1. Jago menggerakkan Kursor & menekan Klik Kiri.
2. Menjadi Jagoan Screen Time Sehat supaya mata selalu bersinar cerah!`,

  `Jurus Pertama: Gerakkan Panah Ajaib!
Geser mouse atau trackpad pelan ke kiri, kanan, atas, atau bawah sampai panah putih menunjuk tepat ke balon bintang.`,

  `Jurus Kedua: Ayo tekan Klik Kiri pakai Mouse!
Gunakan jari telunjuk kananmu, lalu tekan tombol bagian KIRI satu kali saja sampai bunyi "Klik!".`,

  `Kalau pakai Trackpad laptop bagaimana, Kak?
Ketuk lembut bagian kiri bawah trackpad menggunakan satu jari telunjuk sampai terdengar bunyi "Klik!".`,

  `Waktunya kuis cepat!
Coba anak-anak tunjuk di gambar layar: mana tombol untuk KLIK KIRI — Pilihan A atau Pilihan B? Klik untuk cek jawabannya!`,

  `Sekarang rahasia Jagoan Screen Time!
BOLEH main & belajar secukupnya dan bermain di luar. JANGAN menatap layar terlalu lama atau main sampai larut malam ya!`,

  `Tips menjaga mata hebat:
1. Kalau mata lelah, lihat pemandangan atau benda jauh seperti pohon hijau di luar jendela.
2. Gerakkan badan peregangan dan minum air putih!`,

  `Waktunya praktik Game Balon Bintang!
Langkah 1: Arahkan panah. Langkah 2: Klik kiri 1 kali. Langkah 3: DOR! Ayo klik balon warna-warni di layar untuk mengumpulkan bintang!`,

  `Selamat untuk semua anak hebat!
Kalian resmi meraih Lencana Jagoan Klik & Screen Time. Sampai jumpa di pertemuan berikutnya bersama Biko!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 2 — Misi Pecahkan Balon Bintang',
  createdAt: '2026-11-13T08:40:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03Kursor,
  Slide04KlikMouse,
  Slide05KlikTrackpad,
  Slide06TebakTombol,
  Slide07AturanWaktu,
  Slide08SayangiMata,
  Slide09MisiBalon,
  Slide10Lencana,
] satisfies Page[];
