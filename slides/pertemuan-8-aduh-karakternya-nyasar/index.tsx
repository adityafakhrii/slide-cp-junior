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
// Scoped Keyframes (only those needed by interactive visuals)
// ============================================================================
const SLIDE_ID = 'pertemuan-8-aduh-karakternya-nyasar';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj8-bug-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(244, 91, 73, 0.55); }
  50% { box-shadow: 0 0 0 10px rgba(244, 91, 73, 0); }
}
@keyframes cpj8-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-2deg); }
  75% { transform: translateX(7px) rotate(2deg); }
}
`;

if (typeof document !== 'undefined') {
  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = STYLE_ID;
    document.head.appendChild(style);
  }
  if (style.textContent !== SCOPED_CSS) style.textContent = SCOPED_CSS;
}

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const CORAL_SOFT = '#FEF2F2';
const TEAL_SOFT = '#ECFDF5';
const SUNNY_SOFT = '#FEF9C3';
const SKY_SOFT = '#EFF6FF';
const CARD_BORDER = '#CBD5E1';

const row: CSSProperties = { display: 'flex', alignItems: 'center' };
const centerCol: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
};

// ============================================================================
// Pertemuan 8 Clean Visual Assets
// ============================================================================
type Dir = 'up' | 'down' | 'left' | 'right';

const DIR_META: Record<Dir, { label: string; color: string; rot: number }> = {
  up: { label: 'Atas', color: CPJ.teal, rot: -90 },
  down: { label: 'Bawah', color: CPJ.coral, rot: 90 },
  left: { label: 'Kiri', color: CPJ.sunny, rot: 180 },
  right: { label: 'Kanan', color: CPJ.sky, rot: 0 },
};

const BugSvg = ({ size = 56, style }: { size?: number; style?: CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={style}>
    <path
      d="M20 34 L10 28 M18 46 L8 46 M22 58 L12 64 M60 34 L70 28 M62 46 L72 46 M58 58 L68 64"
      stroke={CPJ.charcoal}
      strokeWidth={3.8}
      strokeLinecap="round"
    />
    <path d="M33 20 Q28 10 22 12 M47 20 Q52 10 58 12" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" />
    <circle cx="22" cy="12" r="3" fill={CPJ.charcoal} />
    <circle cx="58" cy="12" r="3" fill={CPJ.charcoal} />
    <circle cx="40" cy="25" r="11" fill={CPJ.charcoal} />
    <circle cx="36" cy="24" r="2.2" fill={CPJ.white} />
    <circle cx="44" cy="24" r="2.2" fill={CPJ.white} />
    <ellipse cx="40" cy="48" rx="22" ry="20" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.8} />
    <line x1="40" y1="28" x2="40" y2="68" stroke={CPJ.charcoal} strokeWidth={3.2} />
    <circle cx="29" cy="42" r="4.2" fill={CPJ.charcoal} />
    <circle cx="31" cy="56" r="3.6" fill={CPJ.charcoal} />
    <circle cx="51" cy="42" r="4.2" fill={CPJ.charcoal} />
    <circle cx="49" cy="56" r="3.6" fill={CPJ.charcoal} />
  </svg>
);

const WrenchStarSvg = ({ size = 68 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <path
      d="M52 14 C44 16, 40 24, 42 32 L18 56 C15 59, 15 64, 18 67 C21 70, 26 70, 29 67 L53 43 C61 45, 68 40, 70 32 L60 35 L54 29 L57 19 Z"
      fill={CPJ.sunny}
      stroke={CPJ.charcoal}
      strokeWidth={3.8}
      strokeLinejoin="round"
    />
    <path
      d="M22 14 L25 22 L33 23 L27 28 L28 36 L22 32 L16 36 L17 28 L11 23 L19 22 Z"
      fill={CPJ.teal}
      stroke={CPJ.charcoal}
      strokeWidth={2.5}
    />
  </svg>
);

const MagnifierSvg = ({ size = 68 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <line x1="48" y1="48" x2="68" y2="68" stroke={CPJ.charcoal} strokeWidth={10} strokeLinecap="round" />
    <line x1="48" y1="48" x2="68" y2="68" stroke="#D97706" strokeWidth={5} strokeLinecap="round" />
    <circle cx="34" cy="34" r="22" fill="#E0F2FE" stroke={CPJ.charcoal} strokeWidth={4.5} />
    <path d="M23 24 Q28 18 36 18" stroke={CPJ.white} strokeWidth={4} strokeLinecap="round" />
  </svg>
);

const TrashSvg = ({ size = 44 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path d="M12 14 H36 L34 40 H14 Z" fill="#FECACA" stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
    <path d="M9 14 H39 M19 9 H29" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" />
    <path d="M20 21 V33 M28 21 V33" stroke={CPJ.coral} strokeWidth={2.8} strokeLinecap="round" />
  </svg>
);

const SimpleArrowSvg = ({ dir, size = 28, color = CPJ.charcoal }: { dir: Dir; size?: number; color?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    style={{ transform: `rotate(${DIR_META[dir].rot}deg)`, flexShrink: 0 }}
  >
    <path
      d="M5 16 H24 M17 8 L26 16 L17 24"
      stroke={color}
      strokeWidth={3.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const DebugArrowBlock = ({
  dir,
  size = 86,
  stepNum,
  isBug = false,
  isFixed = false,
  crossed = false,
  active = false,
  showRightTab = false,
  onClick,
}: {
  dir: Dir;
  size?: number;
  stepNum?: number;
  isBug?: boolean;
  isFixed?: boolean;
  crossed?: boolean;
  active?: boolean;
  showRightTab?: boolean;
  onClick?: () => void;
}) => {
  const m = DIR_META[dir];
  const bg = isBug ? CPJ.coral : isFixed ? CPJ.teal : m.color;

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
      {isBug && (
        <div
          style={{
            position: 'absolute',
            top: -18,
            right: -14,
            zIndex: 4,
            pointerEvents: 'none',
          }}
        >
          <BugSvg size={Math.round(size * 0.48)} />
        </div>
      )}
      {crossed && (
        <svg
          width={30}
          height={30}
          viewBox="0 0 28 28"
          fill="none"
          style={{
            position: 'absolute',
            top: -12,
            right: -10,
            zIndex: 4,
            pointerEvents: 'none',
          }}
        >
          <circle cx="14" cy="14" r="12" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.4} />
          <path d="M9.5 9.5 L18.5 18.5 M18.5 9.5 L9.5 18.5" stroke={CPJ.white} strokeWidth={3} strokeLinecap="round" />
        </svg>
      )}
      <svg
        width={Math.round(size * 0.56)}
        height={Math.round(size * 0.56)}
        viewBox="0 0 48 48"
        fill="none"
        style={{ transform: `rotate(${m.rot}deg)` }}
      >
        <path
          d="M8 18 H26 V9 L42 24 L26 39 V30 H8 Z"
          fill={CPJ.white}
          stroke={CPJ.charcoal}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
      </svg>
    </>
  );

  const sharedStyle: CSSProperties = {
    position: 'relative',
    width: size,
    height: size,
    borderRadius: Math.round(size * 0.24),
    background: bg,
    border: `3px solid ${CPJ.charcoal}`,
    boxShadow: active ? `0 0 0 5px ${CPJ.sunny}` : CPJ.softShadow,
    animation: isBug ? 'cpj8-bug-pulse 1.5s ease-in-out infinite' : undefined,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0,
    flexShrink: 0,
    boxSizing: 'border-box',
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

const BikoDetectiveToken = ({
  size = 64,
  confused = false,
  style,
}: {
  size?: number;
  confused?: boolean;
  style?: CSSProperties;
}) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={style}>
    <circle cx="20" cy="28" r="9" fill="#D97706" stroke={CPJ.charcoal} strokeWidth={3.2} />
    <circle cx="60" cy="28" r="9" fill="#D97706" stroke={CPJ.charcoal} strokeWidth={3.2} />
    <circle cx="40" cy="44" r="24" fill="#F59E0B" stroke={CPJ.charcoal} strokeWidth={3.4} />
    <ellipse cx="40" cy="49" rx="17" ry="14" fill="#FEF3C7" />
    <path d="M22 28 C22 14, 58 14, 58 28 Z" fill="#92400E" stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M20 29 Q40 22 62 29 L66 33 Q40 29 18 33 Z" fill="#78350F" stroke={CPJ.charcoal} strokeWidth={2.5} />
    <circle cx="32" cy="43" r="3.4" fill={CPJ.charcoal} />
    <circle cx="48" cy="43" r="3.4" fill={CPJ.charcoal} />
    <circle cx="33" cy="41.8" r="1.1" fill={CPJ.white} />
    <circle cx="49" cy="41.8" r="1.1" fill={CPJ.white} />
    <ellipse cx="40" cy="49" rx="4.5" ry="3.2" fill={CPJ.charcoal} />
    {confused ? (
      <path d="M33 56 Q37 53 40 56 T47 56" stroke={CPJ.coral} strokeWidth={2.8} strokeLinecap="round" />
    ) : (
      <path d="M34 54.5 Q40 60 46 54.5" stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinecap="round" />
    )}
  </svg>
);

const BunnySvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <ellipse cx="30" cy="22" rx="7.5" ry="18" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} />
    <ellipse cx="30" cy="22" rx="3.5" ry="11" fill="#FBCFE8" />
    <ellipse cx="50" cy="22" rx="7.5" ry="18" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.2} />
    <ellipse cx="50" cy="22" rx="3.5" ry="11" fill="#FBCFE8" />
    <circle cx="40" cy="49" r="21" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.4} />
    <circle cx="33" cy="46" r="3" fill={CPJ.charcoal} />
    <circle cx="47" cy="46" r="3" fill={CPJ.charcoal} />
    <ellipse cx="40" cy="51.5" rx="3.5" ry="2.5" fill="#F472B6" />
    <path d="M35 56 Q40 60 45 56" stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinecap="round" />
  </svg>
);

const CarrotSvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <path
      d="M40 24 C32 10, 24 14, 34 25 C40 10, 44 10, 45 25 C55 14, 48 10, 40 24 Z"
      fill={CPJ.teal}
      stroke={CPJ.charcoal}
      strokeWidth={2.8}
    />
    <path d="M26 30 Q40 22 54 30 L43 68 Q40 72 37 68 Z" fill="#FB923C" stroke={CPJ.charcoal} strokeWidth={3.4} strokeLinejoin="round" />
  </svg>
);

const RockSvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <ellipse cx="40" cy="66" rx="28" ry="6.5" fill="#D6CEC2" />
    <path d="M14 60 L18 34 L34 20 L56 24 L67 44 L64 60 Z" fill="#94A3B8" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinejoin="round" />
    <path d="M20 56 L24 38 L36 27 L48 29 L40 44 L36 56 Z" fill="#CBD5E1" />
  </svg>
);

const BushSvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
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
  </svg>
);

const FlagSvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <rect x="23" y="14" width="6" height="54" rx="3" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="26" cy="13" r="5" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M29 17 L64 24 L54 34 L64 44 L29 49 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
    <path d="M44 26 L46 31 L51 31.5 L47 35 L48 40 L44 37.5 L40 40 L41 35 L37 31.5 L42 31 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={1.8} />
  </svg>
);

const StarSvg = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <path
      d="M40 10 L48 30 L70 32 L53 46 L58 68 L40 56 L22 68 L27 46 L10 32 L32 30 Z"
      fill={CPJ.sunny}
      stroke={CPJ.charcoal}
      strokeWidth={3.8}
      strokeLinejoin="round"
    />
  </svg>
);

const actionBtnStyle = (bg: string, color = CPJ.white): CSSProperties => ({
  padding: '10px 22px',
  borderRadius: 16,
  background: bg,
  color,
  border: `2.5px solid ${CPJ.charcoal}`,
  boxShadow: CPJ.softShadow,
  fontFamily: 'var(--osd-font-display)',
  fontSize: 21,
  fontWeight: 700,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
});

// ============================================================================
// SLIDE 01 — Cover
// ============================================================================
const Slide01Cover: Page = () => (
  <CoverSlide
    title={
      <>
        Aduh, Karakter
        <br />
        <Highlight color={CPJ.sunnyBright}>Nyasar!</Highlight>
      </>
    }
    subtitle="Detektif Kode Cari & Perbaiki Blok Salah"
    previews={[
      { label: 'Cari Bug', borderColor: CPJ.coral, visual: <BugSvg size={72} /> },
      { label: 'Buang', borderColor: CPJ.sunny, visual: <DebugArrowBlock dir="down" size={64} isBug crossed /> },
      { label: 'Perbaiki', borderColor: CPJ.teal, visual: <DebugArrowBlock dir="up" size={64} isFixed /> },
    ]}
    heroVisual={
      <div style={{ ...centerCol, gap: 28, width: '100%', height: '100%' }}>
        <div
          style={{
            background: CPJ.white,
            borderRadius: 28,
            border: `3px solid ${CPJ.coralLight}`,
            boxShadow: CPJ.softShadow,
            padding: '22px 28px',
            ...centerCol,
            gap: 14,
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.muted }}>
            Periksa Rantai Kode:
          </span>
          <div style={{ ...row, gap: 18 }}>
            <DebugArrowBlock dir="right" size={82} stepNum={1} showRightTab />
            <DebugArrowBlock dir="up" size={82} stepNum={2} showRightTab />
            <DebugArrowBlock dir="down" size={82} stepNum={3} isBug />
          </div>
        </div>

        <div style={{ ...row, gap: 24, alignItems: 'center' }}>
          <MagnifierSvg size={110} />
          <BikoDetectiveToken size={150} confused />
          <WrenchStarSvg size={104} />
        </div>

        <div
          style={{
            padding: '12px 26px',
            borderRadius: 18,
            background: CORAL_SOFT,
            border: `2.5px solid ${CPJ.coral}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 26,
            fontWeight: 700,
            color: '#B91C1C',
            ...row,
            gap: 12,
          }}
        >
          <BugSvg size={38} />
          <span>Ayo Tangkap Bug &amp; Debugging!</span>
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
            background: CORAL_SOFT,
            borderRadius: 28,
            border: `3px solid ${CPJ.coralLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: '#B91C1C' }}>
            1. Temukan Bug
          </span>
          <div style={{ background: CPJ.white, borderRadius: 22, border: `2.5px solid ${CPJ.coral}`, padding: '30px 36px', ...row, gap: 24 }}>
            <MagnifierSvg size={86} />
            <DebugArrowBlock dir="down" size={88} isBug />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal, textAlign: 'center' }}>
            Cari panah salah arah
          </span>
        </div>

        <div
          style={{
            background: TEAL_SOFT,
            borderRadius: 28,
            border: `3px solid ${CPJ.tealLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: '#047857' }}>
            2. Perbaiki Kode
          </span>
          <div style={{ background: CPJ.white, borderRadius: 22, border: `2.5px solid ${CPJ.teal}`, padding: '30px 36px', ...row, gap: 24 }}>
            <WrenchStarSvg size={86} />
            <DebugArrowBlock dir="up" size={88} isFixed />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal, textAlign: 'center' }}>
            Ganti dengan panah benar
          </span>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Temukan <InlineHighlight color={CPJ.coralLight}>blok salah</InlineHighlight>
      </>,
      <>
        Perbaiki jadi <InlineHighlight color={CPJ.tealLight}>panah benar</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
    mascotAlt="Biko menunjuk misi hari ini"
  />
);

