import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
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
import imgQuickMouse from '../../Gambar/Quick Online Mouse Test to Spot Broken or Stuck___.jpg';
import imgTrackpad from '../../Gambar/trackpad laptop.jpg';
import imgBalloonPop from '../../Gambar/Balloon Pop Frenzy.jpg';
import imgRedCursor from '../../Gambar/Red cute cursor.jpg';
import imgHandMouseTop from '../../Gambar/Left-Handed School Supplies for Kids.jpg';
import imgGrabMouse from '../../Gambar/grabbing a mouse.jpg';
import imgMacTrackpad from '../../Gambar/How to Right-Click on Your Mac.jpg';
import imgKidCoding from '../../Gambar/“Another destination, another piece of peace_”.jpg';
import imgKidsOutdoors from '../../Gambar/25+ Birthday Party Games for Kids of All Ages.jpg';
import imgTiredEyes from '../../Gambar/Lenti a contatto e prodotti per la salute oculare____.jpg';
import imgDarkTablet from '../../Gambar/1.jpg';
import imgLookWindow from '../../Gambar/waiting for dad.jpg';
import imgTrophyKid from '../../Gambar/download (89).jpg';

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

// ============================================================================
// Clean Plain Balloon (Tanpa Bintang, untuk simulasi interaktif)
// ============================================================================
const BalloonSvg = ({
  color = CPJ.coral,
  width = 114,
  style,
}: {
  color?: string;
  width?: number;
  style?: CSSProperties;
}) => (
  <svg width={width} viewBox="0 0 110 156" fill="none" style={{ display: 'block', ...style }}>
    <path d="M55 112 Q46 130 57 142 Q63 149 54 154" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
    <path d="M47 110 L63 110 L55 101 Z" fill={color} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
    <ellipse cx="55" cy="54" rx="44" ry="50" fill={color} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <path d="M27 38 C28 24, 38 16, 48 15" stroke={CPJ.white} strokeWidth={5} strokeLinecap="round" opacity={0.65} />
    <circle cx="31" cy="50" r="3.5" fill={CPJ.white} opacity={0.55} />
  </svg>
);

const CheckCircleSvg = ({ size = 30, color = CPJ.teal }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ flexShrink: 0 }}>
    <circle cx="16" cy="16" r="14" fill={color} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M10 16.5 L14.2 20.5 L22.5 11.5" stroke={CPJ.white} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ============================================================================
// SLIDE 01 — Sampul Pertemuan 2 (Misi Pecahkan Balon!)
// ============================================================================
const Slide01Cover: Page = () => (
  <CoverSlide
    title={
      <>
        Misi Pecahkan
        <br />
        <Highlight color={CPJ.sunnyBright}>Balon!</Highlight>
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
        label: 'Klik Kiri',
        borderColor: CPJ.sky,
        visual: (
          <img
            src={imgQuickMouse}
            alt="Jari menekan tombol kiri mouse"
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
          minHeight: 0,
          display: 'grid',
          gridTemplateRows: 'minmax(0, 1fr) 172px',
          gap: 18,
        }}
      >
        {/* Main Real Scene: Balon Pecah + Kursor Nyata */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            minHeight: 0,
            borderRadius: 28,
            overflow: 'hidden',
            border: `3px solid ${CPJ.skyLight}`,
            background: '#5CB8FF',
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
              right: 40,
              bottom: 22,
              width: 92,
              height: 92,
              objectFit: 'contain',
              mixBlendMode: 'multiply',
              transform: 'rotate(-10deg)',
            }}
          />
        </div>

        {/* Bottom Strip: Foto Asli Anak Memakai Mouse & Tangan Klik Kiri */}
        <div
          style={{
            width: '100%',
            height: '100%',
            minHeight: 0,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 16,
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
              overflow: 'hidden',
            }}
          >
            <img
              src={imgQuickMouse}
              alt="Jari menekan tombol kiri mouse"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              borderRadius: 22,
              background: '#F8FAFC',
              border: `2.5px solid ${CPJ.tealLight}`,
              padding: 8,
              overflow: 'hidden',
              ...centerCol,
            }}
          >
            <img src={imgLaptop} alt="Laptop belajar" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', display: 'block' }} />
          </div>
        </div>
      </div>
    }
    mascot="wave"
  />
);

