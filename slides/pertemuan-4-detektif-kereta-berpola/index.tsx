import { Fragment, useEffect, useState, type CSSProperties, type DragEvent, type ReactNode } from 'react';
import type { Page, SlideMeta } from '@open-slide/core';
import {
  BulletList,
  BikoCorner,
  CLEAN_DESIGN,
  CLEAN_TRANSITION,
  CleanCanvas,
  CPJ,
  CoverSlide,
  Highlight,
  InlineHighlight,
  SLIDE_THEMES,
  SlideHeading,
  StandardSlide,
  WhiteBox,
  type BikoPose,
  type SlideThemeName,
} from '../../components/CleanSlideKit';
import imgKeretaMainan from '../../Gambar/Best Educational Toys for Toddlers and Kids.jpg';
import imgKepalaKereta from '../../assets/pertemuan-4/kepala-kereta-baru.jpg';
import imgGerbong from '../../assets/pertemuan-4/gerbong-clean.png';
import imgDetektifAnak from '../../Gambar/The wonder in their eyes______.jpg';
import imgLegoMerah from '../../assets/pertemuan-4/lego-merah.jpg';
import imgLegoKuning from '../../assets/pertemuan-4/lego-kuning.jpg';
import imgLegoHijau from '../../Gambar/LEGO® 100 Stück Steine 2x2, Grün Spielbausteine.jpg';
import imgLegoBiru from '../../assets/pertemuan-4/lego-biru.jpg';
import imgPisang from '../../Gambar/Banana image png _ Subscribe my youtube channel (CANVA BROTHERS) _ Visit link to open my channel.jpg';
import imgJeruk from '../../Gambar/orange fruits with leaf Stock Photo _ Adobe Stock.jpg';
import imgStroberi from '../../assets/pertemuan-4/stroberi.jpg';
import imgLingkaran from '../../Gambar/download (90).jpg';
import imgKotakBiru from '../../Gambar/LAS FIGURAS GEOMÉTRICAS.jpg';
import imgSegitiga from '../../Gambar/download (91).jpg';
import imgTrophyKid from '../../Gambar/download (89).jpg';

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
// Minimal UI Helpers & Real-Photo Train Components
// ============================================================================
const ArrowBadgeSvg = ({ size = 34 }: { size?: number }) => (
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

const SpokedWheel = ({ size = 28 }: { size?: number }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      background: '#1E293B',
      border: `2.5px solid #E2E8F0`,
      boxShadow: '0 2px 4px rgba(15,23,42,0.28)',
      ...centerCol,
      position: 'relative',
      flexShrink: 0,
    }}
  >
    <div style={{ position: 'absolute', width: '78%', height: 2, background: '#94A3B8' }} />
    <div style={{ position: 'absolute', height: '78%', width: 2, background: '#94A3B8' }} />
    <div style={{ width: Math.max(8, Math.round(size * 0.3)), height: Math.max(8, Math.round(size * 0.3)), borderRadius: '50%', background: CPJ.sunny, zIndex: 1 }} />
  </div>
);

const CouplerBar = ({ width = 8 }: { width?: number }) => (
  <div
    aria-hidden
    style={{
      width,
      height: 10,
      marginBottom: 22,
      background: '#475569',
      borderTop: `2px solid ${CPJ.charcoal}`,
      borderBottom: `2px solid ${CPJ.charcoal}`,
      flexShrink: 0,
    }}
  />
);

const RealTrainEngine = ({ width = 186, height = 180 }: { width?: number; height?: number }) => {
  const wheelSize = Math.max(28, Math.round(width * 0.2));
  const bodyHeight = height - Math.round(wheelSize * 0.48);

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        flexShrink: 0,
      }}
    >
      {/* Cab body */}
      <div
        style={{
          width: '100%',
          height: bodyHeight,
          borderRadius: 22,
          overflow: 'hidden',
          border: `3.5px solid ${CPJ.charcoal}`,
          boxShadow: CPJ.softShadow,
          background: CPJ.white,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ height: 10, width: '100%', background: 'linear-gradient(90deg, #EF4444 0%, #FACC15 50%, #0EA5E9 100%)', borderBottom: `2px solid ${CPJ.charcoal}`, flexShrink: 0 }} />
        <div style={{ position: 'relative', flex: 1, width: '100%', minHeight: 0 }}>
          <img
            src={imgKepalaKereta}
            alt="Kepala kereta api bermata lucu"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 32%', display: 'block' }}
          />
        </div>
        <div style={{ height: 8, width: '100%', background: '#DC2626', borderTop: `2px solid ${CPJ.charcoal}`, flexShrink: 0 }} />
      </div>

      {/* Locomotive Wheels resting on track */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', width: '78%', marginTop: -Math.round(wheelSize * 0.52), zIndex: 2 }}>
        <SpokedWheel size={wheelSize} />
        <SpokedWheel size={wheelSize} />
      </div>
    </div>
  );
};

const PhotoWagonCard = ({
  img,
  alt,
  accentColor,
  label,
  isUnknown = false,
  width = 180,
  height = 184,
}: {
  img?: string;
  alt?: string;
  accentColor: string;
  label?: string;
  isUnknown?: boolean;
  width?: number;
  height?: number;
}) => {
  const labelFontSize = width >= 200 ? 19 : width >= 175 ? 17 : 15;
  const qFontSize = width >= 200 ? 50 : width >= 175 ? 44 : 38;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        flexShrink: 0,
        userSelect: 'none',
      }}
    >
      {/* Glossy Toy Train Wagon Photo Base */}
      <img
        src={imgGerbong}
        alt="Gerbong kereta mainan"
        draggable={false}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          display: 'block',
          filter: isUnknown ? 'drop-shadow(0 4px 6px rgba(239,68,68,0.22))' : 'drop-shadow(0 4px 8px rgba(15,23,42,0.16))',
        }}
      />

      {/* Open Display Window inside Wagon carrying Pattern Cargo */}
      <div
        style={{
          position: 'absolute',
          left: '18%',
          right: '18%',
          top: '17.5%',
          height: '30.5%',
          borderRadius: 10,
          background: isUnknown ? '#FEF9C3' : CPJ.white,
          border: isUnknown ? `3px dashed ${CPJ.coral}` : `2.5px solid ${accentColor}`,
          padding: 4,
          ...centerCol,
          overflow: 'hidden',
          boxSizing: 'border-box',
        }}
      >
        {isUnknown ? (
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: qFontSize, fontWeight: 700, color: CPJ.coral, lineHeight: 1 }}>
            ?
          </span>
        ) : (
          <img
            src={img}
            alt={alt ?? label ?? 'Gambar pola'}
            draggable={false}
            style={{ width: '92%', height: '92%', objectFit: 'contain', display: 'block' }}
          />
        )}
      </div>

      {/* Crisp Pill Label on Lower Blue Door Panel */}
      {(label || isUnknown) && (
        <div
          style={{
            position: 'absolute',
            left: '10%',
            right: '10%',
            top: '56.5%',
            height: '18.5%',
            borderRadius: 99,
            background: isUnknown ? '#FEF2F2' : CPJ.white,
            border: `2.5px solid ${isUnknown ? CPJ.coral : accentColor}`,
            boxShadow: '0 2px 4px rgba(15,23,42,0.18)',
            ...centerCol,
            padding: '0 6px',
            boxSizing: 'border-box',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: labelFontSize,
              fontWeight: 700,
              color: isUnknown ? '#B91C1C' : CPJ.charcoal,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            {label ?? '?'}
          </span>
        </div>
      )}
    </div>
  );
};

