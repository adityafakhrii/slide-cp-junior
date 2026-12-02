import { Fragment, useEffect, useRef, useState, type CSSProperties, type DragEvent, type PointerEvent } from 'react';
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
import imgSiapkanSikat from "../../Gambar/Dentist goes viral after sharing 3 occasions when you shouldn't brush your teeth — USA TODAY.jpg";
import imgGosokGigi from '../../assets/pertemuan-3/gosok-gigi.jpg';
import imgKumurAir from '../../Gambar/Мальчик сбоку моет лицо _ Бесплатное фото.jpg';
import imgAmbilRoti from '../../Gambar/Download Slice of White Bread isolated on transparent background for free.jpg';
import imgOlesSelai from '../../assets/pertemuan-3/oles-selai.jpg';
import imgTutupRoti from '../../Gambar/23 Things Every Kid Had in Their Lunchbox in the 1970s (Some Are Gone Forever!).jpg';
import imgPuzzleKids from '../../Gambar/Princess and Unicorn Puzzle - 72 Pieces Jigsaw Puzzle for Kids.jpg';
import imgPuzzleTop from '../../Gambar/Customized Family Puzzle_ A Fun Activity for Parents (and a Chance to Test Your Patience) 🧩.jpg';
import imgQuickMouse from '../../Gambar/Quick Online Mouse Test to Spot Broken or Stuck___.jpg';
import imgRedCursor from '../../Gambar/Red cute cursor.jpg';
import imgTrophyKid from '../../Gambar/download (89).jpg';

// ============================================================================
// Scoped Keyframe Styles (only animations needed by interactive visuals)
// ============================================================================
const SLIDE_ID = 'pertemuan-3-pecahkan-misi-besar-jadi-kecil';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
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
// Minimal UI Badges (Numbers, Arrows, Checkmark)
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
  size = 54,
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

// ============================================================================
// SLIDE 01 — Sampul Pertemuan 3 (Gaya Pertemuan 1 + 100% Foto Asli)
// ============================================================================
const Slide01Cover: Page = () => (
  <CoverSlide
    title={
      <>
        Pecahkan <Highlight color={CPJ.sunnyBright}>Misi Besar</Highlight>
        <br />
        Jadi Kecil!
      </>
    }
    subtitle="Susun Urutan Sikat Gigi & Buat Roti di Layar"
    previews={[
      {
        label: 'Puzzle',
        borderColor: CPJ.coral,
        visual: (
          <img
            src={imgPuzzleTop}
            alt="Anak-anak menyusun puzzle warna-warni"
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 10 }}
          />
        ),
      },
      {
        label: 'Sikat Gigi',
        borderColor: CPJ.sky,
        visual: (
          <img
            src={imgSiapkanSikat}
            alt="Menyiapkan sikat gigi dan pasta"
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 10 }}
          />
        ),
      },
      {
        label: 'Buat Roti',
        borderColor: CPJ.teal,
        visual: (
          <img
            src={imgOlesSelai}
            alt="Roti tawar dioles selai cokelat"
            style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 10 }}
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
          borderRadius: 28,
          overflow: 'hidden',
          border: `3px solid ${CPJ.tealLight}`,
          background: CPJ.white,
        }}
      >
        <img
          src={imgPuzzleKids}
          alt="Anak-anak menyusun keping puzzle bersama di meja"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 25%',
            display: 'block',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 20,
            right: 20,
            bottom: 20,
            padding: '12px 20px',
            borderRadius: 18,
            background: 'rgba(255, 255, 255, 0.94)',
            border: `2.5px solid ${CPJ.charcoal}`,
            boxShadow: CPJ.softShadow,
            ...rowCenter,
            gap: 12,
          }}
        >
          <StepNumberBadge num={1} color={CPJ.sky} size={40} />
          <ArrowBadgeSvg size={26} />
          <StepNumberBadge num={2} color={CPJ.sunny} size={40} />
          <ArrowBadgeSvg size={26} />
          <StepNumberBadge num={3} color={CPJ.teal} size={40} />
        </div>
      </div>
    }
    mascot="wave"
  />
);

