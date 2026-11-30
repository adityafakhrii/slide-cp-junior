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

// ============================================================================
// Scoped Keyframe Styles (only animations needed by interactive visuals)
// ============================================================================
const SLIDE_ID = 'pertemuan-4-detektif-kereta-berpola';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj4-chug {
  0%, 100% { transform: translateX(0px) translateY(0px); }
  50% { transform: translateX(8px) translateY(-3px); }
}
`;

function useP04Styles() {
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
// Clean Vector Illustrations (Train Engine, Wagons, Shapes, Track, Badges)
// ============================================================================
type ShapeKind = 'star' | 'circle' | 'triangle' | 'heart';

const ArrowBadgeSvg = ({ size = 36 }: { size?: number }) => (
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

const PatternShapeSvg = ({
  shape,
  fill,
  size = 76,
}: {
  shape: ShapeKind;
  fill: string;
  size?: number;
}) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={{ display: 'block' }}>
    {shape === 'star' && (
      <path
        d="M40 8 L49 27 L70 30 L55 44 L59 65 L40 55 L21 65 L25 44 L10 30 L31 27 Z"
        fill={fill}
        stroke={CPJ.charcoal}
        strokeWidth={4}
        strokeLinejoin="round"
      />
    )}
    {shape === 'circle' && <circle cx="40" cy="40" r="28" fill={fill} stroke={CPJ.charcoal} strokeWidth={4} />}
    {shape === 'triangle' && (
      <path d="M40 12 L68 64 H12 Z" fill={fill} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
    )}
    {shape === 'heart' && (
      <path
        d="M40 66 C40 66, 12 48, 12 29 C12 18, 22 12, 31 15 C36 17, 39 21, 40 24 C41 21, 44 17, 49 15 C58 12, 68 18, 68 29 C68 48, 40 66, 40 66 Z"
        fill={fill}
        stroke={CPJ.charcoal}
        strokeWidth={4}
        strokeLinejoin="round"
      />
    )}
  </svg>
);

const TrainLocomotiveSvg = ({ width = 160 }: { width?: number }) => {
  const height = Math.round(width * 0.78);
  return (
    <svg width={width} height={height} viewBox="0 0 210 165" fill="none" style={{ display: 'block', flexShrink: 0 }}>
      <circle cx="152" cy="18" r="10" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} />
      <circle cx="132" cy="28" r="7" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.5} />
      <path d="M142 36 H168 L162 66 H148 Z" fill={CPJ.charcoal} />
      <rect x="26" y="42" width="70" height="78" rx="14" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={4} />
      <rect x="18" y="34" width="86" height="14" rx="7" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.5} />
      <rect x="42" y="56" width="38" height="32" rx="8" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} />
      <rect x="92" y="64" width="90" height="56" rx="16" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} />
      <path d="M178 90 L198 120 H174 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
      <rect x="96" y="88" width="80" height="10" rx="5" fill={CPJ.sunny} />
      <circle cx="56" cy="132" r="21" fill={CPJ.charcoal} />
      <circle cx="56" cy="132" r="9" fill={CPJ.sunny} />
      <circle cx="122" cy="134" r="17" fill={CPJ.charcoal} />
      <circle cx="122" cy="134" r="7" fill={CPJ.white} />
      <circle cx="164" cy="134" r="17" fill={CPJ.charcoal} />
      <circle cx="164" cy="134" r="7" fill={CPJ.white} />
    </svg>
  );
};

const TrainWagonCard = ({
  color,
  label,
  shape,
  shapeColor,
  isUnknown = false,
  width = 148,
  height = 128,
}: {
  color: string;
  label?: string;
  shape?: ShapeKind;
  shapeColor?: string;
  isUnknown?: boolean;
  width?: number;
  height?: number;
}) => (
  <div
    style={{
      position: 'relative',
      width,
      height,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      flexShrink: 0,
    }}
  >
    <div
      style={{
        width: '100%',
        height: height - 24,
        borderRadius: 20,
        background: isUnknown ? CPJ.white : color,
        border: isUnknown ? `4px dashed ${CPJ.coral}` : `3.5px solid ${CPJ.charcoal}`,
        boxShadow: isUnknown ? 'none' : CPJ.softShadow,
        ...centerCol,
      }}
    >
      {isUnknown ? (
        <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 44, fontWeight: 700, color: CPJ.coral }}>
          ?
        </span>
      ) : shape ? (
        <PatternShapeSvg shape={shape} fill={shapeColor ?? CPJ.white} size={Math.round(height * 0.5)} />
      ) : (
        <span
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: Math.max(20, Math.round(width * 0.165)),
            fontWeight: 700,
            color: color === CPJ.sunny ? CPJ.charcoal : CPJ.white,
          }}
        >
          {label}
        </span>
      )}
    </div>

    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', width: '78%', marginTop: -6 }}>
      {[0, 1].map((w) => (
        <div
          key={w}
          style={{
            width: 30,
            height: 30,
            borderRadius: '50%',
            background: CPJ.charcoal,
            border: `3px solid ${CPJ.white}`,
            ...centerCol,
          }}
        >
          <div style={{ width: 9, height: 9, borderRadius: '50%', background: CPJ.sunny }} />
        </div>
      ))}
    </div>
  </div>
);

const TrainTrack = ({ width = '100%' }: { width?: string | number }) => (
  <div style={{ width, height: 18, position: 'relative' }}>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 4, height: 6, borderRadius: 4, background: '#94A3B8', border: `2px solid ${CPJ.charcoal}` }} />
    <div
      style={{
        position: 'absolute',
        left: 10,
        right: 10,
        top: 10,
        height: 8,
        backgroundImage: `repeating-linear-gradient(to right, #92400E 0 18px, transparent 18px 46px)`,
      }}
    />
  </div>
);

