import { useEffect, useRef, useState, type CSSProperties, type DragEvent } from 'react';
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
import imgPenjelajahPeta from '../../Gambar/Ai generation.jpg';
import imgAnakKompas from '../../Gambar/Summer Camp (Natural) Website Template _ WIX.jpg';
import imgKompasAnak from '../../assets/pertemuan-5/kompas-anak.jpg';
import imgNaikTangga from '../../assets/pertemuan-5/naik-tangga.jpg';
import imgTurunTangga from '../../assets/pertemuan-5/turun-tangga.jpg';
import imgTanganKiri from '../../assets/pertemuan-5/tangan-kiri.jpg';
import imgTanganKanan from '../../assets/pertemuan-5/tangan-kanan.jpg';
import imgAnakLencana from '../../assets/pertemuan-5/anak-lencana.jpg';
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
// ScratchJr Arrow Block Tokens & Helpers
// ============================================================================
type Dir = 'up' | 'down' | 'left' | 'right';

const DIR_META: Record<Dir, { label: string; color: string; img: string; rotate: number }> = {
  up: { label: 'Atas', color: CPJ.sky, img: imgArrowUp, rotate: 0 },
  down: { label: 'Bawah', color: CPJ.sunny, img: imgArrowDown, rotate: 180 },
  left: { label: 'Kiri', color: CPJ.coral, img: imgArrowLeft, rotate: -90 },
  right: { label: 'Kanan', color: CPJ.teal, img: imgArrowRight, rotate: 90 },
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

const PlayTriangleSvg = ({ size = 20, color = CPJ.white }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <path d="M6 4 L20 12 L6 20 Z" fill={color} stroke={CPJ.charcoal} strokeWidth={2} strokeLinejoin="round" />
  </svg>
);

const ResetIconSvg = ({ size = 20, color = CPJ.charcoal }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <path
      d="M4 12 A8 8 0 1 1 6.5 17.8"
      stroke={color}
      strokeWidth={2.8}
      strokeLinecap="round"
    />
    <path d="M4 7 V12 H9" stroke={color} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CheckBadgeSvg = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <circle cx="14" cy="14" r="12" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M8.5 14.5 L12.2 18.2 L19.8 10.2" stroke={CPJ.white} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Interactive or display ScratchJr Arrow Command Card.
 * Renders as a <button> only when onClick is passed.
 */
const ScratchJrCommandCard = ({
  dir,
  size = 108,
  label,
  active = false,
  onClick,
  draggable = false,
  onDragStart,
}: {
  dir: Dir;
  size?: number;
  label?: string;
  active?: boolean;
  onClick?: () => void;
  draggable?: boolean;
  onDragStart?: (e: DragEvent<HTMLButtonElement>) => void;
}) => {
  const m = DIR_META[dir];
  const imgSize = Math.round(size * 0.68);
  const content = (
    <>
      <ScratchJrBlockImg dir={dir} size={imgSize} />
      {label && (
        <span
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: Math.max(17, Math.round(size * 0.21)),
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
        aria-label={`Arah ${m.label}`}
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
    <div
      style={{
        ...baseStyle,
        boxShadow: active ? `0 0 0 5px ${CPJ.sunnyBright}` : CPJ.softShadow,
      }}
    >
      {content}
    </div>
  );
};

const BikoTokenSvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <circle cx="20" cy="28" r="9" fill="#D97706" stroke={CPJ.charcoal} strokeWidth={3.2} />
    <circle cx="60" cy="28" r="9" fill="#D97706" stroke={CPJ.charcoal} strokeWidth={3.2} />
    <circle cx="40" cy="44" r="24" fill="#F59E0B" stroke={CPJ.charcoal} strokeWidth={3.4} />
    <ellipse cx="40" cy="49" rx="17" ry="14" fill="#FEF3C7" />
    <circle cx="32" cy="43" r="3.4" fill={CPJ.charcoal} />
    <circle cx="48" cy="43" r="3.4" fill={CPJ.charcoal} />
    <circle cx="33" cy="41.8" r="1.1" fill={CPJ.white} />
    <circle cx="49" cy="41.8" r="1.1" fill={CPJ.white} />
    <ellipse cx="40" cy="49" rx="4.5" ry="3.2" fill={CPJ.charcoal} />
    <path d="M34 54.5 Q40 60 46 54.5" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinecap="round" />
  </svg>
);

const StarSvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <path
      d="M40 10 L48 30 L70 32 L53 46 L58 68 L40 56 L22 68 L27 46 L10 32 L32 30 Z"
      fill={CPJ.sunny}
      stroke={CPJ.charcoal}
      strokeWidth={3.8}
      strokeLinejoin="round"
    />
  </svg>
);

const RockSvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <ellipse cx="40" cy="66" rx="28" ry="6.5" fill="#D6CEC2" />
    <path
      d="M14 60 L18 34 L34 20 L56 24 L67 44 L64 60 Z"
      fill="#94A3B8"
      stroke={CPJ.charcoal}
      strokeWidth={3.6}
      strokeLinejoin="round"
    />
    <path d="M20 56 L24 38 L36 27 L48 29 L40 44 L36 56 Z" fill="#CBD5E1" />
  </svg>
);

const StepArrowConnector = ({ color = CPJ.charcoal, size = 32 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" style={{ flexShrink: 0, display: 'block' }}>
    <path d="M6 18 H28 M20 10 L29 18 L20 26" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ============================================================================
// SLIDE 01 — Cover (Foto Petualang Peta + Blok Panah ScratchJr + Kompas)
// ============================================================================
const Slide01Cover: Page = () => (
  <CoverSlide
    title={
      <>
        Komando
        <br />
        <Highlight color={CPJ.sunnyBright}>Panah Ajaib!</Highlight>
      </>
    }
    subtitle="Petualangan Arah Atas, Bawah, Kiri & Kanan"
    previews={[
      {
        label: 'Atas & Bawah',
        borderColor: CPJ.sky,
        visual: (
          <div style={{ ...row, gap: 10 }}>
            <ScratchJrBlockImg dir="up" size={54} />
            <ScratchJrBlockImg dir="down" size={54} />
          </div>
        ),
      },
      {
        label: 'Kiri & Kanan',
        borderColor: CPJ.teal,
        visual: (
          <div style={{ ...row, gap: 10 }}>
            <ScratchJrBlockImg dir="left" size={54} />
            <ScratchJrBlockImg dir="right" size={54} />
          </div>
        ),
      },
      {
        label: 'Kompas Arah',
        borderColor: CPJ.sunny,
        visual: (
          <img
            src={imgKompasAnak}
            alt="Tangan menunjuk kompas arah"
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
          gridTemplateRows: 'minmax(0, 1fr) auto',
          gap: 18,
        }}
      >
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
            src={imgPenjelajahPeta}
            alt="Dua anak petualang membaca peta bersama"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 20%',
              display: 'block',
            }}
          />
        </div>

        {/* 4 ScratchJr Arrow Blocks Strip */}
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
// SLIDE 02 — Kenalan Sama 4 Panah Ajaib (Blok ScratchJr + Anak Kompas)
// ============================================================================
const Slide02CrossPad: Page = () => {
  const [selected, setSelected] = useState<Dir>('up');
  const activeMeta = DIR_META[selected];

  const dirMeaning: Record<Dir, string> = {
    up: 'Melangkah naik ke atas 1 kotak',
    down: 'Melangkah turun ke bawah 1 kotak',
    left: 'Bergerak ke arah kiri 1 kotak',
    right: 'Bergerak ke arah kanan 1 kotak',
  };

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Ini <Highlight color={CPJ.sunnyBright}>4 Panah Ajaib</Highlight> Kita!
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            minHeight: 0,
            borderRadius: 24,
            background: 'linear-gradient(180deg, #FFFDF7 0%, #EFF6FF 100%)',
            padding: 20,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '170px 236px 170px',
              gridTemplateRows: '150px 212px 150px',
              alignItems: 'center',
              justifyItems: 'center',
              gap: 10,
            }}
          >
            <div />
            <ScratchJrCommandCard dir="up" size={114} label="Atas" active={selected === 'up'} onClick={() => setSelected('up')} />
            <div />

            <ScratchJrCommandCard dir="left" size={114} label="Kiri" active={selected === 'left'} onClick={() => setSelected('left')} />

            <div
              style={{
                width: 204,
                height: 204,
                borderRadius: '50%',
                background: '#FEF9C3',
                border: `4px solid ${CPJ.charcoal}`,
                boxShadow: CPJ.softShadow,
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <img
                src={imgAnakKompas}
                alt="Anak memegang kompas penunjuk arah"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 25%', display: 'block' }}
              />
            </div>

            <ScratchJrCommandCard dir="right" size={114} label="Kanan" active={selected === 'right'} onClick={() => setSelected('right')} />

            <div />
            <ScratchJrCommandCard dir="down" size={114} label="Bawah" active={selected === 'down'} onClick={() => setSelected('down')} />
            <div />
          </div>

          <div
            style={{
              padding: '14px 32px',
              borderRadius: 20,
              background: CPJ.white,
              border: `3px solid ${activeMeta.color}`,
              boxShadow: CPJ.softShadow,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 27,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            {activeMeta.label}: {dirMeaning[selected]}
          </div>
        </div>
      }
      descTitle={
        <>
          Arah: <Highlight color={CPJ.sunnyBright}>{activeMeta.label}</Highlight>
        </>
      }
      bullets={[
        <>
          <InlineHighlight color={CPJ.skyLight}>Atas</InlineHighlight>: langkah naik
        </>,
        <>
          <InlineHighlight>Bawah</InlineHighlight>: langkah turun
        </>,
        <>
          <InlineHighlight color="#FECACA">Kiri</InlineHighlight> &amp; <InlineHighlight color={CPJ.tealLight}>Kanan</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 03 — Arah Atas & Bawah (Foto Asli Naik & Turun Tangga + ScratchJr)
// ============================================================================
const Slide03AtasBawah: Page = () => (
  <StandardSlide
    theme="mintSky"
    title={
      <>
        Naik ke <Highlight color={CPJ.skyLight}>Atas</Highlight>, Turun ke <Highlight>Bawah</Highlight>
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
        {/* Kartu 1: Atas = Naik */}
        <div
          style={{
            height: '100%',
            minHeight: 0,
            borderRadius: 28,
            background: '#EFF6FF',
            border: `3px solid ${CPJ.skyLight}`,
            padding: 22,
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr) auto',
            justifyItems: 'center',
            gap: 14,
            overflow: 'hidden',
          }}
        >
          <div style={{ ...row, gap: 14 }}>
            <ScratchJrCommandCard dir="up" size={76} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700 }}>
              Atas = Naik
            </span>
          </div>

          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              minHeight: 0,
              borderRadius: 22,
              border: `3px solid ${CPJ.sky}`,
              overflow: 'hidden',
              background: CPJ.white,
            }}
          >
            <img
              src={imgNaikTangga}
              alt="Anak berjalan naik tangga ke atas"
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

          <span style={{ fontSize: 23, fontWeight: 700, color: CPJ.charcoal }}>
            Seperti melangkah naik tangga
          </span>
        </div>

        {/* Kartu 2: Bawah = Turun */}
        <div
          style={{
            height: '100%',
            minHeight: 0,
            borderRadius: 28,
            background: '#FEF9C3',
            border: `3px solid ${CPJ.sunnyLight}`,
            padding: 22,
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr) auto',
            justifyItems: 'center',
            gap: 14,
            overflow: 'hidden',
          }}
        >
          <div style={{ ...row, gap: 14 }}>
            <ScratchJrCommandCard dir="down" size={76} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700 }}>
              Bawah = Turun
            </span>
          </div>

          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              minHeight: 0,
              borderRadius: 22,
              border: `3px solid ${CPJ.sunny}`,
              overflow: 'hidden',
              background: CPJ.white,
            }}
          >
            <img
              src={imgTurunTangga}
              alt="Anak melangkah turun dari tangga"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 55%',
                display: 'block',
              }}
            />
          </div>

          <span style={{ fontSize: 23, fontWeight: 700, color: CPJ.charcoal }}>
            Seperti berjalan turun tangga
          </span>
        </div>
      </div>
    }
    descTitle="Naik & Turun"
    bullets={[
      <>
        <InlineHighlight color={CPJ.skyLight}>Atas</InlineHighlight>: melangkah naik
      </>,
      <>
        <InlineHighlight>Bawah</InlineHighlight>: melangkah turun
      </>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 04 — Arah Kiri & Kanan (Foto Angkat Tangan Kiri/Kanan + ScratchJr)
// ============================================================================
const Slide04KiriKanan: Page = () => (
  <StandardSlide
    theme="lavenderPeach"
    title={
      <>
        Arah <Highlight color={CPJ.coralLight}>Kiri</Highlight> &amp; <Highlight color={CPJ.tealLight}>Kanan</Highlight>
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
        {/* Kiri */}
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
            justifyItems: 'center',
            gap: 14,
            overflow: 'hidden',
          }}
        >
          <div style={{ ...row, gap: 14 }}>
            <ScratchJrCommandCard dir="left" size={76} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>
              Arah Kiri
            </span>
          </div>

          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              minHeight: 0,
              borderRadius: 22,
              border: `3px solid ${CPJ.coral}`,
              overflow: 'hidden',
              background: CPJ.white,
            }}
          >
            <img
              src={imgTanganKiri}
              alt="Siswa mengangkat tangan sebelah kiri"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 28%',
                display: 'block',
              }}
            />
          </div>

          <span style={{ fontSize: 23, fontWeight: 700, color: CPJ.charcoal }}>
            Ikuti arah tangan kirimu
          </span>
        </div>

        {/* Kanan */}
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
            justifyItems: 'center',
            gap: 14,
            overflow: 'hidden',
          }}
        >
          <div style={{ ...row, gap: 14 }}>
            <ScratchJrCommandCard dir="right" size={76} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>
              Arah Kanan
            </span>
          </div>

          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              minHeight: 0,
              borderRadius: 22,
              border: `3px solid ${CPJ.teal}`,
              overflow: 'hidden',
              background: CPJ.white,
            }}
          >
            <img
              src={imgTanganKanan}
              alt="Siswa mengangkat tangan sebelah kanan"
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

          <span style={{ fontSize: 23, fontWeight: 700, color: CPJ.charcoal }}>
            Ikuti arah tangan kananmu
          </span>
        </div>
      </div>
    }
    descTitle="Kiri & Kanan"
    bullets={[
      <>
        <InlineHighlight color="#FECACA">Kiri</InlineHighlight>: arah ke kiri layar
      </>,
      <>
        <InlineHighlight color={CPJ.tealLight}>Kanan</InlineHighlight>: arah ke kanan layar
      </>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 05 — Permainan Cepat: Grid Peta seperti Slide 6 (Ayo Tebak Arah!)
// ============================================================================
const Slide05TebakArah: Page = () => {
  const [choice, setChoice] = useState<'left' | 'right' | null>(null);
  const [bikoCol, setBikoCol] = useState<number>(0); // 0=start, 1=middle, 2=star
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleChoose = (dir: 'left' | 'right') => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setChoice(dir);
    setBikoCol(0);
    if (dir === 'right') {
      timerRef.current = window.setTimeout(() => {
        setBikoCol(1);
        timerRef.current = window.setTimeout(() => {
          setBikoCol(2);
        }, 380);
      }, 180);
    }
  };

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Biko Harus <Highlight color={CPJ.pinkLight}>Jalan ke Mana?</Highlight>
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
            gap: 20,
          }}
        >
          {/* Clear Tile Grid Map (Same Visual Language as Slide 6) */}
          <div
            style={{
              background: 'linear-gradient(180deg, #EFF6FF 0%, #FFFDF7 100%)',
              borderRadius: 24,
              border: `3px solid ${CPJ.charcoal}`,
              padding: '18px 24px',
              ...centerCol,
              gap: 10,
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 188px)', gap: 14 }}>
              {[0, 1, 2].map((col) => {
                const isBikoHere = bikoCol === col;
                const isStar = col === 2;
                const isVisited = choice === 'right' && col < bikoCol;
                const showOopsLeft = choice === 'left' && col === 0;
                return (
                  <div
                    key={col}
                    style={{
                      width: 188,
                      height: 136,
                      borderRadius: 22,
                      background: isStar ? '#FEF9C3' : showOopsLeft ? '#FEF2F2' : isVisited ? '#ECFDF5' : CPJ.white,
                      border: `3.5px solid ${showOopsLeft ? CPJ.coral : isBikoHere ? CPJ.teal : CPJ.charcoal}`,
                      boxShadow: isBikoHere ? `0 0 0 5px ${showOopsLeft ? CPJ.coralLight : CPJ.sunnyBright}` : undefined,
                      ...centerCol,
                      gap: 4,
                    }}
                  >
                    {isBikoHere && isStar ? (
                      <div style={{ ...row, gap: 6 }}>
                        <BikoTokenSvg size={64} />
                        <StarSvg size={54} />
                      </div>
                    ) : isBikoHere ? (
                      <div style={{ ...row, gap: 6 }}>
                        {showOopsLeft && <ScratchJrBlockImg dir="left" size={44} />}
                        <BikoTokenSvg size={72} />
                      </div>
                    ) : isStar ? (
                      <StarSvg size={68} />
                    ) : isVisited ? (
                      <ScratchJrBlockImg dir="right" size={56} />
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

          {/* Two Interactive ScratchJr Choice Cards */}
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => handleChoose('left')}
              style={{
                borderRadius: 28,
                background: choice === 'left' ? '#FEF2F2' : CPJ.white,
                border: `4px solid ${choice === 'left' ? CPJ.coral : CPJ.charcoal}`,
                boxShadow: choice === 'left' ? `0 0 0 5px ${CPJ.coralLight}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '18px 28px',
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 20, fontWeight: 800, color: '#B91C1C', letterSpacing: '0.05em' }}>
                PILIHAN A
              </span>
              <ScratchJrBlockImg dir="left" size={108} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: CPJ.charcoal }}>
                Ke Kiri
              </span>
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => handleChoose('right')}
              style={{
                borderRadius: 28,
                background: choice === 'right' ? '#ECFDF5' : CPJ.white,
                border: `4px solid ${choice === 'right' ? CPJ.teal : CPJ.charcoal}`,
                boxShadow: choice === 'right' ? `0 0 0 5px ${CPJ.tealLight}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '18px 28px',
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 20, fontWeight: 800, color: '#047857', letterSpacing: '0.05em' }}>
                PILIHAN B
              </span>
              <ScratchJrBlockImg dir="right" size={108} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: CPJ.charcoal }}>
                Ke Kanan
              </span>
            </button>
          </div>

          {/* Feedback Strip */}
          <div
            style={{
              padding: '14px 24px',
              borderRadius: 20,
              background: choice === 'right' ? '#ECFDF5' : choice === 'left' ? '#FEF2F2' : '#FEF9C3',
              border: `3px solid ${choice === 'right' ? CPJ.teal : choice === 'left' ? CPJ.coral : CPJ.charcoal}`,
              ...row,
              justifyContent: 'center',
              gap: 12,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 27,
              fontWeight: 700,
              color: choice === 'right' ? '#047857' : choice === 'left' ? '#B91C1C' : CPJ.charcoal,
            }}
          >
            {choice === 'right' && (
              <>
                <CheckBadgeSvg size={28} />
                <span>Benar! 2x ke Kanan sampai ke Bintang!</span>
              </>
            )}
            {choice === 'left' && <span>Buntu! Bintangnya ada di sebelah kanan!</span>}
            {choice === null && <span>Pilih Pilihan A atau Pilihan B!</span>}
          </div>
        </div>
      }
      descTitle={choice === 'right' ? 'Benar Sekali!' : choice === 'left' ? 'Coba Lagi!' : 'Ayo Tebak!'}
      bullets={[
        <>
          Lihat letak <InlineHighlight>Bintang</InlineHighlight>
        </>,
        <>
          Pilih <InlineHighlight color={CPJ.skyLight}>A</InlineHighlight> atau <InlineHighlight color={CPJ.tealLight}>B</InlineHighlight>
        </>,
      ]}
      mascot={choice === 'right' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 06 — Peta Kotak 2D (Grid 3x3 + Blok Panah ScratchJr)
// ============================================================================
const Slide06PetaKotak: Page = () => {
  const [step, setStep] = useState<0 | 1 | 2>(2);
  const bikoIndex = step === 0 ? 6 : step === 1 ? 7 : 4;

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Jalan di <Highlight color={CPJ.tealLight}>Peta Kotak</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: 'linear-gradient(180deg, #EFF6FF 0%, #FFFBEB 100%)',
            padding: 26,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 176px)', gap: 16 }}>
            {Array.from({ length: 9 }).map((_, idx) => {
              const isBikoHere = idx === bikoIndex;
              const isStar = idx === 4;
              const isVisited = idx === 6 || (step >= 1 && idx === 7);
              return (
                <div
                  key={idx}
                  style={{
                    width: 176,
                    height: 164,
                    borderRadius: 22,
                    background: isStar ? '#FEF9C3' : isVisited ? '#ECFDF5' : CPJ.white,
                    border: `3.5px solid ${isBikoHere ? CPJ.teal : CPJ.charcoal}`,
                    boxShadow: isBikoHere ? `0 0 0 5px ${CPJ.sunnyBright}` : undefined,
                    ...centerCol,
                  }}
                >
                  {isBikoHere ? (
                    isStar ? (
                      <div style={{ ...row, gap: 6 }}>
                        <BikoTokenSvg size={68} />
                        <StarSvg size={58} />
                      </div>
                    ) : (
                      <BikoTokenSvg size={78} />
                    )
                  ) : isStar ? (
                    <StarSvg size={74} />
                  ) : idx === 6 ? (
                    <ScratchJrBlockImg dir="right" size={58} />
                  ) : idx === 7 && step >= 1 ? (
                    <ScratchJrBlockImg dir="up" size={58} />
                  ) : null}
                </div>
              );
            })}
          </div>

          <div style={{ ...row, gap: 18 }}>
            {(
              [
                { s: 0 as const, label: 'Mulai' },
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
                    padding: '14px 32px',
                    borderRadius: 18,
                    background: active ? CPJ.teal : CPJ.white,
                    color: active ? CPJ.white : CPJ.charcoal,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: active ? `0 0 0 4px ${CPJ.tealLight}` : CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 25,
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
      descTitle="1 Panah = 1 Kotak"
      bullets={[
        <>
          Langkah 1: <InlineHighlight color={CPJ.tealLight}>1 Kanan</InlineHighlight>
        </>,
        <>
          Langkah 2: <InlineHighlight color={CPJ.skyLight}>1 Atas</InlineHighlight>
        </>,
        <>
          Sampai ke <InlineHighlight>Bintang</InlineHighlight>!
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 07 — Tips Komandan: Biar Tidak Nyasar! (Puzzle Panah Interaktif)
// ============================================================================
const PUZZLE_PIECES: { id: 'right' | 'up'; num: number; label: string; color: string }[] = [
  { id: 'right', num: 1, label: '1. Kanan', color: CPJ.teal },
  { id: 'up', num: 2, label: '2. Atas', color: CPJ.sky },
];

const Slide07JurusKomando: Page = () => {
  const [stepCount, setStepCount] = useState<1 | 2>(1);
  const [slots, setSlots] = useState<[('right' | 'up') | null, ('right' | 'up') | null]>([null, null]);

  const placePiece = (piece: 'right' | 'up', targetIdx?: 0 | 1) => {
    setSlots((prev) => {
      const next: [('right' | 'up') | null, ('right' | 'up') | null] = [...prev];
      // Prevent duplicate piece: remove if already in another slot
      if (next[0] === piece) next[0] = null;
      if (next[1] === piece) next[1] = null;

      if (targetIdx !== undefined) {
        next[targetIdx] = piece;
      } else {
        const emptyIdx = next[0] === null ? 0 : next[1] === null ? 1 : -1;
        if (emptyIdx !== -1) next[emptyIdx] = piece;
      }
      return next;
    });
  };

  const clearPuzzleSlot = (idx: 0 | 1) => {
    setSlots((prev) => {
      const next: [('right' | 'up') | null, ('right' | 'up') | null] = [...prev];
      next[idx] = null;
      return next;
    });
  };

  const handlePuzzleDrop = (e: DragEvent<HTMLButtonElement>, idx: 0 | 1) => {
    e.preventDefault();
    const val = e.dataTransfer.getData('text/plain');
    if (val === 'right' || val === 'up') {
      placePiece(val, idx);
    }
  };

  const bothPlaced = slots[0] !== null && slots[1] !== null;
  const isPerfectOrder = slots[0] === 'right' && slots[1] === 'up';

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Rahasia Biar <Highlight>Tidak Nyasar!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            minHeight: 0,
            display: 'grid',
            gridTemplateColumns: '0.9fr 1.1fr',
            gridTemplateRows: 'minmax(0, 1fr)',
            gap: 24,
          }}
        >
          {/* Card 1: Count steps + real compass pointing */}
          <div
            style={{
              height: '100%',
              minHeight: 0,
              borderRadius: 28,
              background: '#EFF6FF',
              border: `3px solid ${CPJ.skyLight}`,
              padding: 20,
              display: 'grid',
              gridTemplateRows: 'auto minmax(0, 1fr) auto auto',
              justifyItems: 'center',
              gap: 12,
              overflow: 'hidden',
            }}
          >
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>
              1. Hitung Kotaknya
            </span>

            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                minHeight: 0,
                borderRadius: 20,
                border: `3px solid ${CPJ.sky}`,
                overflow: 'hidden',
                background: CPJ.white,
              }}
            >
              <img
                src={imgKompasAnak}
                alt="Tangan menunjuk arah pada kompas"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>

            <div style={{ ...row, gap: 10 }}>
              <div style={{ width: 72, height: 72, borderRadius: 16, background: '#EFF6FF', border: `3px solid ${CPJ.charcoal}`, ...centerCol }}>
                <BikoTokenSvg size={44} />
              </div>
              <StepArrowConnector color={CPJ.sky} size={22} />
              {([1, 2] as const).map((n) => (
                <button
                  key={n}
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setStepCount(n)}
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: 16,
                    background: stepCount === n ? CPJ.sunnyBright : CPJ.white,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: stepCount === n ? `0 0 0 4px ${CPJ.sky}` : CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 32,
                    fontWeight: 700,
                    ...centerCol,
                  }}
                >
                  {n}
                </button>
              ))}
            </div>

            <span style={{ fontSize: 21, fontWeight: 700, color: CPJ.muted }}>
              Tunjuk pelan-pelan: Langkah {stepCount}
            </span>
          </div>

          {/* Card 2: Interactive Snap Puzzle Workspace */}
          <div
            style={{
              height: '100%',
              minHeight: 0,
              borderRadius: 28,
              background: '#ECFDF5',
              border: `3px solid ${CPJ.tealLight}`,
              padding: 20,
              display: 'grid',
              gridTemplateRows: 'auto auto minmax(0, 1fr) auto',
              justifyItems: 'center',
              gap: 14,
              overflow: 'hidden',
            }}
          >
            <div style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>
                2. Sambung Puzzle!
              </span>
              {(slots[0] || slots[1]) && (
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setSlots([null, null])}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 12,
                    background: CPJ.white,
                    border: `2.5px solid ${CPJ.charcoal}`,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 18,
                    fontWeight: 700,
                  }}
                >
                  Ulang
                </button>
              )}
            </div>

            {/* Draggable / Clickable Pieces Tray */}
            <div style={{ width: '100%', ...centerCol, gap: 8 }}>
              <span style={{ fontSize: 18, fontWeight: 800, color: CPJ.muted }}>
                Geser atau klik blok 1 &amp; 2 di bawah:
              </span>
              <div style={{ ...row, gap: 16 }}>
                {PUZZLE_PIECES.map((piece) => {
                  const used = slots[0] === piece.id || slots[1] === piece.id;
                  return (
                    <button
                      key={piece.id}
                      type="button"
                      draggable
                      className="cpj-card-btn"
                      onDragStart={(e) => e.dataTransfer.setData('text/plain', piece.id)}
                      onClick={() => placePiece(piece.id)}
                      style={{
                        padding: '10px 18px',
                        borderRadius: 18,
                        background: used ? '#E2E8F0' : CPJ.white,
                        opacity: used ? 0.55 : 1,
                        border: `3px solid ${piece.color}`,
                        boxShadow: used ? 'none' : CPJ.softShadow,
                        ...row,
                        gap: 10,
                        fontFamily: 'var(--osd-font-display)',
                        fontSize: 22,
                        fontWeight: 700,
                        color: CPJ.charcoal,
                      }}
                    >
                      <ScratchJrBlockImg dir={piece.id} size={58} />
                      <span>{piece.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Puzzle Snap Track where Block 1 & Block 2 physically lock together */}
            <div
              style={{
                width: '100%',
                height: '100%',
                minHeight: 0,
                background: CPJ.white,
                borderRadius: 24,
                border: `3px solid ${isPerfectOrder ? CPJ.teal : CPJ.charcoal}`,
                padding: 16,
                ...centerCol,
                gap: 8,
              }}
            >
              <div style={{ ...row, justifyContent: 'center', alignItems: 'center' }}>
                {([0, 1] as const).map((slotIdx) => {
                  const placed = slots[slotIdx];
                  const interlockMargin = slotIdx === 1 && slots[0] && slots[1] ? -16 : slotIdx === 1 ? 12 : 0;
                  return (
                    <button
                      key={slotIdx}
                      type="button"
                      className="cpj-card-btn"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => handlePuzzleDrop(e, slotIdx)}
                      onClick={() => clearPuzzleSlot(slotIdx)}
                      aria-label={`Slot puzzle ${slotIdx + 1}`}
                      style={{
                        marginLeft: interlockMargin,
                        padding: placed ? 4 : '12px 18px',
                        minWidth: placed ? undefined : 124,
                        height: placed ? undefined : 112,
                        borderRadius: 20,
                        background: placed ? 'transparent' : '#F8FAFC',
                        border: placed ? 'none' : `3.5px dashed #94A3B8`,
                        ...centerCol,
                        fontFamily: 'var(--osd-font-display)',
                        fontSize: 22,
                        fontWeight: 700,
                        color: CPJ.muted,
                        transition: 'margin-left 220ms ease',
                      }}
                    >
                      {placed ? (
                        <ScratchJrBlockImg dir={placed} size={108} />
                      ) : (
                        <span>Blok {slotIdx + 1}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Feedback Banner */}
            <div
              style={{
                width: '100%',
                padding: '11px 16px',
                borderRadius: 16,
                background: isPerfectOrder ? '#ECFDF5' : bothPlaced ? '#FEF2F2' : '#FEF9C3',
                border: `2.5px solid ${isPerfectOrder ? CPJ.teal : bothPlaced ? CPJ.coral : CPJ.sunny}`,
                ...row,
                justifyContent: 'center',
                gap: 8,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 21,
                fontWeight: 700,
                color: CPJ.charcoal,
              }}
            >
              {isPerfectOrder && <CheckBadgeSvg size={22} />}
              <span>
                {isPerfectOrder
                  ? 'Tersambung Pas! 1. Kanan -> 2. Atas!'
                  : bothPlaced
                    ? 'Sudah tersambung! Tukar urutannya: 1. Kanan dulu!'
                    : 'Sambung blok 1 dan 2 seperti puzzle!'}
              </span>
            </div>
          </div>
        </div>
      }
      descTitle="Tips Komandan:"
      bullets={[
        <>
          Hitung kotak <InlineHighlight color={CPJ.skyLight}>pelan-pelan</InlineHighlight>
        </>,
        <>
          Sambung blok <InlineHighlight color={CPJ.tealLight}>seperti puzzle</InlineHighlight>
        </>,
        <>Cek urutan sebelum jalan</>,
      ]}
      mascot={isPerfectOrder ? 'jump' : 'thumbs-up'}
    />
  );
};

// ============================================================================
// SLIDE 08 — Misi Praktik: Bantu Biko Ambil Bintang! (Blok Besar + Jalan Langkah Demi Langkah)
// ============================================================================
const Slide08MisiAmbilBintang: Page = () => {
  const [commands, setCommands] = useState<(Dir | null)[]>([null, null, null]);
  const [bikoPos, setBikoPos] = useState<{ r: number; c: number }>({ r: 2, c: 0 });
  const [trail, setTrail] = useState<Record<number, Dir>>({});
  const [activeSlot, setActiveSlot] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [status, setStatus] = useState<'idle' | 'running' | 'won' | 'rock' | 'oops'>('idle');
  const [stepHint, setStepHint] = useState<string>('Petunjuk: 2x Kanan, 1x Atas!');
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
    setBikoPos({ r: 2, c: 0 });
    setTrail({});
    setActiveSlot(null);
    setStepHint('Petunjuk: 2x Kanan, 1x Atas!');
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
    setBikoPos({ r: 2, c: 0 });
    setTrail({});
    setActiveSlot(null);
    setStepHint('Petunjuk: 2x Kanan, 1x Atas!');
  };

  const clearSlot = (slotIdx: number) => {
    if (isRunning) return;
    const next = [...commands];
    next[slotIdx] = null;
    setCommands(next);
    setStatus('idle');
    setBikoPos({ r: 2, c: 0 });
    setTrail({});
    setActiveSlot(null);
    setStepHint('Petunjuk: 2x Kanan, 1x Atas!');
  };

  const runCommands = () => {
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
    setBikoPos({ r: 2, c: 0 });
    setTrail({});
    setActiveSlot(null);
    setStepHint('Biko mulai melangkah...');

    let curR = 2;
    let curC = 0;
    const curTrail: Record<number, Dir> = {};
    let blockedByRock = false;
    let executedSteps = 0;

    steps.forEach((step, idx) => {
      const delay = 260 + idx * 680;
      const t = window.setTimeout(() => {
        if (blockedByRock) return;
        setActiveSlot(step.slotIdx);
        let nr = curR;
        let nc = curC;
        if (step.dir === 'up') nr = Math.max(0, curR - 1);
        if (step.dir === 'down') nr = Math.min(2, curR + 1);
        if (step.dir === 'left') nc = Math.max(0, curC - 1);
        if (step.dir === 'right') nc = Math.min(2, curC + 1);

        // Rock obstacle sits at (r=1, c=0)
        if (nr === 1 && nc === 0) {
          blockedByRock = true;
          setIsRunning(false);
          setStatus('rock');
          setStepHint(`Langkah ${idx + 1} (${DIR_META[step.dir].label}): Aduh, ada Batu!`);
          return;
        }

        curTrail[curR * 3 + curC] = step.dir;
        curR = nr;
        curC = nc;
        executedSteps = idx + 1;
        setTrail({ ...curTrail });
        setBikoPos({ r: curR, c: curC });
        setStepHint(`Langkah ${idx + 1}: Jalan ke ${DIR_META[step.dir].label}`);
      }, delay);
      timersRef.current.push(t);
    });

    const finishDelay = 260 + steps.length * 680 + 260;
    const endTimer = window.setTimeout(() => {
      if (blockedByRock || executedSteps === 0) return;
      setIsRunning(false);
      setActiveSlot(null);
      if (curR === 1 && curC === 2) {
        setStatus('won');
        setStepHint('Yeay! Biko dapat Bintang!');
      } else {
        setStatus('oops');
        setStepHint('Belum pas! Coba: 2x Kanan, 1x Atas!');
      }
    }, finishDelay);
    timersRef.current.push(endTimer);
  };

  const resetGame = () => {
    clearTimers();
    setIsRunning(false);
    setCommands([null, null, null]);
    setBikoPos({ r: 2, c: 0 });
    setTrail({});
    setActiveSlot(null);
    setStatus('idle');
    setStepHint('Petunjuk: 2x Kanan, 1x Atas!');
  };

  const bikoIdx = bikoPos.r * 3 + bikoPos.c;

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight>Ambil Bintang Emas!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: 'linear-gradient(180deg, #EFF6FF 0%, #FFFBEB 100%)',
            padding: 22,
            display: 'grid',
            gridTemplateColumns: '384px 1fr',
            gap: 26,
            alignItems: 'center',
          }}
        >
          {/* Left: 3x3 Adventure Map with Step-by-Step Trail Arrows */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 118px)', gap: 10, justifyContent: 'center' }}>
            {Array.from({ length: 9 }).map((_, idx) => {
              const isBiko = idx === bikoIdx;
              const isStar = idx === 5;
              const isObstacle = idx === 3;
              const trailDir = trail[idx];
              const isVisited = Boolean(trailDir);
              return (
                <div
                  key={idx}
                  style={{
                    width: 118,
                    height: 118,
                    borderRadius: 20,
                    background: isStar ? '#FEF9C3' : isObstacle ? '#E2E8F0' : isVisited ? '#ECFDF5' : CPJ.white,
                    border: `3.5px solid ${isBiko ? (status === 'rock' ? CPJ.coral : CPJ.teal) : CPJ.charcoal}`,
                    boxShadow: isBiko ? `0 0 0 5px ${status === 'rock' ? CPJ.coralLight : CPJ.sunnyBright}` : undefined,
                    ...centerCol,
                    position: 'relative',
                  }}
                >
                  {isBiko && isStar ? (
                    <div style={{ ...row, gap: 4 }}>
                      <BikoTokenSvg size={48} />
                      <StarSvg size={42} />
                    </div>
                  ) : isBiko ? (
                    <BikoTokenSvg size={64} />
                  ) : isStar ? (
                    <StarSvg size={60} />
                  ) : isObstacle ? (
                    <RockSvg size={54} />
                  ) : trailDir ? (
                    <ScratchJrBlockImg dir={trailDir} size={56} />
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Right: Bigger ScratchJr Arrow Command Blocks + Step-by-Step Highlight */}
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '8px 0' }}>
            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, marginBottom: 12 }}>
                1. Pilih Blok Panah ScratchJr:
              </div>
              <div style={{ ...row, gap: 14 }}>
                {(['up', 'down', 'left', 'right'] as Dir[]).map((d) => (
                  <ScratchJrCommandCard
                    key={d}
                    dir={d}
                    size={114}
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', d)}
                    onClick={() => addCommand(d)}
                  />
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, color: CPJ.muted, marginBottom: 12 }}>
                2. Urutan Perintah (Klik untuk Hapus):
              </div>
              <div style={{ ...row, gap: 16 }}>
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
                        width: 146,
                        height: 124,
                        borderRadius: 24,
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
                        fontSize: 32,
                        fontWeight: 700,
                        color: CPJ.muted,
                      }}
                    >
                      {cmd ? <ScratchJrBlockImg dir={cmd} size={88} /> : idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div
                style={{
                  ...row,
                  gap: 10,
                  padding: '13px 20px',
                  borderRadius: 18,
                  background: status === 'won' ? '#ECFDF5' : status === 'oops' || status === 'rock' ? '#FEF2F2' : '#FEF9C3',
                  border: `2.5px solid ${status === 'won' ? CPJ.teal : status === 'oops' || status === 'rock' ? CPJ.coral : CPJ.charcoal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                {status === 'won' && <CheckBadgeSvg size={24} />}
                <span>{stepHint}</span>
              </div>

              <div style={{ ...row, gap: 14 }}>
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={runCommands}
                  style={{
                    flex: 1,
                    ...row,
                    justifyContent: 'center',
                    gap: 10,
                    padding: '14px 26px',
                    borderRadius: 18,
                    background: CPJ.teal,
                    color: CPJ.white,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 26,
                    fontWeight: 700,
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
                    ...row,
                    gap: 8,
                    padding: '14px 24px',
                    borderRadius: 18,
                    background: CPJ.white,
                    color: CPJ.charcoal,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 23,
                    fontWeight: 700,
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
          1. Lihat letak <InlineHighlight>bintang</InlineHighlight>
        </>,
        <>
          2. Susun <InlineHighlight color={CPJ.skyLight}>blok panah</InlineHighlight>
        </>,
        <>
          3. Klik tombol <InlineHighlight color={CPJ.tealLight}>Jalan!</InlineHighlight>
        </>,
      ]}
      mascot={status === 'won' ? 'jump' : 'wave'}
    />
  );
};

// ============================================================================
// SLIDE 09 — Penutup (Satu Foto Anak Laki-Laki dengan Lencana)
// ============================================================================
const Slide09Lencana: Page = () => (
  <StandardSlide
    theme="celebrate"
    title={
      <>
        Hebat! Kamu <Highlight color={CPJ.sunnyBright}>Komandan Arah!</Highlight>
      </>
    }
    visual={
      <div
        style={{
          width: '100%',
          height: '100%',
          minHeight: 0,
          ...centerCol,
        }}
      >
        <div
          style={{
            width: '72%',
            height: '94%',
            minHeight: 0,
            borderRadius: 30,
            background: 'linear-gradient(180deg, #FEF9C3 0%, #ECFDF5 100%)',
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
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              minHeight: 0,
              borderRadius: 22,
              overflow: 'hidden',
              background: '#0F4C3A',
            }}
          >
            <img
              src={imgAnakLencana}
              alt="Anak laki-laki memakai medali lencana juara"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </div>
          <div
            style={{
              padding: '10px 28px',
              borderRadius: 18,
              background: CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 30,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Lencana Komandan Arah!
          </div>
        </div>
      </div>
    }
    descTitle="Kamu Hebat!"
    bullets={[
      <>
        Kenal <InlineHighlight color={CPJ.skyLight}>4 arah panah</InlineHighlight>
      </>,
      <>
        Bisa hitung <InlineHighlight color={CPJ.tealLight}>kotak peta</InlineHighlight>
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
  `Halo Code Explorer cilik! Di Pertemuan 5 ini, Biko memakai topi petualang dan kompas emas!
Misi kita hari ini: mengenal 4 panah ajaib ScratchJr (Atas, Bawah, Kiri, Kanan) dan membantu Biko melangkah di peta kotak mengambil bintang emas.`,

  `Ini 4 Panah Ajaib kita!
Klik masing-masing blok panah ScratchJr di layar: Atas (naik), Bawah (turun), Kiri, dan Kanan.`,

  `Jurus Arah #1: Atas dan Bawah!
Panah ATAS artinya melangkah naik (seperti anak berjalan naik tangga ke atas). Panah BAWAH artinya melangkah turun (seperti anak melangkah turun tangga).`,

  `Jurus Arah #2: Arah Kiri dan Arah Kanan!
Arah kiri dan kanan mengikuti posisi tangan anak di depan layar ya: Arah Kiri seperti tangan kiri terangkat, Arah Kanan seperti tangan kanan terangkat!`,

  `Permainan Cepat di Peta Grid! Lihat kotak peta: Biko ada di Kotak 1, lalu ada Kotak 2, dan Bintang di Kotak 3.
Biko harus jalan ke mana — Pilihan A (Ke Kiri) atau Pilihan B (Ke Kanan)?`,

  `Sekarang kita kenalan dengan Peta Kotak!
Ingat aturan emasnya: 1 Panah = Jalan 1 Kotak. Hitung kotaknya pelan-pelan ya: 1 Kanan lalu 1 Atas!`,

  `Tips Komandan supaya tidak nyasar:
1. Hitung kotaknya satu per satu sambil melihat arah kompas.
2. Geser atau klik blok 1 (Kanan) dan blok 2 (Atas) hingga tersambung seperti puzzle!`,

  `Waktunya praktik Game Ambil Bintang Emas!
Klik atau geser blok panah ScratchJr ke slot 1, 2, 3 (petunjuk: Kanan, Kanan, Atas), lalu klik tombol Jalan! Biko akan melangkah satu per satu mengikuti panahnya.`,

  `Selamat untuk semua Komandan Arah cilik!
Kalian resmi meraih Lencana Komandan Arah! Sampai jumpa di petualangan berikutnya bersama Biko!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 5 — Komando Panah Ajaib',
  createdAt: '2026-11-13T10:00:00.000Z',
};

export default [
  Slide01Cover,
  Slide02CrossPad,
  Slide03AtasBawah,
  Slide04KiriKanan,
  Slide05TebakArah,
  Slide06PetaKotak,
  Slide07JurusKomando,
  Slide08MisiAmbilBintang,
  Slide09Lencana,
] satisfies Page[];