// ============================================================================
// SLIDE 02 — Rahasia Coder: Pecah Misi Besar Jadi Langkah Kecil! (Interaktif)
// ============================================================================
const SPLIT_STEPS = [
  { n: 1, color: CPJ.sky, text: 'Siapkan', img: imgSiapkanSikat, alt: 'Siapkan sikat dan pasta gigi' },
  { n: 2, color: CPJ.sunny, text: 'Gosok', img: imgGosokGigi, alt: 'Gosok gigi berbusa' },
  { n: 3, color: CPJ.teal, text: 'Bilas', img: imgKumurAir, alt: 'Bilas bersih dengan air' },
] as const;

const Slide02PecahMisi: Page = () => {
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
            minHeight: 0,
            borderRadius: 26,
            background: 'linear-gradient(180deg, #FEF9C3 0%, #ECFDF5 100%)',
            border: `2.5px solid ${CPJ.sunnyLight}`,
            padding: 24,
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr) auto',
            justifyItems: 'center',
            gap: 18,
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
            {split ? 'Dipecah Jadi 3 Langkah Kecil:' : '1 Misi Besar Masih Utuh:'}
          </span>

          {!split ? (
            <div
              style={{
                width: '100%',
                maxWidth: 680,
                height: '100%',
                minHeight: 0,
                borderRadius: 26,
                background: CPJ.white,
                border: `4px solid ${CPJ.coral}`,
                boxShadow: CPJ.softShadow,
                padding: 16,
                display: 'grid',
                gridTemplateRows: 'minmax(0, 1fr) auto',
                justifyItems: 'center',
                gap: 12,
                overflow: 'hidden',
              }}
            >
              <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 18, overflow: 'hidden' }}>
                <img
                  src={imgPuzzleTop}
                  alt="Puzzle besar dengan banyak kepingan"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.coral }}>
                Banyak Sekali! Mulai dari Mana?
              </span>
            </div>
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                minHeight: 0,
                display: 'grid',
                gridTemplateColumns: '1fr auto 1fr auto 1fr',
                gap: 14,
                alignItems: 'center',
              }}
            >
              {SPLIT_STEPS.map((item, idx) => (
                <Fragment key={item.n}>
                  <div
                    style={{
                      height: '92%',
                      minHeight: 0,
                      borderRadius: 24,
                      background: CPJ.white,
                      border: `3.5px solid ${item.color}`,
                      boxShadow: CPJ.softShadow,
                      padding: 14,
                      display: 'grid',
                      gridTemplateRows: 'auto minmax(0, 1fr) auto',
                      justifyItems: 'center',
                      gap: 12,
                      overflow: 'hidden',
                    }}
                  >
                    <StepNumberBadge num={item.n} color={item.color} size={50} />
                    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 16, overflow: 'hidden' }}>
                      <img
                        src={item.img}
                        alt={item.alt}
                        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 25%', display: 'block' }}
                      />
                    </div>
                    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 27, fontWeight: 700, color: CPJ.charcoal }}>
                      {item.text}
                    </span>
                  </div>
                  {idx < 2 && <ArrowBadgeSvg size={38} />}
                </Fragment>
              ))}
            </div>
          )}

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setSplit((s) => !s)}
            style={{
              padding: '12px 32px',
              borderRadius: 18,
              background: split ? CPJ.sunnyBright : CPJ.teal,
              color: split ? CPJ.charcoal : CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: CPJ.softShadow,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 25,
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
// SLIDE 03 — Jurus Baru: Drag & Drop Interaktif (Tekan & Geser Roti Sampai Pas!)
// ============================================================================
const DRAG_STEPS = [
  { num: 1 as const, color: CPJ.sky, soft: '#EFF6FF', title: 'Klik & Tahan' },
  { num: 2 as const, color: CPJ.sunny, soft: '#FEF9C3', title: 'Geser Pelan' },
  { num: 3 as const, color: CPJ.teal, soft: '#ECFDF5', title: 'Lepas: Pas!' },
];

const START_POS = { x: 24, y: 48 };
const TARGET_POS = { x: 76, y: 48 };

const Slide03DragDrop: Page = () => {
  useP03Styles();
  const stageRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(START_POS);
  const [dragging, setDragging] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [missed, setMissed] = useState(false);

  const activePhase: 1 | 2 | 3 = placed ? 3 : dragging ? 2 : 1;
  const nearTarget = dragging && Math.abs(pos.x - TARGET_POS.x) < 16 && Math.abs(pos.y - TARGET_POS.y) < 22;

  const updatePosFromEvent = (e: PointerEvent<HTMLElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return null;
    const x = Math.max(12, Math.min(88, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(20, Math.min(76, ((e.clientY - rect.top) / rect.height) * 100));
    return { x, y };
  };

  const handlePointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (placed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setMissed(false);
    const next = updatePosFromEvent(e);
    if (next) setPos(next);
  };

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!dragging) return;
    const next = updatePosFromEvent(e);
    if (next) setPos(next);
  };

  const handlePointerUp = (e: PointerEvent<HTMLButtonElement>) => {
    if (!dragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
    const finalPos = updatePosFromEvent(e) ?? pos;
    const isHit = Math.abs(finalPos.x - TARGET_POS.x) < 16 && Math.abs(finalPos.y - TARGET_POS.y) < 22;
    if (isHit) {
      setPos(TARGET_POS);
      setPlaced(true);
      setMissed(false);
    } else {
      setPos(START_POS);
      setMissed(true);
    }
  };

  const resetDrag = () => {
    setPos(START_POS);
    setDragging(false);
    setPlaced(false);
    setMissed(false);
  };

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
            minHeight: 0,
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr) auto',
            gap: 18,
          }}
        >
          {/* Top Live Step Indicators */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            {DRAG_STEPS.map((st) => {
              const active = activePhase === st.num;
              return (
                <div
                  key={st.num}
                  style={{
                    borderRadius: 20,
                    background: active ? st.soft : CPJ.white,
                    border: `3px solid ${active ? st.color : '#CBD5E1'}`,
                    boxShadow: active ? `0 0 0 3px ${st.color}, ${CPJ.softShadow}` : 'none',
                    padding: '10px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <StepNumberBadge num={st.num} color={st.color} size={42} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: CPJ.charcoal }}>
                    {st.title}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Interactive Drag Playground Stage */}
          <div
            ref={stageRef}
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              minHeight: 0,
              borderRadius: 26,
              background: 'linear-gradient(180deg, #F0FDF4 0%, #FFFBEB 100%)',
              border: `3px solid ${placed ? CPJ.teal : CPJ.skyLight}`,
              overflow: 'hidden',
              touchAction: 'none',
              userSelect: 'none',
            }}
          >
            {/* Dotted Arrow Path */}
            <svg width="100%" height="100%" viewBox="0 0 1000 460" fill="none" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
              <path
                d="M320 220 Q500 135 660 220"
                stroke={placed ? CPJ.teal : CPJ.sky}
                strokeWidth={7}
                strokeDasharray="14 12"
                strokeLinecap="round"
              />
              <path
                d="M645 202 L666 222 L640 234"
                stroke={placed ? CPJ.teal : CPJ.sky}
                strokeWidth={7}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Target Drop Zone */}
            <div
              style={{
                position: 'absolute',
                left: `${TARGET_POS.x}%`,
                top: `${TARGET_POS.y}%`,
                transform: nearTarget ? 'translate(-50%, -50%) scale(1.06)' : 'translate(-50%, -50%)',
                width: 192,
                height: 192,
                borderRadius: 28,
                background: placed ? '#ECFDF5' : nearTarget ? '#FEF9C3' : CPJ.white,
                border: placed ? `4px solid ${CPJ.teal}` : `4px dashed ${nearTarget ? CPJ.sunny : CPJ.teal}`,
                boxShadow: nearTarget ? `0 0 0 5px rgba(16, 185, 129, 0.2)` : 'none',
                transition: 'transform 140ms ease, background 140ms ease',
                ...centerCol,
                gap: 8,
                pointerEvents: 'none',
              }}
            >
              {!placed && (
                <>
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.teal }}>
                    Kotak Pas!
                  </span>
                  <span style={{ fontSize: 18, fontWeight: 700, color: CPJ.muted }}>Lepas di sini</span>
                </>
              )}
            </div>

            {/* Small Compact Mouse Hint Badge at Bottom-Left */}
            <div
              style={{
                position: 'absolute',
                left: 18,
                bottom: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '8px 14px',
                borderRadius: 16,
                background: CPJ.white,
                border: `2.5px solid ${CPJ.skyLight}`,
                boxShadow: CPJ.softShadow,
                pointerEvents: 'none',
              }}
            >
              <img
                src={imgQuickMouse}
                alt="Jari menahan tombol kiri mouse"
                style={{ width: 64, height: 48, objectFit: 'cover', borderRadius: 10 }}
              />
              <span style={{ fontSize: 18, fontWeight: 800, color: CPJ.charcoal }}>Tahan klik kiri</span>
            </div>

            {/* Draggable Compact Bread Photo Card */}
            <button
              type="button"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              aria-label="Tekan dan geser gambar roti ke kotak tujuan"
              style={{
                position: 'absolute',
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: dragging ? 'translate(-50%, -50%) scale(1.07)' : 'translate(-50%, -50%)',
                width: 146,
                height: 146,
                borderRadius: 24,
                background: CPJ.white,
                border: `4px solid ${placed ? CPJ.teal : dragging ? CPJ.sunny : CPJ.charcoal}`,
                boxShadow: dragging ? '0 18px 34px rgba(30,30,44,0.22)' : CPJ.softShadow,
                padding: 10,
                cursor: placed ? 'default' : dragging ? 'grabbing' : 'grab',
                transition: dragging ? 'none' : 'left 260ms cubic-bezier(0.22, 1, 0.36, 1), top 260ms cubic-bezier(0.22, 1, 0.36, 1), transform 140ms ease',
                zIndex: 5,
                ...centerCol,
              }}
            >
              <img
                src={imgAmbilRoti}
                alt="Gambar roti yang bisa digeser"
                draggable={false}
                style={{ width: '100%', height: '100%', objectFit: 'contain', pointerEvents: 'none' }}
              />
              {!placed && (
                <img
                  src={imgRedCursor}
                  alt="Panah kursor"
                  draggable={false}
                  style={{
                    position: 'absolute',
                    right: -8,
                    bottom: -8,
                    width: 44,
                    height: 44,
                    objectFit: 'contain',
                    mixBlendMode: 'multiply',
                    pointerEvents: 'none',
                  }}
                />
              )}
            </button>
          </div>

          {/* Bottom Feedback Banner & Reset Button */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <div
              style={{
                flex: 1,
                padding: '12px 22px',
                borderRadius: 18,
                background: placed ? '#ECFDF5' : missed ? '#FEF2F2' : '#FEF9C3',
                border: `2.5px solid ${placed ? CPJ.teal : missed ? CPJ.coral : CPJ.sunny}`,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 23,
                fontWeight: 700,
                color: CPJ.charcoal,
              }}
            >
              {placed && <CheckCircleSvg size={28} />}
              <span>
                {placed
                  ? 'PAS! Hebat, rotinya berhasil masuk kotak!'
                  : missed
                    ? 'Yah lepas di tengah! Tahan terus sampai kotak hijau ya!'
                    : 'Tekan gambar roti, tahan, lalu geser ke Kotak Pas!'}
              </span>
            </div>

            {placed && (
              <button
                type="button"
                className="cpj-card-btn"
                onClick={resetDrag}
                style={{
                  padding: '12px 24px',
                  borderRadius: 18,
                  background: CPJ.white,
                  border: `2.5px solid ${CPJ.charcoal}`,
                  boxShadow: CPJ.softShadow,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                  color: CPJ.charcoal,
                }}
              >
                Coba Lagi
              </button>
            )}
          </div>
        </div>
      }
      descTitle="Urutan 1 - 2 - 3:"
      bullets={[
        <>
          1. <InlineHighlight color={CPJ.skyLight}>Klik &amp; tahan</InlineHighlight> roti
        </>,
        <>
          2. <InlineHighlight>Geser</InlineHighlight> ke kotak
        </>,
        <>
          3. <InlineHighlight color={CPJ.tealLight}>Lepas jari</InlineHighlight> pas!
        </>,
      ]}
      mascot={placed ? 'thumbs-up' : 'point-left'}
      mascotAlt={placed ? 'Biko memberi jempol' : 'Biko menunjuk gambar'}
    />
  );
};