// ============================================================================
// SLIDE 03 — Apa Itu Bug?
// ============================================================================
const Slide03ApaItuBug: Page = () => {
  const [inspectBug, setInspectBug] = useState(true);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Apa Itu <Highlight color={CPJ.sunnyBright}>Bug?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
          <div style={{ ...row, justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Peta: Biko Nyasar ke Semak
            </span>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setInspectBug((v) => !v)}
              style={actionBtnStyle(inspectBug ? CPJ.coral : CPJ.sky)}
            >
              <span>{inspectBug ? 'Sorot Bug!' : 'Lihat Peta'}</span>
            </button>
          </div>

          <div
            style={{
              flex: 1,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 175px)',
              gridTemplateRows: 'repeat(3, 130px)',
              gap: 12,
              justifyContent: 'center',
              alignContent: 'center',
              background: '#F8FAFC',
              padding: 18,
              borderRadius: 24,
              border: `2.5px solid ${CARD_BORDER}`,
            }}
          >
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => {
                const isStart = r === 1 && c === 0;
                const isWrongWay = r === 2 && c === 1;
                const isFlag = r === 0 && c === 2;

                return (
                  <div
                    key={`${r}-${c}`}
                    style={{
                      borderRadius: 18,
                      background: isWrongWay ? CORAL_SOFT : isFlag ? SUNNY_SOFT : isStart ? SKY_SOFT : CPJ.white,
                      border: isWrongWay ? `3.5px solid ${CPJ.coral}` : `2.5px solid ${CPJ.charcoal}`,
                      ...centerCol,
                    }}
                  >
                    {isStart && (
                      <div style={{ ...row, gap: 6, fontSize: 18, fontWeight: 800, color: '#1D4ED8' }}>
                        <span>START</span>
                        <SimpleArrowSvg dir="right" size={22} color="#1D4ED8" />
                      </div>
                    )}
                    {r === 1 && c === 1 && <SimpleArrowSvg dir="down" size={34} color={CPJ.coral} />}
                    {isWrongWay && (
                      <div style={{ ...row, gap: 4 }}>
                        <BikoDetectiveToken size={64} confused />
                        <BushSvg size={58} />
                      </div>
                    )}
                    {isFlag && <FlagSvg size={72} />}
                  </div>
                );
              }),
            )}
          </div>

          <div
            style={{
              ...row,
              justifyContent: 'space-between',
              padding: '14px 26px',
              borderRadius: 20,
              background: CORAL_SOFT,
              border: `2.5px solid ${CPJ.coral}`,
            }}
          >
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              Urutan Blok:
            </span>
            <div style={{ ...row, gap: 16 }}>
              <DebugArrowBlock dir="right" size={64} stepNum={1} showRightTab />
              <DebugArrowBlock dir="down" size={64} stepNum={2} isBug={inspectBug} />
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: '#B91C1C' }}>
              Nyasar ke semak!
            </span>
          </div>
        </div>
      }
      descTitle="Blok Salah (Bug)"
      bullets={[
        <>
          Salah kode disebut <InlineHighlight color={CPJ.coralLight}>Bug</InlineHighlight>
        </>,
        <>
          Panah salah bikin <InlineHighlight>nyasar</InlineHighlight>
        </>,
        <>Karakter ikut kode</>,
      ]}
      mascot="thinking"
      mascotAlt="Biko berpikir mencari bug"
    />
  );
};

