import { Fragment, useEffect, useRef, useState, type CSSProperties, type DragEvent } from 'react';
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
import imgKelinci from '../../assets/pertemuan-6/kelinci.png';
import imgWortel from '../../assets/pertemuan-6/wortel.png';
import imgBatu from '../../assets/pertemuan-6/batu.png';
import imgAnakJuara from '../../Gambar/download (89).jpg';
import imgArrowUp from '../../assets/pertemuan-5/arrow-up.png';
import imgArrowDown from '../../assets/pertemuan-5/arrow-down.png';
import imgArrowLeft from '../../assets/pertemuan-5/arrow-left.png';
import imgArrowRight from '../../assets/pertemuan-5/arrow-right.png';

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const row: CSSProperties = { display: 'flex', alignItems: 'center' };
const centerCol: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
};

// ============================================================================
// Reusable Real-Photo Tokens & ScratchJr Arrow Block Helpers
// ============================================================================
type Dir = 'up' | 'down' | 'left' | 'right';

const DIR_META: Record<Dir, { label: string; color: string; img: string }> = {
  up: { label: 'Atas', color: CPJ.sky, img: imgArrowUp },
  down: { label: 'Bawah', color: CPJ.sunny, img: imgArrowDown },
  left: { label: 'Kiri', color: CPJ.coral, img: imgArrowLeft },
  right: { label: 'Kanan', color: CPJ.teal, img: imgArrowRight },
};

const ScratchJrBlockImg = ({
  dir,
  size = 64,
}: {
  dir: Dir;
  size?: number;
}) => (
  <img
    src={DIR_META[dir].img}
    alt={`Blok panah ScratchJr ${DIR_META[dir].label}`}
    draggable={false}
    style={{
      width: size,
      height: Math.round(size * 1.07),
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
      filter: 'drop-shadow(0 3px 5px rgba(15,23,42,0.16))',
    }}
  />
);

const BunnyPhoto = ({ size = 96, style }: { size?: number; style?: CSSProperties }) => (
  <img
    src={imgKelinci}
    alt="Kelinci lucu"
    draggable={false}
    style={{
      width: Math.round(size * 0.78),
      height: size,
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
      filter: 'drop-shadow(0 3px 5px rgba(15,23,42,0.16))',
      ...style,
    }}
  />
);

const CarrotPhoto = ({ size = 84, style }: { size?: number; style?: CSSProperties }) => (
  <img
    src={imgWortel}
    alt="Wortel segar"
    draggable={false}
    style={{
      width: size,
      height: Math.round(size * 0.56),
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
      filter: 'drop-shadow(0 3px 5px rgba(15,23,42,0.16))',
      ...style,
    }}
  />
);

const RockPhoto = ({ size = 76 }: { size?: number }) => (
  <img
    src={imgBatu}
    alt="Batu penghalang"
    draggable={false}
    style={{
      width: size,
      height: Math.round(size * 0.72),
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
      filter: 'drop-shadow(0 3px 5px rgba(15,23,42,0.18))',
    }}
  />
);

const PlayTriangleSvg = ({ size = 20, color = CPJ.white }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <path d="M6 4 L20 12 L6 20 Z" fill={color} stroke={CPJ.charcoal} strokeWidth={2} strokeLinejoin="round" />
  </svg>
);

const ResetIconSvg = ({ size = 20, color = CPJ.charcoal }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <path d="M4 12 A8 8 0 1 1 6.5 17.8" stroke={color} strokeWidth={2.8} strokeLinecap="round" />
    <path d="M4 7 V12 H9" stroke={color} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CheckBadgeSvg = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <circle cx="14" cy="14" r="12" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M8.5 14.5 L12.2 18.2 L19.8 10.2" stroke={CPJ.white} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CrossBadgeSvg = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <circle cx="14" cy="14" r="12" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M9.5 9.5 L18.5 18.5 M18.5 9.5 L9.5 18.5" stroke={CPJ.white} strokeWidth={3} strokeLinecap="round" />
  </svg>
);

const StepArrowConnector = ({ color = CPJ.charcoal, size = 32 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" style={{ flexShrink: 0, display: 'block' }}>
    <path d="M6 18 H28 M20 10 L29 18 L20 26" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const NumberBadge = ({ num, size = 28 }: { num: number; size?: number }) => (
  <span
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      background: CPJ.sunny,
      border: `2.5px solid ${CPJ.charcoal}`,
      fontFamily: 'var(--osd-font-display)',
      fontSize: Math.round(size * 0.56),
      fontWeight: 700,
      color: CPJ.charcoal,
      ...centerCol,
      flexShrink: 0,
    }}
  >
    {num}
  </span>
);

const ScratchJrCommandCard = ({
  dir,
  size = 104,
  label,
  stepNum,
  active = false,
  onClick,
  draggable = false,
  onDragStart,
}: {
  dir: Dir;
  size?: number;
  label?: string;
  stepNum?: number;
  active?: boolean;
  onClick?: () => void;
  draggable?: boolean;
  onDragStart?: (e: DragEvent<HTMLButtonElement>) => void;
}) => {
  const m = DIR_META[dir];
  const imgSize = Math.round(size * 0.68);
  const content = (
    <>
      {stepNum !== undefined && (
        <span style={{ position: 'absolute', left: -10, top: -10, zIndex: 3 }}>
          <NumberBadge num={stepNum} size={28} />
        </span>
      )}
      <ScratchJrBlockImg dir={dir} size={imgSize} />
      {label && (
        <span
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: Math.max(16, Math.round(size * 0.2)),
            fontWeight: 700,
            color: CPJ.charcoal,
            lineHeight: 1.1,
          }}
        >
          {label}
        </span>
      )}
    </>
  );

  const baseStyle: CSSProperties = {
    position: 'relative',
    width: size,
    height: label ? size + 24 : size,
    borderRadius: Math.round(size * 0.2),
    background: active ? '#FEF9C3' : CPJ.white,
    border: `3.5px solid ${active ? CPJ.charcoal : m.color}`,
    ...centerCol,
    gap: 4,
    padding: 6,
    boxSizing: 'border-box',
  };

  if (onClick) {
    return (
      <button
        type="button"
        draggable={draggable}
        onDragStart={onDragStart}
        className="cpj-card-btn"
        onClick={onClick}
        aria-label={`Blok arah ${m.label}`}
        style={{
          ...baseStyle,
          boxShadow: active ? `0 0 0 5px ${CPJ.sunnyBright}, ${CPJ.softShadow}` : CPJ.softShadow,
        }}
      >
        {content}
      </button>
    );
  }

  return (
    <div style={{ ...baseStyle, boxShadow: active ? `0 0 0 5px ${CPJ.sunnyBright}` : CPJ.softShadow }}>
      {content}
    </div>
  );
};