// ============================================================================
// SLIDE 04 — Latihan Logika #1: Urutan Sikat Gigi Pagi (Foto Asli Interaktif)
// ============================================================================
const TOOTH_STEPS = [
  { num: 1 as const, color: CPJ.sky, soft: '#EFF6FF', title: 'Siapkan Sikat', img: imgSiapkanSikat, alt: 'Memberi pasta gigi pada sikat' },
  { num: 2 as const, color: CPJ.sunny, soft: '#FEF9C3', title: 'Gosok Gigi', img: imgGosokGigi, alt: 'Anak menggosok gigi dengan busa' },
  { num: 3 as const, color: CPJ.teal, soft: '#ECFDF5', title: 'Bilas Air', img: imgKumurAir, alt: 'Anak membilas mulut dan wajah dengan air bersih' },
];

const Slide04SikatGigi: Page = () => {
  const [activeStep, setActiveStep] = useState<number>(1);

  return (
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
            minHeight: 0,
            display: 'grid',
            gridTemplateRows: 'minmax(0, 1fr) auto',
            gap: 20,
          }}
        >
          <div
            style={{
              height: '100%',
              minHeight: 0,
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr auto 1fr',
              gap: 12,
              alignItems: 'center',
            }}
          >
            {TOOTH_STEPS.map((item, idx) => {
              const active = activeStep === item.num;
              return (
                <Fragment key={item.num}>
                  <button
                    type="button"
                    className="cpj-card-btn"
                    onClick={() => setActiveStep(item.num)}
                    style={{
                      height: '94%',
                      minHeight: 0,
                      borderRadius: 26,
                      background: item.soft,
                      border: `3.5px solid ${item.color}`,
                      boxShadow: active ? `0 0 0 4px ${item.color}, ${CPJ.softShadow}` : CPJ.softShadow,
                      padding: 16,
                      display: 'grid',
                      gridTemplateRows: 'auto minmax(0, 1fr) auto',
                      justifyItems: 'center',
                      gap: 12,
                      overflow: 'hidden',
                    }}
                  >
                    <StepNumberBadge num={item.num} color={item.color} size={56} />
                    <div
                      style={{
                        position: 'relative',
                        width: '100%',
                        height: '100%',
                        minHeight: 0,
                        borderRadius: 20,
                        background: CPJ.white,
                        border: `2.5px solid ${item.color}`,
                        overflow: 'hidden',
                      }}
                    >
                      <img
                        src={item.img}
                        alt={item.alt}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: 'center 25%',
                          display: 'block',
                        }}
                      />
                    </div>
                    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 27, fontWeight: 700, color: CPJ.charcoal }}>
                      {item.title}
                    </span>
                  </button>
                  {idx < 2 && <ArrowBadgeSvg size={38} />}
                </Fragment>
              );
            })}
          </div>

          <div
            style={{
              justifySelf: 'center',
              padding: '12px 28px',
              borderRadius: 18,
              background: '#FEF9C3',
              border: `2.5px solid ${CPJ.sunny}`,
              ...rowCenter,
              gap: 12,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 25,
              fontWeight: 700,
            }}
          >
            <span>Klik gambar: Urutan 1</span>
            <ArrowBadgeSvg size={26} />
            <span>2</span>
            <ArrowBadgeSvg size={26} />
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
          3. Bilas <InlineHighlight color={CPJ.tealLight}>bersih</InlineHighlight>
        </>,
      ]}
      mascot="thumbs-up"
      mascotAlt="Biko memberi jempol"
    />
  );
};

