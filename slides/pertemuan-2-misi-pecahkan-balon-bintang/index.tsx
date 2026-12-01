import { useEffect, useState, type CSSProperties } from 'react';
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
import imgBalloonPop from '../../Gambar/Balloon Pop Frenzy.jpg';
import imgRedCursor from '../../Gambar/Red cute cursor.jpg';
import imgHandMouseTop from '../../Gambar/Left-Handed School Supplies for Kids.jpg';
import imgGrabMouse from '../../Gambar/grabbing a mouse.jpg';
import imgMacTrackpad from '../../Gambar/How to Right-Click on Your Mac.jpg';
import imgKidCoding from '../../Gambar/“Another destination, another piece of peace_”.jpg';
import imgKidsOutdoors from '../../Gambar/25+ Birthday Party Games for Kids of All Ages.jpg';
import imgTiredEyes from '../../Gambar/Lenti a contatto e prodotti per la salute oculare____.jpg';
import imgDarkTablet from '../../Gambar/download (88).jpg';
import imgLookWindow from '../../Gambar/waiting for dad.jpg';
import imgTrophyKid from '../../Gambar/download (89).jpg';

// ============================================================================
// Scoped Keyframe Styles (only animations needed by interactive visuals)
// ============================================================================
const SLIDE_ID = 'pertemuan-2-misi-pecahkan-balon-bintang';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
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
// Minimal Interactive Vector Shapes (Only for interactive click targets/quiz)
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

