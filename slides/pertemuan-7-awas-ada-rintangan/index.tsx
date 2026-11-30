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
// Pertemuan 7 Visual Assets: Obstacles, Explorer Biko Token, Flag, Treasure & Blocks
// ============================================================================
type Dir = 'up' | 'down' | 'left' | 'right';

const DIR_META: Record<Dir, { label: string; color: string; rot: number }> = {
  up: { label: 'Atas', color: CPJ.teal, rot: -90 },
  down: { label: 'Bawah', color: CPJ.coral, rot: 90 },
  left: { label: 'Kiri', color: CPJ.sunny, rot: 180 },
  right: { label: 'Kanan', color: CPJ.sky, rot: 0 },
};

const ArrowIconSvg = ({
  dir,
  size = 30,
  color = CPJ.white,
  stroke = CPJ.charcoal,
}: {
  dir: Dir;
  size?: number;
  color?: string;
  stroke?: string;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    style={{ transform: `rotate(${DIR_META[dir].rot}deg)`, display: 'block', flexShrink: 0 }}
  >
    <path
      d="M8 18 H26 V9 L42 24 L26 39 V30 H8 Z"
      fill={color}
      stroke={stroke}
      strokeWidth={3.5}
      strokeLinejoin="round"
    />
  </svg>
);

const TurnUpArrowSvg = ({ size = 34, color = CPJ.teal }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" style={{ display: 'block', flexShrink: 0 }}>
    <path
      d="M12 38 V20 C12 15 16 12 21 12 H30 V5 L43 16 L30 27 V20 H21 V38 Z"
      fill={color}
      stroke={CPJ.charcoal}
      strokeWidth={3}
      strokeLinejoin="round"
    />
  </svg>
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

/** Interlocking directional arrow block (button ONLY when onClick is passed; zero push-button shadows) */
const MazeArrowBlock = ({
  dir,
  size = 86,
  stepNum,
  active = false,
  highlightColor,
  showRightTab = false,
  onClick,
  style,
}: {
  dir: Dir;
  size?: number;
  stepNum?: number;
  active?: boolean;
  highlightColor?: string;
  showRightTab?: boolean;
  onClick?: () => void;
  style?: CSSProperties;
}) => {
  const m = DIR_META[dir];
  const bg = highlightColor ?? m.color;

  const content = (
    <>
      {showRightTab && (
        <span
          aria-hidden
          style={{
            position: 'absolute',
            right: -11,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 16,
            height: 28,
            borderRadius: '0 10px 10px 0',
            background: bg,
            border: `3px solid ${CPJ.charcoal}`,
            borderLeft: 'none',
            zIndex: 2,
          }}
        />
      )}
      {stepNum !== undefined && (
        <span
          style={{
            position: 'absolute',
            top: -12,
            left: -10,
            width: 28,
            height: 28,
            borderRadius: 99,
            background: CPJ.white,
            border: `2.5px solid ${CPJ.charcoal}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 16,
            fontWeight: 700,
            color: CPJ.charcoal,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 3,
          }}
        >
          {stepNum}
        </span>
      )}
      <ArrowIconSvg dir={dir} size={Math.round(size * 0.56)} />
    </>
  );

  const sharedStyle: CSSProperties = {
    position: 'relative',
    width: size,
    height: size,
    borderRadius: Math.round(size * 0.24),
    background: bg,
    border: `3px solid ${CPJ.charcoal}`,
    boxShadow: active ? `0 0 0 5px ${CPJ.sunnyBright}, ${CPJ.softShadow}` : onClick ? CPJ.softShadow : undefined,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0,
    transform: active ? 'scale(1.06)' : undefined,
    transition: 'transform 160ms ease, box-shadow 160ms ease',
    flexShrink: 0,
    boxSizing: 'border-box',
    ...style,
  };

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="cpj-card-btn"
        style={sharedStyle}
        aria-label={`Blok panah ${m.label}`}
      >
        {content}
      </button>
    );
  }

  return (
    <div style={sharedStyle} aria-label={`Blok panah ${m.label}`}>
      {content}
    </div>
  );
};

/** Cute Biko Explorer face token for grid tiles */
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

/** Cartoon rock obstacle with chunky charcoal outline */
const RockSvg = ({
  size = 64,
  withCross = false,
  style,
}: {
  size?: number;
  withCross?: boolean;
  style?: CSSProperties;
}) => (
  <div style={{ position: 'relative', display: 'inline-flex', flexShrink: 0, ...style }}>
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={{ display: 'block' }}>
      <ellipse cx="40" cy="66" rx="28" ry="6.5" fill="#D6CEC2" />
      <path
        d="M14 60 L18 34 L34 20 L56 24 L67 44 L64 60 Z"
        fill="#94A3B8"
        stroke={CPJ.charcoal}
        strokeWidth={3.6}
        strokeLinejoin="round"
      />
      <path d="M20 56 L24 38 L36 27 L48 29 L40 44 L36 56 Z" fill="#CBD5E1" />
      <path d="M46 42 L56 46 M26 48 L33 44" stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinecap="round" />
    </svg>
    {withCross && (
      <span style={{ position: 'absolute', top: -6, right: -6, display: 'inline-flex' }}>
        <CrossBadgeSvg size={Math.round(size * 0.4)} />
      </span>
    )}
  </div>
);

/** Prickly thorny bush obstacle */
const BushSvg = ({
  size = 64,
  withCross = false,
  style,
}: {
  size?: number;
  withCross?: boolean;
  style?: CSSProperties;
}) => (
  <div style={{ position: 'relative', display: 'inline-flex', flexShrink: 0, ...style }}>
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={{ display: 'block' }}>
      <ellipse cx="40" cy="66" rx="27" ry="6" fill="#D1FAE5" />
      <path
        d="M16 58 C10 46, 18 32, 28 32 C30 20, 48 18, 54 30 C66 30, 72 44, 64 58 Z"
        fill="#16A34A"
        stroke={CPJ.charcoal}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      <path d="M22 30 L17 24 M40 20 L40 12 M58 29 L64 23" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" />
      <circle cx="30" cy="44" r="4" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2} />
      <circle cx="48" cy="40" r="4" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2} />
      <circle cx="42" cy="52" r="3.5" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2} />
    </svg>
    {withCross && (
      <span style={{ position: 'absolute', top: -6, right: -6, display: 'inline-flex' }}>
        <CrossBadgeSvg size={Math.round(size * 0.4)} />
      </span>
    )}
  </div>
);

/** Desert cactus obstacle */
const CactusSvg = ({ size = 64, style }: { size?: number; style?: CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={{ display: 'block', flexShrink: 0, ...style }}>
    <ellipse cx="40" cy="67" rx="22" ry="5.5" fill="#FDE68A" />
    <path d="M33 65 V22 C33 16, 47 16, 47 22 V65 Z" fill="#22C55E" stroke={CPJ.charcoal} strokeWidth={3.4} />
    <path
      d="M33 44 H22 C18 44, 18 30, 22 30 C26 30, 26 37, 26 37 H33"
      fill="#22C55E"
      stroke={CPJ.charcoal}
      strokeWidth={3.2}
      strokeLinejoin="round"
    />
    <path
      d="M47 40 H58 C62 40, 62 26, 58 26 C54 26, 54 33, 54 33 H47"
      fill="#22C55E"
      stroke={CPJ.charcoal}
      strokeWidth={3.2}
      strokeLinejoin="round"
    />
    <path d="M28 28 L24 25 M52 24 L56 21 M39 32 V40 M41 48 V56" stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinecap="round" />
  </svg>
);

/** Star finish flag */
const FlagSvg = ({ size = 64, style }: { size?: number; style?: CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={{ display: 'block', flexShrink: 0, ...style }}>
    <ellipse cx="26" cy="68" rx="14" ry="5" fill="#D1FAE5" />
    <rect x="23" y="14" width="6" height="54" rx="3" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="26" cy="13" r="5" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path
      d="M29 17 L64 24 L54 34 L64 44 L29 49 Z"
      fill={CPJ.teal}
      stroke={CPJ.charcoal}
      strokeWidth={3.2}
      strokeLinejoin="round"
    />
    <path
      d="M44 26 L46 31 L51 31.5 L47 35 L48 40 L44 37.5 L40 40 L41 35 L37 31.5 L42 31 Z"
      fill={CPJ.sunny}
      stroke={CPJ.charcoal}
      strokeWidth={1.8}
    />
  </svg>
);

/** Colorful treasure chest */
const ChestSvg = ({ size = 64, style }: { size?: number; style?: CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={{ display: 'block', flexShrink: 0, ...style }}>
    <ellipse cx="40" cy="67" rx="26" ry="5.5" fill="#FDE68A" />
    <rect x="14" y="34" width="52" height="30" rx="8" fill="#B45309" stroke={CPJ.charcoal} strokeWidth={3.4} />
    <path d="M14 36 C14 20, 66 20, 66 36 Z" fill="#D97706" stroke={CPJ.charcoal} strokeWidth={3.4} />
    <rect x="24" y="24" width="8" height="40" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <rect x="48" y="24" width="8" height="40" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <rect x="34" y="36" width="12" height="14" rx="4" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2.6} />
  </svg>
);

// ============================================================================
// SLIDE 01 — Cover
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
          <div style={{ ...row, gap: 8 }}>
            <RockSvg size={54} withCross />
            <BushSvg size={54} withCross />
          </div>
        ),
      },
      {
        label: 'Belok Aman',
        borderColor: CPJ.sky,
        visual: (
          <div style={{ ...row, gap: 8 }}>
            <MazeArrowBlock dir="up" size={50} />
            <MazeArrowBlock dir="right" size={50} />
          </div>
        ),
      },
      {
        label: 'Menuju Finis',
        borderColor: CPJ.teal,
        visual: (
          <div style={{ ...row, gap: 6 }}>
            <BikoTokenSvg size={48} />
            <FlagSvg size={50} />
          </div>
        ),
      },
    ]}
    heroVisual={
      <div style={{ width: '100%', height: '100%', ...centerCol, gap: 24 }}>
        <div
          style={{
            background: 'linear-gradient(170deg, #FEF9C3 0%, #FFF7ED 55%, #ECFDF5 100%)',
            borderRadius: 28,
            border: `3.5px solid ${CPJ.charcoal}`,
            padding: 22,
            boxShadow: CPJ.softShadow,
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 122px)', gap: 12 }}>
            <div style={{ height: 112, borderRadius: 18, background: '#ECFDF5', border: `3px dashed ${CPJ.teal}`, ...centerCol }}>
              <TurnUpArrowSvg size={44} />
            </div>
            <div style={{ height: 112, borderRadius: 18, background: '#ECFDF5', border: `3px dashed ${CPJ.teal}`, ...centerCol }}>
              <ArrowIconSvg dir="right" size={44} color={CPJ.teal} />
            </div>
            <div style={{ height: 112, borderRadius: 18, background: '#FEF9C3', border: `2.5px solid ${CPJ.charcoal}`, ...centerCol }}>
              <FlagSvg size={72} />
            </div>
            <div style={{ height: 112, borderRadius: 18, background: '#EFF6FF', border: `2.5px solid ${CPJ.charcoal}`, ...centerCol }}>
              <BikoTokenSvg size={74} />
            </div>
            <div style={{ height: 112, borderRadius: 18, background: '#FEF2F2', border: `2.5px solid ${CPJ.charcoal}`, ...centerCol }}>
              <RockSvg size={70} withCross />
            </div>
            <div style={{ height: 112, borderRadius: 18, background: CPJ.white, border: `2.5px solid #CBD5E1`, ...centerCol }}>
              <BushSvg size={64} />
            </div>
          </div>
        </div>

        <div style={{ ...row, gap: 16 }}>
          <MazeArrowBlock dir="up" size={76} stepNum={1} />
          <MazeArrowBlock dir="right" size={76} stepNum={2} />
          <MazeArrowBlock dir="right" size={76} stepNum={3} />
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
          alignItems: 'stretch',
        }}
      >
        <div
          style={{
            borderRadius: 28,
            background: '#FEF2F2',
            border: `3px solid ${CPJ.coralLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>
            1. Kenali Rintangan
          </span>
          <div
            style={{
              width: '100%',
              background: CPJ.white,
              borderRadius: 24,
              border: `2.5px solid ${CPJ.coral}`,
              padding: '56px 20px',
              ...row,
              justifyContent: 'center',
              gap: 32,
            }}
          >
            <RockSvg size={116} withCross />
            <BushSvg size={116} withCross />
          </div>
          <span style={{ fontSize: 23, fontWeight: 700, color: CPJ.muted }}>
            Batu &amp; semak jangan ditabrak
          </span>
        </div>

        <div
          style={{
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3px solid ${CPJ.tealLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>
            2. Susun Rute Aman
          </span>
          <div
            style={{
              width: '100%',
              background: CPJ.white,
              borderRadius: 24,
              border: `2.5px solid ${CPJ.teal}`,
              padding: '56px 20px',
              ...row,
              justifyContent: 'center',
              gap: 18,
            }}
          >
            <MazeArrowBlock dir="up" size={86} />
            <MazeArrowBlock dir="right" size={86} />
            <FlagSvg size={94} />
          </div>
          <span style={{ fontSize: 23, fontWeight: 700, color: CPJ.muted }}>
            Belok aman ke bendera finis
          </span>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Kenali <InlineHighlight color="#FECACA">batu &amp; semak</InlineHighlight>
      </>,
      <>
        Belok ke <InlineHighlight color={CPJ.tealLight}>kotak kosong</InlineHighlight>
      </>,
      <>
        Sampai ke <InlineHighlight>bendera finis</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Rahasia Penjelajah #1: Awas Ada Rintangan!
// ============================================================================
const Slide03Rahasia: Page = () => {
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
                    {isRock && <RockSvg size={76} withCross />}
                    {isBush && <BushSvg size={68} />}
                    {isFlag && <FlagSvg size={74} />}
                    {routeShown === 'safe' && r === 0 && c === 0 && <TurnUpArrowSvg size={42} />}
                    {routeShown === 'safe' && r === 0 && c === 1 && <ArrowIconSvg dir="right" size={40} color={CPJ.teal} />}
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
// SLIDE 04 — Jurus Rute Pintar: Maju & Belok (3 Langkah Interaktif)
// ============================================================================
const Slide04Jurus: Page = () => {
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
          <BikoTokenSvg size={68} />
          <RockSvg size={68} withCross />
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
        <div style={{ ...row, gap: 12 }}>
          <MazeArrowBlock dir="up" size={64} />
          <MazeArrowBlock dir="right" size={64} />
        </div>
      ),
    },
    {
      num: '3',
      title: 'Sampai Finis',
      sub: 'Ke bendera bintang',
      color: CPJ.teal,
      bg: '#ECFDF5',
      visual: (
        <div style={{ ...row, gap: 12 }}>
          <BikoTokenSvg size={66} />
          <FlagSvg size={70} />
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
// SLIDE 05 — Latihan Rute #1: Yuk Belok Hindari Batu! ([Up] + [Right] + [Right])
// ============================================================================
const Slide05Latihan1: Page = () => {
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
      }, 480);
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
          {/* Top Block Chain + Run Button */}
          <div style={{ width: '100%', ...row, justifyContent: 'space-between' }}>
            <div style={{ ...row, gap: 16 }}>
              <MazeArrowBlock dir="up" size={84} stepNum={1} active={step === 1} showRightTab onClick={() => setStep(1)} />
              <MazeArrowBlock dir="right" size={84} stepNum={2} active={step === 2} showRightTab onClick={() => setStep(2)} />
              <MazeArrowBlock dir="right" size={84} stepNum={3} active={step === 3} onClick={() => setStep(3)} />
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
                const isPathCell = (r === 0 && c === 0) || (r === 0 && c === 1) || (r === 0 && c === 2);

                return (
                  <div
                    key={`${r}-${c}`}
                    style={{
                      borderRadius: 22,
                      background: isRock
                        ? '#FEF2F2'
                        : isFlag
                          ? '#FEF9C3'
                          : isPathCell
                            ? '#ECFDF5'
                            : CPJ.white,
                      border: isPathCell ? `3.5px dashed ${CPJ.teal}` : `3px solid ${CPJ.charcoal}`,
                      ...centerCol,
                      position: 'relative',
                    }}
                  >
                    {isFlag && !isBikoHere && <FlagSvg size={92} />}
                    {isRock && <RockSvg size={92} withCross />}
                    {!isBikoHere && r === 0 && c === 0 && <ArrowIconSvg dir="up" size={38} color={CPJ.teal} />}
                    {!isBikoHere && r === 0 && c === 1 && <ArrowIconSvg dir="right" size={38} color={CPJ.sky} />}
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
// SLIDE 06 — Permainan Cepat: Biko Harus Belok ke Mana?
// ============================================================================
const Slide06AyoTebak: Page = () => {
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
              padding: '18px 28px',
              ...row,
              justifyContent: 'center',
              gap: 36,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 110px)',
                gridTemplateRows: 'repeat(3, 72px)',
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
                      {isRock && <RockSvg size={50} withCross />}
                      {isCactus && !isBikoMovedDown && <CactusSvg size={52} />}
                      {isFlag && <FlagSvg size={48} />}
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

          {/* 2 Interactive Choice Buttons */}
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
                padding: '22px 24px',
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 20, fontWeight: 800, color: '#047857', letterSpacing: '0.05em' }}>
                PILIHAN A
              </span>
              <MazeArrowBlock dir="up" size={104} />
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
                padding: '22px 24px',
                ...centerCol,
                justifyContent: 'space-between',
                animation: choice === 'down' ? 'cpj7-shake 0.35s ease' : undefined,
              }}
            >
              <span style={{ fontSize: 20, fontWeight: 800, color: '#B91C1C', letterSpacing: '0.05em' }}>
                PILIHAN B
              </span>
              <MazeArrowBlock dir="down" size={104} />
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
// SLIDE 07 — Latihan Rute #2: Tantangan Rute Zig-Zag!
// ============================================================================
const Slide07Latihan2: Page = () => {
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
      }, 480);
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
            gridTemplateColumns: '500px 1fr',
            gap: 28,
            alignItems: 'center',
          }}
        >
          {/* Left: 3x3 Labyrinth Grid */}
          <div style={{ ...centerCol, gap: 18 }}>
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
                  const isZigPath =
                    (r === 1 && c === 0) || (r === 1 && c === 1) || (r === 0 && c === 1) || (r === 0 && c === 2);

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
                                : isZigPath
                                  ? '#ECFDF5'
                                  : CPJ.white,
                        border: isZigPath ? `3px dashed ${CPJ.teal}` : `2.5px solid ${CPJ.charcoal}`,
                        ...centerCol,
                        position: 'relative',
                      }}
                    >
                      {isBushObstacle && <BushSvg size={76} withCross />}
                      {isRockObstacle && <RockSvg size={76} withCross />}
                      {isDecoBush && <BushSvg size={64} style={{ opacity: 0.7 }} />}
                      {isDecoRock && <RockSvg size={64} style={{ opacity: 0.7 }} />}
                      {isFlag && !isBikoHere && <FlagSvg size={72} />}
                      {!isBikoHere && r === 1 && c === 1 && <ArrowIconSvg dir="up" size={34} color={CPJ.teal} />}
                      {!isBikoHere && r === 0 && c === 1 && <ArrowIconSvg dir="right" size={34} color={CPJ.sky} />}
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

          {/* Right: Interactive Step Buttons + Block Sequence */}
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '12px 0' }}>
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

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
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
                    padding: '14px 20px',
                    borderRadius: 18,
                    background: item.bg,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: item.active ? `0 0 0 4px ${CPJ.sunnyBright}` : CPJ.softShadow,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 25,
                    fontWeight: 700,
                    textAlign: 'left',
                  }}
                >
                  <span
                    style={{
                      width: 38,
                      height: 38,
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
                padding: 20,
                ...centerCol,
                gap: 14,
              }}
            >
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700 }}>
                Rangkaian Blok Pintar:
              </span>
              <div style={{ ...row, gap: 16 }}>
                <MazeArrowBlock dir="right" size={82} stepNum={1} active={step === 1} showRightTab onClick={() => setStep(1)} />
                <MazeArrowBlock dir="up" size={82} stepNum={2} active={step === 2} showRightTab onClick={() => setStep(2)} />
                <MazeArrowBlock dir="right" size={82} stepNum={3} active={step === 3} onClick={() => setStep(3)} />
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
// SLIDE 08 — Tips Jagoan Labirin Digital (Boleh vs Jangan)
// ============================================================================
const Slide08Tips: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia <Highlight>Lolos Labirin!</Highlight>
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
          alignItems: 'stretch',
        }}
      >
        {/* BOLEH */}
        <div
          style={{
            borderRadius: 28,
            background: '#ECFDF5',
            border: `4px solid ${CPJ.tealLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 12 }}>
            <CheckBadgeSvg size={34} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: '#047857' }}>
              BOLEH
            </span>
          </div>

          <div
            style={{
              width: '100%',
              background: CPJ.white,
              borderRadius: 24,
              border: `2.5px solid ${CPJ.teal}`,
              padding: '56px 18px',
              ...row,
              justifyContent: 'center',
              gap: 12,
            }}
          >
            <div style={{ width: 92, height: 92, borderRadius: 18, background: '#EFF6FF', border: `2.5px solid ${CPJ.teal}`, ...centerCol }}>
              <BikoTokenSvg size={68} />
            </div>
            <ArrowIconSvg dir="right" size={28} color={CPJ.teal} />
            <div style={{ width: 92, height: 92, borderRadius: 18, background: '#ECFDF5', border: `2.5px dashed ${CPJ.teal}`, ...centerCol }}>
              <TurnUpArrowSvg size={38} />
            </div>
            <ArrowIconSvg dir="right" size={28} color={CPJ.teal} />
            <div style={{ width: 92, height: 92, borderRadius: 18, background: '#FEF9C3', border: `2.5px solid ${CPJ.charcoal}`, ...centerCol }}>
              <FlagSvg size={68} />
            </div>
          </div>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 27, fontWeight: 700, color: '#047857' }}>
            Belok ke Kotak Kosong Aman
          </span>
        </div>

        {/* JANGAN */}
        <div
          style={{
            borderRadius: 28,
            background: '#FEF2F2',
            border: `4px solid ${CPJ.coralLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 12 }}>
            <CrossBadgeSvg size={34} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: '#B91C1C' }}>
              JANGAN
            </span>
          </div>

          <div
            style={{
              width: '100%',
              background: CPJ.white,
              borderRadius: 24,
              border: `2.5px solid ${CPJ.coral}`,
              padding: '56px 18px',
              ...row,
              justifyContent: 'center',
              gap: 20,
            }}
          >
            <div style={{ width: 100, height: 100, borderRadius: 18, background: '#FEF2F2', border: `2.5px solid ${CPJ.coral}`, ...centerCol }}>
              <BikoTokenSvg size={72} alert />
            </div>
            <CrossBadgeSvg size={38} />
            <div style={{ width: 100, height: 100, borderRadius: 18, background: '#FEE2E2', border: `2.5px solid ${CPJ.coral}`, ...centerCol }}>
              <RockSvg size={74} withCross />
            </div>
          </div>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 27, fontWeight: 700, color: '#B91C1C' }}>
            Tabrak Batu &amp; Semak Berduri
          </span>
        </div>
      </div>
    }
    descTitle="Ingat Aturannya:"
    bullets={[
      <>
        <InlineHighlight color={CPJ.tealLight}>Cek jalur</InlineHighlight> sebelum jalan
      </>,
      <>
        Belok ke <InlineHighlight>kotak kosong</InlineHighlight>
      </>,
      <>
        Jangan <InlineHighlight color="#FECACA">tabrak batu</InlineHighlight>
      </>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Taklukkan Labirin Digital! (Interactive 4-Slot Maze)
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [slots, setSlots] = useState<(Dir | null)[]>([null, null, null, null]);
  const [bikoPos, setBikoPos] = useState<[number, number]>([2, 0]);
  const [status, setStatus] = useState<'idle' | 'running' | 'win' | 'hit'>('idle');
  const [message, setMessage] = useState<{ kind?: 'win' | 'hit' | 'bulb'; text: string }>({
    text: 'Susun 4 panah menuju Peti Harta Karun!',
  });
  const [dragDir, setDragDir] = useState<Dir | null>(null);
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
  };

  const clearSlot = (idx: number) => {
    if (status === 'running') return;
    const next = [...slots];
    next[idx] = null;
    setSlots(next);
    setStatus('idle');
    setBikoPos([2, 0]);
  };

  const resetGame = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setSlots([null, null, null, null]);
    setBikoPos([2, 0]);
    setStatus('idle');
    setMessage({ text: 'Susun 4 panah menuju Peti Harta Karun!' });
  };

  const fillHint = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setSlots(['right', 'up', 'right', 'up']);
    setBikoPos([2, 0]);
    setStatus('idle');
    setMessage({ kind: 'bulb', text: 'Petunjuk siap! Klik "Jalan!" ya.' });
  };

  const handleDropSlot = (idx: number) => (e: DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!dragDir || status === 'running') return;
    const next = [...slots];
    next[idx] = dragDir;
    setSlots(next);
    setDragDir(null);
    setStatus('idle');
    setBikoPos([2, 0]);
  };

  const runMaze = () => {
    if (status === 'running') return;
    const active = slots.filter((s): s is Dir => s !== null);
    if (active.length === 0) {
      setMessage({ text: 'Pilih panah dulu ya!' });
      return;
    }

    if (timerRef.current) window.clearTimeout(timerRef.current);
    setStatus('running');
    setBikoPos([2, 0]);
    setMessage({ text: 'Biko mulai berjalan...' });

    const obstacles = new Set(['1,0', '2,2', '0,1']);
    let r = 2;
    let c = 0;

    const stepNext = (i: number) => {
      if (i >= active.length) {
        if (r === 0 && c === 2) {
          setStatus('win');
          setMessage({ kind: 'win', text: 'Hore! Dapat Peti Harta Karun!' });
        } else {
          setStatus('hit');
          setMessage({ kind: 'hit', text: 'Belum sampai! Cek lagi langkahnya.' });
        }
        return;
      }

      const d = active[i];
      if (d === 'up') r -= 1;
      if (d === 'down') r += 1;
      if (d === 'left') c -= 1;
      if (d === 'right') c += 1;

      if (r < 0 || r > 2 || c < 0 || c > 2) {
        setStatus('hit');
        setMessage({ kind: 'hit', text: 'Ups! Biko keluar peta!' });
        return;
      }

      if (obstacles.has(`${r},${c}`)) {
        setStatus('hit');
        setMessage({ kind: 'hit', text: 'Awas! Ada batu atau semak!' });
        return;
      }

      setBikoPos([r, c]);

      if (r === 0 && c === 2) {
        setStatus('win');
        setMessage({ kind: 'win', text: 'Yeay! Biko dapat Harta Karun!' });
        return;
      }

      timerRef.current = window.setTimeout(() => stepNext(i + 1), 430);
    };

    timerRef.current = window.setTimeout(() => stepNext(0), 280);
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
            padding: 24,
            display: 'grid',
            gridTemplateColumns: '430px 1fr',
            gap: 28,
            alignItems: 'center',
          }}
        >
          {/* 3x3 Labyrinth Board */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 132px)',
              gridTemplateRows: 'repeat(3, 132px)',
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
                            : CPJ.white,
                      border: hasBiko ? `3.5px solid ${CPJ.sky}` : `2.5px solid ${CPJ.charcoal}`,
                      boxShadow: hasBiko ? `0 0 0 4px ${CPJ.sunnyBright}` : undefined,
                      ...centerCol,
                      position: 'relative',
                    }}
                  >
                    {isBush && <BushSvg size={76} withCross />}
                    {(isRock1 || isRock2) && <RockSvg size={76} withCross />}
                    {isGoal && !hasBiko && <ChestSvg size={76} />}
                    {hasBiko && (
                      <BikoTokenSvg
                        size={86}
                        alert={status === 'hit'}
                        style={{ animation: status === 'win' ? 'cpj-hop 1s ease-in-out infinite' : undefined }}
                      />
                    )}
                    {r === 2 && c === 0 && !hasBiko && (
                      <span style={{ fontSize: 16, fontWeight: 800, color: CPJ.muted }}>START</span>
                    )}
                  </div>
                );
              }),
            )}
          </div>

          {/* Right Controls: Palette + 4 Sequence Slots + Action Buttons */}
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '14px 0' }}>
            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, marginBottom: 12 }}>
                1. Klik atau Tarik Panah:
              </div>
              <div style={{ ...row, gap: 14 }}>
                {(['up', 'down', 'left', 'right'] as Dir[]).map((d) => (
                  <div key={d} draggable onDragStart={() => setDragDir(d)} style={{ display: 'inline-flex' }}>
                    <MazeArrowBlock dir={d} size={82} onClick={() => addBlock(d)} />
                  </div>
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
                  padding: '14px 16px',
                  borderRadius: 20,
                  background: '#F8FAFC',
                  border: `2.5px solid ${CPJ.charcoal}`,
                }}
              >
                {slots.map((dir, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="cpj-card-btn"
                    onClick={() => clearSlot(idx)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDropSlot(idx)}
                    style={{
                      width: 96,
                      height: 96,
                      borderRadius: 20,
                      background: dir ? CPJ.white : '#E2E8F0',
                      border: dir ? `2.5px solid ${CPJ.charcoal}` : `3px dashed #64748B`,
                      ...centerCol,
                      padding: 0,
                    }}
                    title="Klik untuk hapus blok"
                  >
                    {dir ? (
                      <MazeArrowBlock dir={dir} size={74} stepNum={idx + 1} />
                    ) : (
                      <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, color: '#64748B' }}>
                        {idx + 1}
                      </span>
                    )}
                  </button>
                ))}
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
                  <span>Jalan!</span>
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
// SLIDE 10 — Penutup (Lencana Penjelajah Pintar)
// ============================================================================
const Slide10Lencana: Page = () => (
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
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 32,
          alignItems: 'center',
        }}
      >
        <div style={{ ...centerCol, gap: 24 }}>
          <svg
            width={280}
            height={280}
            viewBox="0 0 240 240"
            fill="none"
            style={{ animation: 'cpj-hop 3s ease-in-out infinite' }}
          >
            <path d="M74 16 L104 94 H136 L166 16 Z" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={5} strokeLinejoin="round" />
            <path d="M94 16 L120 88 L146 16" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
            <circle cx="120" cy="140" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={6} />
            <circle cx="120" cy="140" r="64" fill="#FEF3C7" stroke={CPJ.charcoal} strokeWidth={4} />
            <rect x="86" y="106" width="68" height="68" rx="12" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.5} />
            <path
              d="M100 156 H122 V132 H142"
              stroke={CPJ.teal}
              strokeWidth={7}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="100" cy="156" r="6" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={2} />
            <path
              d="M142 122 L145 129 L152 130 L147 135 L148 142 L142 138 L136 142 L137 135 L132 130 L139 129 Z"
              fill={CPJ.sunny}
              stroke={CPJ.charcoal}
              strokeWidth={2}
            />
          </svg>

          <div
            style={{
              padding: '14px 28px',
              borderRadius: 20,
              background: '#FEF9C3',
              border: `3px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 27,
              fontWeight: 700,
            }}
          >
            Lencana Penjelajah Labirin
          </div>
        </div>

        <div
          style={{
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3px solid ${CPJ.tealLight}`,
            padding: 32,
            ...centerCol,
            gap: 28,
          }}
        >
          <div style={{ ...row, gap: 18 }}>
            <BikoTokenSvg size={108} />
            <ChestSvg size={108} />
          </div>

          <div
            style={{
              background: CPJ.white,
              borderRadius: 22,
              border: `2.5px solid ${CPJ.teal}`,
              padding: '22px 26px',
              ...row,
              gap: 16,
            }}
          >
            <MazeArrowBlock dir="up" size={76} />
            <MazeArrowBlock dir="right" size={76} />
            <FlagSvg size={76} />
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
Kita akan belajar membaca rintangan dan menyusun rute pintar maju & berbelok!`,

  `Ada dua misi kita hari ini:
