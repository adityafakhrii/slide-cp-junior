import { useEffect, useRef, useState, type CSSProperties, type DragEvent, type ReactNode } from 'react';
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
import imgBatu from '../../assets/pertemuan-6/batu.png';
import imgSemak from '../../assets/pertemuan-7/semak-berduri.jpg';
import imgKaktus from '../../assets/pertemuan-7/kaktus.png';
import imgBendera from '../../assets/pertemuan-7/bendera-finis.png';
import imgPetiHarta from '../../assets/pertemuan-7/peti-harta.png';
import imgPenjelajah from '../../assets/pertemuan-7/penjelajah-anak.jpg';
import imgArrowUp from '../../assets/pertemuan-5/arrow-up.png';
import imgArrowDown from '../../assets/pertemuan-5/arrow-down.png';
import imgArrowLeft from '../../assets/pertemuan-5/arrow-left.png';
import imgArrowRight from '../../assets/pertemuan-5/arrow-right.png';

// ============================================================================
// Scoped Shake Keyframe for Wrong-Choice Feedback (only custom keyframe needed)
// ============================================================================
const SHAKE_STYLE_ID = 'osd-styles-cpj7-shake';
const SHAKE_CSS = `
@keyframes cpj7-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-2deg); }
  75% { transform: translateX(7px) rotate(2deg); }
}
`;

function useShakeKeyframe() {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    let style = document.getElementById(SHAKE_STYLE_ID);
    if (!style) {
      style = document.createElement('style');
      style.id = SHAKE_STYLE_ID;
      document.head.appendChild(style);
    }
    if (style.textContent !== SHAKE_CSS) style.textContent = SHAKE_CSS;
  }, []);
}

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
// Pertemuan 7 Visual Assets: Real Obstacles, Flag, Chest & ScratchJr Blocks
// ============================================================================
type Dir = 'up' | 'down' | 'left' | 'right';