// ============================================================================
// SLIDE 01 — Sampul Pertemuan 4
// ============================================================================
const Slide01Cover: Page = () => {
  useP04Styles();
  return (
    <CoverSlide
      title={
        <>
          Detektif <Highlight color={CPJ.sunnyBright}>Kereta</Highlight>
          <br />
          Berpola!
        </>
      }
      subtitle="Tebak Urutan Warna &amp; Bentuk di Layar"
      previews={[
        {
          label: 'Pola Warna',
          borderColor: CPJ.coral,
          visual: (
            <div style={{ ...rowCenter, gap: 6 }}>
              <div style={{ width: 32, height: 32, borderRadius: 9, background: CPJ.coral, border: `2.5px solid ${CPJ.charcoal}` }} />
              <div style={{ width: 32, height: 32, borderRadius: 9, background: CPJ.sunny, border: `2.5px solid ${CPJ.charcoal}` }} />
              <div style={{ width: 32, height: 32, borderRadius: 9, background: CPJ.teal, border: `2.5px solid ${CPJ.charcoal}` }} />
            </div>
          ),
        },
        {
          label: 'Pola Bentuk',
          borderColor: CPJ.sky,
          visual: (
            <div style={{ ...rowCenter, gap: 6 }}>
              <PatternShapeSvg shape="star" fill={CPJ.sunny} size={46} />
              <PatternShapeSvg shape="circle" fill={CPJ.sky} size={44} />
            </div>
          ),
        },
        {
          label: 'Kereta',
          borderColor: CPJ.teal,
          visual: <TrainLocomotiveSvg width={116} />,
        },
      ]}
      heroVisual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 30,
            background: 'linear-gradient(180deg, #DBEAFE 0%, #FFFDF5 65%, #ECFDF5 100%)',
            border: `3px solid ${CPJ.skyLight}`,
            padding: 24,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
            Ayo Tebak Pola Kereta!
          </span>

          {/* Pattern Shape Preview Row */}
          <div
            style={{
              width: '100%',
              background: CPJ.white,
              borderRadius: 24,
              border: `3px solid ${CPJ.sunnyLight}`,
              boxShadow: CPJ.softShadow,
              padding: '18px 16px',
              ...rowCenter,
              gap: 12,
            }}
          >
            <PatternShapeSvg shape="star" fill={CPJ.sunny} size={64} />
            <ArrowBadgeSvg size={28} />
            <PatternShapeSvg shape="circle" fill={CPJ.sky} size={64} />
            <ArrowBadgeSvg size={28} />
            <PatternShapeSvg shape="star" fill={CPJ.sunny} size={64} />
            <ArrowBadgeSvg size={28} />
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: 16,
                background: '#FEF9C3',
                border: `3px dashed ${CPJ.coral}`,
                ...centerCol,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 34,
                fontWeight: 700,
                color: CPJ.coral,
              }}
            >
              ?
            </div>
          </div>

          {/* Mini Chugging Train on Track */}
          <div style={{ width: '100%', ...centerCol }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                gap: 8,
                animation: 'cpj4-chug 3s ease-in-out infinite',
              }}
            >
              <TrainLocomotiveSvg width={145} />
              <TrainWagonCard color={CPJ.coral} label="Merah" width={110} height={106} />
              <TrainWagonCard color={CPJ.sunny} label="Kuning" width={110} height={106} />
              <TrainWagonCard color={CPJ.white} isUnknown width={110} height={106} />
            </div>
            <TrainTrack width="96%" />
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
            1. Temukan Pola
          </span>
          <div style={{ background: CPJ.white, borderRadius: 22, border: `2.5px solid ${CPJ.skyLight}`, padding: 18 }}>
            <svg width={260} height={180} viewBox="0 0 260 180" fill="none">
              <path d="M52 60 L61 78 L80 81 L66 94 L69 114 L52 104 L35 114 L38 94 L24 81 L43 78 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="132" cy="88" r="28" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={4} />
              <path d="M204 60 L213 78 L232 81 L218 94 L221 114 L204 104 L187 114 L190 94 L176 81 L195 78 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="132" cy="86" r="46" fill="#E0F2FE" fillOpacity={0.35} stroke={CPJ.charcoal} strokeWidth={6} />
              <line x1="166" y1="120" x2="202" y2="156" stroke="#92400E" strokeWidth={12} strokeLinecap="round" />
            </svg>
          </div>
          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.charcoal, textAlign: 'center' }}>
            Amati warna &amp; bentuk berulang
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
            2. Lengkapi Kereta
          </span>
          <div style={{ background: CPJ.white, borderRadius: 22, border: `2.5px solid ${CPJ.tealLight}`, padding: 18 }}>
            <svg width={270} height={180} viewBox="0 0 270 180" fill="none">
              <rect x="16" y="48" width="70" height="62" rx="14" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={4} />
              <rect x="100" y="48" width="70" height="62" rx="14" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={4} />
              <rect x="184" y="48" width="70" height="62" rx="14" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} />
              <line x1="86" y1="88" x2="100" y2="88" stroke={CPJ.charcoal} strokeWidth={5} />
              <line x1="170" y1="88" x2="184" y2="88" stroke={CPJ.charcoal} strokeWidth={5} />
              {[36, 66, 120, 150, 204, 234].map((cx) => (
                <circle key={cx} cx={cx} cy="122" r="11" fill={CPJ.charcoal} />
              ))}
              <line x1="10" y1="136" x2="260" y2="136" stroke="#94A3B8" strokeWidth={5} strokeLinecap="round" />
            </svg>
          </div>
          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.charcoal, textAlign: 'center' }}>
            Pasang gerbong yang tepat
          </span>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Amati <InlineHighlight color={CPJ.skyLight}>warna</InlineHighlight> berulang
      </>,
      <>
        Amati <InlineHighlight>bentuk</InlineHighlight> teratur
      </>,
      <>
        Isi gerbong <InlineHighlight color={CPJ.tealLight}>kosong</InlineHighlight>
      </>,
    ]}
    mascot="detective"
    mascotAlt="Biko Detektif"
  />
);

// ============================================================================
// SLIDE 03 — Rahasia Detektif: Apa Itu Pola?
// ============================================================================
const PATTERN_SEQ = [
  { shape: 'star' as const, fill: CPJ.sunny, label: 'Bintang' },
  { shape: 'circle' as const, fill: CPJ.sky, label: 'Lingkaran' },
  { shape: 'star' as const, fill: CPJ.sunny, label: 'Bintang' },
  { shape: 'circle' as const, fill: CPJ.sky, label: 'Lingkaran' },
];