// ============================================================================
// SLIDE 02 — Jurus 1: Gerakkan Panah Ajaib (Interaktif: Bisa Digeser & Diklik)
// ============================================================================
const BALLOON_TARGETS = [
  { id: 'coral', label: 'Balon Merah', color: CPJ.coral, left: 465, top: 82 },
  { id: 'sky', label: 'Balon Biru', color: CPJ.sky, left: 750, top: 185 },
  { id: 'teal', label: 'Balon Hijau', color: CPJ.teal, left: 525, top: 378 },
];

const Slide02Kursor: Page = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [targetIdx, setTargetIdx] = useState(0);
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number } | null>(null);
  const currentTarget = BALLOON_TARGETS[targetIdx];

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    // Stage internal design dimensions match WhiteBox inner area (~1038 x 748)
    const x = ((e.clientX - rect.left) / rect.width) * 1038;
    const y = ((e.clientY - rect.top) / rect.height) * 748;
    setPointerPos({
      x: Math.max(40, Math.min(960, x)),
      y: Math.max(40, Math.min(670, y)),
    });
  };

  const cursorLeft = pointerPos ? pointerPos.x - 16 : currentTarget.left - 34;
  const cursorTop = pointerPos ? pointerPos.y - 12 : currentTarget.top + 48;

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
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setPointerPos(null)}
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            borderRadius: 26,
            background: 'linear-gradient(180deg, #E0F2FE 0%, #F0FDF4 100%)',
            border: `2.5px solid ${CPJ.skyLight}`,
            overflow: 'hidden',
            touchAction: 'none',
          }}
        >
          {/* Dotted Motion Guide */}
          <svg width="100%" height="100%" viewBox="0 0 1000 720" fill="none" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <path
              d="M250 480 C320 305, 410 235, 515 190"
              stroke={CPJ.sky}
              strokeWidth={6}
              strokeDasharray="16 14"
              strokeLinecap="round"
            />
          </svg>

          {/* Real Mouse Photo Card at Bottom-Left */}
          <div
            style={{
              position: 'absolute',
              left: 38,
              bottom: 96,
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

          {/* Clickable Plain Balloons (Tanpa Bintang) */}
          {BALLOON_TARGETS.map((item, idx) => {
            const active = idx === targetIdx;
            return (
              <button
                key={item.id}
                type="button"
                className="cpj-card-btn"
                onClick={() => {
                  setTargetIdx(idx);
                  setPointerPos(null);
                }}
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
                <BalloonSvg color={item.color} width={128} />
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
                    Pas!
                  </div>
                )}
              </button>
            );
          })}

          {/* Smooth Gliding Real Cursor Arrow Image (Follows Pointer Drag/Move & Clicks) */}
          <img
            src={imgRedCursor}
            alt="Panah kursor"
            style={{
              position: 'absolute',
              left: cursorLeft,
              top: cursorTop,
              width: 82,
              height: 82,
              objectFit: 'contain',
              mixBlendMode: 'multiply',
              pointerEvents: 'none',
              transition: pointerPos
                ? 'left 60ms linear, top 60ms linear'
                : 'left 300ms cubic-bezier(0.22, 1, 0.36, 1), top 300ms cubic-bezier(0.22, 1, 0.36, 1)',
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
            Geser di area ini atau klik balonnya!
          </div>
        </div>
      }
      descTitle="Cara Gerakkan:"
      bullets={[
        <>
          Geser <InlineHighlight color={CPJ.skyLight}>mouse</InlineHighlight> pelan
        </>,
        <>
          Arahkan ke <InlineHighlight>balon</InlineHighlight>
        </>,
        <>Kiri, kanan, atas, bawah</>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 03 — Jurus 2: Klik Kiri dengan Mouse (100% Foto Asli + Klik Interaktif)
// ============================================================================
const Slide03KlikMouse: Page = () => {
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
          {/* Left: Real Top-Down Hand on Mouse + Counter */}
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
                  alt="Tangan memegang mouse dari atas"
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

          {/* Right: Interactive Clickable Real Mouse Left-Click Photo */}
          <div
            style={{
              height: '100%',
              minHeight: 0,
              borderRadius: 28,
              background: '#FFFDF7',
              border: `3px dashed ${CPJ.sunny}`,
              padding: 18,
              display: 'grid',
              gridTemplateRows: 'minmax(0, 1fr) auto',
              gap: 14,
              overflow: 'hidden',
            }}
          >
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setClicks((c) => c + 1)}
              aria-label="Klik foto tombol kiri mouse"
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                minHeight: 0,
                borderRadius: 22,
                overflow: 'hidden',
                border: `3px solid ${CPJ.sunny}`,
                padding: 0,
                background: CPJ.white,
              }}
            >
              <img
                src={imgQuickMouse}
                alt="Jari menekan tombol kiri mouse"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div
                aria-hidden
                style={{
                  position: 'absolute',
                  left: '43%',
                  top: '36%',
                  width: 68,
                  height: 68,
                  borderRadius: '50%',
                  border: `4px dashed ${CPJ.sunnyBright}`,
                  background: 'rgba(253, 224, 71, 0.25)',
                  animation: 'cpj2-pulse-ring 1.6s ease-in-out infinite',
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  right: 16,
                  top: 16,
                  padding: '6px 16px',
                  borderRadius: 99,
                  background: CPJ.sunnyBright,
                  border: `2.5px solid ${CPJ.charcoal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 20,
                  fontWeight: 700,
                  color: CPJ.charcoal,
                }}
              >
                KLIK!
              </span>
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
                textAlign: 'center',
              }}
            >
              Klik gambar mouse di atas!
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
// SLIDE 04 — Jurus 3: Klik di Trackpad Laptop (100% Foto Asli + Area Interaktif)
// ============================================================================
const Slide04KlikTrackpad: Page = () => {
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
            minHeight: 0,
            display: 'grid',
            gridTemplateColumns: '0.92fr 1.08fr',
            gridTemplateRows: 'minmax(0, 1fr)',
            gap: 24,
            alignItems: 'stretch',
          }}
        >
          {/* Left: Real Hand Touching Trackpad Photo */}
          <div
            style={{
              height: '100%',
              minHeight: 0,
              borderRadius: 26,
              overflow: 'hidden',
              border: `3px solid ${CPJ.lavenderLight}`,
              background: '#F8FAFC',
              padding: 16,
              display: 'grid',
              gridTemplateRows: 'minmax(0, 1fr) auto',
              gap: 12,
              justifyItems: 'center',
            }}
          >
            <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 18, overflow: 'hidden' }}>
              <img
                src={imgMacTrackpad}
                alt="Jari mengetuk trackpad laptop"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
              Ketuk Lembut 1 Jari
            </span>
          </div>

          {/* Right: Interactive Real Trackpad Photo Target */}
          <div
            style={{
              height: '100%',
              minHeight: 0,
              borderRadius: 26,
              background: '#F8FAFC',
              border: `3px solid ${CPJ.lavenderLight}`,
              padding: 18,
              display: 'grid',
              gridTemplateRows: 'minmax(0, 1fr) auto',
              gap: 14,
              overflow: 'hidden',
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
                height: '100%',
                minHeight: 0,
                borderRadius: 22,
                background: CPJ.white,
                border: `3.5px solid ${CPJ.charcoal}`,
                overflow: 'hidden',
                padding: 0,
              }}
            >
              <img
                src={imgTrackpad}
                alt="Trackpad laptop asli"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />

              {/* Bottom-Left Tap Zone Overlay */}
              <div
                style={{
                  position: 'absolute',
                  left: 24,
                  bottom: 24,
                  padding: '12px 18px',
                  borderRadius: 18,
                  background: 'rgba(236, 253, 245, 0.92)',
                  border: `3px solid ${CPJ.teal}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: CPJ.teal,
                    border: `2.5px solid ${CPJ.charcoal}`,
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
                  right: 20,
                  top: 20,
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
                textAlign: 'center',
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
// SLIDE 05 — Permainan Cepat: Pilih Tombol yang Benar! (Foto Mouse Asli)
// ============================================================================
const Slide05TebakTombol: Page = () => {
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
            minHeight: 0,
            display: 'grid',
            gridTemplateRows: 'minmax(0, 1fr) auto',
            gap: 20,
          }}
        >
          {/* Two Interactive Choice Cards Using Real Top-Down Mouse Photo */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, minHeight: 0 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('left')}
              style={{
                height: '100%',
                minHeight: 0,
                borderRadius: 28,
                background: choice === 'left' ? '#ECFDF5' : CPJ.white,
                border: `4px solid ${choice === 'left' ? CPJ.teal : CPJ.sunny}`,
                boxShadow: choice === 'left' ? `0 0 0 4px ${CPJ.teal}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '18px 20px',
                display: 'grid',
                gridTemplateRows: 'auto minmax(0, 1fr) auto',
                justifyItems: 'center',
                gap: 12,
                overflow: 'hidden',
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

              <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 18, overflow: 'hidden' }}>
                <img
                  src={imgGrabMouse}
                  alt="Sorotan jari telunjuk di tombol kiri mouse"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 35%', display: 'block' }}
                />
                {/* Highlight ring directly on left button (index finger) */}
                <div
                  aria-hidden
                  style={{
                    position: 'absolute',
                    left: '34%',
                    top: '24%',
                    width: 68,
                    height: 68,
                    borderRadius: '50%',
                    background: 'rgba(253, 224, 71, 0.42)',
                    border: `4px solid ${CPJ.sunnyBright}`,
                    boxShadow: `0 0 0 3px ${CPJ.charcoal}`,
                  }}
                />
              </div>

              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Tombol Kiri
              </span>
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('right')}
              style={{
                height: '100%',
                minHeight: 0,
                borderRadius: 28,
                background: choice === 'right' ? '#FEF2F2' : CPJ.white,
                border: `4px solid ${choice === 'right' ? CPJ.coral : CPJ.lavenderLight}`,
                boxShadow: choice === 'right' ? `0 0 0 4px ${CPJ.coral}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '18px 20px',
                display: 'grid',
                gridTemplateRows: 'auto minmax(0, 1fr) auto',
                justifyItems: 'center',
                gap: 12,
                overflow: 'hidden',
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

              <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 18, overflow: 'hidden' }}>
                <img
                  src={imgGrabMouse}
                  alt="Sorotan jari tengah di tombol kanan mouse"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 35%', display: 'block' }}
                />
                {/* Highlight ring directly on right button (middle finger) */}
                <div
                  aria-hidden
                  style={{
                    position: 'absolute',
                    left: '51%',
                    top: '21%',
                    width: 68,
                    height: 68,
                    borderRadius: '50%',
                    background: 'rgba(167, 139, 250, 0.45)',
                    border: `4px solid ${CPJ.lavender}`,
                    boxShadow: `0 0 0 3px ${CPJ.charcoal}`,
                  }}
                />
              </div>

              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Tombol Kanan
              </span>
            </button>
          </div>

          {/* Bottom Feedback Banner */}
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
              style={{ width: 56, height: 56, objectFit: 'contain', borderRadius: 12, background: CPJ.white, padding: 4 }}
            />
            {choice === 'left' && <CheckCircleSvg size={32} color={CPJ.teal} />}
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 29, fontWeight: 700, color: CPJ.charcoal }}>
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
// SLIDE 06 — Jagoan Screen Time Sehat #1: Atur Waktu Main (100% Foto Asli)
// ============================================================================
const Slide06AturanWaktu: Page = () => (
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
                alt="Anak melihat layar tablet di ruangan gelap malam hari"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 35%', display: 'block' }}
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
// SLIDE 07 — Jagoan Screen Time Sehat #2: Sayangi Mata Hebatmu! (100% Foto Asli)
// ============================================================================
const Slide07SayangiMata: Page = () => (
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
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gridTemplateRows: 'minmax(0, 1fr)',
          gap: 32,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            height: '88%',
            minHeight: 0,
            borderRadius: 28,
            background: '#EFF6FF',
            border: `3px solid ${CPJ.skyLight}`,
            padding: 24,
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr) auto',
            justifyItems: 'center',
            gap: 16,
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#1D4ED8' }}>
            1. Lihat Benda Jauh
          </span>
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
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
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 75%', display: 'block' }}
            />
          </div>
          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.charcoal, textAlign: 'center' }}>
            Lihat ke luar jendela sejenak
          </span>
        </div>

        <div
          style={{
            height: '88%',
            minHeight: 0,
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3px solid ${CPJ.tealLight}`,
            padding: 24,
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr) auto',
            justifyItems: 'center',
            gap: 16,
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: '#047857' }}>
            2. Gerak di Luar
          </span>
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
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
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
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
// SLIDE 08 — Misi Praktik: Game Pecahkan Balon! (Tanpa Bintang & Lebih Menarik)
// ============================================================================
const INITIAL_BALLOONS = [
  { id: 'b1', color: CPJ.coral, left: '6%', top: 76, delay: '0s', popped: false },
  { id: 'b2', color: CPJ.sky, left: '25%', top: 145, delay: '0.4s', popped: true },
  { id: 'b3', color: CPJ.teal, left: '44%', top: 68, delay: '0.8s', popped: false },
  { id: 'b4', color: CPJ.lavender, left: '63%', top: 140, delay: '0.2s', popped: false },
  { id: 'b5', color: CPJ.sunny, left: '81%', top: 84, delay: '0.6s', popped: false },
];

const Slide08MisiBalon: Page = () => {
  useP02Styles();
  const stageRef = useRef<HTMLDivElement>(null);
  const [balloons, setBalloons] = useState(INITIAL_BALLOONS);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(null);
  const score = balloons.filter((b) => b.popped).length;

  const popBalloon = (id: string) => {
    setBalloons((prev) => prev.map((b) => (b.id === id ? { ...b, popped: true } : b)));
  };

  const resetGame = () => {
    setBalloons(INITIAL_BALLOONS.map((b) => ({ ...b, popped: false })));
  };

  const handleStageMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const x = ((e.clientX - rect.left) / rect.width) * 1030;
    const y = ((e.clientY - rect.top) / rect.height) * 580;
    setCursorPos({ x, y });
  };

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Misi <Highlight color={CPJ.sunnyBright}>Pecahkan Balon!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            minHeight: 0,
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr)',
            gap: 18,
          }}
        >
          {/* Top Row: Score + Real Reference + Reset */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  padding: '10px 22px',
                  borderRadius: 16,
                  background: '#FEF9C3',
                  border: `2.5px solid ${CPJ.sunny}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 26,
                  fontWeight: 700,
                  color: CPJ.charcoal,
                }}
              >
                Balon Pecah: {score} / {balloons.length}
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

          {/* Interactive Sky Game Stage (Matches Balloon Pop Theme) */}
          <div
            ref={stageRef}
            onPointerMove={handleStageMove}
            onPointerLeave={() => setCursorPos(null)}
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              borderRadius: 26,
              background: 'linear-gradient(180deg, #60B5FF 0%, #BAE6FD 65%, #FEF9C3 100%)',
              border: `3px solid ${CPJ.sky}`,
              overflow: 'hidden',
              minHeight: 0,
            }}
          >
            {/* Fluffy Decorative Clouds */}
            <svg width="100%" height="100%" viewBox="0 0 1000 560" fill="none" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
              <path d="M80 120 H185 C200 120, 204 94, 182 90 C174 66, 136 66, 126 88 C102 84, 72 104, 80 120 Z" fill="#FFFFFF" opacity={0.7} />
              <path d="M760 110 H890 C908 110, 912 80, 886 76 C876 48, 830 48, 818 74 C790 70, 750 92, 760 110 Z" fill="#FFFFFF" opacity={0.7} />
              <path d="M400 490 Q500 440 640 490 T960 480 V560 H0 V480 Q210 445 400 490 Z" fill="#86EFAC" opacity={0.75} />
            </svg>

            {balloons.map((b) => (
              <div
                key={b.id}
                style={{
                  position: 'absolute',
                  left: b.left,
                  top: b.top,
                  animation: b.popped ? undefined : `cpj2-balloon-sway 3s ease-in-out ${b.delay} infinite`,
                }}
              >
                {b.popped ? (
                  <div style={{ width: 122, height: 155, ...centerCol, gap: 10 }}>
                    <div
                      style={{
                        padding: '10px 20px',
                        borderRadius: 18,
                        background: CPJ.sunnyBright,
                        border: `3px solid ${CPJ.charcoal}`,
                        boxShadow: '0 4px 0 rgba(30,30,44,0.2)',
                        fontFamily: 'var(--osd-font-display)',
                        fontSize: 30,
                        fontWeight: 700,
                        color: CPJ.coral,
                        transform: 'rotate(-6deg)',
                      }}
                    >
                      POP!
                    </div>
                    <span
                      style={{
                        fontFamily: 'var(--osd-font-display)',
                        fontSize: 28,
                        fontWeight: 700,
                        color: '#047857',
                        background: 'rgba(255,255,255,0.88)',
                        padding: '2px 14px',
                        borderRadius: 99,
                      }}
                    >
                      +1
                    </span>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="cpj-card-btn"
                    onClick={() => popBalloon(b.id)}
                    aria-label={`Pecahkan balon ${b.id}`}
                    style={{ background: 'transparent', border: 'none', padding: 0 }}
                  >
                    <BalloonSvg color={b.color} width={118} />
                  </button>
                )}
              </div>
            ))}

            {/* Aiming Cursor Overlay Inside Stage */}
            {cursorPos && (
              <img
                src={imgRedCursor}
                alt="Panah membidik balon"
                style={{
                  position: 'absolute',
                  left: cursorPos.x - 14,
                  top: cursorPos.y - 10,
                  width: 68,
                  height: 68,
                  objectFit: 'contain',
                  mixBlendMode: 'multiply',
                  pointerEvents: 'none',
                }}
              />
            )}

            <div
              style={{
                position: 'absolute',
                left: 24,
                bottom: 20,
                padding: '10px 22px',
                borderRadius: 16,
                background: score === balloons.length ? '#ECFDF5' : CPJ.white,
                border: `2.5px solid ${score === balloons.length ? CPJ.teal : CPJ.sunny}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
                color: CPJ.charcoal,
              }}
            >
              {score === balloons.length ? 'Menang semua! Klik Ulang untuk main lagi!' : 'Arahkan panah & klik semua balon!'}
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
          3. <InlineHighlight color={CPJ.tealLight}>POP!</InlineHighlight> Balon pecah
        </>,
      ]}
      mascot="jump"
      mascotAlt="Biko melompat gembira"
    />
  );
};

// ============================================================================
// SLIDE 09 — Penutup (Foto Asli Juara Pegang Piala + Juara Klik)
// ============================================================================
const Slide09Lencana: Page = () => (
  <StandardSlide
    theme="celebrate"
    title={
      <>
        Hebat! Kamu <Highlight color={CPJ.sunnyBright}>Jagoan Klik!</Highlight>
      </>
    }
    visual={
      <img
        src={imgTrophyKid}
        alt="Anak juara gembira memegang piala emas"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          borderRadius: 24,
          display: 'block',
        }}
      />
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
  `Halo Code Explorer cilik! Hari ini Biko punya misi seru: Misi Pecahkan Balon!
Kita akan belajar menggerakkan panah ajaib, menekan klik kiri, dan menjaga kesehatan mata saat pakai laptop.`,

  `Jurus Pertama: Gerakkan Panah Ajaib!
Geser mouse atau trackpad pelan ke kiri, kanan, atas, atau bawah sampai panah menunjuk tepat ke balon. Coba geser di layar atau klik balonnya!`,

  `Jurus Kedua: Ayo tekan Klik Kiri pakai Mouse!
Gunakan jari telunjuk kananmu, lalu tekan tombol bagian KIRI satu kali saja sampai bunyi "Klik!".`,

  `Kalau pakai Trackpad laptop bagaimana, Kak?
Ketuk lembut bagian kiri bawah trackpad menggunakan satu jari telunjuk sampai terdengar bunyi "Klik!".`,

  `Waktunya kuis cepat!
Coba anak-anak tunjuk di gambar layar: mana tombol untuk KLIK KIRI — Pilihan A atau Pilihan B? Klik untuk cek jawabannya!`,

  `Sekarang rahasia Jagoan Screen Time!
BOLEH main & belajar secukupnya dan bermain di luar. JANGAN menatap layar terlalu lama atau main sampai larut malam di tempat gelap ya!`,

  `Tips menjaga mata hebat:
1. Kalau mata lelah, lihat pemandangan atau benda jauh di luar jendela sejenak.
2. Regangkan badan dan bermain aktif di luar!`,

  `Waktunya praktik Game Pecahkan Balon!
Langkah 1: Arahkan panah. Langkah 2: Klik kiri 1 kali. Langkah 3: POP! Ayo klik semua balon warna-warni di layar!`,

  `Selamat untuk semua anak hebat!
Kalian resmi menjadi Jagoan Klik & Screen Time. Sampai jumpa di pertemuan berikutnya bersama Biko!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 2 — Misi Pecahkan Balon',
  createdAt: '2026-11-13T08:40:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Kursor,
  Slide03KlikMouse,
  Slide04KlikTrackpad,
  Slide05TebakTombol,
  Slide06AturanWaktu,
  Slide07SayangiMata,
  Slide08MisiBalon,
  Slide09Lencana,
] satisfies Page[];