// ============================================================================
// SLIDE 04 — Jurus Debugging (3 Langkah Interaktif)
// ============================================================================
const Slide04JurusDebugging: Page = () => {
  const [phase, setPhase] = useState<0 | 1 | 2>(0);

  const steps: {
    num: string;
    title: string;
    subtitle: string;
    color: string;
    soft: string;
    badge: string;
    visual: ReactNode;
  }[] = [
    {
      num: '1',
      title: 'Cari Blok',
      subtitle: 'Temukan blok merah',
      color: CPJ.sky,
      soft: SKY_SOFT,
      badge: 'LANGKAH 1',
      visual: (
        <div style={{ ...row, gap: 12 }}>
          <MagnifierSvg size={64} />
          <DebugArrowBlock dir="down" size={64} isBug />
        </div>
      ),
    },
    {
      num: '2',
      title: 'Buang Blok',
      subtitle: 'Lepas blok salah',
      color: CPJ.coral,
      soft: CORAL_SOFT,
      badge: 'LANGKAH 2',
      visual: (
        <div style={{ ...row, gap: 12 }}>
          <DebugArrowBlock dir="down" size={64} crossed />
          <TrashSvg size={50} />
        </div>
      ),
    },
    {
      num: '3',
      title: 'Ganti Benar',
      subtitle: 'Pasang panah tepat',
      color: CPJ.teal,
      soft: TEAL_SOFT,
      badge: 'LANGKAH 3',
      visual: (
        <div style={{ ...row, gap: 12 }}>
          <WrenchStarSvg size={62} />
          <DebugArrowBlock dir="up" size={64} isFixed />
        </div>
      ),
    },
  ];

  const hints = [
    'Langkah 1: Cari blok merah yang bikin nyasar!',
    'Langkah 2: Buang blok salah dari barisan!',
    'Langkah 3: Pasang blok hijau yang benar!',
  ];

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Jurus <Highlight color={CPJ.tealLight}>Debugging!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, flex: 1 }}>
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
                    background: s.soft,
                    border: `3.5px solid ${active ? CPJ.charcoal : s.color}`,
                    boxShadow: active ? `0 0 0 5px ${CPJ.sunny}` : CPJ.softShadow,
                    padding: '24px 20px',
                    ...centerCol,
                    justifyContent: 'space-between',
                    gap: 14,
                  }}
                >
                  <span
                    style={{
                      fontSize: 19,
                      fontWeight: 800,
                      color: s.color === CPJ.coral ? '#B91C1C' : s.color === CPJ.sky ? '#1D4ED8' : '#047857',
                      letterSpacing: '0.05em',
                    }}
                  >
                    {s.badge}
                  </span>

                  <div
                    style={{
                      padding: '16px 22px',
                      borderRadius: 20,
                      background: CPJ.white,
                      border: `2.5px solid ${s.color}`,
                      ...centerCol,
                    }}
                  >
                    {s.visual}
                  </div>

                  <div style={{ ...centerCol, gap: 6 }}>
                    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
                      {s.title}
                    </span>
                    <span style={{ fontSize: 20, fontWeight: 700, color: CPJ.muted }}>{s.subtitle}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            style={{
              ...row,
              justifyContent: 'space-between',
              padding: '14px 24px',
              borderRadius: 20,
              background: '#F8FAFC',
              border: `2.5px solid ${CARD_BORDER}`,
            }}
          >
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
              {hints[phase]}
            </span>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setPhase(((phase + 1) % 3) as 0 | 1 | 2)}
              style={actionBtnStyle(CPJ.teal)}
            >
              <span>Fase Berikutnya</span>
            </button>
          </div>
        </div>
      }
      descTitle="3 Jurus Detektif:"
      bullets={[
        <>
          1. <InlineHighlight color={CPJ.skyLight}>Cari</InlineHighlight> blok merah
        </>,
        <>
          2. <InlineHighlight color={CPJ.coralLight}>Buang</InlineHighlight> blok salah
        </>,
        <>
          3. <InlineHighlight color={CPJ.tealLight}>Ganti</InlineHighlight> panah benar
        </>,
      ]}
      mascot="detective"
      mascotAlt="Biko detektif siap memperbaiki bug"
    />
  );
};