const TrainTrack = ({ width = '100%' }: { width?: string | number }) => (
  <div style={{ width, height: 22, position: 'relative', flexShrink: 0 }}>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 2, height: 8, borderRadius: 4, background: '#94A3B8', border: `2px solid ${CPJ.charcoal}` }} />
    <div
      style={{
        position: 'absolute',
        left: 10,
        right: 10,
        top: 10,
        height: 10,
        backgroundImage: `repeating-linear-gradient(to right, #92400E 0 20px, transparent 20px 46px)`,
      }}
    />
  </div>
);

const TrainSkyDecor = () => (
  <>
    <svg
      aria-hidden
      viewBox="0 0 1160 150"
      fill="none"
      style={{ position: 'absolute', left: 20, right: 20, top: 14, width: 'calc(100% - 40px)', height: 'auto', pointerEvents: 'none', opacity: 0.9 }}
    >
      <circle cx="1065" cy="52" r="34" fill="#FDE047" />
      <circle cx="1065" cy="52" r="46" fill="#FEF08A" opacity="0.45" />
      <g fill="#FFFFFF" opacity="0.92">
        <ellipse cx="140" cy="64" rx="56" ry="24" />
        <ellipse cx="182" cy="54" rx="44" ry="28" />
        <ellipse cx="222" cy="66" rx="46" ry="22" />
        <ellipse cx="590" cy="48" rx="48" ry="20" />
        <ellipse cx="630" cy="40" rx="38" ry="24" />
        <ellipse cx="668" cy="50" rx="40" ry="18" />
      </g>
    </svg>
  </>
);

/** Wider visual layout tailored for long trains (Slides 3, 4, 6, 8) matching StandardSlide tokens */
const TrainSlideLayout = ({
  theme = 'skyMint',
  title,
  visual,
  descTitle,
  bullets,
  bulletColor,
  mascot = 'point-left',
  mascotAlt = 'Biko menunjuk gambar',
}: {
  theme?: SlideThemeName;
  title: ReactNode;
  visual: ReactNode;
  descTitle: ReactNode;
  bullets: ReactNode[];
  bulletColor?: string;
  mascot?: BikoPose;
  mascotAlt?: string;
}) => {
  const t = SLIDE_THEMES[theme];
  return (
    <CleanCanvas theme={theme}>
      <SlideHeading>{title}</SlideHeading>

      <WhiteBox
        left={84}
        top={168}
        width={1276}
        height={830}
        padding={26}
        borderColor={t.borderColor}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {visual}
      </WhiteBox>

      <WhiteBox
        left={1388}
        top={168}
        width={452}
        height={390}
        padding={30}
        borderColor={t.borderColor}
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 18,
        }}
      >
        <h3
          style={{
            margin: 0,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 33,
            fontWeight: 700,
            lineHeight: 1.2,
            color: CPJ.charcoal,
          }}
        >
          {descTitle}
        </h3>
        <BulletList items={bullets} bulletColor={bulletColor ?? t.bulletColor} fontSize={25} gap={15} />
      </WhiteBox>

      <BikoCorner pose={mascot} alt={mascotAlt} width={345} right={64} bottom={18} />
    </CleanCanvas>
  );
};

// ============================================================================
// SLIDE 01 — Sampul Pertemuan 4 (Gaya Pertemuan 1 + 100% Foto Asli)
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
      subtitle="Tebak Urutan Warna & Bentuk di Layar"
      previews={[
        {
          label: 'Kereta',
          borderColor: CPJ.teal,
          visual: (
            <img
              src={imgKepalaKereta}
              alt="Kepala kereta api bermata lucu"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 32%', borderRadius: 10 }}
            />
          ),
        },
        {
          label: 'Pola Warna',
          borderColor: CPJ.coral,
          visual: (
            <div style={{ ...rowCenter, gap: 4, width: '100%', height: '100%' }}>
              <img src={imgLegoMerah} alt="Balok merah" style={{ width: 42, height: 42, objectFit: 'contain' }} />
              <img src={imgLegoKuning} alt="Balok kuning" style={{ width: 42, height: 42, objectFit: 'contain' }} />
              <img src={imgLegoHijau} alt="Balok hijau" style={{ width: 42, height: 42, objectFit: 'contain' }} />
            </div>
          ),
        },
        {
          label: 'Pola Buah',
          borderColor: CPJ.sky,
          visual: (
            <div style={{ ...rowCenter, gap: 6, width: '100%', height: '100%' }}>
              <img src={imgStroberi} alt="Stroberi" style={{ width: 52, height: 52, objectFit: 'contain' }} />
              <img src={imgPisang} alt="Pisang" style={{ width: 52, height: 52, objectFit: 'contain' }} />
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
              src={imgKeretaMainan}
              alt="Anak bermain kereta mainan warna-warni di atas rel"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>

          <div
            style={{
              borderRadius: 22,
              background: '#EFF6FF',
              border: `2.5px solid ${CPJ.skyLight}`,
              padding: '12px 16px',
              ...rowCenter,
              gap: 12,
            }}
          >
            <img src={imgLegoMerah} alt="Merah" style={{ width: 58, height: 58, objectFit: 'contain' }} />
            <ArrowBadgeSvg size={28} />
            <img src={imgLegoKuning} alt="Kuning" style={{ width: 58, height: 58, objectFit: 'contain' }} />
            <ArrowBadgeSvg size={28} />
            <img src={imgLegoMerah} alt="Merah" style={{ width: 58, height: 58, objectFit: 'contain' }} />
            <ArrowBadgeSvg size={28} />
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                background: '#FEF9C3',
                border: `3px dashed ${CPJ.coral}`,
                ...centerCol,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 32,
                fontWeight: 700,
                color: CPJ.coral,
              }}
            >
              ?
            </div>
          </div>
        </div>
      }
      mascot="wave"
    />
  );
};