const Slide03ApaItuPola: Page = () => {
  const [groupHighlight, setGroupHighlight] = useState(true);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Apa Itu <Highlight color={CPJ.sunnyBright}>Pola?</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 26,
            background: 'linear-gradient(180deg, #EFF6FF 0%, #FFFBEB 100%)',
            border: `2.5px solid ${CPJ.sunnyLight}`,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Repeating curved arrows */}
          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-around', padding: '0 20px' }}>
            <div style={{ ...centerCol, gap: 6 }}>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#047857' }}>
                Kelompok 1
              </span>
              <svg width={240} height={46} viewBox="0 0 240 44" fill="none">
                <path d="M24 38 Q120 -4 216 34" stroke={CPJ.teal} strokeWidth={5} strokeDasharray="8 6" strokeLinecap="round" />
                <path d="M204 26 L218 35 L204 40" stroke={CPJ.teal} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div style={{ ...centerCol, gap: 6 }}>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#B91C1C' }}>
                Ulang Lagi!
              </span>
              <svg width={240} height={46} viewBox="0 0 240 44" fill="none">
                <path d="M24 38 Q120 -4 216 34" stroke={CPJ.coral} strokeWidth={5} strokeDasharray="8 6" strokeLinecap="round" />
                <path d="M204 26 L218 35 L204 40" stroke={CPJ.coral} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          {/* 4 Pattern Cards */}
          <div style={{ ...rowCenter, gap: 20 }}>
            {PATTERN_SEQ.map((item, i) => {
              const pairBorder = groupHighlight ? (i < 2 ? CPJ.teal : CPJ.coral) : CPJ.charcoal;
              return (
                <div
                  key={i}
                  style={{
                    width: 205,
                    height: 225,
                    borderRadius: 26,
                    background: CPJ.white,
                    border: `4px solid ${pairBorder}`,
                    boxShadow: CPJ.softShadow,
                    padding: 18,
                    ...centerCol,
                    justifyContent: 'space-between',
                  }}
                >
                  <PatternShapeSvg shape={item.shape} fill={item.fill} size={115} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: CPJ.charcoal }}>
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setGroupHighlight((v) => !v)}
            style={{
              padding: '14px 30px',
              borderRadius: 18,
              background: groupHighlight ? CPJ.sunnyBright : CPJ.teal,
              color: groupHighlight ? CPJ.charcoal : CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: CPJ.softShadow,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 25,
              fontWeight: 700,
            }}
          >
            {groupHighlight ? 'Pola Terlihat Jelas!' : 'Sorot Urutan Berulang'}
          </button>
        </div>
      }
      descTitle="Arti Pola:"
      bullets={[
        <>
          Gambar <InlineHighlight color={CPJ.skyLight}>berulang</InlineHighlight>
        </>,
        <>
          Urutan <InlineHighlight color={CPJ.tealLight}>teratur</InlineHighlight>
        </>,
        <>Bintang, Lingkaran, Bintang...</>,
      ]}
      mascot="detective"
      mascotAlt="Biko Detektif"
    />
  );
};