// ============================================================================
// SLIDE 05 — Permainan Cepat: Ayo Tebak Urutannya! (100% Foto Asli)
// ============================================================================
const Slide05TebakUrutan: Page = () => {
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
            minHeight: 0,
            display: 'grid',
            gridTemplateRows: 'minmax(0, 1fr) auto',
            gap: 20,
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: 'minmax(0, 1fr)', gap: 26, minHeight: 0 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('A')}
              style={{
                height: '100%',
                minHeight: 0,
                borderRadius: 28,
                background: choice === 'A' ? '#FEF2F2' : CPJ.white,
                border: `4px solid ${choice === 'A' ? CPJ.coral : CPJ.skyLight}`,
                boxShadow: choice === 'A' ? `0 0 0 4px ${CPJ.coral}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '18px 22px',
                display: 'grid',
                gridTemplateRows: 'auto minmax(0, 1fr) auto',
                justifyItems: 'center',
                gap: 14,
                overflow: 'hidden',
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

              <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 20, overflow: 'hidden' }}>
                <img
                  src={imgKumurAir}
                  alt="Anak membilas dengan air"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 25%', display: 'block' }}
                />
              </div>

              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Bilas Air
              </span>
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('B')}
              style={{
                height: '100%',
                minHeight: 0,
                borderRadius: 28,
                background: choice === 'B' ? '#ECFDF5' : CPJ.white,
                border: `4px solid ${choice === 'B' ? CPJ.teal : CPJ.sunny}`,
                boxShadow: choice === 'B' ? `0 0 0 4px ${CPJ.teal}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '18px 22px',
                display: 'grid',
                gridTemplateRows: 'auto minmax(0, 1fr) auto',
                justifyItems: 'center',
                gap: 14,
                overflow: 'hidden',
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

              <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 20, overflow: 'hidden' }}>
                <img
                  src={imgSiapkanSikat}
                  alt="Menyiapkan sikat dan pasta gigi"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Siapkan Sikat
              </span>
            </button>
          </div>

          <div
            style={{
              ...rowCenter,
              gap: 14,
              padding: '16px 28px',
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
                  ? 'Bilas Air itu langkah terakhir!'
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
// SLIDE 06 — Latihan Logika #2: Ayo Buat Roti Enak! (Foto Asli Interaktif)
// ============================================================================
const BREAD_STEPS = [
  { num: 1 as const, color: CPJ.sky, soft: '#EFF6FF', title: 'Ambil Roti', img: imgAmbilRoti, alt: 'Selembar roti tawar polos', contain: true },
  { num: 2 as const, color: CPJ.sunny, soft: '#FEF9C3', title: 'Oles Selai', img: imgOlesSelai, alt: 'Roti tawar dioles selai cokelat', contain: true },
  { num: 3 as const, color: CPJ.teal, soft: '#ECFDF5', title: 'Tutup Roti', img: imgTutupRoti, alt: 'Roti lapis selai siap dimakan', contain: false },
];

const Slide06BuatRoti: Page = () => {
  const [activeStep, setActiveStep] = useState<number>(1);

  return (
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
            minHeight: 0,
            display: 'grid',
            gridTemplateRows: 'minmax(0, 1fr) auto',
            gap: 20,
          }}
        >
          <div
            style={{
              height: '100%',
              minHeight: 0,
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr auto 1fr',
              gap: 12,
              alignItems: 'center',
            }}
          >
            {BREAD_STEPS.map((item, idx) => {
              const active = activeStep === item.num;
              return (
                <Fragment key={item.num}>
                  <button
                    type="button"
                    className="cpj-card-btn"
                    onClick={() => setActiveStep(item.num)}
                    style={{
                      height: '92%',
                      minHeight: 0,
                      borderRadius: 26,
                      background: item.soft,
                      border: `3.5px solid ${item.color}`,
                      boxShadow: active ? `0 0 0 4px ${item.color}, ${CPJ.softShadow}` : CPJ.softShadow,
                      padding: 16,
                      display: 'grid',
                      gridTemplateRows: 'auto minmax(0, 1fr) auto',
                      justifyItems: 'center',
                      gap: 12,
                      overflow: 'hidden',
                    }}
                  >
                    <StepNumberBadge num={item.num} color={item.color} size={56} />
                    <div
                      style={{
                        position: 'relative',
                        width: '100%',
                        height: '100%',
                        minHeight: 0,
                        borderRadius: 20,
                        background: CPJ.white,
                        border: `2.5px solid ${item.color}`,
                        overflow: 'hidden',
                        padding: item.contain ? 8 : 0,
                      }}
                    >
                      <img
                        src={item.img}
                        alt={item.alt}
                        style={{
                          position: 'absolute',
                          inset: item.contain ? 8 : 0,
                          width: item.contain ? 'calc(100% - 16px)' : '100%',
                          height: item.contain ? 'calc(100% - 16px)' : '100%',
                          objectFit: item.contain ? 'contain' : 'cover',
                          display: 'block',
                        }}
                      />
                    </div>
                    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
                      {item.title}
                    </span>
                  </button>
                  {idx < 2 && <ArrowBadgeSvg size={38} />}
                </Fragment>
              );
            })}
          </div>

          <div
            style={{
              justifySelf: 'center',
              padding: '12px 28px',
              borderRadius: 18,
              background: '#ECFDF5',
              border: `2.5px solid ${CPJ.tealLight}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Klik kartu 1, 2, lalu 3 untuk melihat urutannya!
          </div>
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
};

// ============================================================================
// SLIDE 07 — Misi Praktik: Game Susun Puzzle Urutan! (Foto Asli Drag & Drop)
// ============================================================================
type PuzzleItem = {
  id: string;
  order: 1 | 2 | 3;
  label: string;
  color: string;
  img: string;
  contain?: boolean;
};

const PUZZLE_SETS: Record<'gigi' | 'roti', { title: string; items: PuzzleItem[] }> = {
  gigi: {
    title: 'Urutan Sikat Gigi',
    items: [
      { id: 'g2', order: 2, label: 'Gosok Gigi', color: '#FEF9C3', img: imgGosokGigi },
      { id: 'g3', order: 3, label: 'Bilas Air', color: '#ECFDF5', img: imgKumurAir },
      { id: 'g1', order: 1, label: 'Siapkan Sikat', color: '#EFF6FF', img: imgSiapkanSikat },
    ],
  },
  roti: {
    title: 'Urutan Buat Roti',
    items: [
      { id: 'r3', order: 3, label: 'Tutup Roti', color: '#ECFDF5', img: imgTutupRoti },
      { id: 'r1', order: 1, label: 'Ambil Roti', color: '#EFF6FF', img: imgAmbilRoti, contain: true },
      { id: 'r2', order: 2, label: 'Oles Selai', color: '#FEF9C3', img: imgOlesSelai, contain: true },
    ],
  },
};

const Slide07MisiPuzzle: Page = () => {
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
            minHeight: 0,
            borderRadius: 24,
            background: 'linear-gradient(180deg, #F0FDF4 0%, #FFFBEB 100%)',
            border: `2.5px solid ${CPJ.tealLight}`,
            padding: 20,
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr) auto',
            gap: 16,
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
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gridTemplateRows: 'minmax(0, 1fr)', gap: 20, minHeight: 0 }}>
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
                    minHeight: 0,
                    borderRadius: 24,
                    background: placed ? placed.color : CPJ.white,
                    border: placed ? `3.5px solid ${CPJ.teal}` : `3.5px dashed ${selectedId ? CPJ.sky : '#94A3B8'}`,
                    boxShadow: placed ? CPJ.softShadow : 'none',
                    padding: 14,
                    display: placed ? 'grid' : 'flex',
                    gridTemplateRows: placed ? 'minmax(0, 1fr) auto' : undefined,
                    flexDirection: placed ? undefined : 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    justifyItems: 'center',
                    gap: 10,
                    overflow: 'hidden',
                  }}
                >
                  {placed ? (
                    <>
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          height: '100%',
                          minHeight: 0,
                          borderRadius: 16,
                          background: CPJ.white,
                          overflow: 'hidden',
                        }}
                      >
                        <img
                          src={placed.img}
                          alt={placed.label}
                          style={{
                            position: 'absolute',
                            inset: 0,
                            width: '100%',
                            height: '100%',
                            objectFit: placed.contain ? 'contain' : 'cover',
                            objectPosition: 'center 25%',
                            display: 'block',
                          }}
                        />
                      </div>
                      <div style={{ ...rowCenter, gap: 8 }}>
                        <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, color: CPJ.charcoal }}>
                          {idx + 1}. {placed.label}
                        </span>
                        <CheckCircleSvg size={24} />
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

          {/* Piece Tray with Real Photo Thumbnails + Feedback */}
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
                      padding: '8px 14px',
                      borderRadius: 18,
                      background: isSelected ? CPJ.sunnyBright : CPJ.white,
                      border: `3px solid ${isSelected ? CPJ.coral : CPJ.charcoal}`,
                      boxShadow: CPJ.softShadow,
                      ...rowCenter,
                      gap: 10,
                    }}
                  >
                    <img
                      src={item.img}
                      alt={item.label}
                      style={{
                        width: 48,
                        height: 48,
                        objectFit: item.contain ? 'contain' : 'cover',
                        borderRadius: 10,
                        background: CPJ.white,
                      }}
                    />
                    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700, color: CPJ.charcoal }}>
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
// SLIDE 08 — Penutup (Foto Asli Juara Pegang Piala)
// ============================================================================
const Slide08Lencana: Page = () => (
  <StandardSlide
    theme="celebrate"
    title={
      <>
        Keren! Kamu <Highlight color={CPJ.sunnyBright}>Jagoan Puzzle!</Highlight>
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
Kita akan belajar jurus Drag & Drop dan menyusun urutan Sikat Gigi serta Buat Roti.`,

  `Ini Rahasia Coder #1: Kalau ada misi besar yang terasa sulit, jangan bingung!
Pecah menjadi langkah-langkah kecil bernomor 1, 2, 3 supaya gampang dikerjakan! Coba klik tombol untuk melihat perbedaannya.`,

  `Bagaimana cara jurus Drag & Drop?
1. Klik & Tahan tombol kiri (jangan dilepas dulu ya!).
2. Geser gambar pelan-pelan ke kotak tujuan.
3. Lepas jari kalau sudah sampai di kotak: "Pas!"`,

  `Latihan Logika #1: Urutan Sikat Gigi Pagi!
Langkah 1: Siapkan sikat dan pasta gigi.
Langkah 2: Gosok gigi sampai bersih berbusa.
Langkah 3: Bilas bersih & senyum kinclong!`,

  `Permainan Cepat! Ayo tebak ya:
Mana langkah PERTAMA sebelum sikat gigi — Pilihan A (Bilas Air) atau Pilihan B (Siapkan Sikat)? Coba tunjuk di layar!`,

  `Latihan Logika #2: Ayo Buat Roti Enak bersama Koki Biko!
Langkah 1: Ambil roti tawar.
Langkah 2: Oles selai cokelat manis.
Langkah 3: Tutup roti, siap dimakan!`,

  `Waktunya praktik langsung!
Ikuti blok 1-2-3: Klik & Tahan gambar, Geser ke kotak nomor 1, 2, 3, lalu Lepas sampai semua pas! Mentor bisa pilih Sikat Gigi atau Buat Roti.`,

  `Selamat! Kalian luar biasa hari ini!
Semua resmi menjadi Jagoan Puzzle karena sudah mahir Klik-Tahan-Geser dan pintar Memecah Misi Besar!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 3 — Pecahkan Misi Besar Jadi Kecil',
  createdAt: '2026-11-13T09:00:00.000Z',
};

export default [
  Slide01Cover,
  Slide02PecahMisi,
  Slide03DragDrop,
  Slide04SikatGigi,
  Slide05TebakUrutan,
  Slide06BuatRoti,
  Slide07MisiPuzzle,
  Slide08Lencana,
] satisfies Page[];