// ============================================================================
// SLIDE 05 — Kasus Detektif #1: Langkahnya Kebanyakan!
// ============================================================================
const Slide05Kasus1: Page = () => {
  const [fixed, setFixed] = useState(false);

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Langkahnya <Highlight color={CPJ.lavenderLight}>Kebanyakan!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          <div style={{ ...row, justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Jalan Kelinci ke Wortel
            </span>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setFixed((f) => !f)}
              style={actionBtnStyle(fixed ? CPJ.coral : CPJ.teal)}
            >
              <span>{fixed ? 'Lihat Bug' : 'Perbaiki!'}</span>
            </button>
          </div>

          <div
            style={{
              flex: 1,
              ...row,
              justifyContent: 'center',
              gap: 18,
              background: '#F8FAFC',
              padding: '28px 20px',
              borderRadius: 24,
              border: `2.5px solid ${CARD_BORDER}`,
            }}
          >
            <div style={{ width: 185, height: 195, borderRadius: 22, background: SKY_SOFT, border: `2.5px solid ${CPJ.charcoal}`, ...centerCol, gap: 6 }}>
              <BunnySvg size={108} />
              <span style={{ fontSize: 17, fontWeight: 800, color: '#1D4ED8' }}>START</span>
            </div>

            <div style={{ width: 185, height: 195, borderRadius: 22, background: TEAL_SOFT, border: `2.5px dashed ${CPJ.teal}`, ...centerCol, gap: 8 }}>
              <SimpleArrowSvg dir="right" size={40} color="#047857" />
              <span style={{ fontSize: 19, fontWeight: 800, color: '#047857' }}>Langkah 1</span>
            </div>

            <div
              style={{
                width: 185,
                height: 195,
                borderRadius: 22,
                background: SUNNY_SOFT,
                border: fixed ? `4px solid ${CPJ.teal}` : `2.5px solid ${CPJ.charcoal}`,
                ...centerCol,
                gap: 6,
              }}
            >
              {fixed ? (
                <>
                  <div style={{ ...row, gap: 4 }}>
                    <BunnySvg size={82} />
                    <CarrotSvg size={68} />
                  </div>
                  <span style={{ fontSize: 18, fontWeight: 800, color: '#047857' }}>PAS! (2 Kanan)</span>
                </>
              ) : (
                <>
                  <CarrotSvg size={98} />
                  <span style={{ fontSize: 17, fontWeight: 800, color: '#B45309' }}>WORTEL</span>
                </>
              )}
            </div>

            {!fixed && (
              <div
                style={{
                  width: 175,
                  height: 195,
                  borderRadius: 22,
                  background: CORAL_SOFT,
                  border: `3px dashed ${CPJ.coral}`,
                  ...centerCol,
                  gap: 6,
                }}
              >
                <BunnySvg size={88} />
                <span style={{ fontSize: 17, fontWeight: 800, color: '#B91C1C' }}>BABLAS! (3)</span>
              </div>
            )}
          </div>

          <div
            style={{
              padding: '18px 26px',
              borderRadius: 22,
              background: fixed ? TEAL_SOFT : CORAL_SOFT,
              border: `2.5px solid ${fixed ? CPJ.teal : CPJ.coral}`,
              ...row,
              justifyContent: 'space-between',
            }}
          >
            <div style={{ ...row, gap: 14 }}>
              <DebugArrowBlock dir="right" size={74} stepNum={1} showRightTab />
              <DebugArrowBlock dir="right" size={74} stepNum={2} showRightTab={!fixed} isFixed={fixed} />
              {!fixed && <DebugArrowBlock dir="right" size={74} stepNum={3} isBug crossed />}
            </div>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, color: fixed ? '#047857' : '#B91C1C' }}>
              {fixed ? 'Pas 2 langkah!' : 'Panah ke-3 bablas!'}
            </span>
          </div>
        </div>
      }
      descTitle={fixed ? 'Kode Benar!' : 'Kasus #1: Bablas!'}
      bullets={[
        <>
          Butuh <InlineHighlight>2 langkah</InlineHighlight> kanan
        </>,
        <>
          Panah ke-3 bikin <InlineHighlight color={CPJ.coralLight}>bablas</InlineHighlight>
        </>,
        <>Buang 1 panah berlebih</>,
      ]}
      mascot="thumbs-up"
      mascotAlt="Biko memberi jempol"
    />
  );
};