// ============================================================================
// SLIDE 04 — Detektif Warna: Pola 2 Warna
// ============================================================================
const Slide04Pola2Warna: Page = () => {
  const [guess, setGuess] = useState<'red' | 'yellow' | null>(null);

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Lihat <Highlight color={CPJ.tealLight}>Pola Warna</Highlight> Kereta!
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
          {/* Clue Bar */}
          <div
            style={{
              padding: '14px 24px',
              borderRadius: 20,
              background: '#FEF9C3',
              border: `2.5px solid ${CPJ.sunny}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 28,
              fontWeight: 700,
              textAlign: 'center',
              color: CPJ.charcoal,
            }}
          >
            Merah — Kuning — Merah — Kuning — [ ? ]
          </div>

          {/* Train on Track */}
          <div
            style={{
              flex: 1,
              padding: '24px 18px 18px',
              borderRadius: 26,
              background: 'linear-gradient(180deg, #E0F2FE 0%, #F8FAFC 100%)',
              border: `3px solid ${CPJ.skyLight}`,
              ...centerCol,
              justifyContent: 'flex-end',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 12, width: '100%' }}>
              <TrainLocomotiveSvg width={148} />
              <TrainWagonCard color={CPJ.coral} label="Merah" width={148} height={134} />
              <TrainWagonCard color={CPJ.sunny} label="Kuning" width={148} height={134} />
              <TrainWagonCard color={CPJ.coral} label="Merah" width={148} height={134} />
              <TrainWagonCard color={CPJ.sunny} label="Kuning" width={148} height={134} />
              <TrainWagonCard
                color={guess === 'red' ? CPJ.coral : guess === 'yellow' ? CPJ.sunny : CPJ.white}
                label={guess === 'red' ? 'Merah!' : guess === 'yellow' ? 'Kuning?' : undefined}
                isUnknown={guess === null}
                width={148}
                height={134}
              />
            </div>
            <TrainTrack width="98%" />
          </div>

          {/* Interactive Color Buttons + Feedback */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 18 }}>
            <div style={{ display: 'flex', gap: 14 }}>
              <button
                type="button"
                className="cpj-card-btn"
                onClick={() => setGuess('red')}
                style={{
                  padding: '14px 30px',
                  borderRadius: 18,
                  background: CPJ.coral,
                  color: CPJ.white,
                  border: `3px solid ${CPJ.charcoal}`,
                  boxShadow: guess === 'red' ? `0 0 0 4px ${CPJ.charcoal}, ${CPJ.softShadow}` : CPJ.softShadow,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 28,
                  fontWeight: 700,
                }}
              >
                Merah
              </button>
              <button
                type="button"
                className="cpj-card-btn"
                onClick={() => setGuess('yellow')}
                style={{
                  padding: '14px 30px',
                  borderRadius: 18,
                  background: CPJ.sunny,
                  color: CPJ.charcoal,
                  border: `3px solid ${CPJ.charcoal}`,
                  boxShadow: guess === 'yellow' ? `0 0 0 4px ${CPJ.charcoal}, ${CPJ.softShadow}` : CPJ.softShadow,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 28,
                  fontWeight: 700,
                }}
              >
                Kuning
              </button>
            </div>

            <div
              style={{
                flex: 1,
                padding: '14px 20px',
                borderRadius: 18,
                background: guess === 'red' ? '#ECFDF5' : guess === 'yellow' ? '#FEF2F2' : '#FEF9C3',
                border: `3px solid ${guess === 'red' ? CPJ.teal : guess === 'yellow' ? CPJ.coral : CPJ.sunny}`,
                ...rowCenter,
                gap: 10,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              {guess === 'red' && <CheckCircleSvg size={28} />}
              <span>
                {guess === 'red'
                  ? 'Tepat! Habis Kuning kembali Merah!'
                  : guess === 'yellow'
                    ? 'Cek lagi: Merah - Kuning - Merah - Kuning...'
                    : 'Klik warna gerbong ke-5!'}
              </span>
            </div>
          </div>
        </div>
      }
      descTitle="Tebak Gerbong 5:"
      bullets={[
        <>
          <InlineHighlight color="#FEE2E2">Merah</InlineHighlight>, <InlineHighlight>Kuning</InlineHighlight> bergantian
        </>,
        <>
          Habis Kuning, <InlineHighlight color="#FEE2E2">warna apa</InlineHighlight>?
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 05 — Detektif Bentuk: Pola Bentuk Seru
// ============================================================================
const SHAPE_WAGONS: { shape: ShapeKind; fill: string; label: string }[] = [
  { shape: 'circle', fill: CPJ.sky, label: 'Lingkaran' },
  { shape: 'triangle', fill: CPJ.teal, label: 'Segitiga' },
  { shape: 'circle', fill: CPJ.sky, label: 'Lingkaran' },
  { shape: 'triangle', fill: CPJ.teal, label: 'Segitiga' },
];

const Slide05PolaBentuk: Page = () => (
  <StandardSlide
    theme="lavenderPeach"
    title={
      <>
        Sekarang <Highlight color={CPJ.lavenderLight}>Pola Bentuk!</Highlight>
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
        {/* Train + 4 Shape Wagons */}
        <div
          style={{
            flex: 1,
            padding: '24px 18px 18px',
            borderRadius: 26,
            background: 'linear-gradient(180deg, #F0FDF4 0%, #FFFBEB 100%)',
            border: `3px solid ${CPJ.tealLight}`,
            ...centerCol,
            justifyContent: 'flex-end',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 16, width: '100%' }}>
            <TrainLocomotiveSvg width={165} />
            {SHAPE_WAGONS.map((w, idx) => (
              <div key={idx} style={{ ...centerCol, gap: 10 }}>
                <div
                  style={{
                    padding: '6px 14px',
                    borderRadius: 14,
                    background: CPJ.white,
                    border: `2.5px solid ${CPJ.charcoal}`,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 20,
                    fontWeight: 700,
                  }}
                >
                  {idx + 1}. {w.label}
                </div>
                <TrainWagonCard color={CPJ.white} shape={w.shape} shapeColor={w.fill} width={180} height={160} />
              </div>
            ))}
          </div>
          <TrainTrack width="98%" />
        </div>

        {/* Bottom Sequence Strip */}
        <div
          style={{
            padding: '14px 24px',
            borderRadius: 20,
            background: '#F3EEFF',
            border: `2.5px solid ${CPJ.lavenderLight}`,
            ...rowCenter,
            gap: 16,
          }}
        >
          <PatternShapeSvg shape="circle" fill={CPJ.sky} size={50} />
          <ArrowBadgeSvg size={30} />
          <PatternShapeSvg shape="triangle" fill={CPJ.teal} size={50} />
          <ArrowBadgeSvg size={30} />
          <PatternShapeSvg shape="circle" fill={CPJ.sky} size={50} />
          <ArrowBadgeSvg size={30} />
          <PatternShapeSvg shape="triangle" fill={CPJ.teal} size={50} />
        </div>
      </div>
    }
    descTitle="Pola Bentuk:"
    bullets={[
      <>
        1 &amp; 3: <InlineHighlight color={CPJ.skyLight}>Lingkaran</InlineHighlight>
      </>,
      <>
        2 &amp; 4: <InlineHighlight color={CPJ.tealLight}>Segitiga</InlineHighlight>
      </>,
      <>
        Bentuk <InlineHighlight>bergantian rapi</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 06 — Permainan Cepat: Ayo Tebak Gerbongnya!
// ============================================================================
const Slide06TebakGerbong: Page = () => {
  const [choice, setChoice] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Gambar Apa <Highlight color={CPJ.pinkLight}>Selanjutnya?</Highlight>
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
          {/* Pattern Sequence Bar */}
          <div
            style={{
              padding: '14px 18px',
              borderRadius: 22,
              background: '#F8FAFC',
              border: `2.5px solid ${CPJ.skyLight}`,
              ...rowCenter,
              gap: 14,
            }}
          >
            {[
              { shape: 'star' as const, fill: CPJ.sunny, label: 'Bintang' },
              { shape: 'heart' as const, fill: CPJ.coral, label: 'Hati' },
              { shape: 'star' as const, fill: CPJ.sunny, label: 'Bintang' },
              { shape: 'heart' as const, fill: CPJ.coral, label: 'Hati' },
            ].map((item, i) => (
              <Fragment key={i}>
                <div
                  style={{
                    ...rowCenter,
                    gap: 8,
                    padding: '8px 14px',
                    borderRadius: 14,
                    background: CPJ.white,
                    border: `2.5px solid ${CPJ.charcoal}`,
                  }}
                >
                  <PatternShapeSvg shape={item.shape} fill={item.fill} size={42} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 20, fontWeight: 700 }}>{item.label}</span>
                </div>
                <ArrowBadgeSvg size={28} />
              </Fragment>
            ))}

            <div
              style={{
                width: 80,
                height: 62,
                borderRadius: 16,
                background: choice === 'A' ? '#ECFDF5' : '#FEF9C3',
                border: `3px ${choice === 'A' ? 'solid' : 'dashed'} ${choice === 'A' ? CPJ.teal : CPJ.coral}`,
                ...centerCol,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 32,
                fontWeight: 700,
                color: CPJ.coral,
              }}
            >
              {choice === 'A' ? <PatternShapeSvg shape="star" fill={CPJ.sunny} size={46} /> : '?'}
            </div>
          </div>

          {/* Two Interactive Choice Cards */}
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, minHeight: 0 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('A')}
              style={{
                borderRadius: 28,
                background: choice === 'A' ? '#ECFDF5' : CPJ.white,
                border: `4px solid ${choice === 'A' ? CPJ.teal : CPJ.sunny}`,
                boxShadow: choice === 'A' ? `0 0 0 4px ${CPJ.teal}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '22px 28px',
                ...centerCol,
                justifyContent: 'space-between',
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
                PILIHAN A
              </span>

              <PatternShapeSvg shape="star" fill={CPJ.sunny} size={145} />

              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 36, fontWeight: 700, color: CPJ.charcoal }}>
                Bintang
              </span>
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('B')}
              style={{
                borderRadius: 28,
                background: choice === 'B' ? '#FEF2F2' : CPJ.white,
                border: `4px solid ${choice === 'B' ? CPJ.coral : CPJ.lavenderLight}`,
                boxShadow: choice === 'B' ? `0 0 0 4px ${CPJ.coral}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '22px 28px',
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  padding: '6px 20px',
                  borderRadius: 99,
                  background: '#FEF2F2',
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                PILIHAN B
              </span>

              <PatternShapeSvg shape="heart" fill={CPJ.coral} size={145} />

              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 36, fontWeight: 700, color: CPJ.charcoal }}>
                Hati
              </span>
            </button>
          </div>

          {/* Feedback Banner */}
          <div
            style={{
              ...rowCenter,
              gap: 14,
              padding: '16px 28px',
              borderRadius: 22,
              background: choice === 'A' ? '#ECFDF5' : choice === 'B' ? '#FEF2F2' : '#FEF9C3',
              border: `3px solid ${choice === 'A' ? CPJ.teal : choice === 'B' ? CPJ.coral : CPJ.sunny}`,
            }}
          >
            {choice === 'A' && <CheckCircleSvg size={32} />}
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
              {choice === 'A'
                ? 'BENAR! Habis Hati pasti Bintang!'
                : choice === 'B'
                  ? 'Bintang — Hati — Bintang — Hati...'
                  : 'Klik gambar yang tepat ya!'}
            </span>
          </div>
        </div>
      }
      descTitle="Ayo Tebak:"
      bullets={[
        <>
          Lihat pola <InlineHighlight>Bintang — Hati</InlineHighlight>
        </>,
        <>
          Habis Hati, <InlineHighlight color={CPJ.pinkLight}>gambar apa</InlineHighlight>?
        </>,
      ]}
      mascot={choice === 'A' ? 'thumbs-up' : 'thinking'}
      mascotAlt={choice === 'A' ? 'Biko memberi jempol' : 'Biko berpikir'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Tantangan Detektif: Pola 3 Warna!
// ============================================================================
const Slide07Pola3Warna: Page = () => {
  const [answer, setAnswer] = useState<'red' | 'yellow' | 'green' | null>(null);

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Wah, Sekarang <Highlight color={CPJ.tealLight}>3 Warna!</Highlight>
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
          {/* Clue Bar */}
          <div
            style={{
              padding: '14px 20px',
              borderRadius: 20,
              background: '#FEF9C3',
              border: `2.5px solid ${CPJ.sunny}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 26,
              fontWeight: 700,
              textAlign: 'center',
              color: CPJ.charcoal,
            }}
          >
            Merah — Kuning — Hijau — Merah — Kuning — [ ? ]
          </div>

          {/* 6-Wagon Train */}
          <div
            style={{
              flex: 1,
              padding: '22px 14px 16px',
              borderRadius: 26,
              background: 'linear-gradient(180deg, #EFF6FF 0%, #F0FDF4 100%)',
              border: `3px solid ${CPJ.tealLight}`,
              ...centerCol,
              justifyContent: 'flex-end',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 10, width: '100%' }}>
              <TrainLocomotiveSvg width={132} />
              <TrainWagonCard color={CPJ.coral} label="Merah" width={130} height={124} />
              <TrainWagonCard color={CPJ.sunny} label="Kuning" width={130} height={124} />
              <TrainWagonCard color={CPJ.teal} label="Hijau" width={130} height={124} />
              <TrainWagonCard color={CPJ.coral} label="Merah" width={130} height={124} />
              <TrainWagonCard color={CPJ.sunny} label="Kuning" width={130} height={124} />
              <TrainWagonCard
                color={answer === 'green' ? CPJ.teal : answer === 'red' ? CPJ.coral : answer === 'yellow' ? CPJ.sunny : CPJ.white}
                label={answer === 'green' ? 'Hijau!' : answer === 'red' ? 'Merah?' : answer === 'yellow' ? 'Kuning?' : undefined}
                isUnknown={answer === null}
                width={130}
                height={124}
              />
            </div>
            <TrainTrack width="98%" />
          </div>

          {/* 3 Interactive Color Buttons + Feedback */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <div style={{ display: 'flex', gap: 12 }}>
              <button
                type="button"
                className="cpj-card-btn"
                onClick={() => setAnswer('red')}
                style={{
                  padding: '12px 24px',
                  borderRadius: 18,
                  background: CPJ.coral,
                  color: CPJ.white,
                  border: `3px solid ${CPJ.charcoal}`,
                  boxShadow: answer === 'red' ? `0 0 0 4px ${CPJ.charcoal}, ${CPJ.softShadow}` : CPJ.softShadow,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 25,
                  fontWeight: 700,
                }}
              >
                Merah
              </button>
              <button
                type="button"
                className="cpj-card-btn"
                onClick={() => setAnswer('yellow')}
                style={{
                  padding: '12px 24px',
                  borderRadius: 18,
                  background: CPJ.sunny,
                  color: CPJ.charcoal,
                  border: `3px solid ${CPJ.charcoal}`,
                  boxShadow: answer === 'yellow' ? `0 0 0 4px ${CPJ.charcoal}, ${CPJ.softShadow}` : CPJ.softShadow,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 25,
                  fontWeight: 700,
                }}
              >
                Kuning
              </button>
              <button
                type="button"
                className="cpj-card-btn"
                onClick={() => setAnswer('green')}
                style={{
                  padding: '12px 24px',
                  borderRadius: 18,
                  background: CPJ.teal,
                  color: CPJ.white,
                  border: `3px solid ${CPJ.charcoal}`,
                  boxShadow: answer === 'green' ? `0 0 0 4px ${CPJ.charcoal}, ${CPJ.softShadow}` : CPJ.softShadow,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 25,
                  fontWeight: 700,
                }}
              >
                Hijau
              </button>
            </div>

            <div
              style={{
                flex: 1,
                padding: '12px 18px',
                borderRadius: 18,
                background: answer === 'green' ? '#ECFDF5' : answer !== null ? '#FEF2F2' : '#FEF9C3',
                border: `3px solid ${answer === 'green' ? CPJ.teal : answer !== null ? CPJ.coral : CPJ.sunny}`,
                ...rowCenter,
                gap: 10,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              {answer === 'green' && <CheckCircleSvg size={26} />}
              <span>
                {answer === 'green'
                  ? 'Hebat! Merah - Kuning - Hijau pas!'
                  : answer === 'red'
                    ? 'Habis Kuning apa ya? Cek lagi!'
                    : answer === 'yellow'
                      ? 'Kuning sudah! Cek warna ke-3!'
                      : 'Pilih warna gerbong ke-6!'}
              </span>
            </div>
          </div>
        </div>
      }
      descTitle="Cari Gerbong 6:"
      bullets={[
        <>
          Pola: <InlineHighlight color="#FEE2E2">Merah</InlineHighlight>, <InlineHighlight>Kuning</InlineHighlight>,{' '}
          <InlineHighlight color={CPJ.tealLight}>Hijau</InlineHighlight>
        </>,
        <>
          Habis Kuning, <InlineHighlight color={CPJ.tealLight}>warna apa</InlineHighlight>?
        </>,
      ]}
      mascot="detective"
      mascotAlt="Biko Detektif"
    />
  );
};