// ============================================================================
// SLIDE 02 — Rahasia Detektif: Apa Itu Pola? (Foto Buah Asli Berulang)
// ============================================================================
const PATTERN_SEQ = [
  { img: imgStroberi, label: 'Stroberi', accent: CPJ.coral },
  { img: imgPisang, label: 'Pisang', accent: CPJ.sunny },
  { img: imgStroberi, label: 'Stroberi', accent: CPJ.coral },
  { img: imgPisang, label: 'Pisang', accent: CPJ.sunny },
];

const Slide02ApaItuPola: Page = () => {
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
            minHeight: 0,
            borderRadius: 26,
            background: 'linear-gradient(180deg, #EFF6FF 0%, #FFFBEB 100%)',
            border: `2.5px solid ${CPJ.sunnyLight}`,
            padding: 24,
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr) auto',
            justifyItems: 'center',
            gap: 18,
          }}
        >
          {/* Repeating curved arrows */}
          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-around', padding: '0 20px' }}>
            <div style={{ ...centerCol, gap: 4 }}>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#047857' }}>
                Kelompok 1
              </span>
              <svg width={240} height={40} viewBox="0 0 240 44" fill="none">
                <path d="M24 38 Q120 -4 216 34" stroke={CPJ.teal} strokeWidth={5} strokeDasharray="8 6" strokeLinecap="round" />
                <path d="M204 26 L218 35 L204 40" stroke={CPJ.teal} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div style={{ ...centerCol, gap: 4 }}>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#B91C1C' }}>
                Ulang Lagi!
              </span>
              <svg width={240} height={40} viewBox="0 0 240 44" fill="none">
                <path d="M24 38 Q120 -4 216 34" stroke={CPJ.coral} strokeWidth={5} strokeDasharray="8 6" strokeLinecap="round" />
                <path d="M204 26 L218 35 L204 40" stroke={CPJ.coral} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          {/* 4 Real Fruit Pattern Cards */}
          <div
            style={{
              width: '100%',
              height: '100%',
              minHeight: 0,
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: 18,
              alignItems: 'center',
            }}
          >
            {PATTERN_SEQ.map((item, i) => {
              const pairBorder = groupHighlight ? (i < 2 ? CPJ.teal : CPJ.coral) : CPJ.charcoal;
              return (
                <div
                  key={i}
                  style={{
                    height: '88%',
                    minHeight: 0,
                    borderRadius: 26,
                    background: CPJ.white,
                    border: `4px solid ${pairBorder}`,
                    boxShadow: CPJ.softShadow,
                    padding: 16,
                    display: 'grid',
                    gridTemplateRows: 'minmax(0, 1fr) auto',
                    justifyItems: 'center',
                    gap: 10,
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0 }}>
                    <img
                      src={item.img}
                      alt={item.label}
                      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                    />
                  </div>
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: CPJ.charcoal }}>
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
              padding: '12px 30px',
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
        <>Stroberi, Pisang, Stroberi...</>,
      ]}
      mascot="detective"
      mascotAlt="Biko Detektif"
    />
  );
};