1. Mengenali rintangan seperti batu atau semak di jalur peta.
2. Menyusun rute pintar maju dan berbelok menuju bendera finis!`,

  `Rahasia Penjelajah #1: Awas Ada Rintangan!
Kalau di depan ada batu besar atau semak berduri, jangan ditabrak ya! Ayo belok dan cari kotak kosong yang aman.`,

  `Bagaimana Jurus Rute Pintar?
1. Lihat di mana rintangannya. 2. Belok ke kotak yang kosong. 3. Maju terus sampai bendera Finis!`,

  `Latihan Rute #1: Di depan Biko ada batu besar!
Supaya tidak menabrak, Biko harus naik 1 kotak lalu maju ke kanan 2 kotak: Atas + Kanan + Kanan!`,

  `Permainan Cepat! Lihat peta di layar:
Di depan Biko ada batu, di bawah ada kaktus berduri, dan di atas ada jalan kosong. Ayo pilih: Belok Atas atau Belok Bawah?`,

  `Latihan Rute #2: Tantangan Rute Zig-Zag!
Ada semak berduri di atas dan batu di kanan. Biko bisa jalan seperti tangga: 1. Kanan, 2. Atas, 3. Kanan sampai Finis!`,

  `Tips Jagoan Labirin Digital:
BOLEH cek jalur dulu sebelum jalan dan belok ke kotak kosong.
JANGAN menabrak batu atau terburu-buru menyusun blok panah!`,

  `Ayo main Game Labirin Digital!
Amati letak semak & batu, rangkai 4 blok panah (petunjuk jalur tangga: Kanan, Atas, Kanan, Atas), lalu tekan tombol hijau Jalan!`,

  `Selamat untuk semua Penjelajah Pintar!
Kamu resmi meraih Lencana Penjelajah Labirin Digital karena sudah jago menghindari rintangan!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 7 — Awas Ada Rintangan!',
  createdAt: '2026-11-13T17:25:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03Rahasia,
  Slide04Jurus,
  Slide05Latihan1,
  Slide06AyoTebak,
  Slide07Latihan2,
  Slide08Tips,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