// ============================================================================
// SLIDE 08 — Jurus Jitu Detektif Pola
// ============================================================================
const Slide08JurusDetektif: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Cara Mudah <Highlight color={CPJ.skyLight}>Menebak Pola</Highlight>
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
            1. Sebutkan Pelan
          </span>

          <div
            style={{
              width: '100%',
              background: CPJ.white,
              borderRadius: 22,
              border: `2.5px solid ${CPJ.skyLight}`,
              padding: 24,
              ...centerCol,
              gap: 18,
            }}
          >
            <div
              style={{
                padding: '10px 22px',
                borderRadius: 16,
                background: '#FEF9C3',
                border: `2.5px solid ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              &ldquo;Merah... Kuning...&rdquo;
            </div>
            <div style={{ ...rowCenter, gap: 12 }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: CPJ.coral, border: `3px solid ${CPJ.charcoal}` }} />
              <div style={{ width: 52, height: 52, borderRadius: 14, background: CPJ.sunny, border: `3px solid ${CPJ.charcoal}` }} />
              <div style={{ width: 52, height: 52, borderRadius: 14, background: CPJ.coral, border: `3px solid ${CPJ.charcoal}` }} />
              <div style={{ width: 52, height: 52, borderRadius: 14, background: CPJ.sunny, border: `3px solid ${CPJ.charcoal}` }} />
            </div>
          </div>

          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.charcoal, textAlign: 'center' }}>
            Ucapkan urutan dengan suara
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
            2. Geser yang Cocok
          </span>

          <div
            style={{
              width: '100%',
              background: CPJ.white,
              borderRadius: 22,
              border: `2.5px solid ${CPJ.tealLight}`,
              padding: 20,
              ...centerCol,
            }}
          >
            <svg width={270} height={165} viewBox="0 0 270 165" fill="none">
              <rect x="160" y="34" width="90" height="72" rx="18" fill="#ECFDF5" stroke={CPJ.teal} strokeWidth={4} strokeDasharray="9 7" />
              <text x="205" y="80" textAnchor="middle" fontFamily='"Fredoka", sans-serif' fontSize="28" fontWeight="700" fill={CPJ.teal}>
                PAS!
              </text>
              <path d="M104 70 H150" stroke={CPJ.charcoal} strokeWidth={4.5} strokeDasharray="7 6" strokeLinecap="round" />
              <path d="M140 60 L152 70 L140 80" stroke={CPJ.charcoal} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
              <rect x="16" y="34" width="84" height="68" rx="16" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={4} />
              <circle cx="38" cy="112" r="11" fill={CPJ.charcoal} />
              <circle cx="78" cy="112" r="11" fill={CPJ.charcoal} />
              <rect x="46" y="96" width="42" height="34" rx="14" fill="#FDE68A" stroke={CPJ.charcoal} strokeWidth={3.5} />
            </svg>
          </div>

          <span style={{ fontSize: 24, fontWeight: 700, color: CPJ.charcoal, textAlign: 'center' }}>
            Geser ke kotak yang kosong
          </span>
        </div>
      </div>
    }
    descTitle="Jurus Detektif:"
    bullets={[
      <>
        1. Sebutkan <InlineHighlight color={CPJ.skyLight}>pelan-pelan</InlineHighlight>
      </>,
      <>
        2. Pilih yang <InlineHighlight color={CPJ.tealLight}>cocok</InlineHighlight>
      </>,
      <>
        3. Geser ke <InlineHighlight>kotak kosong</InlineHighlight>
      </>,
    ]}
    mascot="detective"
    mascotAlt="Biko Detektif"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Game Kereta Berpola!
// ============================================================================
type TrainOption = {
  id: string;
  label: string;
  color: string;
  shape?: ShapeKind;
  shapeColor?: string;
  correct: boolean;
};

const TRAIN_LEVELS: Record<
  'warna' | 'bentuk',
  {
    wagons: { color: string; label?: string; shape?: ShapeKind; shapeColor?: string }[];
    options: TrainOption[];
  }
> = {
  warna: {
    wagons: [
      { color: CPJ.coral, label: 'Merah' },
      { color: CPJ.sunny, label: 'Kuning' },
      { color: CPJ.teal, label: 'Hijau' },
      { color: CPJ.coral, label: 'Merah' },
      { color: CPJ.sunny, label: 'Kuning' },
    ],
    options: [
      { id: 'w-red', label: 'Merah', color: CPJ.coral, correct: false },
      { id: 'w-green', label: 'Hijau', color: CPJ.teal, correct: true },
      { id: 'w-sky', label: 'Biru', color: CPJ.sky, correct: false },
    ],
  },
  bentuk: {
    wagons: [
      { color: CPJ.white, shape: 'circle', shapeColor: CPJ.sky },
      { color: CPJ.white, shape: 'triangle', shapeColor: CPJ.teal },
      { color: CPJ.white, shape: 'circle', shapeColor: CPJ.sky },
      { color: CPJ.white, shape: 'triangle', shapeColor: CPJ.teal },
      { color: CPJ.white, shape: 'circle', shapeColor: CPJ.sky },
    ],
    options: [
      { id: 's-star', label: 'Bintang', color: CPJ.white, shape: 'star', shapeColor: CPJ.sunny, correct: false },
      { id: 's-circle', label: 'Lingkaran', color: CPJ.white, shape: 'circle', shapeColor: CPJ.sky, correct: false },
      { id: 's-tri', label: 'Segitiga', color: CPJ.white, shape: 'triangle', shapeColor: CPJ.teal, correct: true },
    ],
  },
};

const Slide09MisiKereta: Page = () => {
  useP04Styles();
  const [level, setLevel] = useState<'warna' | 'bentuk'>('warna');
  const [placed, setPlaced] = useState<TrainOption | null>(null);
  const [feedback, setFeedback] = useState<{ solved?: boolean; text: string }>({
    text: 'Geser atau klik gerbong yang cocok!',
  });

  const currentLevel = TRAIN_LEVELS[level];
  const isSolved = placed?.correct === true;

  const switchLevel = (next: 'warna' | 'bentuk') => {
    setLevel(next);
    setPlaced(null);
    setFeedback({ text: 'Geser atau klik gerbong yang cocok!' });
  };

  const tryOption = (opt: TrainOption) => {
    if (opt.correct) {
      setPlaced(opt);
      setFeedback({ solved: true, text: 'TUT-TUT! Kereta berpola siap jalan!' });
    } else {
      setFeedback({ text: `${opt.label} belum pas! Cek lagi ya!` });
    }
  };

  const handleDragStart = (e: DragEvent<HTMLButtonElement>, optId: string) => {
    e.dataTransfer.setData('text/plain', optId);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    const opt = currentLevel.options.find((o) => o.id === id);
    if (opt) tryOption(opt);
  };

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Misi <Highlight color={CPJ.sunnyBright}>Kereta Berpola!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: 'linear-gradient(180deg, #E0F2FE 0%, #FFFBEB 100%)',
            border: `2.5px solid ${CPJ.skyLight}`,
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 18,
          }}
        >
          {/* Level Tabs & Reset */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 14 }}>
              <button
                type="button"
                className="cpj-card-btn"
                onClick={() => switchLevel('warna')}
                style={{
                  padding: '10px 22px',
                  borderRadius: 16,
                  background: level === 'warna' ? CPJ.coral : CPJ.white,
                  color: level === 'warna' ? CPJ.white : CPJ.charcoal,
                  border: `2.5px solid ${CPJ.charcoal}`,
                  boxShadow: CPJ.softShadow,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                Pola Warna
              </button>
              <button
                type="button"
                className="cpj-card-btn"
                onClick={() => switchLevel('bentuk')}
                style={{
                  padding: '10px 22px',
                  borderRadius: 16,
                  background: level === 'bentuk' ? CPJ.teal : CPJ.white,
                  color: level === 'bentuk' ? CPJ.white : CPJ.charcoal,
                  border: `2.5px solid ${CPJ.charcoal}`,
                  boxShadow: CPJ.softShadow,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                Pola Bentuk
              </button>
            </div>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => switchLevel(level)}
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

          {/* Train + Drop Slot */}
          <div
            style={{
              flex: 1,
              ...centerCol,
              justifyContent: 'flex-end',
              paddingBottom: 8,
            }}
          >
            <div
              style={{
                width: '100%',
                ...centerCol,
                animation: isSolved ? 'cpj4-chug 1.4s ease-in-out infinite' : undefined,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 10, width: '100%' }}>
                <TrainLocomotiveSvg width={132} />
                {currentLevel.wagons.map((w, i) => (
                  <TrainWagonCard
                    key={i}
                    color={w.color}
                    label={w.label}
                    shape={w.shape}
                    shapeColor={w.shapeColor}
                    width={130}
                    height={124}
                  />
                ))}
                <div onDragOver={(e) => e.preventDefault()} onDrop={handleDrop}>
                  <TrainWagonCard
                    color={placed ? placed.color : CPJ.white}
                    label={placed?.label}
                    shape={placed?.shape}
                    shapeColor={placed?.shapeColor}
                    isUnknown={!placed}
                    width={130}
                    height={124}
                  />
                </div>
              </div>
              <TrainTrack width="98%" />
            </div>
          </div>

          {/* Draggable / Clickable Wagon Choices + Feedback */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <div style={{ display: 'flex', gap: 12 }}>
              {currentLevel.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  draggable
                  className="cpj-card-btn"
                  onDragStart={(e) => handleDragStart(e, opt.id)}
                  onClick={() => tryOption(opt)}
                  style={{
                    padding: '10px 20px',
                    borderRadius: 18,
                    background: opt.color,
                    color: opt.color === CPJ.white || opt.color === CPJ.sunny ? CPJ.charcoal : CPJ.white,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: CPJ.softShadow,
                    ...rowCenter,
                    gap: 10,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 23,
                    fontWeight: 700,
                  }}
                >
                  {opt.shape && <PatternShapeSvg shape={opt.shape} fill={opt.shapeColor ?? CPJ.sunny} size={34} />}
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>

            <div
              style={{
                padding: '12px 20px',
                borderRadius: 16,
                background: isSolved ? '#ECFDF5' : '#FEF9C3',
                border: `2.5px solid ${isSolved ? CPJ.teal : CPJ.charcoal}`,
                ...rowCenter,
                gap: 8,
                fontSize: 20,
                fontWeight: 800,
                color: CPJ.charcoal,
              }}
            >
              {isSolved && <CheckCircleSvg size={24} />}
              <span>{feedback.text}</span>
            </div>
          </div>
        </div>
      }
      descTitle="Cara Main:"
      bullets={[
        <>
          1. <InlineHighlight color={CPJ.skyLight}>Amati</InlineHighlight> urutan pola
        </>,
        <>
          2. <InlineHighlight>Klik / geser</InlineHighlight> gerbong pas
        </>,
        <>
          3. <InlineHighlight color={CPJ.tealLight}>TUT-TUT!</InlineHighlight> Kereta jalan
        </>,
      ]}
      mascot={isSolved ? 'jump' : 'wave'}
      mascotAlt={isSolved ? 'Biko melompat gembira' : 'Biko menyemangati'}
    />
  );
};

// ============================================================================
// SLIDE 10 — Penutup (Lencana Detektif Pola)
// ============================================================================
const Slide10Lencana: Page = () => (
  <StandardSlide
    theme="celebrate"
    title={
      <>
        Hebat! Kamu <Highlight color={CPJ.sunnyBright}>Detektif Ulung!</Highlight>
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
          gap: 24,
        }}
      >
        <svg width={300} height={290} viewBox="0 0 260 250" fill="none">
          <path d="M90 156 L66 238 L104 218 L122 240 L122 156 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
          <path d="M170 156 L194 238 L156 218 L138 240 L138 156 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
          <circle cx="130" cy="98" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
          <circle cx="130" cy="98" r="64" fill="#FEF3C7" stroke={CPJ.charcoal} strokeWidth={3.5} />
          <rect x="82" y="84" width="34" height="36" rx="8" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={3} />
          <rect x="112" y="94" width="44" height="26" rx="8" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
          <rect x="140" y="78" width="12" height="16" rx="4" fill={CPJ.charcoal} />
          <circle cx="98" cy="126" r="8" fill={CPJ.charcoal} />
          <circle cx="124" cy="126" r="8" fill={CPJ.charcoal} />
          <circle cx="146" cy="126" r="8" fill={CPJ.charcoal} />
          <path
            d="M164 56 L168 65 L178 66 L171 73 L173 83 L164 78 L155 83 L157 73 L150 66 L160 65 Z"
            fill={CPJ.coral}
            stroke={CPJ.charcoal}
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
        </svg>

        <div
          style={{
            padding: '12px 30px',
            borderRadius: 20,
            background: '#FEF9C3',
            border: `3px solid ${CPJ.sunny}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 30,
            fontWeight: 700,
            color: CPJ.charcoal,
          }}
        >
          Lencana Detektif Pola
        </div>

        <div style={{ ...rowCenter, gap: 16 }}>
          <div style={{ width: 62, height: 48, borderRadius: 14, background: CPJ.coral, border: `3px solid ${CPJ.charcoal}` }} />
          <ArrowBadgeSvg size={32} />
          <div style={{ width: 62, height: 48, borderRadius: 14, background: CPJ.sunny, border: `3px solid ${CPJ.charcoal}` }} />
          <ArrowBadgeSvg size={32} />
          <div style={{ width: 62, height: 48, borderRadius: 14, background: CPJ.teal, border: `3px solid ${CPJ.charcoal}` }} />
        </div>
      </div>
    }
    descTitle="Kamu Hebat!"
    bullets={[
      <>
        Jago tebak <InlineHighlight>pola warna</InlineHighlight>
      </>,
      <>
        Kenali <InlineHighlight color={CPJ.tealLight}>pola bentuk</InlineHighlight>
      </>,
      <>
        Lengkapi <InlineHighlight color={CPJ.skyLight}>gerbong kereta</InlineHighlight>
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
  `Halo Code Explorer cilik! Hari ini Biko berubah jadi Detektif Kereta Berpola!
Kita akan memakai kaca pembesar untuk menebak urutan warna dan bentuk di layar.`,

  `Ada dua misi kita hari ini:
1. Menemukan pola warna dan pola bentuk.
2. Melengkapi gerbong kereta yang masih kosong!`,

  `Apa itu POLA? Pola adalah gambar atau warna yang berulang dengan urutan teratur!
Lihat barisan ini: Bintang — Lingkaran — Bintang — Lingkaran!`,

  `Latihan Pola #1: Lihat pola warna kereta!
Merah — Kuning — Merah — Kuning... Habis Kuning, warna apa ya? Klik tombol warna untuk mengecek jawaban anak-anak!`,

  `Latihan Pola #2: Sekarang Biko jadi Masinis Kereta Pola Bentuk!
Lihat gerbongnya bergantian rapi: Lingkaran — Segitiga — Lingkaran — Segitiga!`,

  `Permainan Cepat! Ayo tebak gambar apa selanjutnya:
Bintang — Hati — Bintang — Hati — [ ? ]. Pilihan A (Bintang) atau Pilihan B (Hati)?`,

  `Tantangan Detektif! Sekarang ada 3 warna berulang:
Merah — Kuning — Hijau — Merah — Kuning — [ ? ]. Warna apa yang hilang di gerbong ke-6?`,

  `Jurus Jitu Detektif Pola:
1. Sebutkan urutannya pelan-pelan ("Merah... Kuning...").
2. Geser gerbong yang cocok dengan Drag & Drop!`,

  `Waktunya praktik Game Kereta Berpola!
1. Amati urutan warna & bentuk. 2. Klik & Geser gerbong yang tepat. 3. TUT-TUT! Kereta siap jalan!`,

  `Hebat sekali! Kalian semua resmi menjadi Detektif Ulung dan meraih Lencana Detektif Kereta Berpola!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 4 — Detektif Kereta Berpola',
  createdAt: '2026-11-13T09:50:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03ApaItuPola,
  Slide04Pola2Warna,
  Slide05PolaBentuk,
  Slide06TebakGerbong,
  Slide07Pola3Warna,
  Slide08JurusDetektif,
  Slide09MisiKereta,
  Slide10Lencana,
] satisfies Page[];