// ============================================================================
// SLIDE 03 — Detektif Warna: Pola 2 Warna (Kepala Kereta Baru + Gerbong Besar)
// ============================================================================
const Slide03Pola2Warna: Page = () => {
  const [guess, setGuess] = useState<'red' | 'yellow' | null>(null);

  return (
    <TrainSlideLayout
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
            minHeight: 0,
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr) auto',
            gap: 20,
          }}
        >
          {/* Clue Bar */}
          <div
            style={{
              padding: '16px 28px',
              borderRadius: 22,
              background: '#FEF9C3',
              border: `3px solid ${CPJ.sunny}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 31,
              fontWeight: 700,
              textAlign: 'center',
              color: CPJ.charcoal,
            }}
          >
            Merah — Kuning — Merah — Kuning — [ ? ]
          </div>

          {/* Train on Outdoor Track */}
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              height: '100%',
              minHeight: 0,
              padding: '28px 14px 20px',
              borderRadius: 28,
              background: 'linear-gradient(180deg, #E0F2FE 0%, #F0F9FF 74%, #DCFCE7 75%, #BBF7D0 100%)',
              border: `3px solid ${CPJ.skyLight}`,
              ...centerCol,
              justifyContent: 'flex-end',
              gap: 6,
            }}
          >
            <TrainSkyDecor />
            <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', width: '100%' }}>
              <RealTrainEngine width={194} height={186} />
              <CouplerBar width={8} />
              <PhotoWagonCard img={imgLegoMerah} accentColor={CPJ.coral} label="Merah" width={186} height={190} />
              <CouplerBar width={8} />
              <PhotoWagonCard img={imgLegoKuning} accentColor={CPJ.sunny} label="Kuning" width={186} height={190} />
              <CouplerBar width={8} />
              <PhotoWagonCard img={imgLegoMerah} accentColor={CPJ.coral} label="Merah" width={186} height={190} />
              <CouplerBar width={8} />
              <PhotoWagonCard img={imgLegoKuning} accentColor={CPJ.sunny} label="Kuning" width={186} height={190} />
              <CouplerBar width={8} />
              <PhotoWagonCard
                img={guess === 'red' ? imgLegoMerah : guess === 'yellow' ? imgLegoKuning : undefined}
                accentColor={guess === 'red' ? CPJ.teal : CPJ.coral}
                label={guess === 'red' ? 'Merah!' : guess === 'yellow' ? 'Kuning?' : undefined}
                isUnknown={guess === null}
                width={186}
                height={190}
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
                  padding: '12px 26px',
                  borderRadius: 20,
                  background: CPJ.white,
                  border: `3.5px solid ${guess === 'red' ? CPJ.teal : CPJ.coral}`,
                  boxShadow: guess === 'red' ? `0 0 0 3px ${CPJ.teal}, ${CPJ.softShadow}` : CPJ.softShadow,
                  ...rowCenter,
                  gap: 12,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 27,
                  fontWeight: 700,
                  color: CPJ.charcoal,
                }}
              >
                <img src={imgLegoMerah} alt="Pilih balok merah" style={{ width: 46, height: 46, objectFit: 'contain' }} />
                <span>Merah</span>
              </button>
              <button
                type="button"
                className="cpj-card-btn"
                onClick={() => setGuess('yellow')}
                style={{
                  padding: '12px 26px',
                  borderRadius: 20,
                  background: CPJ.white,
                  border: `3.5px solid ${guess === 'yellow' ? CPJ.coral : CPJ.sunny}`,
                  boxShadow: guess === 'yellow' ? `0 0 0 3px ${CPJ.coral}, ${CPJ.softShadow}` : CPJ.softShadow,
                  ...rowCenter,
                  gap: 12,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 27,
                  fontWeight: 700,
                  color: CPJ.charcoal,
                }}
              >
                <img src={imgLegoKuning} alt="Pilih balok kuning" style={{ width: 46, height: 46, objectFit: 'contain' }} />
                <span>Kuning</span>
              </button>
            </div>

            <div
              style={{
                flex: 1,
                padding: '14px 22px',
                borderRadius: 20,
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
// SLIDE 04 — Detektif Bentuk: Pola Bentuk Seru (Lingkaran & Segitiga Asli)
// ============================================================================
const SHAPE_WAGONS = [
  { img: imgLingkaran, accent: CPJ.coral, label: 'Lingkaran' },
  { img: imgSegitiga, accent: CPJ.sunny, label: 'Segitiga' },
  { img: imgLingkaran, accent: CPJ.coral, label: 'Lingkaran' },
  { img: imgSegitiga, accent: CPJ.sunny, label: 'Segitiga' },
];

const Slide04PolaBentuk: Page = () => {
  const [selected, setSelected] = useState<number>(0);

  return (
    <TrainSlideLayout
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
            minHeight: 0,
            display: 'grid',
            gridTemplateRows: 'minmax(0, 1fr) auto',
            gap: 20,
          }}
        >
          {/* Train + 4 Large Interactive Shape Wagons */}
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              height: '100%',
              minHeight: 0,
              padding: '28px 16px 20px',
              borderRadius: 28,
              background: 'linear-gradient(180deg, #E0F2FE 0%, #F0FDF4 74%, #DCFCE7 75%, #BBF7D0 100%)',
              border: `3px solid ${CPJ.tealLight}`,
              ...centerCol,
              justifyContent: 'flex-end',
              gap: 6,
            }}
          >
            <TrainSkyDecor />
            <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', width: '100%' }}>
              <RealTrainEngine width={216} height={206} />
              {SHAPE_WAGONS.map((w, idx) => {
                const active = selected === idx;
                return (
                  <Fragment key={idx}>
                    <CouplerBar width={10} />
                    <button
                      type="button"
                      className="cpj-card-btn"
                      onClick={() => setSelected(idx)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        padding: 0,
                        ...centerCol,
                        gap: 10,
                        transform: active ? 'translateY(-8px)' : 'none',
                      }}
                    >
                      <div
                        style={{
                          padding: '7px 16px',
                          borderRadius: 16,
                          background: active ? CPJ.sunnyBright : CPJ.white,
                          border: `2.5px solid ${CPJ.charcoal}`,
                          boxShadow: active ? `0 0 0 3px ${CPJ.sunny}` : CPJ.softShadow,
                          fontFamily: 'var(--osd-font-display)',
                          fontSize: 22,
                          fontWeight: 700,
                          color: CPJ.charcoal,
                        }}
                      >
                        {idx + 1}. {w.label}
                      </div>
                      <PhotoWagonCard
                        img={w.img}
                        accentColor={active ? CPJ.charcoal : w.accent}
                        label={w.label}
                        width={220}
                        height={224}
                      />
                    </button>
                  </Fragment>
                );
              })}
            </div>
            <TrainTrack width="98%" />
          </div>

          {/* Bottom Sequence Strip */}
          <div
            style={{
              padding: '14px 28px',
              borderRadius: 22,
              background: '#F3EEFF',
              border: `3px solid ${CPJ.lavenderLight}`,
              ...rowCenter,
              gap: 18,
            }}
          >
            <img src={imgLingkaran} alt="Lingkaran" style={{ width: 56, height: 56, objectFit: 'contain' }} />
            <ArrowBadgeSvg size={32} />
            <img src={imgSegitiga} alt="Segitiga" style={{ width: 56, height: 56, objectFit: 'contain' }} />
            <ArrowBadgeSvg size={32} />
            <img src={imgLingkaran} alt="Lingkaran" style={{ width: 56, height: 56, objectFit: 'contain' }} />
            <ArrowBadgeSvg size={32} />
            <img src={imgSegitiga} alt="Segitiga" style={{ width: 56, height: 56, objectFit: 'contain' }} />
          </div>
        </div>
      }
      descTitle="Pola Bentuk:"
      bullets={[
        <>
          1 &amp; 3: <InlineHighlight color="#FECACA">Lingkaran</InlineHighlight>
        </>,
        <>
          2 &amp; 4: <InlineHighlight>Segitiga</InlineHighlight>
        </>,
        <>
          Bentuk <InlineHighlight color={CPJ.tealLight}>bergantian rapi</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 05 — Permainan Cepat: Tebak Buah Selanjutnya!
// ============================================================================
const Slide05TebakGerbong: Page = () => {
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
            minHeight: 0,
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr) auto',
            gap: 18,
          }}
        >
          {/* Real Fruit Sequence Bar */}
          <div
            style={{
              padding: '12px 16px',
              borderRadius: 22,
              background: '#F8FAFC',
              border: `2.5px solid ${CPJ.skyLight}`,
              ...rowCenter,
              gap: 12,
            }}
          >
            {[
              { img: imgStroberi, label: 'Stroberi' },
              { img: imgJeruk, label: 'Jeruk' },
              { img: imgStroberi, label: 'Stroberi' },
              { img: imgJeruk, label: 'Jeruk' },
            ].map((item, i) => (
              <Fragment key={i}>
                <div
                  style={{
                    ...rowCenter,
                    gap: 8,
                    padding: '6px 12px',
                    borderRadius: 14,
                    background: CPJ.white,
                    border: `2.5px solid ${CPJ.charcoal}`,
                  }}
                >
                  <img src={item.img} alt={item.label} style={{ width: 42, height: 42, objectFit: 'contain' }} />
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 19, fontWeight: 700 }}>{item.label}</span>
                </div>
                <ArrowBadgeSvg size={26} />
              </Fragment>
            ))}

            <div
              style={{
                width: 78,
                height: 60,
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
              {choice === 'A' ? <img src={imgStroberi} alt="Stroberi" style={{ width: 44, height: 44, objectFit: 'contain' }} /> : '?'}
            </div>
          </div>

          {/* Two Interactive Choice Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: 'minmax(0, 1fr)', gap: 26, minHeight: 0 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('A')}
              style={{
                height: '100%',
                minHeight: 0,
                borderRadius: 28,
                background: choice === 'A' ? '#ECFDF5' : CPJ.white,
                border: `4px solid ${choice === 'A' ? CPJ.teal : CPJ.sunny}`,
                boxShadow: choice === 'A' ? `0 0 0 4px ${CPJ.teal}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '18px 24px',
                display: 'grid',
                gridTemplateRows: 'auto minmax(0, 1fr) auto',
                justifyItems: 'center',
                gap: 12,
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
                PILIHAN A
              </span>

              <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0 }}>
                <img
                  src={imgStroberi}
                  alt="Buah stroberi merah"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                />
              </div>

              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: CPJ.charcoal }}>
                Stroberi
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
                background: choice === 'B' ? '#FEF2F2' : CPJ.white,
                border: `4px solid ${choice === 'B' ? CPJ.coral : CPJ.lavenderLight}`,
                boxShadow: choice === 'B' ? `0 0 0 4px ${CPJ.coral}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '18px 24px',
                display: 'grid',
                gridTemplateRows: 'auto minmax(0, 1fr) auto',
                justifyItems: 'center',
                gap: 12,
                overflow: 'hidden',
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

              <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0 }}>
                <img
                  src={imgJeruk}
                  alt="Buah jeruk oranye"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                />
              </div>

              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: CPJ.charcoal }}>
                Jeruk
              </span>
            </button>
          </div>

          {/* Feedback Banner */}
          <div
            style={{
              ...rowCenter,
              gap: 14,
              padding: '14px 28px',
              borderRadius: 22,
              background: choice === 'A' ? '#ECFDF5' : choice === 'B' ? '#FEF2F2' : '#FEF9C3',
              border: `3px solid ${choice === 'A' ? CPJ.teal : choice === 'B' ? CPJ.coral : CPJ.sunny}`,
            }}
          >
            {choice === 'A' && <CheckCircleSvg size={30} />}
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
              {choice === 'A'
                ? 'BENAR! Habis Jeruk pasti Stroberi!'
                : choice === 'B'
                  ? 'Stroberi — Jeruk — Stroberi — Jeruk...'
                  : 'Klik gambar yang tepat ya!'}
            </span>
          </div>
        </div>
      }
      descTitle="Ayo Tebak:"
      bullets={[
        <>
          Lihat pola <InlineHighlight>Stroberi — Jeruk</InlineHighlight>
        </>,
        <>
          Habis Jeruk, <InlineHighlight color={CPJ.pinkLight}>buah apa</InlineHighlight>?
        </>,
      ]}
      mascot={choice === 'A' ? 'thumbs-up' : 'thinking'}
      mascotAlt={choice === 'A' ? 'Biko memberi jempol' : 'Biko berpikir'}
    />
  );
};

// ============================================================================
// SLIDE 06 — Tantangan Detektif: Pola 3 Warna! (Kepala Kereta Baru + Gerbong Besar)
// ============================================================================
const Slide06Pola3Warna: Page = () => {
  const [answer, setAnswer] = useState<'red' | 'yellow' | 'green' | null>(null);

  return (
    <TrainSlideLayout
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
            minHeight: 0,
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr) auto',
            gap: 20,
          }}
        >
          {/* Clue Bar */}
          <div
            style={{
              padding: '16px 24px',
              borderRadius: 22,
              background: '#FEF9C3',
              border: `3px solid ${CPJ.sunny}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 30,
              fontWeight: 700,
              textAlign: 'center',
              color: CPJ.charcoal,
            }}
          >
            Merah — Kuning — Hijau — Merah — Kuning — [ ? ]
          </div>

          {/* 6-Wagon Train on Outdoor Track */}
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              height: '100%',
              minHeight: 0,
              padding: '28px 12px 18px',
              borderRadius: 28,
              background: 'linear-gradient(180deg, #E0F2FE 0%, #F0FDF4 74%, #DCFCE7 75%, #BBF7D0 100%)',
              border: `3px solid ${CPJ.tealLight}`,
              ...centerCol,
              justifyContent: 'flex-end',
              gap: 6,
            }}
          >
            <TrainSkyDecor />
            <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', width: '100%' }}>
              <RealTrainEngine width={176} height={172} />
              <CouplerBar width={6} />
              <PhotoWagonCard img={imgLegoMerah} accentColor={CPJ.coral} label="Merah" width={162} height={166} />
              <CouplerBar width={6} />
              <PhotoWagonCard img={imgLegoKuning} accentColor={CPJ.sunny} label="Kuning" width={162} height={166} />
              <CouplerBar width={6} />
              <PhotoWagonCard img={imgLegoHijau} accentColor={CPJ.teal} label="Hijau" width={162} height={166} />
              <CouplerBar width={6} />
              <PhotoWagonCard img={imgLegoMerah} accentColor={CPJ.coral} label="Merah" width={162} height={166} />
              <CouplerBar width={6} />
              <PhotoWagonCard img={imgLegoKuning} accentColor={CPJ.sunny} label="Kuning" width={162} height={166} />
              <CouplerBar width={6} />
              <PhotoWagonCard
                img={answer === 'green' ? imgLegoHijau : answer === 'red' ? imgLegoMerah : answer === 'yellow' ? imgLegoKuning : undefined}
                accentColor={answer === 'green' ? CPJ.teal : CPJ.coral}
                label={answer === 'green' ? 'Hijau!' : answer === 'red' ? 'Merah?' : answer === 'yellow' ? 'Kuning?' : undefined}
                isUnknown={answer === null}
                width={162}
                height={166}
              />
            </div>
            <TrainTrack width="98%" />
          </div>

          {/* 3 Interactive Color Buttons + Feedback */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { id: 'red' as const, label: 'Merah', img: imgLegoMerah, border: CPJ.coral },
                { id: 'yellow' as const, label: 'Kuning', img: imgLegoKuning, border: CPJ.sunny },
                { id: 'green' as const, label: 'Hijau', img: imgLegoHijau, border: CPJ.teal },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setAnswer(opt.id)}
                  style={{
                    padding: '10px 20px',
                    borderRadius: 20,
                    background: CPJ.white,
                    border: `3.5px solid ${answer === opt.id ? CPJ.charcoal : opt.border}`,
                    boxShadow: answer === opt.id ? `0 0 0 3px ${opt.border}, ${CPJ.softShadow}` : CPJ.softShadow,
                    ...rowCenter,
                    gap: 10,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 25,
                    fontWeight: 700,
                    color: CPJ.charcoal,
                  }}
                >
                  <img src={opt.img} alt={opt.label} style={{ width: 40, height: 40, objectFit: 'contain' }} />
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>

            <div
              style={{
                flex: 1,
                padding: '14px 20px',
                borderRadius: 20,
                background: answer === 'green' ? '#ECFDF5' : answer !== null ? '#FEF2F2' : '#FEF9C3',
                border: `3px solid ${answer === 'green' ? CPJ.teal : answer !== null ? CPJ.coral : CPJ.sunny}`,
                ...rowCenter,
                gap: 10,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 25,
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
// SLIDE 07 — Jurus Jitu Detektif Pola (INTERAKTIF: Klik Irama + Geser Cocokkan)
// ============================================================================
const DETECTIVE_SEQ = [
  { id: 1, label: 'Merah', img: imgLegoMerah, accent: CPJ.coral },
  { id: 2, label: 'Biru', img: imgLegoBiru, accent: CPJ.sky },
  { id: 3, label: 'Merah', img: imgLegoMerah, accent: CPJ.coral },
  { id: 4, label: 'Biru', img: imgLegoBiru, accent: CPJ.sky },
];

const Slide07JurusDetektif: Page = () => {
  const [beatIdx, setBeatIdx] = useState<number>(0);
  const [selectedPiece, setSelectedPiece] = useState<'red' | 'blue' | null>(null);
  const [dropped, setDropped] = useState<'red' | 'blue' | null>(null);

  const isSolved = dropped === 'red';

  const nextBeat = () => {
    setBeatIdx((prev) => (prev + 1) % DETECTIVE_SEQ.length);
  };

  const tryPick = (color: 'red' | 'blue') => {
    setDropped(color);
    setSelectedPiece(null);
  };

  const handleDragStart = (e: DragEvent<HTMLButtonElement>, color: 'red' | 'blue') => {
    e.dataTransfer.setData('text/plain', color);
    setSelectedPiece(color);
  };

  const handleDrop = (e: DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const val = (e.dataTransfer.getData('text/plain') || selectedPiece) as 'red' | 'blue' | null;
    if (val === 'red' || val === 'blue') tryPick(val);
  };

  const handleReset = () => {
    setBeatIdx(0);
    setSelectedPiece(null);
    setDropped(null);
  };

  return (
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
            minHeight: 0,
            borderRadius: 26,
            background: 'linear-gradient(180deg, #EFF6FF 0%, #FFFDF5 100%)',
            border: `2.5px solid ${CPJ.skyLight}`,
            padding: 20,
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr) auto',
            gap: 16,
          }}
        >
          {/* Step 1: Clickable Rhythm Bar with Detective Kid Photo */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <img
                src={imgDetektifAnak}
                alt="Detektif cilik mengamati dengan kaca pembesar"
                style={{
                  width: 66,
                  height: 66,
                  objectFit: 'cover',
                  objectPosition: 'center 35%',
                  borderRadius: 16,
                  border: `3px solid ${CPJ.sky}`,
                }}
              />
              <div>
                <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: '#1D4ED8' }}>
                  1. Sebutkan Pelan-Pelan:
                </div>
                <div style={{ fontSize: 19, fontWeight: 700, color: CPJ.charcoal }}>
                  Sedang menunjuk: <InlineHighlight>{DETECTIVE_SEQ[beatIdx].label}!</InlineHighlight>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={nextBeat}
              style={{
                padding: '10px 22px',
                borderRadius: 16,
                background: CPJ.sunnyBright,
                border: `2.5px solid ${CPJ.charcoal}`,
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 21,
                fontWeight: 700,
                color: CPJ.charcoal,
              }}
            >
              Tunjuk Berikutnya
            </button>
          </div>

          {/* Interactive Sequence Row + Drop Box [ ? ] */}
          <div
            style={{
              height: '100%',
              minHeight: 0,
              background: CPJ.white,
              borderRadius: 22,
              border: `3px solid ${CPJ.skyLight}`,
              padding: '16px 14px',
              display: 'grid',
              gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
              gridTemplateRows: 'minmax(0, 1fr)',
              gap: 14,
              alignItems: 'center',
            }}
          >
            {DETECTIVE_SEQ.map((item, i) => {
              const active = beatIdx === i;
              return (
                <button
                  key={item.id}
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setBeatIdx(i)}
                  style={{
                    height: '86%',
                    minHeight: 0,
                    borderRadius: 20,
                    background: active ? '#FEF9C3' : '#F8FAFC',
                    border: `3.5px solid ${active ? CPJ.sunny : item.accent}`,
                    boxShadow: active ? `0 0 0 4px ${CPJ.sunny}` : 'none',
                    padding: 10,
                    display: 'grid',
                    gridTemplateRows: 'minmax(0, 1fr) auto',
                    justifyItems: 'center',
                    gap: 6,
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0 }}>
                    <img
                      src={item.img}
                      alt={item.label}
                      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                    />
                  </div>
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700, color: CPJ.charcoal }}>
                    {item.label}
                  </span>
                </button>
              );
            })}

            {/* Target Slot 5 */}
            <button
              type="button"
              className="cpj-card-btn"
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              onClick={() => {
                if (selectedPiece) tryPick(selectedPiece);
              }}
              aria-label="Kotak kosong urutan ke-5"
              style={{
                height: '86%',
                minHeight: 0,
                borderRadius: 20,
                background: isSolved ? '#ECFDF5' : dropped === 'blue' ? '#FEF2F2' : '#FEF9C3',
                border: isSolved
                  ? `4px solid ${CPJ.teal}`
                  : `4px dashed ${selectedPiece ? CPJ.sky : CPJ.coral}`,
                padding: 10,
                display: 'grid',
                gridTemplateRows: dropped ? 'minmax(0, 1fr) auto' : '1fr',
                justifyItems: 'center',
                alignItems: 'center',
                gap: 6,
                overflow: 'hidden',
              }}
            >
              {dropped ? (
                <>
                  <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0 }}>
                    <img
                      src={dropped === 'red' ? imgLegoMerah : imgLegoBiru}
                      alt={dropped === 'red' ? 'Merah' : 'Biru'}
                      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                    />
                  </div>
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700, color: isSolved ? '#047857' : '#B91C1C' }}>
                    {isSolved ? 'Merah!' : 'Biru?'}
                  </span>
                </>
              ) : (
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 48, fontWeight: 700, color: CPJ.coral }}>
                  ?
                </span>
              )}
            </button>
          </div>

          {/* Step 2: Interactive Drag / Click Pieces + Feedback */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: '#047857' }}>
                2. Geser/Klik:
              </span>
              {[
                { id: 'red' as const, label: 'Merah', img: imgLegoMerah, border: CPJ.coral },
                { id: 'blue' as const, label: 'Biru', img: imgLegoBiru, border: CPJ.sky },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  draggable
                  className="cpj-card-btn"
                  onDragStart={(e) => handleDragStart(e, opt.id)}
                  onClick={() => tryPick(opt.id)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 16,
                    background: selectedPiece === opt.id ? CPJ.sunnyBright : CPJ.white,
                    border: `3px solid ${opt.border}`,
                    boxShadow: CPJ.softShadow,
                    ...rowCenter,
                    gap: 8,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 22,
                    fontWeight: 700,
                    color: CPJ.charcoal,
                  }}
                >
                  <img src={opt.img} alt={opt.label} style={{ width: 38, height: 38, objectFit: 'contain' }} />
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, justifyContent: 'flex-end' }}>
              <div
                style={{
                  padding: '10px 18px',
                  borderRadius: 16,
                  background: isSolved ? '#ECFDF5' : dropped === 'blue' ? '#FEF2F2' : '#FEF9C3',
                  border: `2.5px solid ${isSolved ? CPJ.teal : dropped === 'blue' ? CPJ.coral : CPJ.sunny}`,
                  ...rowCenter,
                  gap: 8,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                  color: CPJ.charcoal,
                }}
              >
                {isSolved && <CheckCircleSvg size={24} />}
                <span>
                  {isSolved
                    ? 'PAS! Habis Biru kembali Merah!'
                    : dropped === 'blue'
                      ? 'Cek lagi: Merah — Biru — Merah — Biru...'
                      : 'Geser atau klik balok yang pas!'}
                </span>
              </div>
              {dropped && (
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={handleReset}
                  style={{
                    padding: '10px 16px',
                    borderRadius: 16,
                    background: CPJ.white,
                    border: `2.5px solid ${CPJ.charcoal}`,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 20,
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
      mascot={isSolved ? 'thumbs-up' : 'detective'}
      mascotAlt={isSolved ? 'Biko memberi jempol' : 'Biko Detektif'}
    />
  );
};

// ============================================================================
// SLIDE 08 — Misi Praktik: Game Kereta Berpola! (Kereta KAI + LEGO / Bentuk)
// ============================================================================
type TrainOption = {
  id: string;
  label: string;
  img: string;
  accent: string;
  correct: boolean;
};

const TRAIN_LEVELS: Record<
  'warna' | 'bentuk',
  {
    wagons: { img: string; accent: string; label: string }[];
    options: TrainOption[];
  }
> = {
  warna: {
    wagons: [
      { img: imgLegoMerah, accent: CPJ.coral, label: 'Merah' },
      { img: imgLegoKuning, accent: CPJ.sunny, label: 'Kuning' },
      { img: imgLegoHijau, accent: CPJ.teal, label: 'Hijau' },
      { img: imgLegoMerah, accent: CPJ.coral, label: 'Merah' },
      { img: imgLegoKuning, accent: CPJ.sunny, label: 'Kuning' },
    ],
    options: [
      { id: 'w-red', label: 'Merah', img: imgLegoMerah, accent: CPJ.coral, correct: false },
      { id: 'w-green', label: 'Hijau', img: imgLegoHijau, accent: CPJ.teal, correct: true },
      { id: 'w-blue', label: 'Biru', img: imgLegoBiru, accent: CPJ.sky, correct: false },
    ],
  },
  bentuk: {
    wagons: [
      { img: imgLingkaran, accent: CPJ.coral, label: 'Lingkaran' },
      { img: imgSegitiga, accent: CPJ.sunny, label: 'Segitiga' },
      { img: imgLingkaran, accent: CPJ.coral, label: 'Lingkaran' },
      { img: imgSegitiga, accent: CPJ.sunny, label: 'Segitiga' },
      { img: imgLingkaran, accent: CPJ.coral, label: 'Lingkaran' },
    ],
    options: [
      { id: 's-square', label: 'Kotak', img: imgKotakBiru, accent: CPJ.sky, correct: false },
      { id: 's-circle', label: 'Lingkaran', img: imgLingkaran, accent: CPJ.coral, correct: false },
      { id: 's-tri', label: 'Segitiga', img: imgSegitiga, accent: CPJ.teal, correct: true },
    ],
  },
};

const Slide08MisiKereta: Page = () => {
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
    <TrainSlideLayout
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
            minHeight: 0,
            borderRadius: 26,
            background: 'linear-gradient(180deg, #E0F2FE 0%, #F0F9FF 72%, #DCFCE7 73%, #BBF7D0 100%)',
            border: `2.5px solid ${CPJ.skyLight}`,
            padding: 16,
            display: 'grid',
            gridTemplateRows: 'auto auto minmax(0, 1fr) auto',
            gap: 16,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Level Tabs & Reset */}
          <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 14 }}>
              <button
                type="button"
                className="cpj-card-btn"
                onClick={() => switchLevel('warna')}
                style={{
                  padding: '12px 24px',
                  borderRadius: 18,
                  background: level === 'warna' ? CPJ.coral : CPJ.white,
                  color: level === 'warna' ? CPJ.white : CPJ.charcoal,
                  border: `2.5px solid ${CPJ.charcoal}`,
                  boxShadow: CPJ.softShadow,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 24,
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
                  padding: '12px 24px',
                  borderRadius: 18,
                  background: level === 'bentuk' ? CPJ.teal : CPJ.white,
                  color: level === 'bentuk' ? CPJ.white : CPJ.charcoal,
                  border: `2.5px solid ${CPJ.charcoal}`,
                  boxShadow: CPJ.softShadow,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 24,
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
                padding: '12px 24px',
                borderRadius: 18,
                background: CPJ.white,
                color: CPJ.charcoal,
                border: `2.5px solid ${CPJ.charcoal}`,
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              Ulang
            </button>
          </div>

          {/* Clue Strip for Active Level */}
          <div
            style={{
              position: 'relative',
              zIndex: 1,
              padding: '12px 22px',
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
            {level === 'warna'
              ? 'Merah — Kuning — Hijau — Merah — Kuning — [ ? ]'
              : 'Lingkaran — Segitiga — Lingkaran — Segitiga — Lingkaran — [ ? ]'}
          </div>

          {/* Train + Drop Slot */}
          <div
            style={{
              position: 'relative',
              height: '100%',
              minHeight: 0,
              ...centerCol,
              justifyContent: 'flex-end',
              paddingBottom: 6,
            }}
          >
            <TrainSkyDecor />
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                width: '100%',
                ...centerCol,
                gap: 6,
                animation: isSolved ? 'cpj4-chug 1.4s ease-in-out infinite' : undefined,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', width: '100%' }}>
                <RealTrainEngine width={174} height={170} />
                {currentLevel.wagons.map((w, i) => (
                  <Fragment key={i}>
                    <CouplerBar width={6} />
                    <PhotoWagonCard
                      img={w.img}
                      accentColor={w.accent}
                      label={w.label}
                      width={160}
                      height={164}
                    />
                  </Fragment>
                ))}
                <CouplerBar width={6} />
                <div onDragOver={(e) => e.preventDefault()} onDrop={handleDrop}>
                  <PhotoWagonCard
                    img={placed?.img}
                    accentColor={placed ? CPJ.teal : CPJ.coral}
                    label={placed?.label}
                    isUnknown={!placed}
                    width={160}
                    height={164}
                  />
                </div>
              </div>
              <TrainTrack width="98%" />
            </div>
          </div>

          {/* Draggable / Clickable Real Photo Wagon Choices + Feedback */}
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
                    borderRadius: 20,
                    background: CPJ.white,
                    color: CPJ.charcoal,
                    border: `3px solid ${opt.accent}`,
                    boxShadow: CPJ.softShadow,
                    ...rowCenter,
                    gap: 10,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 24,
                    fontWeight: 700,
                  }}
                >
                  <img src={opt.img} alt={opt.label} style={{ width: 42, height: 42, objectFit: 'contain' }} />
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>

            <div
              style={{
                flex: 1,
                padding: '14px 20px',
                borderRadius: 18,
                background: isSolved ? '#ECFDF5' : '#FEF9C3',
                border: `2.5px solid ${isSolved ? CPJ.teal : CPJ.charcoal}`,
                ...rowCenter,
                gap: 8,
                fontSize: 22,
                fontWeight: 800,
                color: CPJ.charcoal,
              }}
            >
              {isSolved && <CheckCircleSvg size={26} />}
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
// SLIDE 09 — Penutup (Detektif Cilik & Juara Piala Asli)
// ============================================================================
const Slide09Lencana: Page = () => (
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
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gridTemplateRows: 'minmax(0, 1fr)',
          gap: 24,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            height: '88%',
            minHeight: 0,
            borderRadius: 26,
            background: '#EFF6FF',
            border: `3px solid ${CPJ.skyLight}`,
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
              src={imgDetektifAnak}
              alt="Anak detektif memegang kaca pembesar"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 35%', display: 'block' }}
            />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 27, fontWeight: 700, color: '#1D4ED8' }}>
            Detektif Cilik
          </span>
        </div>

        <div
          style={{
            height: '88%',
            minHeight: 0,
            borderRadius: 26,
            background: '#FEF9C3',
            border: `3px solid ${CPJ.sunny}`,
            padding: 16,
            display: 'grid',
            gridTemplateRows: 'minmax(0, 1fr) auto',
            justifyItems: 'center',
            gap: 12,
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 18, overflow: 'hidden', background: CPJ.white }}>
            <img
              src={imgTrophyKid}
              alt="Anak juara memegang piala emas"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
            />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 27, fontWeight: 700, color: '#92400E' }}>
            Juara Tebak Pola
          </span>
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
  `Halo Code Explorer cilik! Hari ini Biko jadi Detektif Kereta Berpola!
Kita akan mengamati urutan warna dan bentuk berulang lalu melengkapi gerbong kereta yang masih kosong.`,

  `Apa itu POLA? Pola adalah gambar atau warna yang berulang dengan urutan teratur!
Lihat barisan buah ini: Stroberi — Pisang — Stroberi — Pisang!`,

  `Latihan Pola #1: Lihat pola warna kereta!
Merah — Kuning — Merah — Kuning... Habis Kuning, balok warna apa ya? Klik tombol warna untuk mengecek jawaban anak-anak!`,

  `Latihan Pola #2: Sekarang Biko jadi Masinis Kereta Pola Bentuk!
Lihat gerbongnya bergantian rapi: Lingkaran — Segitiga — Lingkaran — Segitiga!`,

  `Permainan Cepat! Ayo tebak buah apa selanjutnya:
Stroberi — Jeruk — Stroberi — Jeruk — [ ? ]. Pilihan A (Stroberi) atau Pilihan B (Jeruk)?`,

  `Tantangan Detektif! Sekarang ada 3 warna berulang:
Merah — Kuning — Hijau — Merah — Kuning — [ ? ]. Warna apa yang hilang di gerbong ke-6?`,

  `Jurus Jitu Detektif Pola:
1. Klik kartu atau tombol "Tunjuk Berikutnya" sambil sebutkan urutannya pelan-pelan ("Merah... Biru...").
2. Geser atau klik balok yang cocok ke kotak tanda tanya!`,

  `Waktunya praktik Game Kereta Berpola!
1. Amati urutan warna & bentuk. 2. Klik atau geser gerbong yang tepat ke kotak kosong. 3. TUT-TUT! Kereta siap jalan!`,

  `Hebat sekali! Kalian semua resmi menjadi Detektif Ulung dan Juara Tebak Kereta Berpola!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 4 — Detektif Kereta Berpola',
  createdAt: '2026-11-13T09:50:00.000Z',
};

export default [
  Slide01Cover,
  Slide02ApaItuPola,
  Slide03Pola2Warna,
  Slide04PolaBentuk,
  Slide05TebakGerbong,
  Slide06Pola3Warna,
  Slide07JurusDetektif,
  Slide08MisiKereta,
  Slide09Lencana,
] satisfies Page[];