const TopMouseVector = ({
  litSide,
  width = 155,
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
const Slide01Cover: Page = () => (
  <CoverSlide
    title={
      <>
        Misi Pecahkan
        <br />
        <Highlight color={CPJ.sunnyBright}>Balon Bintang!</Highlight>
      </>
    }
    subtitle="Tangkas Klik Mouse & Jaga Mata Sehat"
    previews={[
      {
        label: 'Balon',
        borderColor: CPJ.coral,
        visual: (
          <img
            src={imgBalloonPop}
            alt="Balon warna-warni pecah"
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 10 }}
          />
        ),
      },
      {
        label: 'Panah',
        borderColor: CPJ.sunny,
        visual: (
          <img
            src={imgRedCursor}
            alt="Panah kursor merah"
            style={{ width: '100%', height: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }}
          />
        ),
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
    ]}
    heroVisual={
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          minHeight: 0,
          display: 'grid',
          gridTemplateRows: 'minmax(0, 1fr) 152px',
          gap: 18,
        }}
      >
        {/* Main Real Balloon Pop Scene + Cursor Arrow */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            minHeight: 0,
            borderRadius: 28,
            overflow: 'hidden',
            border: `3px solid ${CPJ.skyLight}`,
            background: CPJ.white,
          }}
        >
          <img
            src={imgBalloonPop}
            alt="Game pecahkan balon warna-warni"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <img
            src={imgRedCursor}
            alt="Panah kursor menuju balon"
            style={{
              position: 'absolute',
              right: 44,
              bottom: 24,
              width: 88,
              height: 88,
              objectFit: 'contain',
              mixBlendMode: 'multiply',
              transform: 'rotate(-10deg)',
            }}
          />
        </div>

        {/* Bottom Real Devices Strip: Laptop + Mouse */}
        <div
          style={{
            width: '100%',
            height: '100%',
            minHeight: 0,
            display: 'grid',
            gridTemplateColumns: '1.35fr 0.65fr',
            gap: 18,
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              borderRadius: 22,
              background: '#F8FAFC',
              border: `2.5px solid ${CPJ.skyLight}`,
              padding: 10,
              overflow: 'hidden',
              ...centerCol,
            }}
          >
            <img src={imgLaptop} alt="Laptop belajar" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', display: 'block' }} />
          </div>
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              borderRadius: 22,
              background: '#F8FAFC',
              border: `2.5px solid ${CPJ.tealLight}`,
              padding: 12,
              overflow: 'hidden',
              ...centerCol,
            }}
          >
            <img src={imgMouse} alt="Mouse asli" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', display: 'block' }} />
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
            height: '88%',
            borderRadius: 28,
            background: '#EFF6FF',
            border: `3px solid ${CPJ.skyLight}`,
            padding: 24,
            ...centerCol,
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#1D4ED8' }}>
            1. Jago Klik Kiri
          </span>
          <div
            style={{
              width: '100%',
              flex: 1,
              minHeight: 0,
              borderRadius: 22,
              overflow: 'hidden',
              background: CPJ.white,
              border: `2.5px solid ${CPJ.skyLight}`,
            }}
          >
            <img
              src={imgBalloonPop}
              alt="Balon bintang untuk diklik"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.charcoal, textAlign: 'center' }}>
            Arahkan panah &amp; klik balon
          </span>
        </div>

        <div
          style={{
            height: '88%',
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3px solid ${CPJ.tealLight}`,
            padding: 24,
            ...centerCol,
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#047857' }}>
            2. Jaga Mata Sehat
          </span>
          <div
            style={{
              width: '100%',
              flex: 1,
              minHeight: 0,
              borderRadius: 22,
              overflow: 'hidden',
              background: CPJ.white,
              border: `2.5px solid ${CPJ.tealLight}`,
            }}
          >
            <img
              src={imgKidCoding}
              alt="Anak belajar nyaman di depan laptop"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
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
  { id: 'coral', label: 'Balon Merah', color: CPJ.coral, left: 460, top: 76 },
  { id: 'sky', label: 'Balon Biru', color: CPJ.sky, left: 740, top: 185 },
  { id: 'teal', label: 'Balon Hijau', color: CPJ.teal, left: 515, top: 372 },
];

const Slide03Kursor: Page = () => {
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
              d="M240 490 C300 320, 400 245, 515 200"
              stroke={CPJ.sky}
              strokeWidth={7}
              strokeDasharray="16 14"
              strokeLinecap="round"
            />
            <g transform="translate(64, 58)">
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

          {/* Real Hand Moving Mouse Photo Card at Bottom-Left */}
          <div
            style={{
              position: 'absolute',
              left: 44,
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
            <img
              src={imgHandMouseTop}
              alt="Tangan menggerakkan mouse"
              style={{ width: 175, height: 150, objectFit: 'contain' }}
            />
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

          {/* Smooth Gliding Real Cursor Arrow Image */}
          <img
            src={imgRedCursor}
            alt="Panah kursor"
            style={{
              position: 'absolute',
              left: currentTarget.left - 44,
              top: currentTarget.top + 48,
              width: 82,
              height: 82,
              objectFit: 'contain',
              mixBlendMode: 'multiply',
              pointerEvents: 'none',
              transition: 'left 300ms cubic-bezier(0.22, 1, 0.36, 1), top 300ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />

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
// SLIDE 04 — Jurus 2: Klik Kiri dengan Mouse (Foto Asli Tangan + Simulasi Klik)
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
            minHeight: 0,
            display: 'grid',
            gridTemplateColumns: '0.98fr 1.02fr',
            gridTemplateRows: 'minmax(0, 1fr)',
            gap: 28,
            alignItems: 'stretch',
          }}
        >
          {/* Left: Real Hand Pressing Left Mouse Button + Counter */}
          <div
            style={{
              height: '100%',
              minHeight: 0,
              display: 'grid',
              gridTemplateRows: 'minmax(0, 1fr) auto',
              gap: 16,
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                minHeight: 0,
                borderRadius: 26,
                background: '#F8FAFC',
                border: `3px solid ${CPJ.tealLight}`,
                padding: 16,
                display: 'grid',
                gridTemplateRows: 'minmax(0, 1fr) auto',
                justifyItems: 'center',
                gap: 10,
                overflow: 'hidden',
              }}
            >
              <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 18, overflow: 'hidden' }}>
                <img
                  src={imgGrabMouse}
                  alt="Tangan menekan tombol kiri mouse asli"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: CPJ.charcoal }}>
                Jari Telunjuk di Kiri
              </span>
            </div>

            <div
              style={{
                width: '100%',
                borderRadius: 22,
                background: '#FEF9C3',
                border: `3px solid ${CPJ.sunny}`,
                padding: '12px 20px',
                ...centerCol,
                gap: 2,
              }}
            >
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 36, fontWeight: 700, color: CPJ.coral, lineHeight: 1.05 }}>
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
              height: '100%',
              minHeight: 0,
              borderRadius: 28,
              background: '#FFFDF7',
              border: `3px dashed ${CPJ.sunny}`,
              padding: 16,
              ...centerCol,
              gap: 14,
              position: 'relative',
              overflow: 'hidden',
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
              <svg width={300} height={350} viewBox="0 0 360 420" fill="none">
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
            display: 'grid',
            gridTemplateColumns: '0.92fr 1.08fr',
            gap: 24,
            alignItems: 'center',
          }}
        >
          {/* Left: Two Real Trackpad Photos Stacked Cleanly */}
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div
              style={{
                flex: 1,
                minHeight: 0,
                borderRadius: 24,
                overflow: 'hidden',
                border: `3px solid ${CPJ.lavenderLight}`,
                background: CPJ.white,
              }}
            >
              <img
                src={imgTrackpad}
                alt="Trackpad laptop asli"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div
              style={{
                flex: 1,
                minHeight: 0,
                borderRadius: 24,
                overflow: 'hidden',
                border: `3px solid ${CPJ.tealLight}`,
                background: CPJ.white,
              }}
            >
              <img
                src={imgMacTrackpad}
                alt="Jari mengetuk trackpad laptop"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
          </div>

          {/* Right: Interactive Trackpad Surface */}
          <div
            style={{
              height: '100%',
              borderRadius: 24,
              background: '#F8FAFC',
              border: `3px solid ${CPJ.lavenderLight}`,
              padding: 22,
              ...centerCol,
              gap: 20,
            }}
          >
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setTapCount((n) => n + 1)}
              aria-label="Klik area kiri bawah trackpad"
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: 430,
                height: 320,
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
                  height: 88,
                  background: '#CBD5E1',
                  borderRadius: 2,
                }}
              />

              <div
                style={{
                  position: 'absolute',
                  left: 28,
                  bottom: 24,
                  width: 162,
                  height: 128,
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

          {/* Bottom Feedback Banner + Real Hand on Mouse Hint */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 18,
              padding: '14px 26px',
              borderRadius: 22,
              background: choice === 'left' ? '#ECFDF5' : choice === 'right' ? '#FEF2F2' : '#FEF9C3',
              border: `3px solid ${choice === 'left' ? CPJ.teal : choice === 'right' ? CPJ.coral : CPJ.sunny}`,
            }}
          >
            <img
              src={imgMouse}
              alt="Mouse wireless asli"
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
// SLIDE 07 — Jagoan Screen Time Sehat #1: Atur Waktu Main (100% Foto Asli)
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
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gridTemplateRows: 'minmax(0, 1fr)',
          gap: 28,
        }}
      >
        {/* Left: BOLEH */}
        <div
          style={{
            height: '100%',
            minHeight: 0,
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3px solid ${CPJ.tealLight}`,
            padding: 18,
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr) minmax(0, 1fr)',
            gap: 14,
            overflow: 'hidden',
          }}
        >
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#047857', textAlign: 'center', lineHeight: 1.15 }}>
            <InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> Dilakukan
          </div>

          <div
            style={{
              width: '100%',
              height: '100%',
              minHeight: 0,
              background: CPJ.white,
              borderRadius: 20,
              border: `2.5px solid ${CPJ.tealLight}`,
              padding: 10,
              display: 'grid',
              gridTemplateRows: 'minmax(0, 1fr) auto',
              justifyItems: 'center',
              gap: 8,
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 14, overflow: 'hidden' }}>
              <img
                src={imgKidCoding}
                alt="Belajar komputer secukupnya dengan duduk rapi"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, lineHeight: 1.15 }}>Main Secukupnya</span>
          </div>

          <div
            style={{
              width: '100%',
              height: '100%',
              minHeight: 0,
              background: CPJ.white,
              borderRadius: 20,
              border: `2.5px solid ${CPJ.tealLight}`,
              padding: 10,
              display: 'grid',
              gridTemplateRows: 'minmax(0, 1fr) auto',
              justifyItems: 'center',
              gap: 8,
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 14, overflow: 'hidden' }}>
              <img
                src={imgKidsOutdoors}
                alt="Anak bermain gembira di taman luar"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, lineHeight: 1.15 }}>Main di Luar</span>
          </div>
        </div>

        {/* Right: JANGAN */}
        <div
          style={{
            height: '100%',
            minHeight: 0,
            borderRadius: 28,
            background: '#FEF2F2',
            border: `3px solid ${CPJ.coralLight}`,
            padding: 18,
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr) minmax(0, 1fr)',
            gap: 14,
            overflow: 'hidden',
          }}
        >
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#B91C1C', textAlign: 'center', lineHeight: 1.15 }}>
            <InlineHighlight color="#FECACA">JANGAN</InlineHighlight> Dilakukan
          </div>

          <div
            style={{
              width: '100%',
              height: '100%',
              minHeight: 0,
              background: CPJ.white,
              borderRadius: 20,
              border: `2.5px solid ${CPJ.coralLight}`,
              padding: 10,
              display: 'grid',
              gridTemplateRows: 'minmax(0, 1fr) auto',
              justifyItems: 'center',
              gap: 8,
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 14, overflow: 'hidden' }}>
              <img
                src={imgTiredEyes}
                alt="Anak matanya lelah karena terlalu lama menatap layar"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 25%', display: 'block' }}
              />
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, lineHeight: 1.15 }}>Terlalu Lama</span>
          </div>

          <div
            style={{
              width: '100%',
              height: '100%',
              minHeight: 0,
              background: CPJ.white,
              borderRadius: 20,
              border: `2.5px solid ${CPJ.coralLight}`,
              padding: 10,
              display: 'grid',
              gridTemplateRows: 'minmax(0, 1fr) auto',
              justifyItems: 'center',
              gap: 8,
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 14, overflow: 'hidden' }}>
              <img
                src={imgDarkTablet}
                alt="Bermain layar di ruangan gelap larut malam"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center bottom', display: 'block' }}
              />
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, lineHeight: 1.15 }}>Larut Malam</span>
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
// SLIDE 08 — Jagoan Screen Time Sehat #2: Sayangi Mata Hebatmu! (100% Foto Asli)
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
            height: '88%',
            borderRadius: 28,
            background: '#EFF6FF',
            border: `3px solid ${CPJ.skyLight}`,
            padding: 24,
            ...centerCol,
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#1D4ED8' }}>
            1. Lihat Benda Jauh
          </span>
          <div
            style={{
              width: '100%',
              flex: 1,
              minHeight: 0,
              borderRadius: 22,
              overflow: 'hidden',
              background: CPJ.white,
              border: `2.5px solid ${CPJ.skyLight}`,
            }}
          >
            <img
              src={imgLookWindow}
              alt="Anak melihat pemandangan jauh di luar jendela"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 75%', display: 'block' }}
            />
          </div>
          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.charcoal, textAlign: 'center' }}>
            Lihat ke luar jendela sejenak
          </span>
        </div>

        <div
          style={{
            height: '88%',
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3px solid ${CPJ.tealLight}`,
            padding: 24,
            ...centerCol,
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#047857' }}>
            2. Gerak di Luar
          </span>
          <div
            style={{
              width: '100%',
              flex: 1,
              minHeight: 0,
              borderRadius: 22,
              overflow: 'hidden',
              background: CPJ.white,
              border: `2.5px solid ${CPJ.tealLight}`,
            }}
          >
            <img
              src={imgKidsOutdoors}
              alt="Anak-anak merentangkan tangan bermain di luar"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.charcoal, textAlign: 'center' }}>
            Regangkan badan di taman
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
        Lihat <InlineHighlight color={CPJ.tealLight}>ke luar jendela</InlineHighlight> jauh
      </>,
      <>
        Ayo <InlineHighlight>gerakkan badan</InlineHighlight> segar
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
            gap: 18,
          }}
        >
          {/* Top Row: Score + Target Preview + Reset */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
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
              <img
                src={imgBalloonPop}
                alt="Contoh balon pecah"
                style={{
                  width: 96,
                  height: 54,
                  objectFit: 'cover',
                  borderRadius: 14,
                  border: `2.5px solid ${CPJ.skyLight}`,
                }}
              />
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
// SLIDE 10 — Penutup (Foto Asli Juara Pegang Piala + Lencana)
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
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 20,
        }}
      >
        <div
          style={{
            width: '100%',
            flex: 1,
            minHeight: 0,
            borderRadius: 28,
            overflow: 'hidden',
            background: '#F8FAFC',
            border: `3px solid ${CPJ.sunny}`,
            padding: 12,
            ...centerCol,
          }}
        >
          <img
            src={imgTrophyKid}
            alt="Anak juara gembira memegang piala emas"
            style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 20, display: 'block' }}
          />
        </div>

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
Geser mouse atau trackpad pelan ke kiri, kanan, atas, atau bawah sampai panah menunjuk tepat ke balon bintang.`,

  `Jurus Kedua: Ayo tekan Klik Kiri pakai Mouse!
Gunakan jari telunjuk kananmu, lalu tekan tombol bagian KIRI satu kali saja sampai bunyi "Klik!".`,

  `Kalau pakai Trackpad laptop bagaimana, Kak?
Ketuk lembut bagian kiri bawah trackpad menggunakan satu jari telunjuk sampai terdengar bunyi "Klik!".`,

  `Waktunya kuis cepat!
Coba anak-anak tunjuk di gambar layar: mana tombol untuk KLIK KIRI — Pilihan A atau Pilihan B? Klik untuk cek jawabannya!`,

  `Sekarang rahasia Jagoan Screen Time!
BOLEH main & belajar secukupnya dan bermain di luar. JANGAN menatap layar terlalu lama atau main sampai larut malam ya!`,

  `Tips menjaga mata hebat:
1. Kalau mata lelah, lihat pemandangan atau benda jauh di luar jendela sejenak.
2. Regangkan badan dan bermain aktif di luar!`,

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