const DIR_META: Record<Dir, { label: string; color: string; img: string }> = {
  up: { label: 'Atas', color: CPJ.teal, img: imgArrowUp },
  down: { label: 'Bawah', color: CPJ.coral, img: imgArrowDown },
  left: { label: 'Kiri', color: CPJ.sunny, img: imgArrowLeft },
  right: { label: 'Kanan', color: CPJ.sky, img: imgArrowRight },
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
    <path d="M4 12 A8 8 0 1 1 6.5 17.8" stroke={color} strokeWidth={2.8} strokeLinecap="round" />
    <path d="M4 7 V12 H9" stroke={color} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CheckBadgeSvg = ({ size = 26 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <circle cx="14" cy="14" r="12" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M8.5 14.5 L12.2 18.2 L19.8 10.2" stroke={CPJ.white} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CrossBadgeSvg = ({ size = 26 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <circle cx="14" cy="14" r="12" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M9.5 9.5 L18.5 18.5 M18.5 9.5 L9.5 18.5" stroke={CPJ.white} strokeWidth={3} strokeLinecap="round" />
  </svg>
);

const BulbIconSvg = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <path
      d="M14 4 C9.6 4 6 7.5 6 11.8 C6 14.7 7.6 17.2 10 18.5 V21 H18 V18.5 C20.4 17.2 22 14.7 22 11.8 C22 7.5 18.4 4 14 4 Z"
      fill={CPJ.sunnyBright}
      stroke={CPJ.charcoal}
      strokeWidth={2.4}
      strokeLinejoin="round"
    />
    <rect x="10.5" y="21" width="7" height="3.5" rx="1.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2} />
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

/** Interactive or display ScratchJr Arrow Card */
const ScratchJrCommandCard = ({
  dir,
  size = 94,
  stepNum,
  label,
  active = false,
  onClick,
  draggable = false,
  onDragStart,
}: {
  dir: Dir;
  size?: number;
  stepNum?: number;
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
    transform: active ? 'scale(1.06)' : undefined,
    transition: 'transform 160ms ease, box-shadow 160ms ease',
    flexShrink: 0,
  };

  if (onClick) {
    return (
      <button
        type="button"
        draggable={draggable}
        onDragStart={onDragStart}
        className="cpj-card-btn"
        onClick={onClick}
        aria-label={`Blok panah ${m.label}`}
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

/** Cute Biko Explorer token for grid tiles */
const BikoTokenSvg = ({
  size = 64,
  alert = false,
  style,
}: {
  size?: number;
  alert?: boolean;
  style?: CSSProperties;
}) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={{ display: 'block', flexShrink: 0, ...style }}>
    <circle cx="20" cy="28" r="9" fill="#D97706" stroke={CPJ.charcoal} strokeWidth={3.2} />
    <circle cx="60" cy="28" r="9" fill="#D97706" stroke={CPJ.charcoal} strokeWidth={3.2} />
    <circle cx="40" cy="44" r="24" fill="#F59E0B" stroke={CPJ.charcoal} strokeWidth={3.4} />
    <ellipse cx="40" cy="49" rx="17" ry="14" fill="#FEF3C7" />
    <path d="M22 28 C22 14, 58 14, 58 28 Z" fill="#B45309" stroke={CPJ.charcoal} strokeWidth={3} />
    <rect x="22" y="23" width="36" height="6" rx="2" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2} />
    <ellipse cx="40" cy="29" rx="28" ry="6.5" fill="#D97706" stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="32" cy="43" r="3.4" fill={CPJ.charcoal} />
    <circle cx="48" cy="43" r="3.4" fill={CPJ.charcoal} />
    <circle cx="33" cy="41.8" r="1.1" fill={CPJ.white} />
    <circle cx="49" cy="41.8" r="1.1" fill={CPJ.white} />
    <ellipse cx="40" cy="49" rx="4.5" ry="3.2" fill={CPJ.charcoal} />
    {alert ? (
      <circle cx="40" cy="56.5" r="3.2" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={1.8} />
    ) : (
      <path d="M34 54.5 Q40 60 46 54.5" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinecap="round" />
    )}
  </svg>
);

/** Real-photo obstacle and goal helpers */
const RockPhoto = ({ size = 64, withCross = false }: { size?: number; withCross?: boolean }) => (
  <div style={{ position: 'relative', display: 'inline-flex', flexShrink: 0 }}>
    <img
      src={imgBatu}
      alt="Batu rintangan"
      draggable={false}
      style={{
        width: size,
        height: Math.round(size * 0.72),
        objectFit: 'contain',
        display: 'block',
        filter: 'drop-shadow(0 3px 4px rgba(15,23,42,0.18))',
      }}
    />
    {withCross && (
      <span style={{ position: 'absolute', top: -8, right: -8, display: 'inline-flex' }}>
        <CrossBadgeSvg size={Math.max(18, Math.round(size * 0.36))} />
      </span>
    )}
  </div>
);

const BushPhoto = ({ size = 62, withCross = false }: { size?: number; withCross?: boolean }) => (
  <div style={{ position: 'relative', display: 'inline-flex', flexShrink: 0 }}>
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 16,
        overflow: 'hidden',
        border: `2.5px solid ${CPJ.charcoal}`,
        background: '#ECFDF5',
      }}
    >
      <img
        src={imgSemak}
        alt="Semak berduri rintangan"
        draggable={false}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />
    </div>
    {withCross && (
      <span style={{ position: 'absolute', top: -7, right: -7, display: 'inline-flex' }}>
        <CrossBadgeSvg size={Math.max(18, Math.round(size * 0.36))} />
      </span>
    )}
  </div>
);

const CactusPhoto = ({ size = 60, withCross = false }: { size?: number; withCross?: boolean }) => (
  <div style={{ position: 'relative', display: 'inline-flex', flexShrink: 0 }}>
    <img
      src={imgKaktus}
      alt="Kaktus berduri rintangan"
      draggable={false}
      style={{
        width: Math.round(size * 0.68),
        height: size,
        objectFit: 'contain',
        display: 'block',
        filter: 'drop-shadow(0 3px 4px rgba(15,23,42,0.16))',
      }}
    />
    {withCross && (
      <span style={{ position: 'absolute', top: -6, right: -8, display: 'inline-flex' }}>
        <CrossBadgeSvg size={Math.max(18, Math.round(size * 0.36))} />
      </span>
    )}
  </div>
);

const FlagPhoto = ({ size = 68 }: { size?: number }) => (
  <img
    src={imgBendera}
    alt="Bendera finis"
    draggable={false}
    style={{
      width: Math.round(size * 0.74),
      height: size,
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
      filter: 'drop-shadow(0 3px 4px rgba(15,23,42,0.18))',
    }}
  />
);

const ChestPhoto = ({ size = 76 }: { size?: number }) => (
  <img
    src={imgPetiHarta}
    alt="Peti harta karun emas"
    draggable={false}
    style={{
      width: size,
      height: Math.round(size * 0.93),
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
      filter: 'drop-shadow(0 3px 5px rgba(15,23,42,0.2))',
    }}
  />
);

// ============================================================================
// SLIDE 01 — Cover (Foto Rintangan Asli + Blok Panah ScratchJr + Anak Penjelajah)
// ============================================================================
const Slide01Cover: Page = () => (
  <CoverSlide
    title={
      <>
        Awas Ada
        <br />
        <Highlight color={CPJ.sunnyBright}>Rintangan!</Highlight>
      </>
    }
    subtitle="Cari Jalan Aman Lewati Labirin"
    previews={[
      {
        label: 'Batu & Semak',
        borderColor: CPJ.coral,
        visual: (
          <div style={{ ...row, gap: 10 }}>
            <RockPhoto size={54} withCross />
            <BushPhoto size={50} withCross />
          </div>
        ),
      },
      {
        label: 'Belok Aman',
        borderColor: CPJ.sky,
        visual: (
          <div style={{ ...row, justifyContent: 'center' }}>
            <ScratchJrBlockImg dir="up" size={54} />
            <div style={{ marginLeft: -10 }}>
              <ScratchJrBlockImg dir="right" size={54} />
            </div>
          </div>
        ),
      },
      {
        label: 'Finis & Harta',
        borderColor: CPJ.teal,
        visual: (
          <div style={{ ...row, gap: 8 }}>
            <FlagPhoto size={56} />
            <ChestPhoto size={56} />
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
        {/* Top Real Labyrinth Preview Grid */}
        <div
          style={{
            background: 'linear-gradient(170deg, #FEF9C3 0%, #FFF7ED 55%, #ECFDF5 100%)',
            borderRadius: 28,
            border: `3.5px solid ${CPJ.charcoal}`,
            padding: 18,
            boxShadow: CPJ.softShadow,
            ...centerCol,
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 128px)', gap: 12 }}>
            <div style={{ height: 118, borderRadius: 18, background: '#ECFDF5', border: `3px dashed ${CPJ.teal}`, ...centerCol }}>
              <ScratchJrBlockImg dir="right" size={58} />
            </div>
            <div style={{ height: 118, borderRadius: 18, background: '#ECFDF5', border: `3px dashed ${CPJ.teal}`, ...centerCol }}>
              <ScratchJrBlockImg dir="right" size={58} />
            </div>
            <div style={{ height: 118, borderRadius: 18, background: '#FEF9C3', border: `2.5px solid ${CPJ.charcoal}`, ...centerCol }}>
              <FlagPhoto size={86} />
            </div>
            <div style={{ height: 118, borderRadius: 18, background: '#EFF6FF', border: `2.5px solid ${CPJ.charcoal}`, ...centerCol }}>
              <BikoTokenSvg size={78} />
            </div>
            <div style={{ height: 118, borderRadius: 18, background: '#FEF2F2', border: `2.5px solid ${CPJ.charcoal}`, ...centerCol }}>
              <RockPhoto size={80} withCross />
            </div>
            <div style={{ height: 118, borderRadius: 18, background: '#FEF2F2', border: `2.5px solid #CBD5E1`, ...centerCol }}>
              <BushPhoto size={74} withCross />
            </div>
          </div>
        </div>

        {/* Bottom 4 ScratchJr Arrow Blocks Strip */}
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
// SLIDE 02 — Rahasia Penjelajah #1: Awas Ada Rintangan! (Foto Asli + ScratchJr)
// ============================================================================
const Slide02Rahasia: Page = () => {
  const [routeShown, setRouteShown] = useState<'blocked' | 'safe'>('safe');

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Awas Ada <Highlight color={CPJ.coralLight}>Rintangan!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: '#F8FAFC',
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ ...row, gap: 16 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setRouteShown('blocked')}
              style={{
                padding: '12px 26px',
                borderRadius: 16,
                background: routeShown === 'blocked' ? CPJ.coral : CPJ.white,
                color: routeShown === 'blocked' ? CPJ.white : CPJ.charcoal,
                border: `3px solid ${CPJ.charcoal}`,
                boxShadow: routeShown === 'blocked' ? `0 0 0 4px ${CPJ.coralLight}` : CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              Jalan Tutup
            </button>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setRouteShown('safe')}
              style={{
                padding: '12px 26px',
                borderRadius: 16,
                background: routeShown === 'safe' ? CPJ.teal : CPJ.white,
                color: routeShown === 'safe' ? CPJ.white : CPJ.charcoal,
                border: `3px solid ${CPJ.charcoal}`,
                boxShadow: routeShown === 'safe' ? `0 0 0 4px ${CPJ.tealLight}` : CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              Jalan Aman
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 174px)',
              gridTemplateRows: 'repeat(3, 146px)',
              gap: 14,
            }}
          >
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => {
                const isBiko = r === 1 && c === 0;
                const isRock = r === 1 && c === 1;
                const isSafeDetourTop = (r === 0 && c === 0) || (r === 0 && c === 1);
                const isFlag = r === 0 && c === 2;
                const isBush = r === 2 && c === 2;

                const highlightSafe = routeShown === 'safe' && isSafeDetourTop;
                const highlightBlocked = routeShown === 'blocked' && isRock;

                return (
                  <div
                    key={`${r}-${c}`}
                    style={{
                      borderRadius: 20,
                      background: isBiko
                        ? '#EFF6FF'
                        : highlightBlocked
                          ? '#FEE2E2'
                          : highlightSafe
                            ? '#ECFDF5'
                            : isFlag
                              ? '#FEF9C3'
                              : CPJ.white,
                      border: highlightSafe
                        ? `3.5px dashed ${CPJ.teal}`
                        : highlightBlocked
                          ? `3.5px solid ${CPJ.coral}`
                          : `2.5px solid ${CPJ.charcoal}`,
                      ...centerCol,
                      position: 'relative',
                    }}
                  >
                    {isBiko && <BikoTokenSvg size={82} alert={routeShown === 'blocked'} />}
                    {isRock && <RockPhoto size={86} withCross />}
                    {isBush && <BushPhoto size={82} withCross />}
                    {isFlag && <FlagPhoto size={92} />}
                    {routeShown === 'safe' && r === 0 && c === 0 && <ScratchJrBlockImg dir="right" size={56} />}
                    {routeShown === 'safe' && r === 0 && c === 1 && <ScratchJrBlockImg dir="right" size={56} />}
                    {routeShown === 'blocked' && isRock && (
                      <span
                        style={{
                          position: 'absolute',
                          bottom: 6,
                          padding: '2px 12px',
                          borderRadius: 99,
                          background: CPJ.coral,
                          color: CPJ.white,
                          fontSize: 14,
                          fontWeight: 800,
                        }}
                      >
                        TUTUP!
                      </span>
                    )}
                  </div>
                );
              }),
            )}
          </div>

          <div
            style={{
              ...row,
              justifyContent: 'center',
              gap: 10,
              padding: '12px 26px',
              borderRadius: 18,
              background: routeShown === 'safe' ? '#ECFDF5' : '#FEF2F2',
              border: `2.5px solid ${routeShown === 'safe' ? CPJ.teal : CPJ.coral}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 25,
              fontWeight: 700,
              color: routeShown === 'safe' ? '#047857' : '#B91C1C',
            }}
          >
            {routeShown === 'safe' ? (
              <>
                <CheckBadgeSvg size={26} />
                <span>Belok atas, lewati batu!</span>
              </>
            ) : (
              <>
                <CrossBadgeSvg size={26} />
                <span>Ada batu! Tidak bisa maju.</span>
              </>
            )}
          </div>
        </div>
      }
      descTitle="Cek Jalan Dulu:"
      bullets={[
        <>
          <InlineHighlight color="#FECACA">Batu &amp; semak</InlineHighlight> tutup jalan
        </>,
        <>
          Belok ke <InlineHighlight color={CPJ.tealLight}>kotak kosong</InlineHighlight>
        </>,
      ]}
      mascot="detective"
    />
  );
};

// ============================================================================
// SLIDE 03 — Jurus Rute Pintar: Maju & Belok (3 Langkah Interaktif)
// ============================================================================
const Slide03Jurus: Page = () => {
  const [phase, setPhase] = useState<0 | 1 | 2>(0);

  const steps: {
    num: string;
    title: string;
    sub: string;
    color: string;
    bg: string;
    visual: ReactNode;
  }[] = [
    {
      num: '1',
      title: 'Lihat Rintangan',
      sub: 'Cek batu & semak',
      color: CPJ.sky,
      bg: '#EFF6FF',
      visual: (
        <div style={{ ...row, gap: 12 }}>
          <RockPhoto size={72} withCross />
          <BushPhoto size={68} withCross />
        </div>
      ),
    },
    {
      num: '2',
      title: 'Belok Aman',
      sub: 'Pilih kotak kosong',
      color: CPJ.sunny,
      bg: '#FEF9C3',
      visual: (
        <div style={{ ...row, justifyContent: 'center' }}>
          <ScratchJrBlockImg dir="up" size={76} />
          <div style={{ marginLeft: -12 }}>
            <ScratchJrBlockImg dir="right" size={76} />
          </div>
        </div>
      ),
    },
    {
      num: '3',
      title: 'Sampai Finis',
      sub: 'Ke bendera & harta',
      color: CPJ.teal,
      bg: '#ECFDF5',
      visual: (
        <div style={{ ...row, gap: 10 }}>
          <FlagPhoto size={76} />
          <ChestPhoto size={76} />
        </div>
      ),
    },
  ];

  const phaseHint = [
    'Langkah 1: Lihat letak batu dan semak!',
    'Langkah 2: Belok ke kotak kosong aman!',
    'Langkah 3: Maju sampai bendera finis!',
  ];

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Jurus <Highlight color={CPJ.tealLight}>Maju &amp; Belok!</Highlight>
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
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22, flex: 1 }}>
            {steps.map((s, idx) => {
              const active = phase === idx;
              return (
                <button
                  key={s.num}
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setPhase(idx as 0 | 1 | 2)}
                  style={{
                    borderRadius: 26,
                    background: s.bg,
                    border: `3.5px solid ${active ? CPJ.charcoal : s.color}`,
                    boxShadow: active ? `0 0 0 5px ${CPJ.sunnyBright}, ${CPJ.softShadow}` : CPJ.softShadow,
                    padding: '28px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 16,
                  }}
                >
                  <span
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 99,
                      background: s.color,
                      border: `3px solid ${CPJ.charcoal}`,
                      fontFamily: 'var(--osd-font-display)',
                      fontSize: 26,
                      fontWeight: 700,
                      color: s.num === '2' ? CPJ.charcoal : CPJ.white,
                      ...centerCol,
                    }}
                  >
                    {s.num}
                  </span>

                  <div
                    style={{
                      padding: '18px 20px',
                      borderRadius: 22,
                      background: CPJ.white,
                      border: `2.5px solid ${CPJ.charcoal}`,
                      ...centerCol,
                    }}
                  >
                    {s.visual}
                  </div>

                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
                      {s.title}
                    </div>
                    <div style={{ fontSize: 20, fontWeight: 700, color: CPJ.muted, marginTop: 6 }}>
                      {s.sub}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            style={{
              ...row,
              justifyContent: 'space-between',
              padding: '16px 24px',
              borderRadius: 22,
              background: '#F8FAFC',
              border: `3px solid ${CPJ.charcoal}`,
            }}
          >
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: CPJ.charcoal }}>
              {phaseHint[phase]}
            </span>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setPhase(((phase + 1) % 3) as 0 | 1 | 2)}
              style={{
                padding: '12px 24px',
                borderRadius: 16,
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
              <span>Langkah Berikutnya</span>
            </button>
          </div>
        </div>
      }
      descTitle={
        <>
          Langkah {phase + 1}: <Highlight color={CPJ.sunnyBright}>{['Lihat', 'Belok', 'Finis'][phase]}</Highlight>
        </>
      }
      bullets={[
        <>
          1. Cek <InlineHighlight color="#FECACA">rintangan</InlineHighlight>
        </>,
        <>
          2. Belok ke <InlineHighlight>kotak kosong</InlineHighlight>
        </>,
        <>
          3. Maju ke <InlineHighlight color={CPJ.tealLight}>finis</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 04 — Latihan Rute #1: Yuk Belok Hindari Batu! ([Up] + [Right] + [Right])
// ============================================================================
const Slide04Latihan1: Page = () => {
  const [step, setStep] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const replay = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setStep(0);
    const tick = (s: number) => {
      timerRef.current = window.setTimeout(() => {
        setStep(s);
        if (s < 3) tick(s + 1);
      }, 520);
    };
    tick(1);
  };

  const bikoCoords: [number, number][] = [
    [1, 0],
    [0, 0],
    [0, 1],
    [0, 2],
  ];
  const [br, bc] = bikoCoords[step];

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Yuk <Highlight color={CPJ.lavenderLight}>Belok</Highlight> Hindari Batu!
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: '#F0FDF4',
            padding: 26,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {/* Top ScratchJr Block Chain + Run Button */}
          <div style={{ width: '100%', ...row, justifyContent: 'space-between' }}>
            <div style={{ ...row, gap: 14 }}>
              <ScratchJrCommandCard dir="up" size={92} stepNum={1} active={step === 1} onClick={() => setStep(1)} />
              <ScratchJrCommandCard dir="right" size={92} stepNum={2} active={step === 2} onClick={() => setStep(2)} />
              <ScratchJrCommandCard dir="right" size={92} stepNum={3} active={step === 3} onClick={() => setStep(3)} />
            </div>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={replay}
              style={{
                padding: '14px 26px',
                borderRadius: 18,
                background: CPJ.teal,
                color: CPJ.white,
                border: `3px solid ${CPJ.charcoal}`,
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 23,
                fontWeight: 700,
                ...row,
                gap: 10,
              }}
            >
              <PlayTriangleSvg size={20} />
              <span>Jalankan Rute</span>
            </button>
          </div>

          {/* 3x2 Route Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 210px)',
              gridTemplateRows: 'repeat(2, 180px)',
              gap: 18,
            }}
          >
            {[0, 1].map((r) =>
              [0, 1, 2].map((c) => {
                const isBikoHere = br === r && bc === c;
                const isRock = r === 1 && c === 1;
                const isFlag = r === 0 && c === 2;
                const isVisited =
                  (r === 1 && c === 0 && step >= 1) ||
                  (r === 0 && c === 0 && step >= 2) ||
                  (r === 0 && c === 1 && step >= 3);

                return (
                  <div
                    key={`${r}-${c}`}
                    style={{
                      borderRadius: 22,
                      background: isRock
                        ? '#FEF2F2'
                        : isFlag
                          ? '#FEF9C3'
                          : isVisited
                            ? '#ECFDF5'
                            : CPJ.white,
                      border: isBikoHere ? `4px solid ${CPJ.teal}` : `3px solid ${CPJ.charcoal}`,
                      boxShadow: isBikoHere ? `0 0 0 5px ${CPJ.sunnyBright}` : undefined,
                      ...centerCol,
                      position: 'relative',
                    }}
                  >
                    {r === 1 && c === 0 && (
                      <span
                        style={{
                          position: 'absolute',
                          top: 8,
                          left: 10,
                          padding: '2px 10px',
                          borderRadius: 8,
                          background: '#DBEAFE',
                          border: `1.5px solid ${CPJ.sky}`,
                          fontFamily: 'var(--osd-font-display)',
                          fontSize: 14,
                          fontWeight: 700,
                          color: '#1D4ED8',
                        }}
                      >
                        Start
                      </span>
                    )}
                    {isFlag && !isBikoHere && <FlagPhoto size={108} />}
                    {isRock && <RockPhoto size={108} withCross />}
                    {!isBikoHere && r === 1 && c === 0 && step >= 1 && <ScratchJrBlockImg dir="up" size={62} />}
                    {!isBikoHere && r === 0 && c === 0 && step >= 2 && <ScratchJrBlockImg dir="right" size={62} />}
                    {!isBikoHere && r === 0 && c === 1 && step >= 3 && <ScratchJrBlockImg dir="right" size={62} />}
                    {isBikoHere && (
                      <div style={{ ...centerCol }}>
                        <BikoTokenSvg size={104} />
                        {step === 3 && (
                          <span
                            style={{
                              position: 'absolute',
                              top: -10,
                              right: -10,
                              padding: '4px 12px',
                              borderRadius: 99,
                              background: CPJ.sunny,
                              border: `2.5px solid ${CPJ.charcoal}`,
                              fontFamily: 'var(--osd-font-display)',
                              fontSize: 16,
                              fontWeight: 700,
                            }}
                          >
                            FINIS!
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              }),
            )}
          </div>

          {/* Step Status Strip */}
          <div
            style={{
              ...row,
              justifyContent: 'center',
              gap: 10,
              padding: '12px 26px',
              borderRadius: 18,
              background: step === 3 ? '#ECFDF5' : CPJ.white,
              border: `2.5px solid ${step === 3 ? CPJ.teal : CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
              color: step === 3 ? '#047857' : CPJ.charcoal,
            }}
          >
            {step === 0 && <span>Klik &quot;Jalankan Rute&quot; atau blok panah!</span>}
            {step === 1 && <span>Langkah 1: Naik 1 kotak.</span>}
            {step === 2 && <span>Langkah 2: Maju ke kanan.</span>}
            {step === 3 && (
              <>
                <CheckBadgeSvg size={26} />
                <span>Langkah 3: Sampai bendera finis!</span>
              </>
            )}
          </div>
        </div>
      }
      descTitle="Urutan Rute #1:"
      bullets={[
        <>
          1. <InlineHighlight color={CPJ.tealLight}>Naik 1 kotak</InlineHighlight> hindari batu
        </>,
        <>
          2. <InlineHighlight color={CPJ.skyLight}>Kanan 2 kotak</InlineHighlight> ke finis
        </>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 05 — Permainan Cepat: Biko Harus Belok ke Mana? (Kaktus, Batu, Bendera)
// ============================================================================
const Slide05AyoTebak: Page = () => {
  useShakeKeyframe();
  const [choice, setChoice] = useState<'up' | 'down' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Biko Harus <Highlight color={CPJ.pinkLight}>Belok ke Mana?</Highlight>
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
          {/* Top 3x3 Mini Puzzle Map */}
          <div
            style={{
              background: '#FFFDF7',
              borderRadius: 24,
              border: `3px solid ${CPJ.charcoal}`,
              padding: '16px 28px',
              ...row,
              justifyContent: 'center',
              gap: 36,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 114px)',
                gridTemplateRows: 'repeat(3, 74px)',
                gap: 8,
                background: '#F8FAFC',
                padding: 12,
                borderRadius: 20,
                border: `2.5px solid ${CPJ.charcoal}`,
              }}
            >
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => {
                  const isBikoStart = r === 1 && c === 0 && choice === null;
                  const isBikoMovedUp = r === 0 && c === 0 && choice === 'up';
                  const isBikoMovedDown = r === 2 && c === 0 && choice === 'down';
                  const isRock = r === 1 && c === 1;
                  const isCactus = r === 2 && c === 0;
                  const isSafeTop = r === 0 && c === 0;
                  const isFlag = r === 0 && c === 2;

                  return (
                    <div
                      key={`${r}-${c}`}
                      style={{
                        borderRadius: 12,
                        background: isSafeTop
                          ? '#ECFDF5'
                          : isCactus
                            ? '#FEF2F2'
                            : isRock
                              ? '#FEE2E2'
                              : isFlag
                                ? '#FEF9C3'
                                : CPJ.white,
                        border: `2px solid ${CPJ.charcoal}`,
                        ...centerCol,
                      }}
                    >
                      {(isBikoStart || isBikoMovedUp || isBikoMovedDown) && (
                        <BikoTokenSvg size={50} alert={choice === 'down'} />
                      )}
                      {isRock && <RockPhoto size={54} withCross />}
                      {isCactus && !isBikoMovedDown && <CactusPhoto size={58} withCross />}
                      {isFlag && <FlagPhoto size={56} />}
                      {isSafeTop && !isBikoMovedUp && (
                        <span style={{ fontSize: 16, fontWeight: 800, color: '#047857' }}>AMAN</span>
                      )}
                    </div>
                  );
                }),
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
                Amati Peta Kiri:
              </div>
              <div style={{ fontSize: 23, fontWeight: 700, color: CPJ.charcoal }}>
                Depan ada <InlineHighlight color="#FECACA">batu besar</InlineHighlight>
              </div>
              <div style={{ fontSize: 23, fontWeight: 700, color: CPJ.charcoal }}>
                Bawah ada <InlineHighlight color="#FECACA">kaktus berduri</InlineHighlight>
              </div>
              <div style={{ fontSize: 23, fontWeight: 700, color: CPJ.charcoal }}>
                Atas ada <InlineHighlight color={CPJ.tealLight}>kotak aman</InlineHighlight>
              </div>
            </div>
          </div>

          {/* 2 Interactive ScratchJr Choice Buttons */}
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('up')}
              style={{
                borderRadius: 28,
                background: choice === 'up' ? '#ECFDF5' : CPJ.white,
                border: `4px solid ${choice === 'up' ? CPJ.teal : CPJ.charcoal}`,
                boxShadow: choice === 'up' ? `0 0 0 5px ${CPJ.tealLight}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '18px 24px',
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 20, fontWeight: 800, color: '#047857', letterSpacing: '0.05em' }}>
                PILIHAN A
              </span>
              <ScratchJrBlockImg dir="up" size={112} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Belok Atas
              </span>
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('down')}
              style={{
                borderRadius: 28,
                background: choice === 'down' ? '#FEF2F2' : CPJ.white,
                border: `4px solid ${choice === 'down' ? CPJ.coral : CPJ.charcoal}`,
                boxShadow: choice === 'down' ? `0 0 0 5px ${CPJ.coralLight}, ${CPJ.softShadow}` : CPJ.softShadow,
                padding: '18px 24px',
                ...centerCol,
                justifyContent: 'space-between',
                animation: choice === 'down' ? 'cpj7-shake 0.35s ease' : undefined,
              }}
            >
              <span style={{ fontSize: 20, fontWeight: 800, color: '#B91C1C', letterSpacing: '0.05em' }}>
                PILIHAN B
              </span>
              <ScratchJrBlockImg dir="down" size={112} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
                Belok Bawah
              </span>
            </button>
          </div>

          {/* Feedback Strip */}
          <div
            style={{
              padding: '14px 24px',
              borderRadius: 20,
              background: choice === 'up' ? '#ECFDF5' : choice === 'down' ? '#FEF2F2' : '#FEF9C3',
              border: `3px solid ${choice === 'up' ? CPJ.teal : choice === 'down' ? CPJ.coral : CPJ.charcoal}`,
              ...row,
              justifyContent: 'center',
              gap: 12,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 26,
              fontWeight: 700,
              color: choice === 'up' ? '#047857' : choice === 'down' ? '#B91C1C' : CPJ.charcoal,
            }}
          >
            {choice === 'up' && (
              <>
                <CheckBadgeSvg size={26} />
                <span>Hebat! Belok Atas aman dari batu &amp; kaktus!</span>
              </>
            )}
            {choice === 'down' && (
              <>
                <CrossBadgeSvg size={26} />
                <span>Aduh! Di bawah ada kaktus berduri!</span>
              </>
            )}
            {choice === null && <span>Pilih jalan aman di layar: A atau B!</span>}
          </div>
        </div>
      }
      descTitle={choice === 'up' ? 'Benar! Atas Aman!' : choice === 'down' ? 'Aduh, Ada Kaktus!' : 'Ayo Tebak!'}
      bullets={[
        <>
          Depan ada <InlineHighlight color="#FECACA">batu besar</InlineHighlight>
        </>,
        <>
          Bawah ada <InlineHighlight color="#FECACA">kaktus</InlineHighlight>
        </>,
        <>
          Atas ada <InlineHighlight color={CPJ.tealLight}>kotak aman</InlineHighlight>
        </>,
      ]}
      mascot={choice === 'up' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 06 — Latihan Rute #2: Tantangan Rute Zig-Zag!
// ============================================================================
const Slide06Latihan2: Page = () => {
  const [step, setStep] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const replay = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setStep(0);
    const tick = (s: number) => {
      timerRef.current = window.setTimeout(() => {
        setStep(s);
        if (s < 3) tick(s + 1);
      }, 520);
    };
    tick(1);
  };

  const zigCoords: [number, number][] = [
    [1, 0],
    [1, 1],
    [0, 1],
    [0, 2],
  ];
  const [br, bc] = zigCoords[step];

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Tantangan <Highlight color={CPJ.tealLight}>Rute Zig-Zag!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: '#F8FAFC',
            padding: 24,
            display: 'grid',
            gridTemplateColumns: '488px 1fr',
            gap: 24,
            alignItems: 'center',
          }}
        >
          {/* Left: 3x3 Labyrinth Grid */}
          <div style={{ ...centerCol, gap: 16 }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 148px)',
                gridTemplateRows: 'repeat(3, 140px)',
                gap: 12,
              }}
            >
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => {
                  const isBikoHere = br === r && bc === c;
                  const isBushObstacle = r === 0 && c === 0;
                  const isRockObstacle = r === 1 && c === 2;
                  const isDecoBush = r === 2 && c === 0;
                  const isDecoRock = r === 2 && c === 2;
                  const isFlag = r === 0 && c === 2;
                  const isVisited =
                    (r === 1 && c === 0 && step >= 1) ||
                    (r === 1 && c === 1 && step >= 2) ||
                    (r === 0 && c === 1 && step >= 3);

                  return (
                    <div
                      key={`${r}-${c}`}
                      style={{
                        borderRadius: 18,
                        background:
                          isBushObstacle || isRockObstacle
                            ? '#FEF2F2'
                            : isDecoBush || isDecoRock
                              ? '#F1F5F9'
                              : isFlag
                                ? '#FEF9C3'
                                : isVisited
                                  ? '#ECFDF5'
                                  : CPJ.white,
                        border: isBikoHere ? `3.5px solid ${CPJ.teal}` : `2.5px solid ${CPJ.charcoal}`,
                        boxShadow: isBikoHere ? `0 0 0 4px ${CPJ.sunnyBright}` : undefined,
                        ...centerCol,
                        position: 'relative',
                      }}
                    >
                      {r === 1 && c === 0 && (
                        <span
                          style={{
                            position: 'absolute',
                            top: 6,
                            left: 8,
                            padding: '2px 8px',
                            borderRadius: 8,
                            background: '#DBEAFE',
                            border: `1.5px solid ${CPJ.sky}`,
                            fontFamily: 'var(--osd-font-display)',
                            fontSize: 13,
                            fontWeight: 700,
                            color: '#1D4ED8',
                          }}
                        >
                          Start
                        </span>
                      )}
                      {isBushObstacle && <BushPhoto size={80} withCross />}
                      {isRockObstacle && <RockPhoto size={84} withCross />}
                      {isDecoBush && <BushPhoto size={68} />}
                      {isDecoRock && <RockPhoto size={68} />}
                      {isFlag && !isBikoHere && <FlagPhoto size={86} />}
                      {!isBikoHere && r === 1 && c === 0 && step >= 1 && <ScratchJrBlockImg dir="right" size={50} />}
                      {!isBikoHere && r === 1 && c === 1 && step >= 2 && <ScratchJrBlockImg dir="up" size={50} />}
                      {!isBikoHere && r === 0 && c === 1 && step >= 3 && <ScratchJrBlockImg dir="right" size={50} />}
                      {isBikoHere && (
                        <div style={{ ...centerCol }}>
                          <BikoTokenSvg size={82} />
                          {step === 3 && (
                            <span
                              style={{
                                position: 'absolute',
                                top: -10,
                                right: -10,
                                padding: '3px 10px',
                                borderRadius: 99,
                                background: CPJ.sunny,
                                border: `2px solid ${CPJ.charcoal}`,
                                fontFamily: 'var(--osd-font-display)',
                                fontSize: 15,
                                fontWeight: 700,
                              }}
                            >
                              FINIS!
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                }),
              )}
            </div>

            <div
              style={{
                width: '100%',
                ...row,
                justifyContent: 'center',
                gap: 8,
                padding: '12px 16px',
                borderRadius: 16,
                background: step === 3 ? '#ECFDF5' : CPJ.white,
                border: `2.5px solid ${step === 3 ? CPJ.teal : CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 21,
                fontWeight: 700,
                color: step === 3 ? '#047857' : CPJ.charcoal,
              }}
            >
              {step === 0 && <span>Lewati jalur tangga aman!</span>}
              {step === 1 && <span>Langkah 1: Maju kanan!</span>}
              {step === 2 && <span>Langkah 2: Belok atas!</span>}
              {step === 3 && (
                <>
                  <CheckBadgeSvg size={22} />
                  <span>Langkah 3: Sampai finis!</span>
                </>
              )}
            </div>
          </div>

          {/* Right: Interactive Step Buttons + ScratchJr Block Sequence */}
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '10px 0' }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={replay}
              style={{
                padding: '14px 24px',
                borderRadius: 18,
                background: CPJ.teal,
                color: CPJ.white,
                border: `3px solid ${CPJ.charcoal}`,
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
                ...row,
                justifyContent: 'center',
                gap: 10,
              }}
            >
              <PlayTriangleSvg size={20} />
              <span>Jalan Zig-Zag!</span>
            </button>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {(
                [
                  { n: '1', text: 'Maju Kanan', bg: '#EFF6FF', active: step === 1 },
                  { n: '2', text: 'Belok Atas', bg: '#FEF9C3', active: step === 2 },
                  { n: '3', text: 'Kanan ke Finis', bg: '#ECFDF5', active: step === 3 },
                ] as const
              ).map((item, idx) => (
                <button
                  key={item.n}
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setStep(idx + 1)}
                  style={{
                    ...row,
                    gap: 14,
                    padding: '12px 18px',
                    borderRadius: 18,
                    background: item.bg,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: item.active ? `0 0 0 4px ${CPJ.sunnyBright}` : CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 24,
                    fontWeight: 700,
                    textAlign: 'left',
                  }}
                >
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 12,
                      background: CPJ.white,
                      border: `2.5px solid ${CPJ.charcoal}`,
                      ...centerCol,
                      fontSize: 20,
                      flexShrink: 0,
                    }}
                  >
                    {item.n}
                  </span>
                  <span>{item.text}</span>
                </button>
              ))}
            </div>

            <div
              style={{
                background: '#F3EEFF',
                borderRadius: 22,
                border: `3px solid ${CPJ.lavenderLight}`,
                padding: 18,
                ...centerCol,
                gap: 12,
              }}
            >
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                Rangkaian Blok Pintar:
              </span>
              <div style={{ ...row, gap: 12 }}>
                <ScratchJrCommandCard dir="right" size={86} stepNum={1} active={step === 1} onClick={() => setStep(1)} />
                <ScratchJrCommandCard dir="up" size={86} stepNum={2} active={step === 2} onClick={() => setStep(2)} />
                <ScratchJrCommandCard dir="right" size={86} stepNum={3} active={step === 3} onClick={() => setStep(3)} />
              </div>
            </div>
          </div>
        </div>
      }
      descTitle="Jalur Tangga Aman:"
      bullets={[
        <>
          1. Maju <InlineHighlight color={CPJ.skyLight}>kanan</InlineHighlight>
        </>,
        <>
          2. Belok <InlineHighlight>atas</InlineHighlight>
        </>,
        <>
          3. Kanan ke <InlineHighlight color={CPJ.tealLight}>finis</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 07 — Misi Praktik: Taklukkan Labirin Digital! (ScratchJr + Foto Asli)
// ============================================================================
const Slide07MisiPraktik: Page = () => {
  const [slots, setSlots] = useState<(Dir | null)[]>([null, null, null, null]);
  const [bikoPos, setBikoPos] = useState<[number, number]>([2, 0]);
  const [trail, setTrail] = useState<Record<string, Dir>>({});
  const [activeSlot, setActiveSlot] = useState<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'running' | 'win' | 'hit'>('idle');
  const [message, setMessage] = useState<{ kind?: 'win' | 'hit' | 'bulb'; text: string }>({
    text: 'Susun 4 panah menuju Peti Harta Karun!',
  });
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const addBlock = (dir: Dir) => {
    if (status === 'running') return;
    const emptyIdx = slots.findIndex((s) => s === null);
    if (emptyIdx === -1) return;
    const next = [...slots];
    next[emptyIdx] = dir;
    setSlots(next);
    setStatus('idle');
    setBikoPos([2, 0]);
    setTrail({});
    setActiveSlot(null);
  };

  const clearSlot = (idx: number) => {
    if (status === 'running') return;
    const next = [...slots];
    next[idx] = null;
    setSlots(next);
    setStatus('idle');
    setBikoPos([2, 0]);
    setTrail({});
    setActiveSlot(null);
  };

  const resetGame = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setSlots([null, null, null, null]);
    setBikoPos([2, 0]);
    setTrail({});
    setActiveSlot(null);
    setStatus('idle');
    setMessage({ text: 'Susun 4 panah menuju Peti Harta Karun!' });
  };

  const fillHint = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setSlots(['right', 'up', 'right', 'up']);
    setBikoPos([2, 0]);
    setTrail({});
    setActiveSlot(null);
    setStatus('idle');
    setMessage({ kind: 'bulb', text: 'Petunjuk siap! Klik "Jalan!" ya.' });
  };

  const handleDropSlot = (idx: number) => (e: DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (status === 'running') return;
    const dir = e.dataTransfer.getData('text/plain') as Dir;
    if (!DIR_META[dir]) return;
    const next = [...slots];
    next[idx] = dir;
    setSlots(next);
    setStatus('idle');
    setBikoPos([2, 0]);
    setTrail({});
    setActiveSlot(null);
  };

  const runMaze = () => {
    if (status === 'running') return;
    const activeSteps = slots
      .map((dir, slotIdx) => (dir ? { dir, slotIdx } : null))
      .filter((x): x is { dir: Dir; slotIdx: number } => x !== null);

    if (activeSteps.length === 0) {
      setMessage({ text: 'Pilih panah dulu ya!' });
      return;
    }

    if (timerRef.current) window.clearTimeout(timerRef.current);
    setStatus('running');
    setBikoPos([2, 0]);
    setTrail({});
    setActiveSlot(null);
    setMessage({ text: 'Biko mulai berjalan...' });

    const obstacles = new Set(['1,0', '2,2', '0,1']);
    let r = 2;
    let c = 0;
    const curTrail: Record<string, Dir> = {};

    const stepNext = (i: number) => {
      if (i >= activeSteps.length) {
        setActiveSlot(null);
        if (r === 0 && c === 2) {
          setStatus('win');
          setMessage({ kind: 'win', text: 'Hore! Dapat Peti Harta Karun!' });
        } else {
          setStatus('hit');
          setMessage({ kind: 'hit', text: 'Belum sampai! Cek lagi langkahnya.' });
        }
        return;
      }

      const step = activeSteps[i];
      setActiveSlot(step.slotIdx);
      let nr = r;
      let nc = c;
      if (step.dir === 'up') nr -= 1;
      if (step.dir === 'down') nr += 1;
      if (step.dir === 'left') nc -= 1;
      if (step.dir === 'right') nc += 1;

      if (nr < 0 || nr > 2 || nc < 0 || nc > 2) {
        setStatus('hit');
        setMessage({ kind: 'hit', text: `Langkah ${i + 1}: Ups, Biko keluar peta!` });
        return;
      }

      if (obstacles.has(`${nr},${nc}`)) {
        setStatus('hit');
        setMessage({ kind: 'hit', text: `Langkah ${i + 1}: Awas, ada batu atau semak!` });
        return;
      }

      curTrail[`${r},${c}`] = step.dir;
      r = nr;
      c = nc;
      setTrail({ ...curTrail });
      setBikoPos([r, c]);
      setMessage({ text: `Langkah ${i + 1}: Jalan ke ${DIR_META[step.dir].label}` });

      if (r === 0 && c === 2) {
        timerRef.current = window.setTimeout(() => {
          setActiveSlot(null);
          setStatus('win');
          setMessage({ kind: 'win', text: 'Yeay! Biko dapat Harta Karun!' });
        }, 320);
        return;
      }

      timerRef.current = window.setTimeout(() => stepNext(i + 1), 540);
    };

    timerRef.current = window.setTimeout(() => stepNext(0), 260);
  };

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight>Labirin Digital!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: '#F0FDF4',
            padding: 20,
            display: 'grid',
            gridTemplateColumns: '390px 1fr',
            gap: 24,
            alignItems: 'center',
          }}
        >
          {/* 3x3 Labyrinth Board with Real Obstacles & Chest */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 120px)',
              gridTemplateRows: 'repeat(3, 120px)',
              gap: 10,
              justifyContent: 'center',
            }}
          >
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => {
                const hasBiko = bikoPos[0] === r && bikoPos[1] === c;
                const isBush = r === 1 && c === 0;
                const isRock1 = r === 2 && c === 2;
                const isRock2 = r === 0 && c === 1;
                const isGoal = r === 0 && c === 2;
                const trailDir = trail[`${r},${c}`];

                return (
                  <div
                    key={`${r}-${c}`}
                    style={{
                      borderRadius: 18,
                      background:
                        isBush || isRock1 || isRock2
                          ? '#FEF2F2'
                          : isGoal
                            ? '#FEF9C3'
                            : trailDir
                              ? '#ECFDF5'
                              : CPJ.white,
                      border: hasBiko ? `3.5px solid ${CPJ.sky}` : `2.5px solid ${CPJ.charcoal}`,
                      boxShadow: hasBiko ? `0 0 0 4px ${CPJ.sunnyBright}` : undefined,
                      ...centerCol,
                      position: 'relative',
                    }}
                  >
                    {r === 2 && c === 0 && (
                      <span
                        style={{
                          position: 'absolute',
                          top: 5,
                          left: 7,
                          padding: '1px 7px',
                          borderRadius: 7,
                          background: '#DBEAFE',
                          border: `1.5px solid ${CPJ.sky}`,
                          fontFamily: 'var(--osd-font-display)',
                          fontSize: 12,
                          fontWeight: 700,
                          color: '#1D4ED8',
                        }}
                      >
                        Start
                      </span>
                    )}
                    {isBush && <BushPhoto size={72} withCross />}
                    {(isRock1 || isRock2) && <RockPhoto size={76} withCross />}
                    {isGoal && !hasBiko && <ChestPhoto size={86} />}
                    {!hasBiko && trailDir && <ScratchJrBlockImg dir={trailDir} size={50} />}
                    {hasBiko && (
                      <BikoTokenSvg
                        size={80}
                        alert={status === 'hit'}
                        style={{ animation: status === 'win' ? 'cpj-hop 1s ease-in-out infinite' : undefined }}
                      />
                    )}
                  </div>
                );
              }),
            )}
          </div>

          {/* Right Controls: Large ScratchJr Palette + 4 Slots + Action Buttons */}
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '10px 0' }}>
            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, marginBottom: 12 }}>
                1. Klik atau Tarik Panah ScratchJr:
              </div>
              <div style={{ ...row, gap: 14 }}>
                {(['up', 'down', 'left', 'right'] as Dir[]).map((d) => (
                  <ScratchJrCommandCard
                    key={d}
                    dir={d}
                    size={106}
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', d)}
                    onClick={() => addBlock(d)}
                  />
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, color: CPJ.muted, marginBottom: 12 }}>
                2. Slot Rute Pintar (4 Langkah):
              </div>
              <div
                style={{
                  ...row,
                  gap: 12,
                  padding: '12px 14px',
                  borderRadius: 20,
                  background: '#F8FAFC',
                  border: `2.5px solid ${CPJ.charcoal}`,
                }}
              >
                {slots.map((dir, idx) => {
                  const isActiveSlot = activeSlot === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      className="cpj-card-btn"
                      onClick={() => clearSlot(idx)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={handleDropSlot(idx)}
                      style={{
                        width: 114,
                        height: 108,
                        borderRadius: 20,
                        background: isActiveSlot ? '#FEF9C3' : dir ? '#EFF6FF' : '#E2E8F0',
                        border: isActiveSlot
                          ? `3.5px solid ${CPJ.charcoal}`
                          : dir
                            ? `3px solid ${DIR_META[dir].color}`
                            : `3px dashed #64748B`,
                        boxShadow: isActiveSlot ? `0 0 0 4px ${CPJ.sunnyBright}` : undefined,
                        transform: isActiveSlot ? 'scale(1.06)' : undefined,
                        ...centerCol,
                        padding: 0,
                      }}
                      title="Klik untuk hapus blok"
                    >
                      {dir ? (
                        <ScratchJrBlockImg dir={dir} size={72} />
                      ) : (
                        <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, color: '#64748B' }}>
                          {idx + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div
                style={{
                  padding: '13px 18px',
                  borderRadius: 16,
                  background: status === 'win' ? '#ECFDF5' : status === 'hit' ? '#FEF2F2' : '#FEF9C3',
                  border: `2.5px solid ${status === 'win' ? CPJ.teal : status === 'hit' ? CPJ.coral : CPJ.charcoal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                  ...row,
                  gap: 10,
                }}
              >
                {message.kind === 'win' && <CheckBadgeSvg size={24} />}
                {message.kind === 'hit' && <CrossBadgeSvg size={24} />}
                {message.kind === 'bulb' && <BulbIconSvg size={24} />}
                <span>{message.text}</span>
              </div>

              <div style={{ ...row, gap: 12 }}>
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={runMaze}
                  style={{
                    flex: 1,
                    padding: '14px 20px',
                    borderRadius: 18,
                    background: CPJ.teal,
                    color: CPJ.white,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 24,
                    fontWeight: 700,
                    ...row,
                    justifyContent: 'center',
                    gap: 8,
                  }}
                >
                  <PlayTriangleSvg size={20} />
                  <span>{status === 'running' ? 'Berjalan...' : 'Jalan!'}</span>
                </button>
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={fillHint}
                  style={{
                    padding: '14px 18px',
                    borderRadius: 18,
                    background: CPJ.sunny,
                    color: CPJ.charcoal,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 22,
                    fontWeight: 700,
                    ...row,
                    gap: 8,
                  }}
                >
                  <BulbIconSvg size={22} />
                  <span>Petunjuk</span>
                </button>
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={resetGame}
                  style={{
                    padding: '14px 18px',
                    borderRadius: 18,
                    background: CPJ.white,
                    color: CPJ.charcoal,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 22,
                    fontWeight: 700,
                    ...row,
                    gap: 8,
                  }}
                >
                  <ResetIconSvg size={20} />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      }
      descTitle="3 Langkah Main:"
      bullets={[
        <>
          1. Amati <InlineHighlight color="#FECACA">batu &amp; semak</InlineHighlight>
        </>,
        <>
          2. Susun <InlineHighlight color={CPJ.skyLight}>4 blok panah</InlineHighlight>
        </>,
        <>
          3. Klik <InlineHighlight color={CPJ.tealLight}>Jalan!</InlineHighlight>
        </>,
      ]}
      mascot={status === 'win' ? 'jump' : 'thumbs-up'}
    />
  );
};

// ============================================================================
// SLIDE 08 — Penutup (Hanya Satu Foto Anak Penjelajah)
// ============================================================================
const Slide08Lencana: Page = () => (
  <StandardSlide
    theme="celebrate"
    title={
      <>
        Hebat! Kamu <Highlight color={CPJ.sunnyBright}>Penjelajah Pintar!</Highlight>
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
            width: '74%',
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
          <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 0, borderRadius: 22, overflow: 'hidden', background: CPJ.white }}>
            <img
              src={imgPenjelajah}
              alt="Anak-anak penjelajah membaca peta labirin"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 15%', display: 'block' }}
            />
          </div>
          <div
            style={{
              padding: '10px 28px',
              borderRadius: 18,
              background: CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 28,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Lencana Penjelajah Labirin!
          </div>
        </div>
      </div>
    }
    descTitle="Kamu Hebat!"
    bullets={[
      <>
        Kenal <InlineHighlight color="#FECACA">batu &amp; semak</InlineHighlight>
      </>,
      <>
        Bisa susun <InlineHighlight color={CPJ.tealLight}>rute aman</InlineHighlight>
      </>,
      <>Jagoan labirin digital!</>,
    ]}
    mascot="jump"
  />
);

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Halo Penjelajah Cilik! Di Pertemuan 7 hari ini, Biko memakai topi penjelajah dan membawa peta labirin digital!
Misi kita hari ini: mengenali rintangan batu dan semak berduri, lalu menyusun rute pintar maju & berbelok menuju bendera finis!`,

  `Rahasia Penjelajah #1: Awas Ada Rintangan!
Kalau di depan ada batu besar atau semak berduri, jangan ditabrak ya! Ayo belok dan cari kotak kosong yang aman.`,

  `Bagaimana Jurus Rute Pintar?
1. Lihat di mana rintangannya. 2. Belok ke kotak yang kosong. 3. Maju terus sampai bendera Finis!`,

  `Latihan Rute #1: Di depan Biko ada batu besar!
Klik "Jalankan Rute" atau blok panah ScratchJr supaya Biko naik 1 kotak lalu maju ke kanan 2 kotak menuju bendera finis!`,

  `Permainan Cepat! Lihat peta di layar:
Di depan Biko ada batu, di bawah ada kaktus berduri, dan di atas ada jalan kosong. Ayo pilih: Belok Atas atau Belok Bawah?`,

  `Latihan Rute #2: Tantangan Rute Zig-Zag!
Ada semak berduri di atas dan batu di kanan. Klik "Jalan Zig-Zag!" agar Biko melangkah seperti tangga: 1. Kanan, 2. Atas, 3. Kanan sampai Finis!`,

  `Ayo main Game Labirin Digital!
Amati letak semak berduri & batu, rangkai 4 blok panah ScratchJr menuju peti harta karun (petunjuk: Kanan, Atas, Kanan, Atas), lalu tekan Jalan!`,

  `Selamat untuk semua Penjelajah Pintar!
Kamu resmi meraih Lencana Penjelajah Labirin karena sudah jago menghindari rintangan!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 7 — Awas Ada Rintangan!',
  createdAt: '2026-11-13T17:25:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Rahasia,
  Slide03Jurus,
  Slide04Latihan1,
  Slide05AyoTebak,
  Slide06Latihan2,
  Slide07MisiPraktik,
  Slide08Lencana,
] satisfies Page[];