// ============================================================================
// SLIDE 06 — Ayo Tebak: Blok Mana yang Salah?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [choice, setChoice] = useState<'b1' | 'b2' | null>(null);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Blok Mana yang <Highlight color={CPJ.pinkLight}>Salah?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          {/* Top Map + Sequence */}
          <div
            style={{
              ...row,
              justifyContent: 'center',
              gap: 36,
              padding: '16px 24px',
              borderRadius: 22,
              background: '#F8FAFC',
              border: `2.5px solid ${CARD_BORDER}`,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 94px)',
                gridTemplateRows: 'repeat(3, 56px)',
                gap: 8,
              }}
            >
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => {
                  const isStart = r === 1 && c === 0;
                  const isAfterRight = r === 1 && c === 1;
                  const isWrongDown = r === 2 && c === 1;
                  const isStar = r === 0 && c === 2;

                  return (
                    <div
                      key={`${r}-${c}`}
                      style={{
                        borderRadius: 12,
                        background: isWrongDown ? CORAL_SOFT : isStar ? SUNNY_SOFT : isStart ? SKY_SOFT : CPJ.white,
                        border: `2px solid ${CPJ.charcoal}`,
                        ...centerCol,
                      }}
                    >
                      {isStart && <BikoDetectiveToken size={44} />}
                      {isAfterRight && <SimpleArrowSvg dir="right" size={24} />}
                      {isWrongDown && <SimpleArrowSvg dir="down" size={24} color={CPJ.coral} />}
                      {isStar && <StarSvg size={44} />}
                    </div>
                  );
                }),
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700 }}>
                Urutan Blok Sekarang:
              </span>
              <div style={{ ...row, gap: 16 }}>
                <DebugArrowBlock dir="right" size={74} stepNum={1} showRightTab />
                <DebugArrowBlock dir="down" size={74} stepNum={2} isBug={choice === 'b2'} />
              </div>
            </div>
          </div>

          {/* Middle 2 Interactive Choice Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, flex: 1 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('b1')}
              style={{
                borderRadius: 26,
                background: choice === 'b1' ? CORAL_SOFT : CPJ.white,
                border: `3.5px solid ${choice === 'b1' ? CPJ.coral : CPJ.sky}`,
                boxShadow: choice === 'b1' ? `0 0 0 5px ${CPJ.coral}` : CPJ.softShadow,
                padding: 20,
                ...centerCol,
                justifyContent: 'space-between',
                animation: choice === 'b1' ? 'cpj8-shake 0.35s ease' : undefined,
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 800, color: '#1D4ED8', letterSpacing: '0.05em' }}>
                PILIHAN A
              </span>
              <DebugArrowBlock dir="right" size={96} stepNum={1} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
                Blok 1 (Kanan)
              </span>
            </button>

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('b2')}
              style={{
                borderRadius: 26,
                background: choice === 'b2' ? TEAL_SOFT : CPJ.white,
                border: `3.5px solid ${choice === 'b2' ? CPJ.teal : CPJ.coral}`,
                boxShadow: choice === 'b2' ? `0 0 0 5px ${CPJ.teal}` : CPJ.softShadow,
                padding: 20,
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 800, color: '#B91C1C', letterSpacing: '0.05em' }}>
                PILIHAN B
              </span>
              <DebugArrowBlock dir="down" size={96} stepNum={2} isBug />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
                Blok 2 (Bawah)
              </span>
            </button>
          </div>

          {/* Bottom Feedback Banner */}
          <div
            style={{
              padding: '14px 24px',
              borderRadius: 18,
              background: choice === 'b2' ? TEAL_SOFT : choice === 'b1' ? CORAL_SOFT : SUNNY_SOFT,
              border: `2.5px solid ${choice === 'b2' ? CPJ.teal : choice === 'b1' ? CPJ.coral : CPJ.sunny}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
              textAlign: 'center',
            }}
          >
            {choice === 'b2'
              ? 'Betul! Blok 2 bikin turun — harusnya panah Atas!'
              : choice === 'b1'
                ? 'Blok 1 (Kanan) sudah benar! Coba cek blok satunya!'
                : 'Klik Pilihan A atau Pilihan B yang merupakan Bug!'}
          </div>
        </div>
      }
      descTitle={choice === 'b2' ? 'Tepat! Blok 2 Bug!' : choice === 'b1' ? 'Blok 1 Benar!' : 'Ayo Tebak!'}
      bullets={[
        <>
          Biko malah <InlineHighlight color={CPJ.coralLight}>turun</InlineHighlight>
        </>,
        <>
          Menjauhi <InlineHighlight>Bintang</InlineHighlight>
        </>,
        <>Klik Pilihan A atau B</>,
      ]}
      mascot={choice === 'b2' ? 'thumbs-up' : 'thinking'}
      mascotAlt="Biko menunggu tebakanmu"
    />
  );
};

// ============================================================================
// SLIDE 07 — Kasus Detektif #2: Salah Belok Nabrak Batu!
// ============================================================================
const Slide07Kasus2: Page = () => {
  const [fixed, setFixed] = useState(false);

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Salah Belok <Highlight color={CPJ.tealLight}>Nabrak Batu!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
          <div style={{ ...row, justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
              Peta Labirin 3x3
            </span>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setFixed((f) => !f)}
              style={actionBtnStyle(fixed ? CPJ.coral : CPJ.teal)}
            >
              <span>{fixed ? 'Lihat Bug' : 'Ganti Blok!'}</span>
            </button>
          </div>

          <div
            style={{
              flex: 1,
              ...row,
              gap: 28,
              justifyContent: 'center',
              alignItems: 'center',
              background: '#F8FAFC',
              borderRadius: 24,
              border: `2.5px solid ${CARD_BORDER}`,
              padding: 18,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 152px)',
                gridTemplateRows: 'repeat(3, 134px)',
                gap: 10,
              }}
            >
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => {
                  const isStart = r === 1 && c === 0;
                  const isRock = r === 1 && c === 1;
                  const isDetour = r === 0 && c === 0;
                  const isFlag = r === 0 && c === 1;
                  const isBush = r === 2 && c === 2;

                  return (
                    <div
                      key={`${r}-${c}`}
                      style={{
                        borderRadius: 18,
                        background: isRock
                          ? CORAL_SOFT
                          : fixed && (isDetour || isFlag)
                            ? TEAL_SOFT
                            : isFlag
                              ? SUNNY_SOFT
                              : CPJ.white,
                        border: fixed && isDetour ? `3.5px dashed ${CPJ.teal}` : `2.5px solid ${CPJ.charcoal}`,
                        ...centerCol,
                      }}
                    >
                      {isStart && !fixed && <BikoDetectiveToken size={74} confused />}
                      {isStart && fixed && (
                        <div style={{ ...row, gap: 6, fontSize: 17, fontWeight: 800, color: '#047857' }}>
                          <span>START</span>
                          <SimpleArrowSvg dir="up" size={20} color="#047857" />
                        </div>
                      )}
                      {isRock && (
                        <div style={centerCol}>
                          <RockSvg size={68} />
                          {!fixed && <span style={{ fontSize: 14, fontWeight: 800, color: '#B91C1C' }}>NABRAK!</span>}
                        </div>
                      )}
                      {isDetour && fixed && <SimpleArrowSvg dir="right" size={34} color="#047857" />}
                      {isFlag && !fixed && <FlagSvg size={70} />}
                      {isFlag && fixed && (
                        <div style={{ ...row, gap: 4 }}>
                          <BikoDetectiveToken size={60} />
                          <FlagSvg size={58} />
                        </div>
                      )}
                      {isBush && <BushSvg size={64} />}
                    </div>
                  );
                }),
              )}
            </div>

            {/* Code Comparison Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, width: 340 }}>
              <div style={{ background: CORAL_SOFT, borderRadius: 20, border: `2.5px solid ${CPJ.coral}`, padding: 18, ...centerCol, gap: 10 }}>
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: '#B91C1C' }}>
                  Kode Salah
                </span>
                <DebugArrowBlock dir="right" size={72} isBug />
              </div>

              <div style={{ background: TEAL_SOFT, borderRadius: 20, border: `2.5px solid ${CPJ.teal}`, padding: 18, ...centerCol, gap: 10 }}>
                <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: '#047857' }}>
                  Kode Benar
                </span>
                <div style={{ ...row, gap: 12 }}>
                  <DebugArrowBlock dir="up" size={72} isFixed showRightTab />
                  <DebugArrowBlock dir="right" size={72} isFixed />
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              padding: '12px 20px',
              borderRadius: 18,
              background: fixed ? TEAL_SOFT : CORAL_SOFT,
              border: `2.5px solid ${fixed ? CPJ.teal : CPJ.coral}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
              color: fixed ? '#047857' : '#B91C1C',
              textAlign: 'center',
            }}
          >
            {fixed ? 'Naik lalu kanan, aman ke finis!' : 'Langsung kanan nabrak batu!'}
          </div>
        </div>
      }
      descTitle={fixed ? 'Aman ke Finis!' : 'Kasus #2: Nabrak!'}
      bullets={[
        <>
          Langsung kanan <InlineHighlight color={CPJ.coralLight}>nabrak batu</InlineHighlight>
        </>,
        <>
          Belok <InlineHighlight color={CPJ.tealLight}>atas lalu kanan</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk jalur belok aman"
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Detektif Kode (Boleh vs Jangan)
// ============================================================================
const Slide08Tips: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia <Highlight color={CPJ.sunnyBright}>Detektif Hebat!</Highlight>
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
            background: TEAL_SOFT,
            borderRadius: 28,
            border: `3.5px solid ${CPJ.teal}`,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: '#047857' }}>
            BOLEH Dilakukan
          </span>
          <div style={{ background: CPJ.white, borderRadius: 22, border: `2.5px solid ${CPJ.teal}`, padding: '26px 32px', ...row, gap: 20 }}>
            <BikoDetectiveToken size={92} />
            <div style={{ ...row, gap: 12 }}>
              <DebugArrowBlock dir="up" size={76} isFixed showRightTab />
              <DebugArrowBlock dir="right" size={76} isFixed />
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
            <div style={{ background: CPJ.white, borderRadius: 16, padding: '12px 18px', fontSize: 23, fontWeight: 700 }}>
              <InlineHighlight color={CPJ.tealLight}>Tetap tenang</InlineHighlight> saat nyasar
            </div>
            <div style={{ background: CPJ.white, borderRadius: 16, padding: '12px 18px', fontSize: 23, fontWeight: 700 }}>
              <InlineHighlight>Cek ulang</InlineHighlight> panah satu-satu
            </div>
          </div>
        </div>

        <div
          style={{
            background: CORAL_SOFT,
            borderRadius: 28,
            border: `3.5px solid ${CPJ.coral}`,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: '#B91C1C' }}>
            JANGAN Dilakukan
          </span>
          <div style={{ background: CPJ.white, borderRadius: 22, border: `2.5px solid ${CPJ.coral}`, padding: '18px 36px', ...centerCol }}>
            <svg width={200} height={145} viewBox="0 0 210 155" fill="none">
              <path
                d="M44 114 C22 114, 14 90, 32 76 C28 50, 56 34, 80 48 C94 26, 134 28, 144 54 C172 52, 188 76, 174 98 C180 112, 162 116, 148 114 Z"
                fill="#CBD5E1"
                stroke={CPJ.charcoal}
                strokeWidth={4.5}
                strokeLinejoin="round"
              />
              <circle cx="84" cy="76" r="4.5" fill={CPJ.charcoal} />
              <circle cx="118" cy="76" r="4.5" fill={CPJ.charcoal} />
              <path d="M84 96 Q101 84 118 96" stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" />
              <circle cx="164" cy="40" r="22" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3.5} />
              <path d="M155 31 L173 49 M173 31 L155 49" stroke={CPJ.white} strokeWidth={4.5} strokeLinecap="round" />
            </svg>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
            <div style={{ background: CPJ.white, borderRadius: 16, padding: '12px 18px', fontSize: 23, fontWeight: 700 }}>
              Jangan <InlineHighlight color={CPJ.coralLight}>sedih atau marah</InlineHighlight>
            </div>
            <div style={{ background: CPJ.white, borderRadius: 16, padding: '12px 18px', fontSize: 23, fontWeight: 700 }}>
              Jangan <InlineHighlight color={CPJ.coralLight}>menyerah</InlineHighlight> sebelum coba
            </div>
          </div>
        </div>
      </div>
    }
    descTitle="Sikap Detektif:"
    bullets={[
      <>
        Tetap <InlineHighlight color={CPJ.tealLight}>tenang</InlineHighlight> saat nyasar
      </>,
      <>
        Cek ulang <InlineHighlight>satu-satu</InlineHighlight>
      </>,
      <>
        Jangan <InlineHighlight color={CPJ.coralLight}>menyerah</InlineHighlight>
      </>,
    ]}
    mascot="thumbs-up"
    mascotAlt="Biko memberi jempol"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Game Tangkap Semua Bug!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [slots, setSlots] = useState<(Dir | null)[]>(['right', 'down', 'up']);
  const [bikoPos, setBikoPos] = useState<[number, number]>([2, 0]);
  const [status, setStatus] = useState<'idle' | 'running' | 'win' | 'bug'>('idle');
  const [message, setMessage] = useState('Ada Bug merah! Buang & ganti slot ke-2.');
  const [dragDir, setDragDir] = useState<Dir | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const isBugInSlot = (idx: number, dir: Dir | null) => idx === 1 && dir === 'down';

  const replaceEmptyOrBug = (dir: Dir) => {
    if (status === 'running') return;
    const emptyIdx = slots.findIndex((s) => s === null);
    if (emptyIdx !== -1) {
      const next = [...slots];
      next[emptyIdx] = dir;
      setSlots(next);
      setStatus('idle');
      setBikoPos([2, 0]);
      setMessage('Blok terpasang! Klik "Jalan!" ya.');
      return;
    }
    if (slots[1] === 'down') {
      const next = [...slots];
      next[1] = dir;
      setSlots(next);
      setStatus('idle');
      setBikoPos([2, 0]);
      setMessage('Blok ke-2 diganti! Klik "Jalan!"');
    }
  };

  const removeSlot = (idx: number) => {
    if (status === 'running') return;
    const next = [...slots];
    next[idx] = null;
    setSlots(next);
    setStatus('idle');
    setBikoPos([2, 0]);
    setMessage(`Blok ${idx + 1} dibuang! Pilih panah benar.`);
  };

  const resetBug = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setSlots(['right', 'down', 'up']);
    setBikoPos([2, 0]);
    setStatus('idle');
    setMessage('Ada Bug merah! Buang & ganti slot ke-2.');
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

  const runDebugCode = () => {
    if (status === 'running') return;
    const seq = slots.filter((s): s is Dir => s !== null);
    if (seq.length === 0) {
      setMessage('Pasang blok panah dulu ya!');
      return;
    }
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setStatus('running');
    setBikoPos([2, 0]);
    setMessage('Detektif Biko berjalan...');

    const obstacles = new Set(['1,0', '2,2']);
    let r = 2;
    let c = 0;

    const stepNext = (i: number) => {
      if (i >= seq.length) {
        if (r === 0 && c === 1) {
          setStatus('win');
          setMessage('Berhasil! Bug hilang & sampai Finis!');
        } else {
          setStatus('bug');
          setMessage('Masih ada Bug! Cek lagi panahnya.');
        }
        return;
      }

      const d = seq[i];
      if (d === 'up') r -= 1;
      if (d === 'down') r += 1;
      if (d === 'left') c -= 1;
      if (d === 'right') c += 1;

      if (r < 0 || r > 2 || c < 0 || c > 2) {
        setStatus('bug');
        setMessage(`Bug di Blok ${i + 1}! Biko keluar peta!`);
        return;
      }

      if (obstacles.has(`${r},${c}`)) {
        setStatus('bug');
        setMessage(`Bug di Blok ${i + 1}! Biko nabrak!`);
        return;
      }

      setBikoPos([r, c]);

      if (r === 0 && c === 1) {
        setStatus('win');
        setMessage('Yeay! Debugging Sukses! Tiba di Finis!');
        return;
      }

      timerRef.current = window.setTimeout(() => stepNext(i + 1), 460);
    };

    timerRef.current = window.setTimeout(() => stepNext(0), 300);
  };

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Misi <Highlight color={CPJ.skyLight}>Tangkap Semua Bug!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'grid',
            gridTemplateColumns: '440px 1fr',
            gap: 26,
            alignItems: 'stretch',
          }}
        >
          {/* Left 3x3 Grid */}
          <div
            style={{
              background: '#F0FDF4',
              borderRadius: 24,
              border: `2.5px solid ${CPJ.teal}`,
              padding: 16,
              ...centerCol,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 126px)',
                gridTemplateRows: 'repeat(3, 146px)',
                gap: 10,
              }}
            >
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => {
                  const hasBiko = bikoPos[0] === r && bikoPos[1] === c;
                  const isBush = r === 1 && c === 0;
                  const isRock = r === 2 && c === 2;
                  const isGoal = r === 0 && c === 1;

                  return (
                    <div
                      key={`${r}-${c}`}
                      style={{
                        borderRadius: 18,
                        background: isBush || isRock ? CORAL_SOFT : isGoal ? SUNNY_SOFT : CPJ.white,
                        border: hasBiko ? `3.5px solid ${CPJ.sky}` : `2.5px solid ${CPJ.charcoal}`,
                        ...centerCol,
                      }}
                    >
                      {isBush && <BushSvg size={72} />}
                      {isRock && <RockSvg size={72} />}
                      {isGoal && !hasBiko && <FlagSvg size={76} />}
                      {hasBiko && (
                        <BikoDetectiveToken
                          size={88}
                          confused={status === 'bug'}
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
          </div>

          {/* Right Controls */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
            <div>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, display: 'block', marginBottom: 10 }}>
                1. Klik Blok Merah untuk Buang Bug:
              </span>
              <div
                style={{
                  ...row,
                  justifyContent: 'center',
                  gap: 18,
                  padding: '18px 20px',
                  borderRadius: 22,
                  background: '#F8FAFC',
                  border: `2.5px solid ${CARD_BORDER}`,
                }}
              >
                {slots.map((dir, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="cpj-card-btn"
                    onClick={() => removeSlot(idx)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDropSlot(idx)}
                    style={{
                      width: 104,
                      height: 104,
                      borderRadius: 22,
                      background: dir ? CPJ.white : '#E2E8F0',
                      border: dir ? `2.5px solid ${CPJ.charcoal}` : '3px dashed #64748B',
                      ...centerCol,
                      padding: 0,
                    }}
                    title="Klik untuk membuang blok ini"
                  >
                    {dir ? (
                      <DebugArrowBlock
                        dir={dir}
                        size={80}
                        stepNum={idx + 1}
                        isBug={isBugInSlot(idx, dir)}
                        isFixed={idx === 1 && dir === 'up'}
                      />
                    ) : (
                      <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 19, color: '#64748B' }}>
                        Kosong
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, display: 'block', marginBottom: 10 }}>
                2. Klik atau Tarik Pengganti Benar:
              </span>
              <div style={{ ...row, justifyContent: 'center', gap: 16 }}>
                {(['up', 'down', 'left', 'right'] as Dir[]).map((d) => (
                  <div key={d} draggable onDragStart={() => setDragDir(d)} style={{ display: 'inline-flex' }}>
                    <DebugArrowBlock dir={d} size={80} onClick={() => replaceEmptyOrBug(d)} />
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div
                style={{
                  padding: '13px 18px',
                  borderRadius: 16,
                  background: status === 'win' ? TEAL_SOFT : status === 'bug' ? CORAL_SOFT : SUNNY_SOFT,
                  border: `2.5px solid ${status === 'win' ? CPJ.teal : status === 'bug' ? CPJ.coral : CPJ.sunny}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                  textAlign: 'center',
                }}
              >
                {message}
              </div>

              <div style={{ ...row, gap: 14 }}>
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={runDebugCode}
                  style={{ ...actionBtnStyle(CPJ.teal), flex: 1, fontSize: 24, padding: '13px 20px' }}
                >
                  <span>Jalan!</span>
                </button>
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={resetBug}
                  style={{ ...actionBtnStyle(CPJ.white, CPJ.charcoal), fontSize: 22, padding: '13px 22px' }}
                >
                  <span>Reset Bug</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      }
      descTitle="Petunjuk Detektif:"
      bullets={[
        <>
          Blok ke-2 <InlineHighlight color={CPJ.coralLight}>salah arah</InlineHighlight>
        </>,
        <>
          Ganti panah <InlineHighlight color={CPJ.tealLight}>Atas</InlineHighlight>
        </>,
        <>Klik Jalan sampai finis!</>,
      ]}
      mascot={status === 'win' ? 'jump' : 'detective'}
      mascotAlt="Biko detektif siap membantu"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 8
// ============================================================================
const Slide10Lencana: Page = () => (
  <StandardSlide
    theme="celebrate"
    title={
      <>
        Hebat! Kamu <Highlight color={CPJ.sunnyBright}>Detektif Kode!</Highlight>
      </>
    }
    visual={
      <div style={{ ...centerCol, gap: 28, width: '100%', height: '100%' }}>
        <svg width={270} height={270} viewBox="0 0 240 240" fill="none">
          <path d="M74 16 L104 94 H136 L166 16 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={5} strokeLinejoin="round" />
          <path d="M94 16 L120 88 L146 16" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
          <circle cx="120" cy="140" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={6} />
          <circle cx="120" cy="140" r="64" fill="#FEF3C7" stroke={CPJ.charcoal} strokeWidth={4} />
          <path
            d="M90 166 L146 110 C150 102, 158 100, 162 106 L154 114 L158 118 L166 110 C170 118, 164 128, 154 128 L100 176 Z"
            fill={CPJ.teal}
            stroke={CPJ.charcoal}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          <line x1="128" y1="146" x2="152" y2="170" stroke={CPJ.charcoal} strokeWidth={9} strokeLinecap="round" />
          <circle cx="112" cy="130" r="24" fill="#E0F2FE" stroke={CPJ.charcoal} strokeWidth={4.5} />
          <path
            d="M112 114 L115 123 L125 124 L117 130 L119 140 L112 135 L105 140 L107 130 L99 124 L109 123 Z"
            fill={CPJ.sunny}
            stroke={CPJ.charcoal}
            strokeWidth={2}
          />
        </svg>

        <div
          style={{
            padding: '14px 30px',
            borderRadius: 20,
            background: SUNNY_SOFT,
            border: `3px solid ${CPJ.sunny}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 32,
            fontWeight: 700,
          }}
        >
          Lencana Detektif Bug
        </div>

        <div
          style={{
            background: TEAL_SOFT,
            borderRadius: 22,
            border: `2.5px solid ${CPJ.teal}`,
            padding: '18px 34px',
            ...row,
            gap: 20,
          }}
        >
          <DebugArrowBlock dir="up" size={68} isFixed showRightTab />
          <DebugArrowBlock dir="right" size={68} isFixed />
          <FlagSvg size={70} />
        </div>
      </div>
    }
    descTitle="Kamu Sudah Bisa:"
    bullets={[
      <>
        Temukan <InlineHighlight color={CPJ.coralLight}>Bug</InlineHighlight> di kode
      </>,
      <>
        Buang panah <InlineHighlight>salah arah</InlineHighlight>
      </>,
      <>
        Perbaiki dengan <InlineHighlight color={CPJ.tealLight}>Debugging</InlineHighlight>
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
  `Halo Detektif Kode cilik! Di Pertemuan 8 hari ini, Biko memakai topi detektif dan membawa kaca pembesar!
Kita akan belajar mencari blok yang salah (Bug) dan memperbaikinya (Debugging) supaya karakter tidak nyasar lagi!`,

  `Ada dua misi kita hari ini:
1. Menemukan Bug atau blok perintah yang salah.
2. Memperbaiki kodenya — proses ini disebut Debugging!`,

  `Apa itu Bug?
Bug adalah kesalahan di urutan blok perintah. Gara-gara ada satu blok panah yang salah, karakter bisa nyasar keluar jalur atau menabrak rintangan!`,

  `Bagaimana Jurus Detektif Debugging?
1. Cari blok yang bikin nyasar. 2. Buang blok yang salah. 3. Ganti dengan blok yang benar!`,

  `Kasus Detektif #1: Langkahnya Kebanyakan!
Kelinci cuma butuh 2 langkah ke wortel, tapi kodenya tertulis 3 panah kanan. Ayo buang 1 panah berlebih!`,

  `Permainan Cepat! Ayo tebak mana blok yang salah:
Blok 1 (Kanan) atau Blok 2 (Bawah)? Biko malah turun menjauhi Bintang!`,

  `Kasus Detektif #2: Salah Belok Nabrak Batu!
Kode langsung ke kanan bikin Biko menabrak batu. Ganti dengan Atas lalu Kanan supaya belok aman sampai Finis!`,

  `Tips Detektif Hebat:
BOLEH tetap tenang kalau karakter nyasar dan cek ulang blok satu per satu.
JANGAN sedih, marah, atau menyerah saat ada Bug ya!`,

  `Waktunya praktik Game Tangkap Semua Bug!
Klik "Jalan!" untuk melihat blok ke-2 (Bawah) yang bikin Biko keluar jalur, buang blok merahnya, lalu ganti dengan Atas sampai Biko tiba di Bendera Finis!`,

  `Selamat untuk semua Detektif Kode cilik!
Kalian resmi meraih Lencana Detektif Bug & Debugging!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 8 — Aduh Karakternya Nyasar!',
  createdAt: '2026-11-13T17:30:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03ApaItuBug,
  Slide04JurusDebugging,
  Slide05Kasus1,
  Slide06AyoTebak,
  Slide07Kasus2,
  Slide08Tips,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
