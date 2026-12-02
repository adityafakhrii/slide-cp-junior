import { Fragment, useEffect, useState, type CSSProperties, type DragEvent } from 'react';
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
import imgGrabMouse from '../../Gambar/grabbing a mouse.jpg';
import imgRedCursor from '../../Gambar/Red cute cursor.jpg';
import imgTrophyKid from '../../Gambar/download (89).jpg';

// ============================================================================
// Scoped Keyframe Styles (only animations needed by interactive visuals)
// ============================================================================
const SLIDE_ID = 'pertemuan-3-pecahkan-misi-besar-jadi-kecil';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj3-drag-slide {
  0%, 100% { transform: translate(0px, 0px) scale(1); }
  45%, 65% { transform: translate(92px, -10px) scale(1.04); }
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
// SLIDE 03 — Jurus Baru: Drag & Drop dengan Foto Nyata + Simulasi Interaktif
// ============================================================================
const DRAG_STEPS = [
  { num: 1 as const, color: CPJ.sky, soft: '#EFF6FF', title: 'Klik & Tahan', desc: 'Tombol kiri' },
  { num: 2 as const, color: CPJ.sunny, soft: '#FEF9C3', title: 'Geser Pelan', desc: 'Ke kotak tujuan' },
  { num: 3 as const, color: CPJ.teal, soft: '#ECFDF5', title: 'Lepas Jari', desc: 'Masuk pas!' },
];

const Slide03DragDrop: Page = () => {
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
            minHeight: 0,
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr)',
            gap: 20,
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
                    padding: '12px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    textAlign: 'left',
                  }}
                >
                  <StepNumberBadge num={st.num} color={st.color} size={48} />
                  <div>
                    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, color: CPJ.charcoal }}>
                      {st.title}
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: CPJ.muted }}>{st.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 3 Interactive Real-Photo Demonstration Cards */}
          <div
            style={{
              height: '100%',
              minHeight: 0,
              borderRadius: 24,
              background: '#FFFDF7',
              border: `2.5px dashed #CBD5E1`,
              padding: 18,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gridTemplateRows: 'minmax(0, 1fr)',
              gap: 18,
            }}
          >
            {/* Phase 1: Real Finger Holding Left Click */}
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setPhase(1)}
              style={{
                height: '100%',
                minHeight: 0,
                borderRadius: 22,
                background: phase === 1 ? '#EFF6FF' : CPJ.white,
                border: `3.5px solid ${phase === 1 ? CPJ.sky : '#CBD5E1'}`,
                boxShadow: phase === 1 ? `0 0 0 3px ${CPJ.sky}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: 14,
                display: 'grid',
                gridTemplateRows: 'minmax(0, 1fr) auto',
                justifyItems: 'center',
                gap: 10,
                overflow: 'hidden',
              }}
            >
              <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 16, overflow: 'hidden' }}>
                <img
                  src={imgQuickMouse}
                  alt="Jari menekan dan menahan tombol kiri mouse"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <div
                  aria-hidden
                  style={{
                    position: 'absolute',
                    left: '43%',
                    top: '34%',
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    border: `4px dashed ${CPJ.sunnyBright}`,
                    background: 'rgba(253, 224, 71, 0.28)',
                    animation: 'cpj3-pulse-ring 1.5s infinite',
                  }}
                />
              </div>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, color: CPJ.charcoal }}>
                1. Tekan &amp; Tahan
              </span>
            </button>

            {/* Phase 2: Moving Real Photo Card + Cursor */}
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setPhase(2)}
              style={{
                height: '100%',
                minHeight: 0,
                borderRadius: 22,
                background: phase === 2 ? '#FEF9C3' : CPJ.white,
                border: `3.5px solid ${phase === 2 ? CPJ.sunny : '#CBD5E1'}`,
                boxShadow: phase === 2 ? `0 0 0 3px ${CPJ.sunny}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: 14,
                display: 'grid',
                gridTemplateRows: 'minmax(0, 1fr) auto',
                justifyItems: 'center',
                gap: 10,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  minHeight: 0,
                  borderRadius: 16,
                  background: '#F0FDF4',
                  border: `2px dashed ${CPJ.tealLight}`,
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  padding: 14,
                }}
              >
                {/* Destination Slot */}
                <div
                  style={{
                    position: 'absolute',
                    right: 16,
                    top: '22%',
                    width: 86,
                    height: 86,
                    borderRadius: 18,
                    background: CPJ.white,
                    border: `3px dashed ${CPJ.teal}`,
                    ...centerCol,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 20,
                    fontWeight: 700,
                    color: CPJ.teal,
                  }}
                >
                  PAS!
                </div>
                {/* Animated Sliding Card */}
                <div
                  style={{
                    position: 'relative',
                    width: 92,
                    height: 92,
                    borderRadius: 18,
                    overflow: 'hidden',
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: CPJ.softShadow,
                    background: CPJ.white,
                    animation: 'cpj3-drag-slide 2.8s ease-in-out infinite',
                  }}
                >
                  <img
                    src={imgAmbilRoti}
                    alt="Kartu roti digeser pelan"
                    style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 4 }}
                  />
                  <img
                    src={imgRedCursor}
                    alt="Kursor menggeser kartu"
                    style={{
                      position: 'absolute',
                      right: 2,
                      bottom: 2,
                      width: 34,
                      height: 34,
                      objectFit: 'contain',
                      mixBlendMode: 'multiply',
                    }}
                  />
                </div>
              </div>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, color: CPJ.charcoal }}>
                2. Geser Pelan
              </span>
            </button>

            {/* Phase 3: Real Hands Fitting Puzzle Piece In */}
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setPhase(3)}
              style={{
                height: '100%',
                minHeight: 0,
                borderRadius: 22,
                background: phase === 3 ? '#ECFDF5' : CPJ.white,
                border: `3.5px solid ${phase === 3 ? CPJ.teal : '#CBD5E1'}`,
                boxShadow: phase === 3 ? `0 0 0 3px ${CPJ.teal}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: 14,
                display: 'grid',
                gridTemplateRows: 'minmax(0, 1fr) auto',
                justifyItems: 'center',
                gap: 10,
                overflow: 'hidden',
              }}
            >
              <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 16, overflow: 'hidden' }}>
                <img
                  src={imgPuzzleTop}
                  alt="Keping puzzle terpasang pas"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <span
                  style={{
                    position: 'absolute',
                    left: 12,
                    top: 12,
                    padding: '4px 14px',
                    borderRadius: 99,
                    background: '#ECFDF5',
                    border: `2.5px solid ${CPJ.teal}`,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 18,
                    fontWeight: 700,
                    color: '#047857',
                  }}
                >
                  PAS!
                </span>
              </div>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, color: '#047857' }}>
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
// SLIDE 07 — Tips Jagoan Drag & Drop (BOLEH vs JANGAN — Foto Asli + Simulasi)
// ============================================================================
const Slide07TipsDragDrop: Page = () => (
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
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gridTemplateRows: 'minmax(0, 1fr)',
          gap: 28,
        }}
      >
        {/* BOLEH */}
        <div
          style={{
            height: '100%',
            minHeight: 0,
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3px solid ${CPJ.tealLight}`,
            padding: 22,
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr) auto',
            gap: 16,
            overflow: 'hidden',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: '#047857', textAlign: 'center' }}>
            <InlineHighlight color={CPJ.tealLight}>BOLEH</InlineHighlight> Dilakukan
          </span>

          <div
            style={{
              height: '100%',
              minHeight: 0,
              background: CPJ.white,
              borderRadius: 22,
              border: `2.5px solid ${CPJ.tealLight}`,
              padding: 14,
              display: 'grid',
              gridTemplateRows: 'minmax(0, 1fr) auto',
              justifyItems: 'center',
              gap: 12,
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 16, overflow: 'hidden' }}>
              <img
                src={imgGrabMouse}
                alt="Jari menahan tombol mouse dengan mantap dan tenang"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 35%', display: 'block' }}
              />
              <span
                style={{
                  position: 'absolute',
                  right: 14,
                  bottom: 14,
                  padding: '6px 16px',
                  borderRadius: 99,
                  background: '#ECFDF5',
                  border: `2.5px solid ${CPJ.teal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 20,
                  fontWeight: 700,
                  color: '#047857',
                }}
              >
                PAS!
              </span>
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#047857' }}>
              Masuk Tepat!
            </span>
          </div>

          <div
            style={{
              background: CPJ.white,
              borderRadius: 18,
              padding: '14px 18px',
              fontSize: 23,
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
            height: '100%',
            minHeight: 0,
            borderRadius: 28,
            background: '#FEF2F2',
            border: `3px solid ${CPJ.coralLight}`,
            padding: 22,
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr) auto',
            gap: 16,
            overflow: 'hidden',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: '#B91C1C', textAlign: 'center' }}>
            <InlineHighlight color="#FECACA">JANGAN</InlineHighlight> Dilakukan
          </span>

          <div
            style={{
              height: '100%',
              minHeight: 0,
              background: CPJ.white,
              borderRadius: 22,
              border: `2.5px solid ${CPJ.coralLight}`,
              padding: 14,
              display: 'grid',
              gridTemplateRows: 'minmax(0, 1fr) auto',
              justifyItems: 'center',
              gap: 12,
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 16, overflow: 'hidden' }}>
              <img
                src={imgPuzzleKids}
                alt="Keping puzzle masih berantakan di luar kotak"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%', display: 'block' }}
              />
              <span
                style={{
                  position: 'absolute',
                  right: 14,
                  bottom: 14,
                  padding: '6px 16px',
                  borderRadius: 99,
                  background: '#FEF2F2',
                  border: `2.5px solid ${CPJ.coral}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 20,
                  fontWeight: 700,
                  color: '#B91C1C',
                }}
              >
                LEPAS!
              </span>
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#B91C1C' }}>
              Jatuh di Luar!
            </span>
          </div>

          <div
            style={{
              background: CPJ.white,
              borderRadius: 18,
              padding: '14px 18px',
              fontSize: 23,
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
// SLIDE 08 — Misi Praktik: Game Susun Puzzle Urutan! (Foto Asli Drag & Drop)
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

const Slide08MisiPuzzle: Page = () => {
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
// SLIDE 09 — Penutup (Foto Asli Juara Pegang Piala)
// ============================================================================
const Slide09Lencana: Page = () => (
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

  `Ingat Tips Jagoan Drag & Drop:
BOLEH tahan tombol saat menggeser dan geser pelan-pelan agar pas.
JANGAN lepas tombol di tengah jalan supaya tidak jatuh di luar kotak!`,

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
  Slide07TipsDragDrop,
  Slide08MisiPuzzle,
  Slide09Lencana,
] satisfies Page[];