// ============================================================================
// SLIDE 01 — Cover (Foto Asli Kelinci, Wortel, Batu + Blok ScratchJr ala Pertemuan 5)
// ============================================================================
const Slide01Cover: Page = () => (
  <CoverSlide
    title={
      <>
        Jejak Langkah
        <br />
        <Highlight color={CPJ.sunnyBright}>Berurutan!</Highlight>
      </>
    }
    subtitle="Merangkai Blok Panah Bantu Kelinci Ambil Wortel"
    previews={[
      {
        label: 'Blok Puzzle',
        borderColor: CPJ.sky,
        visual: (
          <div style={{ ...row, justifyContent: 'center' }}>
            <ScratchJrBlockImg dir="right" size={56} />
            <div style={{ marginLeft: -10 }}>
              <ScratchJrBlockImg dir="up" size={56} />
            </div>
          </div>
        ),
      },
      {
        label: 'Urutan 1-2-3',
        borderColor: CPJ.lavender,
        visual: (
          <div style={{ ...row, gap: 8 }}>
            <NumberBadge num={1} size={34} />
            <NumberBadge num={2} size={34} />
            <NumberBadge num={3} size={34} />
          </div>
        ),
      },
      {
        label: 'Kelinci & Wortel',
        borderColor: CPJ.teal,
        visual: (
          <div style={{ ...row, gap: 6 }}>
            <BunnyPhoto size={58} />
            <StepArrowConnector color={CPJ.teal} size={22} />
            <CarrotPhoto size={58} />
          </div>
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
          gridTemplateRows: 'minmax(0, 1fr) auto',
          gap: 18,
        }}
      >
        {/* Top Real-Photo Meadow Path Showcase */}
        <div
          style={{
            width: '100%',
            height: '100%',
            minHeight: 0,
            borderRadius: 28,
            background: 'linear-gradient(165deg, #ECFDF5 0%, #FEF9C3 100%)',
            border: `3.5px solid ${CPJ.skyLight}`,
            padding: 20,
            ...centerCol,
            gap: 20,
          }}
        >
          <div style={{ ...row, justifyContent: 'center', gap: 16 }}>
            <BunnyPhoto size={186} style={{ animation: 'cpj-hop 2.4s ease-in-out infinite' }} />
            <StepArrowConnector color={CPJ.teal} size={42} />
            <CarrotPhoto size={156} />
          </div>

          <div
            style={{
              background: CPJ.white,
              borderRadius: 22,
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: CPJ.softShadow,
              padding: '14px 24px',
              ...row,
              gap: 12,
            }}
          >
            <NumberBadge num={1} size={30} />
            <div style={{ ...row }}>
              <ScratchJrBlockImg dir="right" size={74} />
              <div style={{ marginLeft: -12 }}>
                <ScratchJrBlockImg dir="right" size={74} />
              </div>
              <div style={{ marginLeft: -12 }}>
                <ScratchJrBlockImg dir="up" size={74} />
              </div>
            </div>
            <NumberBadge num={3} size={30} />
          </div>
        </div>

        {/* Bottom 4 ScratchJr Arrow Blocks Strip (Same style as Pertemuan 5) */}
        <div
          style={{
            borderRadius: 22,
            background: '#EFF6FF',
            border: `2.5px solid ${CPJ.skyLight}`,
            padding: '10px 16px',
            ...row,
            justifyContent: 'center',
            gap: 18,
          }}
        >
          <ScratchJrBlockImg dir="up" size={62} />
          <ScratchJrBlockImg dir="down" size={62} />
          <ScratchJrBlockImg dir="left" size={62} />
          <ScratchJrBlockImg dir="right" size={62} />
        </div>
      </div>
    }
    mascot="wave"
  />
);

// ============================================================================
// SLIDE 02 — Rahasia Coder: Susun Blok Kode Sekuens 1-2-3 (Interaktif)
// ============================================================================
type SeqPieceId = 'r1' | 'r2' | 'u3';

const SEQ_PIECES: { id: SeqPieceId; dir: Dir; label: string }[] = [
  { id: 'r1', dir: 'right', label: '1. Kanan' },
  { id: 'r2', dir: 'right', label: '2. Kanan' },
  { id: 'u3', dir: 'up', label: '3. Atas' },
];

const Slide02Sekuens: Page = () => {
  const [slots, setSlots] = useState<(SeqPieceId | null)[]>([null, null, null]);
  const [readStep, setReadStep] = useState<number>(0);

  const placePiece = (pieceId: SeqPieceId, targetIdx?: number) => {
    setSlots((prev) => {
      const next = [...prev];
      const existing = next.indexOf(pieceId);
      if (existing !== -1) next[existing] = null;
      if (targetIdx !== undefined) {
        next[targetIdx] = pieceId;
      } else {
        const emptyIdx = next.findIndex((x) => x === null);
        if (emptyIdx !== -1) next[emptyIdx] = pieceId;
      }
      return next;
    });
  };

  const clearSlot = (slotIdx: number) => {
    setSlots((prev) => {
      const next = [...prev];
      next[slotIdx] = null;
      return next;
    });
  };

  const handleDrop = (e: DragEvent<HTMLButtonElement>, slotIdx: number) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain') as SeqPieceId;
    if (SEQ_PIECES.some((p) => p.id === id)) {
      placePiece(id, slotIdx);
    }
  };

  const allPlaced = slots.every((s) => s !== null);
  const isCorrectOrder =
    (slots[0] === 'r1' || slots[0] === 'r2') &&
    (slots[1] === 'r1' || slots[1] === 'r2') &&
    slots[2] === 'u3';

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Rangkai <Highlight color={CPJ.sunnyBright}>Jejak Berurutan!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            minHeight: 0,
            borderRadius: 24,
            background: 'linear-gradient(180deg, #EFF6FF 0%, #ECFDF5 100%)',
            padding: '22px 26px',
            display: 'grid',
            gridTemplateRows: 'auto auto minmax(0, 1fr) auto',
            gap: 16,
            justifyItems: 'center',
          }}
        >
          {/* Step Numbers 1 -> 2 -> 3 */}
          <div style={{ ...row, gap: 18 }}>
            {[0, 1, 2].map((idx) => {
              const filled = slots[idx] !== null;
              const isLit = readStep === idx;
              return (
                <Fragment key={idx}>
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      background: isLit ? CPJ.sunnyBright : filled ? CPJ.teal : CPJ.white,
                      color: isLit ? CPJ.charcoal : filled ? CPJ.white : CPJ.charcoal,
                      border: `3.5px solid ${CPJ.charcoal}`,
                      fontFamily: 'var(--osd-font-display)',
                      fontSize: 30,
                      fontWeight: 700,
                      ...centerCol,
                    }}
                  >
                    {idx + 1}
                  </div>
                  {idx < 2 && <StepArrowConnector size={28} />}
                </Fragment>
              );
            })}
          </div>

          {/* 1. Draggable / Clickable ScratchJr Pieces Tray */}
          <div style={{ width: '100%', ...centerCol, gap: 8 }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700, color: CPJ.muted }}>
              1. Geser atau klik blok panah ke kotak urutan di bawah:
            </span>
            <div style={{ ...row, gap: 16 }}>
              {SEQ_PIECES.map((p) => {
                const used = slots.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    draggable
                    className="cpj-card-btn"
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', p.id)}
                    onClick={() => placePiece(p.id)}
                    style={{
                      padding: '10px 20px',
                      borderRadius: 18,
                      background: used ? '#E2E8F0' : CPJ.white,
                      opacity: used ? 0.55 : 1,
                      border: `3px solid ${DIR_META[p.dir].color}`,
                      boxShadow: used ? 'none' : CPJ.softShadow,
                      ...row,
                      gap: 10,
                      fontFamily: 'var(--osd-font-display)',
                      fontSize: 22,
                      fontWeight: 700,
                      color: CPJ.charcoal,
                    }}
                  >
                    <ScratchJrBlockImg dir={p.dir} size={58} />
                    <span>{p.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Puzzle Dock Slots (Interlocking ScratchJr sequence) */}
          <div
            style={{
              width: '100%',
              height: '100%',
              minHeight: 0,
              background: CPJ.white,
              borderRadius: 24,
              border: `3px solid ${isCorrectOrder ? CPJ.teal : CPJ.charcoal}`,
              padding: 18,
              ...centerCol,
            }}
          >
            <div style={{ ...row, justifyContent: 'center', alignItems: 'center' }}>
              {slots.map((slotVal, idx) => {
                const piece = SEQ_PIECES.find((p) => p.id === slotVal);
                const prevFilled = idx > 0 && slots[idx - 1] !== null && slotVal !== null;
                const isLit = readStep === idx && piece;
                return (
                  <button
                    key={idx}
                    type="button"
                    className="cpj-card-btn"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => handleDrop(e, idx)}
                    onClick={() => clearSlot(idx)}
                    aria-label={`Slot sekuens ${idx + 1}`}
                    style={{
                      marginLeft: prevFilled ? -18 : idx > 0 ? 14 : 0,
                      padding: piece ? 6 : '14px 22px',
                      minWidth: piece ? undefined : 132,
                      height: piece ? undefined : 124,
                      borderRadius: 22,
                      background: isLit ? '#FEF9C3' : piece ? 'transparent' : '#F8FAFC',
                      border: isLit ? `3.5px solid ${CPJ.charcoal}` : piece ? 'none' : `3.5px dashed #94A3B8`,
                      ...centerCol,
                      fontFamily: 'var(--osd-font-display)',
                      fontSize: 24,
                      fontWeight: 700,
                      color: CPJ.muted,
                      transition: 'margin-left 220ms ease',
                    }}
                  >
                    {piece ? <ScratchJrBlockImg dir={piece.dir} size={114} /> : `Blok ${idx + 1}`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Feedback & Controls */}
          <div style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
            <div
              style={{
                flex: 1,
                padding: '12px 22px',
                borderRadius: 18,
                background: isCorrectOrder ? '#ECFDF5' : allPlaced ? '#FEF2F2' : '#FEF9C3',
                border: `3px solid ${isCorrectOrder ? CPJ.teal : allPlaced ? CPJ.coral : CPJ.sunny}`,
                ...row,
                justifyContent: 'center',
                gap: 10,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              {isCorrectOrder && <CheckBadgeSvg size={24} />}
              <span>
                {isCorrectOrder
                  ? `Tersusun Pas! Baca Blok #${readStep + 1}: ${SEQ_PIECES.find((p) => p.id === slots[readStep])?.label}`
                  : allPlaced
                    ? 'Sudah tersambung! Coba urutan: Kanan, Kanan, Atas!'
                    : 'Susun 3 blok agar kelinci dapat wortel!'}
              </span>
            </div>

            <div style={{ ...row, gap: 10 }}>
              {isCorrectOrder && (
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setReadStep((s) => (s + 1) % 3)}
                  style={{
                    padding: '12px 22px',
                    borderRadius: 18,
                    background: CPJ.teal,
                    color: CPJ.white,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 22,
                    fontWeight: 700,
                    ...row,
                    gap: 8,
                  }}
                >
                  <PlayTriangleSvg size={18} />
                  <span>Baca</span>
                </button>
              )}
              {slots.some((s) => s !== null) && (
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => {
                    setSlots([null, null, null]);
                    setReadStep(0);
                  }}
                  style={{
                    padding: '12px 20px',
                    borderRadius: 18,
                    background: CPJ.white,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 22,
                    fontWeight: 700,
                  }}
                >
                  Ulang
                </button>
              )}
            </div>
          </div>
        </div>
      }
      descTitle={
        <>
          Sekuens: <Highlight color={CPJ.sunnyBright}>Blok #{readStep + 1}</Highlight>
        </>
      }
      bullets={[
        <>
          Blok disusun <InlineHighlight color={CPJ.skyLight}>satu per satu</InlineHighlight>
        </>,
        <>
          Dibaca dari <InlineHighlight color={CPJ.tealLight}>awal ke akhir</InlineHighlight>
        </>,
      ]}
      mascot={isCorrectOrder ? 'thumbs-up' : 'point-left'}
    />
  );
};

// ============================================================================
// SLIDE 03 — Jurus Merangkai Blok Panah (Interaktif Tempel & Pisah Puzzle!)
// ============================================================================
const CHAIN_STEPS: { num: number; color: string; bg: string; title: string; sub: string }[] = [
  { num: 1, color: CPJ.sky, bg: '#EFF6FF', title: 'Pilih Blok', sub: 'Ambil panah' },
  { num: 2, color: CPJ.sunny, bg: '#FEF9C3', title: 'Tempel Blok', sub: 'Sambung rapat' },
  { num: 3, color: CPJ.teal, bg: '#ECFDF5', title: 'Jalan!', sub: 'Tekan jalan' },
];

const Slide03JurusMerangkai: Page = () => {
  const [snapped, setSnapped] = useState(false);

  const handleDragStartRight = (e: DragEvent<HTMLButtonElement>) => {
    e.dataTransfer.setData('text/plain', 'attach-up');
  };

  const handleDropSnap = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.getData('text/plain') === 'attach-up') {
      setSnapped(true);
    }
  };

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Sambung Seperti <Highlight color={CPJ.tealLight}>Puzzle!</Highlight>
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
            gap: 22,
          }}
        >
          {/* Top 3 Step Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 18 }}>
            {CHAIN_STEPS.map((st) => (
              <div
                key={st.num}
                style={{
                  borderRadius: 22,
                  background: st.bg,
                  border: `3px solid ${CPJ.charcoal}`,
                  padding: '16px 20px',
                  ...row,
                  gap: 14,
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 16,
                    background: st.color,
                    border: `3px solid ${CPJ.charcoal}`,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 28,
                    fontWeight: 700,
                    color: st.num === 2 ? CPJ.charcoal : CPJ.white,
                    ...centerCol,
                    flexShrink: 0,
                  }}
                >
                  {st.num}
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700 }}>
                    {st.title}
                  </div>
                  <div style={{ fontSize: 19, fontWeight: 700, color: CPJ.muted }}>{st.sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Snap / Detach ScratchJr Demo (Drag OR Click Block/Button!) */}
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDropSnap}
            style={{
              flex: 1,
              borderRadius: 26,
              background: '#FFFDF7',
              border: `3.5px dashed ${snapped ? CPJ.teal : '#94A3B8'}`,
              padding: '26px 34px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: 20, fontWeight: 800, color: CPJ.muted }}>
              {snapped
                ? 'Klik blok atau tombol untuk memisahkan lagi!'
                : 'Geser blok Atas ke kiri atau klik tombol Tempelkan!'}
            </span>

            <div style={{ ...row, alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ position: 'relative', ...centerCol }}>
                <ScratchJrBlockImg dir="right" size={142} />
              </div>

              <button
                type="button"
                draggable
                className="cpj-card-btn"
                onDragStart={handleDragStartRight}
                onClick={() => setSnapped((s) => !s)}
                aria-label={snapped ? 'Pisahkan blok atas' : 'Tempelkan blok atas'}
                style={{
                  position: 'relative',
                  marginLeft: snapped ? -24 : 92,
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  transition: 'margin-left 280ms ease',
                }}
              >
                <ScratchJrBlockImg dir="up" size={142} />
                {snapped && (
                  <div
                    style={{
                      position: 'absolute',
                      top: -24,
                      left: -18,
                      padding: '5px 16px',
                      borderRadius: 14,
                      background: CPJ.sunny,
                      border: `2.5px solid ${CPJ.charcoal}`,
                      fontFamily: 'var(--osd-font-display)',
                      fontSize: 22,
                      fontWeight: 700,
                      transform: 'rotate(-6deg)',
                    }}
                  >
                    KLIK!
                  </div>
                )}
              </button>
            </div>

            <div style={{ ...row, gap: 22 }}>
              <button
                type="button"
                className="cpj-card-btn"
                onClick={() => setSnapped((s) => !s)}
                style={{
                  padding: '15px 34px',
                  borderRadius: 20,
                  background: snapped ? CPJ.white : CPJ.sky,
                  color: snapped ? CPJ.charcoal : CPJ.white,
                  border: `3px solid ${CPJ.charcoal}`,
                  boxShadow: CPJ.softShadow,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 26,
                  fontWeight: 700,
                }}
              >
                {snapped ? 'Pisahkan Blok' : 'Tempelkan Blok!'}
              </button>

              <div
                style={{
                  padding: '14px 26px',
                  borderRadius: 20,
                  background: snapped ? '#ECFDF5' : '#FEF2F2',
                  border: `3px solid ${snapped ? CPJ.teal : CPJ.coral}`,
                  ...row,
                  gap: 10,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 25,
                  fontWeight: 700,
                  color: snapped ? '#047857' : '#B91C1C',
                }}
              >
                {snapped ? <CheckBadgeSvg size={26} /> : <CrossBadgeSvg size={26} />}
                <span>{snapped ? 'Tersambung Rapat!' : 'Masih Terpisah!'}</span>
              </div>
            </div>
          </div>
        </div>
      }
      descTitle="Cara Merangkai:"
      bullets={[
        <>
          Tempel blok sampai <InlineHighlight color={CPJ.tealLight}>rapat</InlineHighlight>
        </>,
        <>
          Jangan ada <InlineHighlight color="#FECACA">celah terpisah</InlineHighlight>
        </>,
      ]}
      mascot={snapped ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 04 — Latihan Jejak #1: Kelinci Jalan Lurus Ambil Wortel (Foto Asli + ScratchJr)
// ============================================================================
const Slide04JalanLurus: Page = () => {
  const [step, setStep] = useState<0 | 1 | 2>(2);

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Bantu Kelinci <Highlight color={CPJ.lavenderLight}>Jalan Lurus!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: 'linear-gradient(180deg, #ECFDF5 0%, #FFFBEB 100%)',
            padding: 26,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {/* Snapped ScratchJr Arrow Blocks */}
          <div style={{ ...row, gap: 10, background: CPJ.white, padding: '10px 24px', borderRadius: 20, border: `3px solid ${CPJ.charcoal}`, boxShadow: CPJ.softShadow }}>
            <NumberBadge num={1} size={30} />
            <div style={{ ...row }}>
              <ScratchJrBlockImg dir="right" size={88} />
              <div style={{ marginLeft: -14 }}>
                <ScratchJrBlockImg dir="right" size={88} />
              </div>
            </div>
            <NumberBadge num={2} size={30} />
          </div>

          {/* Clear 3-Tile Horizontal Grid Map */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 246px)', gap: 16 }}>
            {[0, 1, 2].map((idx) => {
              const isBunnyHere = step === idx;
              const isCarrotHere = idx === 2;
              const isVisited = idx < step;
              return (
                <div
                  key={idx}
                  style={{
                    width: 246,
                    height: 206,
                    borderRadius: 24,
                    background: isCarrotHere ? '#FEF9C3' : isVisited ? '#ECFDF5' : CPJ.white,
                    border: `3.5px solid ${isBunnyHere ? CPJ.teal : CPJ.charcoal}`,
                    boxShadow: isBunnyHere ? `0 0 0 6px ${CPJ.sunnyBright}` : undefined,
                    ...centerCol,
                  }}
                >
                  {isBunnyHere && isCarrotHere ? (
                    <div style={{ ...row, gap: 6 }}>
                      <BunnyPhoto size={126} />
                      <CarrotPhoto size={108} />
                    </div>
                  ) : isBunnyHere ? (
                    <BunnyPhoto size={150} />
                  ) : isCarrotHere ? (
                    <CarrotPhoto size={146} />
                  ) : isVisited ? (
                    <ScratchJrBlockImg dir="right" size={76} />
                  ) : (
                    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: '#94A3B8' }}>
                      Kotak {idx + 1}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Interactive Step Replay */}
          <div style={{ ...row, gap: 16 }}>
            {(
              [
                { s: 0 as const, label: 'Start' },
                { s: 1 as const, label: '1. Kanan' },
                { s: 2 as const, label: '2. Dapat Wortel!' },
              ] as const
            ).map((btn) => {
              const active = step === btn.s;
              return (
                <button
                  key={btn.s}
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setStep(btn.s)}
                  style={{
                    padding: '14px 28px',
                    borderRadius: 18,
                    background: active ? CPJ.teal : CPJ.white,
                    color: active ? CPJ.white : CPJ.charcoal,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: active ? `0 0 0 4px ${CPJ.tealLight}` : CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 24,
                    fontWeight: 700,
                  }}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>
      }
      descTitle="Hitung Langkahnya:"
      bullets={[
        <>
          Butuh <InlineHighlight color={CPJ.tealLight}>2 langkah kanan</InlineHighlight>
        </>,
        <>
          Sambung <InlineHighlight>2 blok kanan</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 05 — Permainan Cepat: Tebak Rangkaian dengan Balok Lebih Jelas!
// ============================================================================
const Slide05TebakRangkaian: Page = () => {
  const [choice, setChoice] = useState<'A' | 'B' | null>(null);
  const [bunnyCol, setBunnyCol] = useState<number>(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleChoose = (opt: 'A' | 'B') => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setChoice(opt);
    setBunnyCol(0);
    if (opt === 'A') {
      timerRef.current = window.setTimeout(() => setBunnyCol(1), 220);
    } else {
      timerRef.current = window.setTimeout(() => {
        setBunnyCol(1);
        timerRef.current = window.setTimeout(() => setBunnyCol(2), 400);
      }, 200);
    }
  };

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Rangkaian Mana yang <Highlight color={CPJ.pinkLight}>Sampai?</Highlight>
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
            gap: 18,
          }}
        >
          {/* Clear 3-Tile Grid Map */}
          <div
            style={{
              background: 'linear-gradient(180deg, #EFF6FF 0%, #FFFDF7 100%)',
              borderRadius: 24,
              border: `3px solid ${CPJ.charcoal}`,
              padding: '16px 24px',
              ...centerCol,
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 198px)', gap: 14 }}>
              {[0, 1, 2].map((col) => {
                const isBunny = bunnyCol === col;
                const isCarrot = col === 2;
                const isVisited = col < bunnyCol;
                const stoppedShort = choice === 'A' && col === 1 && bunnyCol === 1;
                return (
                  <div
                    key={col}
                    style={{
                      width: 198,
                      height: 132,
                      borderRadius: 22,
                      background: isCarrot ? '#FEF9C3' : stoppedShort ? '#FEF2F2' : isVisited ? '#ECFDF5' : CPJ.white,
                      border: `3.5px solid ${stoppedShort ? CPJ.coral : isBunny ? CPJ.teal : CPJ.charcoal}`,
                      boxShadow: isBunny ? `0 0 0 5px ${stoppedShort ? CPJ.coralLight : CPJ.sunnyBright}` : undefined,
                      ...centerCol,
                    }}
                  >
                    {isBunny && isCarrot ? (
                      <div style={{ ...row, gap: 4 }}>
                        <BunnyPhoto size={86} />
                        <CarrotPhoto size={74} />
                      </div>
                    ) : isBunny ? (
                      <BunnyPhoto size={102} />
                    ) : isCarrot ? (
                      <CarrotPhoto size={102} />
                    ) : isVisited ? (
                      <ScratchJrBlockImg dir="right" size={58} />
                    ) : (
                      <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700, color: '#94A3B8' }}>
                        Kotak {col + 1}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Two Interactive Choice Cards with LARGE Clear ScratchJr Puzzle Blocks */}
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => handleChoose('A')}
              style={{
                borderRadius: 28,
                background: choice === 'A' ? '#FEF2F2' : CPJ.white,
                border: `4px solid ${choice === 'A' ? CPJ.coral : CPJ.charcoal}`,
                boxShadow: choice === 'A' ? `0 0 0 5px ${CPJ.coralLight}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '18px 24px',
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 20, fontWeight: 800, color: '#B91C1C', letterSpacing: '0.05em' }}>
                PILIHAN A
              </span>

              <div
                style={{
                  padding: '14px 28px',
                  borderRadius: 22,
                  background: '#EFF6FF',
                  border: `3px solid ${CPJ.coral}`,
                  ...row,
                  gap: 10,
                }}
              >
                <NumberBadge num={1} size={34} />
                <ScratchJrBlockImg dir="right" size={112} />
              </div>

              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: CPJ.charcoal }}>
                1 Balok Kanan
              </span>
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => handleChoose('B')}
              style={{
                borderRadius: 28,
                background: choice === 'B' ? '#ECFDF5' : CPJ.white,
                border: `4px solid ${choice === 'B' ? CPJ.teal : CPJ.charcoal}`,
                boxShadow: choice === 'B' ? `0 0 0 5px ${CPJ.tealLight}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '18px 24px',
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 20, fontWeight: 800, color: '#047857', letterSpacing: '0.05em' }}>
                PILIHAN B
              </span>

              <div
                style={{
                  padding: '14px 24px',
                  borderRadius: 22,
                  background: '#ECFDF5',
                  border: `3px solid ${CPJ.teal}`,
                  ...row,
                  gap: 8,
                }}
              >
                <NumberBadge num={1} size={32} />
                <div style={{ ...row }}>
                  <ScratchJrBlockImg dir="right" size={108} />
                  <div style={{ marginLeft: -18 }}>
                    <ScratchJrBlockImg dir="right" size={108} />
                  </div>
                </div>
                <NumberBadge num={2} size={32} />
              </div>

              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: CPJ.charcoal }}>
                2 Balok Kanan
              </span>
            </button>
          </div>

          {/* Feedback Strip */}
          <div
            style={{
              padding: '14px 24px',
              borderRadius: 20,
              background: choice === 'B' ? '#ECFDF5' : choice === 'A' ? '#FEF2F2' : '#FEF9C3',
              border: `3px solid ${choice === 'B' ? CPJ.teal : choice === 'A' ? CPJ.coral : CPJ.charcoal}`,
              ...row,
              justifyContent: 'center',
              gap: 12,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 27,
              fontWeight: 700,
              color: choice === 'B' ? '#047857' : choice === 'A' ? '#B91C1C' : CPJ.charcoal,
            }}
          >
            {choice === 'B' && (
              <>
                <CheckBadgeSvg size={28} />
                <span>Benar! 2 Balok Kanan sampai ke Wortel!</span>
              </>
            )}
            {choice === 'A' && <span>Kurang 1 balok! Kelinci berhenti di Kotak 2!</span>}
            {choice === null && <span>Pilih Pilihan A atau Pilihan B!</span>}
          </div>
        </div>
      }
      descTitle={choice === 'B' ? 'Benar Sekali!' : choice === 'A' ? 'Kurang 1 Langkah!' : 'Ayo Tebak!'}
      bullets={[
        <>
          Hitung jarak ke <InlineHighlight>wortel</InlineHighlight>
        </>,
        <>
          Pilih <InlineHighlight color={CPJ.skyLight}>A</InlineHighlight> atau <InlineHighlight color={CPJ.tealLight}>B</InlineHighlight>
        </>,
      ]}
      mascot={choice === 'B' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 06 — Latihan Jejak #2: Jalan Belok Ambil Wortel! (3x3 Grid + ScratchJr)
// ============================================================================
const Slide06JalanBelok: Page = () => {
  const [step, setStep] = useState<0 | 1 | 2>(2);
  const bunnyIdx = step === 0 ? 6 : step === 1 ? 7 : 4;

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Wah, Wortelnya <Highlight color={CPJ.tealLight}>Belok!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: 'linear-gradient(180deg, #ECFDF5 0%, #FFFBEB 100%)',
            padding: 26,
            display: 'grid',
            gridTemplateColumns: '1fr 310px',
            gap: 28,
            alignItems: 'center',
          }}
        >
          {/* Left: 3x3 Turning Path Grid + Replay Buttons */}
          <div style={{ ...centerCol, gap: 22 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 168px)', gap: 14 }}>
              {Array.from({ length: 9 }).map((_, idx) => {
                const isBunny = idx === bunnyIdx;
                const isCarrot = idx === 4;
                const isPath = idx === 6 || (step >= 1 && idx === 7);
                return (
                  <div
                    key={idx}
                    style={{
                      width: 168,
                      height: 152,
                      borderRadius: 20,
                      background: isCarrot ? '#FEF9C3' : isPath ? '#ECFDF5' : CPJ.white,
                      border: `3px solid ${isBunny ? CPJ.teal : CPJ.charcoal}`,
                      boxShadow: isBunny ? `0 0 0 5px ${CPJ.sunnyBright}` : undefined,
                      ...centerCol,
                    }}
                  >
                    {isBunny && isCarrot ? (
                      <div style={{ ...row, gap: 4 }}>
                        <BunnyPhoto size={86} />
                        <CarrotPhoto size={72} />
                      </div>
                    ) : isBunny ? (
                      <BunnyPhoto size={108} />
                    ) : isCarrot ? (
                      <CarrotPhoto size={104} />
                    ) : idx === 6 ? (
                      <ScratchJrBlockImg dir="right" size={56} />
                    ) : idx === 7 && step >= 1 ? (
                      <ScratchJrBlockImg dir="up" size={56} />
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div style={{ ...row, gap: 14 }}>
              {(
                [
                  { s: 0 as const, label: 'Start' },
                  { s: 1 as const, label: '1. Kanan' },
                  { s: 2 as const, label: '2. Atas' },
                ] as const
              ).map((btn) => {
                const active = step === btn.s;
                return (
                  <button
                    key={btn.s}
                    type="button"
                    className="cpj-card-btn"
                    onClick={() => setStep(btn.s)}
                    style={{
                      padding: '12px 24px',
                      borderRadius: 16,
                      background: active ? CPJ.teal : CPJ.white,
                      color: active ? CPJ.white : CPJ.charcoal,
                      border: `3px solid ${CPJ.charcoal}`,
                      boxShadow: active ? `0 0 0 4px ${CPJ.tealLight}` : CPJ.softShadow,
                      fontFamily: 'var(--osd-font-display)',
                      fontSize: 22,
                      fontWeight: 700,
                    }}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Interlocked ScratchJr Sequence */}
          <div
            style={{
              height: '100%',
              background: CPJ.white,
              borderRadius: 24,
              border: `3px solid ${CPJ.tealLight}`,
              padding: 24,
              ...centerCol,
              gap: 24,
            }}
          >
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, textAlign: 'center' }}>
              Rangkaian Blok:
            </span>
            <div style={{ ...row, gap: 12 }}>
              <ScratchJrCommandCard dir="right" size={108} stepNum={1} label="Kanan" active={step === 1} />
              <ScratchJrCommandCard dir="up" size={108} stepNum={2} label="Atas" active={step === 2} />
            </div>
            <div
              style={{
                padding: '12px 18px',
                borderRadius: 16,
                background: '#EFF6FF',
                border: `2.5px solid ${CPJ.sky}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
                textAlign: 'center',
              }}
            >
              1 Kanan + 1 Atas = Sampai!
            </div>
          </div>
        </div>
      }
      descTitle="Urutan Jalan Belok:"
      bullets={[
        <>
          1. Jalan <InlineHighlight color={CPJ.tealLight}>1 kotak kanan</InlineHighlight>
        </>,
        <>
          2. Belok <InlineHighlight color={CPJ.skyLight}>1 kotak atas</InlineHighlight>
        </>,
        <>
          Dapat <InlineHighlight>wortel segar</InlineHighlight>!
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 07 — Misi Praktik: Game Kelinci & Wortel! (Step-by-Step + Foto Asli)
// ============================================================================
const Slide07MisiKelinci: Page = () => {
  const [commands, setCommands] = useState<(Dir | null)[]>([null, null, null, null]);
  const [bunnyPos, setBunnyPos] = useState<{ r: number; c: number }>({ r: 2, c: 0 });
  const [trail, setTrail] = useState<Record<number, Dir>>({});
  const [activeSlot, setActiveSlot] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [status, setStatus] = useState<'idle' | 'running' | 'won' | 'rock' | 'oops'>('idle');
  const [stepHint, setStepHint] = useState<string>('Petunjuk: 2x Kanan, 2x Atas!');
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  const addCommand = (dir: Dir) => {
    if (isRunning) return;
    const emptyIdx = commands.findIndex((c) => c === null);
    if (emptyIdx === -1) return;
    const next = [...commands];
    next[emptyIdx] = dir;
    setCommands(next);
    setStatus('idle');
    setBunnyPos({ r: 2, c: 0 });
    setTrail({});
    setActiveSlot(null);
    setStepHint('Petunjuk: 2x Kanan, 2x Atas!');
  };

  const handleDropSlot = (e: DragEvent<HTMLButtonElement>, slotIdx: number) => {
    e.preventDefault();
    if (isRunning) return;
    const dir = e.dataTransfer.getData('text/plain') as Dir;
    if (!DIR_META[dir]) return;
    const next = [...commands];
    next[slotIdx] = dir;
    setCommands(next);
    setStatus('idle');
    setBunnyPos({ r: 2, c: 0 });
    setTrail({});
    setActiveSlot(null);
    setStepHint('Petunjuk: 2x Kanan, 2x Atas!');
  };

  const clearSlot = (slotIdx: number) => {
    if (isRunning) return;
    const next = [...commands];
    next[slotIdx] = null;
    setCommands(next);
    setStatus('idle');
    setBunnyPos({ r: 2, c: 0 });
    setTrail({});
    setActiveSlot(null);
    setStepHint('Petunjuk: 2x Kanan, 2x Atas!');
  };

  const runSequence = () => {
    clearTimers();
    const steps = commands
      .map((dir, slotIdx) => (dir ? { dir, slotIdx } : null))
      .filter((s): s is { dir: Dir; slotIdx: number } => s !== null);

    if (steps.length === 0) {
      setStatus('oops');
      setStepHint('Pilih dulu blok panah di atas ya!');
      return;
    }

    setIsRunning(true);
    setStatus('running');
    setBunnyPos({ r: 2, c: 0 });
    setTrail({});
    setActiveSlot(null);
    setStepHint('Kelinci mulai melangkah...');

    let curR = 2;
    let curC = 0;
    const curTrail: Record<number, Dir> = {};
    let hitRock = false;

    steps.forEach((step, idx) => {
      const t = window.setTimeout(() => {
        if (hitRock) return;
        setActiveSlot(step.slotIdx);
        let nr = curR;
        let nc = curC;
        if (step.dir === 'up') nr = Math.max(0, curR - 1);
        if (step.dir === 'down') nr = Math.min(2, curR + 1);
        if (step.dir === 'left') nc = Math.max(0, curC - 1);
        if (step.dir === 'right') nc = Math.min(2, curC + 1);

        // Rock obstacle sits at (r=1, c=1)
        if (nr === 1 && nc === 1) {
          hitRock = true;
          setIsRunning(false);
          setStatus('rock');
          setStepHint(`Langkah ${idx + 1} (${DIR_META[step.dir].label}): Ups, nabrak batu! Lewat pinggir ya!`);
          return;
        }

        curTrail[curR * 3 + curC] = step.dir;
        curR = nr;
        curC = nc;
        setTrail({ ...curTrail });
        setBunnyPos({ r: curR, c: curC });
        setStepHint(`Langkah ${idx + 1}: Jalan ke ${DIR_META[step.dir].label}`);
      }, 240 + idx * 620);
      timersRef.current.push(t);
    });

    const endTimer = window.setTimeout(() => {
      if (hitRock) return;
      setIsRunning(false);
      setActiveSlot(null);
      if (curR === 0 && curC === 2) {
        setStatus('won');
        setStepHint('Hore! Wortel Segar Termakan!');
      } else {
        setStatus('oops');
        setStepHint('Belum sampai! Coba: 2x Kanan, 2x Atas!');
      }
    }, 240 + steps.length * 620 + 260);
    timersRef.current.push(endTimer);
  };

  const resetGame = () => {
    clearTimers();
    setIsRunning(false);
    setCommands([null, null, null, null]);
    setBunnyPos({ r: 2, c: 0 });
    setTrail({});
    setActiveSlot(null);
    setStatus('idle');
    setStepHint('Petunjuk: 2x Kanan, 2x Atas!');
  };

  const bunnyIdx = bunnyPos.r * 3 + bunnyPos.c;

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight>Kelinci &amp; Wortel!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: 'linear-gradient(180deg, #ECFDF5 0%, #FFFBEB 100%)',
            padding: 22,
            display: 'grid',
            gridTemplateColumns: '384px 1fr',
            gap: 24,
            alignItems: 'center',
          }}
        >
          {/* Left: 3x3 Meadow Grid with Real Bunny, Rock, Carrot + Trail Arrows */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 118px)', gap: 10, justifyContent: 'center' }}>
            {Array.from({ length: 9 }).map((_, idx) => {
              const isBunny = idx === bunnyIdx;
              const isCarrot = idx === 2;
              const isRock = idx === 4;
              const trailDir = trail[idx];
              const isVisited = Boolean(trailDir);
              return (
                <div
                  key={idx}
                  style={{
                    width: 118,
                    height: 118,
                    borderRadius: 20,
                    background: isCarrot ? '#FEF9C3' : isRock ? '#E2E8F0' : isVisited ? '#ECFDF5' : CPJ.white,
                    border: `3.5px solid ${isBunny ? (status === 'rock' ? CPJ.coral : CPJ.teal) : CPJ.charcoal}`,
                    boxShadow: isBunny ? `0 0 0 5px ${status === 'rock' ? CPJ.coralLight : CPJ.sunnyBright}` : undefined,
                    ...centerCol,
                  }}
                >
                  {isBunny && isCarrot ? (
                    <div style={{ ...row, gap: 2 }}>
                      <BunnyPhoto size={68} />
                      <CarrotPhoto size={56} />
                    </div>
                  ) : isBunny ? (
                    <BunnyPhoto size={86} />
                  ) : isCarrot ? (
                    <CarrotPhoto size={86} />
                  ) : isRock ? (
                    <RockPhoto size={74} />
                  ) : trailDir ? (
                    <ScratchJrBlockImg dir={trailDir} size={54} />
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Right: Enlarged ScratchJr Blocks + Step-by-Step Sequence */}
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '10px 0' }}>
            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, marginBottom: 12 }}>
                1. Pilih Blok Panah ScratchJr:
              </div>
              <div style={{ ...row, gap: 14 }}>
                {(['up', 'down', 'left', 'right'] as Dir[]).map((d) => (
                  <ScratchJrCommandCard
                    key={d}
                    dir={d}
                    size={112}
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', d)}
                    onClick={() => addCommand(d)}
                  />
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, color: CPJ.muted, marginBottom: 12 }}>
                2. Rangkaian Sekuens 1–4 (Klik untuk Hapus):
              </div>
              <div style={{ ...row, gap: 12 }}>
                {commands.map((cmd, idx) => {
                  const isActiveSlot = activeSlot === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      className="cpj-card-btn"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => handleDropSlot(e, idx)}
                      onClick={() => clearSlot(idx)}
                      style={{
                        width: 120,
                        height: 110,
                        borderRadius: 22,
                        background: isActiveSlot ? '#FEF9C3' : cmd ? '#EFF6FF' : CPJ.white,
                        border: isActiveSlot
                          ? `4px solid ${CPJ.charcoal}`
                          : cmd
                            ? `3.5px solid ${DIR_META[cmd].color}`
                            : `3.5px dashed #94A3B8`,
                        boxShadow: isActiveSlot ? `0 0 0 5px ${CPJ.sunnyBright}, ${CPJ.softShadow}` : cmd ? CPJ.softShadow : 'none',
                        transform: isActiveSlot ? 'scale(1.06)' : 'none',
                        ...centerCol,
                        fontFamily: 'var(--osd-font-display)',
                        fontSize: 30,
                        fontWeight: 700,
                        color: CPJ.muted,
                      }}
                    >
                      {cmd ? <ScratchJrBlockImg dir={cmd} size={76} /> : idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div
                style={{
                  padding: '13px 20px',
                  borderRadius: 18,
                  background: status === 'won' ? '#ECFDF5' : status === 'rock' || status === 'oops' ? '#FEF2F2' : '#FEF9C3',
                  border: `2.5px solid ${status === 'won' ? CPJ.teal : status === 'rock' || status === 'oops' ? CPJ.coral : CPJ.charcoal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 21,
                  fontWeight: 700,
                  ...row,
                  gap: 10,
                }}
              >
                {status === 'won' && <CheckBadgeSvg size={24} />}
                {status === 'rock' && <CrossBadgeSvg size={24} />}
                <span>{stepHint}</span>
              </div>

              <div style={{ ...row, gap: 14 }}>
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={runSequence}
                  style={{
                    flex: 1,
                    padding: '14px 26px',
                    borderRadius: 18,
                    background: CPJ.teal,
                    color: CPJ.white,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 26,
                    fontWeight: 700,
                    ...row,
                    justifyContent: 'center',
                    gap: 10,
                  }}
                >
                  <PlayTriangleSvg size={22} />
                  <span>{isRunning ? 'Berjalan...' : 'Jalan!'}</span>
                </button>
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={resetGame}
                  style={{
                    padding: '14px 24px',
                    borderRadius: 18,
                    background: CPJ.white,
                    color: CPJ.charcoal,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 23,
                    fontWeight: 700,
                    ...row,
                    gap: 8,
                  }}
                >
                  <ResetIconSvg size={22} />
                  <span>Ulang</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      }
      descTitle="3 Langkah Main:"
      bullets={[
        <>
          1. Hindari <InlineHighlight color="#FECACA">batu</InlineHighlight> di tengah
        </>,
        <>
          2. Rangkai <InlineHighlight color={CPJ.skyLight}>4 blok panah</InlineHighlight>
        </>,
        <>
          3. Klik tombol <InlineHighlight color={CPJ.tealLight}>Jalan!</InlineHighlight>
        </>,
      ]}
      mascot={status === 'won' ? 'jump' : 'thumbs-up'}
    />
  );
};

// ============================================================================
// SLIDE 08 — Penutup (Foto Anak Juara Piala + Ringkasan Kelinci & Blok ScratchJr)
// ============================================================================
const Slide08Lencana: Page = () => (
  <StandardSlide
    theme="celebrate"
    title={
      <>
        Keren! Kamu <Highlight color={CPJ.sunnyBright}>Master Urutan!</Highlight>
      </>
    }
    visual={
      <div
        style={{
          width: '100%',
          height: '100%',
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          gridTemplateRows: 'minmax(0, 1fr)',
          gap: 26,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            height: '92%',
            minHeight: 0,
            borderRadius: 28,
            background: '#FEF9C3',
            border: `4px solid ${CPJ.sunny}`,
            boxShadow: CPJ.softShadow,
            padding: 18,
            display: 'grid',
            gridTemplateRows: 'minmax(0, 1fr) auto',
            justifyItems: 'center',
            gap: 14,
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 20, overflow: 'hidden', background: CPJ.white }}>
            <img
              src={imgAnakJuara}
              alt="Anak juara memegang piala emas dengan gembira"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
            />
          </div>
          <div
            style={{
              padding: '10px 26px',
              borderRadius: 18,
              background: CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 27,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Lencana Jagoan Urutan!
          </div>
        </div>

        <div
          style={{
            height: '92%',
            minHeight: 0,
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3px solid ${CPJ.tealLight}`,
            padding: 26,
            ...centerCol,
            justifyContent: 'space-around',
          }}
        >
          <div style={{ ...row, gap: 14 }}>
            <BunnyPhoto size={120} style={{ animation: 'cpj-hop 2.2s ease-in-out infinite' }} />
            <StepArrowConnector color={CPJ.teal} size={34} />
            <CarrotPhoto size={108} />
          </div>

          <div
            style={{
              background: CPJ.white,
              borderRadius: 22,
              border: `3px solid ${CPJ.teal}`,
              padding: '18px 22px',
              ...row,
            }}
          >
            <ScratchJrBlockImg dir="right" size={82} />
            <div style={{ marginLeft: -14 }}>
              <ScratchJrBlockImg dir="right" size={82} />
            </div>
            <div style={{ marginLeft: -14 }}>
              <ScratchJrBlockImg dir="up" size={82} />
            </div>
          </div>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: '#047857' }}>
            Sekuens 1 — 2 — 3 Tersambung!
          </span>
        </div>
      </div>
    }
    descTitle="Kamu Hebat!"
    bullets={[
      <>
        Rangkai blok <InlineHighlight color={CPJ.tealLight}>berurutan</InlineHighlight>
      </>,
      <>
        Baca dari <InlineHighlight color={CPJ.skyLight}>awal ke akhir</InlineHighlight>
      </>,
      <>Siap misi berikutnya!</>,
    ]}
    mascot="jump"
  />
);

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Halo Code Explorer cilik! Di Pertemuan 6 hari ini, Biko punya teman baru: Kelinci lucu!
Misi kita hari ini: merangkai Jejak Langkah Berurutan (Sekuens) dengan blok panah ScratchJr agar kelinci bisa mengambil wortel segar.`,

  `Apa itu Sekuens (Urutan)?
Ajak anak menyusun blok panah ScratchJr satu per satu ke kotak urutan (Kanan, Kanan, Atas), lalu klik tombol Baca untuk mengecek urutan dari Blok 1 sampai Blok 3!`,

  `Bagaimana jurus merangkai blok panah?
Geser atau klik blok ScratchJr ke kiri sampai menyatu rapat ("KLIK! Tersambung Rapat!") dan coba pisahkan lagi supaya anak melihat bedanya.`,

  `Latihan Jejak #1: Kelinci mau jalan lurus mengambil wortel.
Hitungan kotaknya: Kelinci butuh 2 langkah ke kanan, jadi kita rangkai 2 blok Kanan ScratchJr!`,

  `Permainan Cepat! Ayo tebak rangkaian balok mana yang membuat kelinci sampai ke wortel:
Pilihan A (1 Balok Kanan) atau Pilihan B (2 Balok Kanan tersambung rapat)?`,

  `Latihan Jejak #2: Wah, wortelnya belok!
Pertama jalan 1 kotak ke Kanan, lalu belok 1 kotak ke Atas. Hore, kelinci dapat wortel!`,

  `Waktunya praktik Game Kelinci & Wortel!
Hati-hati ada batu penghalang di tengah! Rangkai 4 blok panah ScratchJr menghindari batu (petunjuk: 2x Kanan lalu 2x Atas, atau 2x Atas lalu 2x Kanan), lalu klik Jalan untuk melihat langkahnya satu per satu!`,

  `Selamat untuk semua Master Urutan cilik!
Biko dan Kelinci sangat bangga! Kalian resmi meraih Lencana Jagoan Urutan!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 6 — Jejak Langkah Berurutan',
  createdAt: '2026-11-13T10:15:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Sekuens,
  Slide03JurusMerangkai,
  Slide04JalanLurus,
  Slide05TebakRangkaian,
  Slide06JalanBelok,
  Slide07MisiKelinci,
  Slide08Lencana,
] satisfies Page[];
