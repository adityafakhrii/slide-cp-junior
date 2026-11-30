import { useEffect, useState, type CSSProperties } from 'react';
import type { Page, SlideMeta } from '@open-slide/core';
import { useIsActivePage } from '@open-slide/core';
import {
  CleanCanvas,
  CoverSlide,
  StandardSlide,
  SlideHeading,
  Highlight,
  InlineHighlight,
  WhiteBox,
  BulletList,
  BikoCorner,
  CLEAN_DESIGN,
  CLEAN_TRANSITION,
  CPJ,
  abs,
} from '../../components/CleanSlideKit';

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const SLIDE_ID = 'pertemuan-18-ngobrol-seru-di-taman';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const ANIM_CSS = `
@keyframes cpj18-shake {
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
  if (style.textContent !== ANIM_CSS) style.textContent = ANIM_CSS;
}

const row: CSSProperties = { display: 'flex', alignItems: 'center' };
const centerCol: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
};

// ============================================================================
// Crisp Inline ScratchJr Illustrations & UI Icons
// ============================================================================
const IconCheck = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="13" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M10 16.5 L14.2 20.5 L22.5 12" stroke={CPJ.white} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconCross = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="13" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M11 11 L21 21 M21 11 L11 21" stroke={CPJ.white} strokeWidth={3.2} strokeLinecap="round" />
  </svg>
);

const IconFlag = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path d="M7 4 V24" stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinecap="round" />
    <path d="M8 5 H22 L19 10 L22 15 H8 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinejoin="round" />
  </svg>
);

const IconClock = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <circle cx="20" cy="20" r="16" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M20 11 V20 L27 24" stroke={CPJ.orange} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TicCatSvg = ({
  size = 135,
  waving = false,
  sayText,
  bubbleBg = CPJ.white,
}: {
  size?: number;
  waving?: boolean;
  sayText?: string;
  bubbleBg?: string;
}) => (
  <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
    {sayText && (
      <div
        style={{
          marginBottom: 6,
          padding: '6px 18px',
          borderRadius: 18,
          background: bubbleBg,
          border: `3px solid ${CPJ.charcoal}`,
          fontFamily: 'var(--osd-font-display)',
          fontSize: 21,
          fontWeight: 700,
          color: CPJ.charcoal,
          whiteSpace: 'nowrap',
        }}
      >
        {sayText}
      </div>
    )}
    <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
      <ellipse cx="70" cy="126" rx="34" ry="7" fill="rgba(30,30,44,0.14)" />
      <path d="M96 98 C118 96, 126 76, 114 66 C106 60, 100 68, 104 75 C106 80, 100 88, 92 88" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinecap="round" />
      <ellipse cx="56" cy="118" rx="11" ry="7" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.6} />
      <ellipse cx="84" cy="118" rx="11" ry="7" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.6} />
      <ellipse cx="70" cy="95" rx="27" ry="24" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} />
      <ellipse cx="70" cy="97" rx="16" ry="15" fill="#FEF9C3" />
      <path d={waving ? 'M44 82 C26 74, 22 58, 30 52 C37 47, 45 58, 46 72' : 'M45 86 C32 90, 32 104, 42 104 C48 104, 50 96, 48 88'} fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinecap="round" />
      <path d="M94 86 C107 90, 107 104, 97 104 C91 104, 89 96, 91 88" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinecap="round" />
      <path d="M38 50 L36 18 L60 36 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
      <path d="M102 50 L104 18 L80 36 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
      <ellipse cx="70" cy="57" rx="34" ry="29" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} />
      <ellipse cx="70" cy="66" rx="22" ry="15" fill={CPJ.white} />
      <circle cx="57" cy="53" r="5" fill={CPJ.charcoal} />
      <circle cx="83" cy="53" r="5" fill={CPJ.charcoal} />
      <circle cx="58.5" cy="51.2" r="1.8" fill={CPJ.white} />
      <circle cx="84.5" cy="51.2" r="1.8" fill={CPJ.white} />
      <polygon points="66,60 74,60 70,65" fill={CPJ.coral} />
      <path d="M62 67 Q70 74 78 67" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" fill="none" />
    </svg>
  </div>
);

const WhiteRabbitSvg = ({
  size = 135,
  sayText,
  bubbleBg = '#FEF9C3',
}: {
  size?: number;
  sayText?: string;
  bubbleBg?: string;
}) => (
  <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
    {sayText && (
      <div
        style={{
          marginBottom: 6,
          padding: '6px 18px',
          borderRadius: 18,
          background: bubbleBg,
          border: `3px solid ${CPJ.charcoal}`,
          fontFamily: 'var(--osd-font-display)',
          fontSize: 21,
          fontWeight: 700,
          color: CPJ.charcoal,
          whiteSpace: 'nowrap',
        }}
      >
        {sayText}
      </div>
    )}
    <svg width={size} height={size} viewBox="0 0 150 160" fill="none">
      <ellipse cx="75" cy="148" rx="40" ry="7" fill="rgba(30,30,44,0.16)" />
      <ellipse cx="54" cy="34" rx="13" ry="30" transform="rotate(-10 54 34)" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4} />
      <ellipse cx="96" cy="34" rx="13" ry="30" transform="rotate(10 96 34)" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4} />
      <ellipse cx="54" cy="35" rx="6.5" ry="20" transform="rotate(-10 54 35)" fill="#FBCFE8" />
      <ellipse cx="96" cy="35" rx="6.5" ry="20" transform="rotate(10 96 35)" fill="#FBCFE8" />
      <circle cx="110" cy="126" r="12" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.6} />
      <ellipse cx="75" cy="115" rx="30" ry="28" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4} />
      <ellipse cx="75" cy="117" rx="17" ry="18" fill="#FCE7F3" />
      <ellipse cx="56" cy="141" rx="13" ry="7" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.6} />
      <ellipse cx="94" cy="141" rx="13" ry="7" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.6} />
      <ellipse cx="46" cy="108" rx="9" ry="12" transform="rotate(24 46 108)" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.6} />
      <ellipse cx="104" cy="108" rx="9" ry="12" transform="rotate(-24 104 108)" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.6} />
      <ellipse cx="75" cy="74" rx="34" ry="28" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={4} />
      <circle cx="51" cy="79" r="6" fill="#FBCFE8" />
      <circle cx="99" cy="79" r="6" fill="#FBCFE8" />
      <circle cx="62" cy="69" r="4.5" fill={CPJ.charcoal} />
      <circle cx="88" cy="69" r="4.5" fill={CPJ.charcoal} />
      <circle cx="63.5" cy="67.5" r="1.6" fill={CPJ.white} />
      <circle cx="89.5" cy="67.5" r="1.6" fill={CPJ.white} />
      <polygon points="71,76 79,76 75,81" fill={CPJ.coral} />
      <path d="M68 83 Q75 89 82 83" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
      <path d="M44 73 H32 M44 79 H33 M106 73 H118 M106 79 H117" stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinecap="round" />
    </svg>
  </div>
);

const ParkPlaygroundSvg = ({
  width = 480,
  height = 240,
}: {
  width?: number | string;
  height?: number | string;
}) => (
  <svg width={width} height={height} viewBox="0 0 480 240" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="480" height="240" fill="#DBEAFE" />
    <circle cx="422" cy="40" r="22" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M58 54 C58 44, 74 40, 82 48 C90 38, 112 42, 112 54 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M235 42 C235 34, 249 30, 255 37 C262 29, 281 32, 281 42 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M0 152 Q145 112 285 150 Q390 176 480 135 V240 H0 Z" fill="#86EFAC" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M0 180 Q180 156 340 185 Q420 198 480 174 V240 H0 Z" fill="#4ADE80" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <rect x="44" y="96" width="20" height="72" rx="4" fill="#92400E" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <circle cx="54" cy="76" r="36" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="395" cy="198" r="7" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2} />
    <circle cx="395" cy="198" r="3" fill={CPJ.sunny} />
    <circle cx="130" cy="204" r="7" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2} />
  </svg>
);

type DialogBlockKind = 'start-flag' | 'say' | 'wait';

const ScratchJrBlock = ({
  kind,
  sayText = 'Hai!',
  waitValue = 20,
  scale = 1,
  activeGlow = false,
}: {
  kind: DialogBlockKind;
  sayText?: string;
  waitValue?: number;
  scale?: number;
  activeGlow?: boolean;
}) => {
  const isTrigger = kind === 'start-flag';
  const fill = kind === 'start-flag' ? CPJ.sunny : kind === 'say' ? CPJ.lavender : CPJ.orange;
  const w = Math.round(134 * scale);
  const h = Math.round(118 * scale);

  const pathData = isTrigger
    ? 'M30 16 H110 C118 16 124 22 124 30 V48 C134 48 134 74 124 74 V92 C124 100 118 106 110 106 H24 C14 106 8 98 8 88 V38 C8 25 18 16 30 16 Z'
    : 'M14 16 H110 C118 16 124 22 124 30 V48 C134 48 134 74 124 74 V92 C124 100 118 106 110 106 H14 V74 C24 74 24 48 14 48 V16 Z';

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        filter: activeGlow ? 'drop-shadow(0 0 12px rgba(251, 191, 36, 0.95))' : undefined,
        transform: activeGlow ? 'scale(1.07)' : 'scale(1)',
        transition: 'transform 180ms ease, filter 180ms ease',
      }}
    >
      <svg width={w} height={h} viewBox="0 0 140 120">
        <path d={pathData} fill={fill} stroke={CPJ.charcoal} strokeWidth={5} strokeLinejoin="round" />

        {kind === 'start-flag' && (
          <>
            <line x1="48" y1="30" x2="48" y2="90" stroke={CPJ.charcoal} strokeWidth={5.5} strokeLinecap="round" />
            <path d="M50 33 C68 27, 84 40, 98 35 V62 C84 68, 68 54, 50 61 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
          </>
        )}

        {kind === 'say' && (
          <>
            <path
              d="M34 32 H104 C109 32 113 36 113 41 V71 C113 76 109 80 104 80 H64 L48 93 V80 H34 C29 80 25 76 25 71 V41 C25 36 29 32 34 32 Z"
              fill={CPJ.white}
              stroke={CPJ.charcoal}
              strokeWidth={3.2}
              strokeLinejoin="round"
            />
            <text x="69" y="62" textAnchor="middle" fill={CPJ.charcoal} fontSize={sayText.length > 6 ? '13' : '18'} fontWeight="800" fontFamily="Fredoka, sans-serif">
              {sayText}
            </text>
          </>
        )}

        {kind === 'wait' && (
          <>
            <circle cx="69" cy="57" r="24" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.4} />
            <path d="M69 40 V57 L81 63" fill="none" stroke={CPJ.charcoal} strokeWidth={4.2} strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="69" cy="57" r="3" fill={CPJ.coral} />
          </>
        )}
      </svg>

      {kind === 'say' && (
        <div
          style={{
            marginTop: Math.round(-16 * scale),
            minWidth: Math.round(74 * scale),
            height: Math.round(34 * scale),
            borderRadius: Math.round(12 * scale),
            background: CPJ.white,
            border: `3px solid ${CPJ.charcoal}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: Math.round(18 * scale),
            fontWeight: 700,
            color: CPJ.charcoal,
            ...centerCol,
            padding: '0 10px',
            zIndex: 2,
          }}
        >
          {sayText}
        </div>
      )}

      {kind === 'wait' && (
        <div
          style={{
            marginTop: Math.round(-16 * scale),
            minWidth: Math.round(52 * scale),
            height: Math.round(34 * scale),
            borderRadius: Math.round(12 * scale),
            background: CPJ.white,
            border: `3px solid ${CPJ.charcoal}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: Math.round(21 * scale),
            fontWeight: 700,
            color: CPJ.charcoal,
            ...centerCol,
            padding: '0 10px',
            zIndex: 2,
          }}
        >
          {waitValue}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// SLIDE 01 — Sampul Pertemuan
// ============================================================================
const Slide01Cover: Page = () => (
  <CoverSlide
    title={
      <>
        Ngobrol
        <br />
        <Highlight color={CPJ.sunnyBright}>Seru di Taman!</Highlight>
      </>
    }
    subtitle="Cerita Dialog Dua Sahabat dengan Balon Kata & Jeda"
    previews={[
      {
        label: 'Balon Kata',
        borderColor: CPJ.lavender,
        visual: <ScratchJrBlock kind="say" sayText="Halo!" scale={0.62} />,
      },
      {
        label: 'Jeda',
        borderColor: CPJ.orange,
        visual: <ScratchJrBlock kind="wait" waitValue={20} scale={0.62} />,
      },
      {
        label: 'Sahabat',
        borderColor: CPJ.teal,
        visual: <WhiteRabbitSvg size={82} />,
      },
    ]}
    heroVisual={
      <div style={{ width: '100%', height: '100%', ...centerCol, gap: 20 }}>
        <div
          style={{
            width: 500,
            height: 360,
            borderRadius: 28,
            border: `3.5px solid ${CPJ.charcoal}`,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <ParkPlaygroundSvg width="100%" height="100%" />
          <div style={{ position: 'absolute', left: 65, bottom: 20 }}>
            <TicCatSvg size={155} waving sayText="Halo!" />
          </div>
          <div style={{ position: 'absolute', right: 65, bottom: 20 }}>
            <WhiteRabbitSvg size={155} sayText="Hai Tic!" />
          </div>
        </div>
        <div style={{ ...row, gap: 0 }}>
          <ScratchJrBlock kind="start-flag" scale={0.78} />
          <div style={{ marginLeft: -10 }}>
            <ScratchJrBlock kind="wait" waitValue={20} scale={0.78} />
          </div>
          <div style={{ marginLeft: -10 }}>
            <ScratchJrBlock kind="say" sayText="Hai Tic!" scale={0.78} />
          </div>
        </div>
      </div>
    }
    mascot="wave"
  />
);

// ============================================================================
// SLIDE 02 — Misi Hari Ini
// ============================================================================
const Slide02Misi: Page = () => {
  const [selected, setSelected] = useState<number>(0);

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Apa <Highlight color={CPJ.lavenderLight}>Misi Kita</Highlight> Hari Ini?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setSelected(0)}
            style={{
              borderRadius: 28,
              background: '#F3EEFF',
              border: `3.5px solid ${selected === 0 ? CPJ.lavender : CPJ.charcoal}`,
              boxShadow: selected === 0 ? `0 0 0 6px ${CPJ.sunny}` : CPJ.softShadow,
              padding: '32px 24px',
              ...centerCol,
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '6px 22px', borderRadius: 99, background: CPJ.lavender, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              MISI 1
            </span>
            <ScratchJrBlock kind="say" sayText="Halo!" scale={1.25} />
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
              Pasang Balon Kata (Say)
            </div>
          </button>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setSelected(1)}
            style={{
              borderRadius: 28,
              background: '#FFF7ED',
              border: `3.5px solid ${selected === 1 ? CPJ.orange : CPJ.charcoal}`,
              boxShadow: selected === 1 ? `0 0 0 6px ${CPJ.sunny}` : CPJ.softShadow,
              padding: '32px 24px',
              ...centerCol,
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '6px 22px', borderRadius: 99, background: CPJ.orange, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              MISI 2
            </span>
            <ScratchJrBlock kind="wait" waitValue={20} scale={1.25} />
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
              Ngobrol Bergantian!
            </div>
          </button>
        </div>
      }
      descTitle="Misi Hari Ini:"
      bullets={[
        <>
          Pasang <InlineHighlight color={CPJ.lavenderLight}>Balon Kata</InlineHighlight>
        </>,
        <>
          Atur <InlineHighlight color={CPJ.orangeLight}>Jeda</InlineHighlight> bergantian
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk misi hari ini"
    />
  );
};

// ============================================================================
// SLIDE 03 — Blok Ungu Baru: Balon Kata (Say)
// ============================================================================
const Slide03BalonKata: Page = () => {
  const greetings = ['Hai!', 'Halo!', 'Main yuk!'];
  const [idx, setIdx] = useState(0);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Ini Namanya <Highlight color={CPJ.lavenderLight}>Balon Kata!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          <div style={{ ...row, justifyContent: 'center', gap: 28 }}>
            <ScratchJrBlock kind="say" sayText={greetings[idx]} scale={1.35} />
            <div style={{ padding: '16px 26px', borderRadius: 22, background: '#F3EEFF', border: `3px solid ${CPJ.lavender}` }}>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>Balon Kata (Say)</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>Ketuk untuk ketik sapaan!</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIdx((i) => (i + 1) % greetings.length)}
            className="cpj-card-btn"
            style={{
              flex: 1,
              borderRadius: 24,
              border: `3.5px solid ${CPJ.charcoal}`,
              position: 'relative',
              overflow: 'hidden',
              padding: 0,
            }}
          >
            <ParkPlaygroundSvg width="100%" height="100%" />
            <div style={{ position: 'absolute', left: '50%', bottom: 18, transform: 'translateX(-50%)' }}>
              <TicCatSvg size={185} waving sayText={greetings[idx]} />
            </div>
          </button>

          <button
            type="button"
            onClick={() => setIdx((i) => (i + 1) % greetings.length)}
            className="cpj-card-btn"
            style={{
              padding: '14px 28px',
              borderRadius: 18,
              background: CPJ.lavender,
              color: CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: `0 4px 0 ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            Klik untuk Ganti Kata Sapaan!
          </button>
        </div>
      }
      descTitle="Balon Kata (Say)"
      bullets={[
        <>
          Munculkan <InlineHighlight color={CPJ.lavenderLight}>tulisan</InlineHighlight> di kepala
        </>,
        <>Tulis kata yang pendek</>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk blok balon kata"
    />
  );
};

// ============================================================================
// SLIDE 04 — Blok Oranye Baru: Jeda (Wait)
// ============================================================================
const Slide04BlokJeda: Page = () => {
  const [waitVal, setWaitVal] = useState(20);

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Ini Namanya <Highlight color={CPJ.orangeLight}>Blok Jeda!</Highlight> (Wait)
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
          <div style={{ ...row, justifyContent: 'center', gap: 32 }}>
            <ScratchJrBlock kind="wait" waitValue={waitVal} scale={1.55} />
            <div style={{ padding: '18px 28px', borderRadius: 22, background: '#FFF7ED', border: `3px solid ${CPJ.orange}` }}>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>Jeda (Wait)</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>Ikon Jam = Tunggu sebentar!</div>
            </div>
          </div>

          <div
            style={{
              flex: 1,
              borderRadius: 26,
              background: 'linear-gradient(135deg, #FFF7ED 0%, #FEF9C3 100%)',
              border: `3.5px solid ${CPJ.charcoal}`,
              ...centerCol,
              gap: 20,
              padding: 24,
            }}
          >
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, textAlign: 'center' }}>
              Angka {waitVal} = Menunggu {waitVal / 10} detik!
            </div>
            <div style={{ ...row, gap: 16 }}>
              {[10, 20, 30].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setWaitVal(v)}
                  className="cpj-card-btn"
                  style={{
                    padding: '12px 26px',
                    borderRadius: 16,
                    background: waitVal === v ? CPJ.orange : CPJ.white,
                    color: waitVal === v ? CPJ.white : CPJ.charcoal,
                    border: `3px solid ${CPJ.charcoal}`,
                    boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 24,
                    fontWeight: 700,
                  }}
                >
                  Jeda {v}
                </button>
              ))}
            </div>
          </div>
        </div>
      }
      descTitle="Blok Jeda (Wait)"
      bullets={[
        <>
          Bikin karakter <InlineHighlight color={CPJ.orangeLight}>menunggu</InlineHighlight>
        </>,
        <>
          Angka <InlineHighlight>20</InlineHighlight> = tunggu 2 detik
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk blok jeda"
    />
  );
};

// ============================================================================
// SLIDE 05 — Rahasia Ngobrol: Jangan Tabrakan!
// ============================================================================
const Slide05RahasiaDialog: Page = () => (
  <StandardSlide
    theme="lavenderPeach"
    title={
      <>
        Ngobrol Harus <Highlight color={CPJ.sunnyBright}>Bergantian!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div
          style={{
            flex: 1,
            borderRadius: 24,
            background: '#FEF2F2',
            border: `3.5px solid ${CPJ.coral}`,
            padding: '18px 26px',
            ...row,
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ ...row, gap: 10 }}>
              <IconCross size={32} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#991B1B' }}>
                Bicara Barengan
              </span>
            </div>
            <div style={{ fontSize: 23, fontWeight: 700 }}>Balon kata saling menumpuk!</div>
          </div>

          <div style={{ width: 420, height: '100%', borderRadius: 20, background: CPJ.white, border: `3px solid ${CPJ.coral}`, position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
            <div style={{ position: 'absolute', left: 36, bottom: 4 }}>
              <TicCatSvg size={115} />
            </div>
            <div style={{ position: 'absolute', right: 36, bottom: 4 }}>
              <WhiteRabbitSvg size={115} />
            </div>
            <div style={{ position: 'absolute', left: 55, top: 14, padding: '6px 14px', borderRadius: 14, background: CPJ.sunny, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 19, fontWeight: 700, transform: 'rotate(-6deg)' }}>
              Halo aku mau...
            </div>
            <div style={{ position: 'absolute', right: 45, top: 28, padding: '6px 14px', borderRadius: 14, background: CPJ.lavender, color: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 19, fontWeight: 700, transform: 'rotate(6deg)' }}>
              Hai Tic ayo...
            </div>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            borderRadius: 24,
            background: '#ECFDF5',
            border: `3.5px solid ${CPJ.teal}`,
            padding: '18px 26px',
            ...row,
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ ...row, gap: 10 }}>
              <IconCheck size={32} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#065F46' }}>
                Bicara Bergantian
              </span>
            </div>
            <div style={{ fontSize: 23, fontWeight: 700 }}>Pakai Jeda supaya rapi!</div>
          </div>

          <div style={{ width: 420, height: '100%', borderRadius: 20, background: CPJ.white, border: `3px solid ${CPJ.teal}`, ...row, justifyContent: 'space-around', padding: '0 14px', flexShrink: 0 }}>
            <TicCatSvg size={115} waving sayText="1. Halo!" bubbleBg="#FEF9C3" />
            <IconClock size={38} />
            <WhiteRabbitSvg size={115} sayText="2. Hai!" bubbleBg="#ECFDF5" />
          </div>
        </div>
      </div>
    }
    descTitle="Rahasia Dialog:"
    bullets={[
      <>
        Tic <InlineHighlight color={CPJ.lavenderLight}>bicara</InlineHighlight> duluan
      </>,
      <>
        Kelinci <InlineHighlight color={CPJ.orangeLight}>tunggu</InlineHighlight> lalu balas
      </>,
    ]}
    mascot="point-left"
    mascotAlt="Biko menunjuk perbedaan ngobrol bergantian"
  />
);

// ============================================================================
// SLIDE 06 — Permainan Cepat: Blok Apa untuk Menunggu?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Blok Mana untuk <Highlight color={CPJ.pinkLight}>Menunggu Giliran?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
            <button
              key={shakeKey}
              type="button"
              onClick={() => {
                setPicked('A');
                setShakeKey((k) => k + 1);
              }}
              className="cpj-card-btn"
              style={{
                borderRadius: 28,
                background: picked === 'A' ? '#FEF2F2' : CPJ.white,
                border: `4px solid ${picked === 'A' ? CPJ.coral : CPJ.charcoal}`,
                boxShadow: `0 6px 0 ${CPJ.charcoal}`,
                padding: 28,
                ...centerCol,
                justifyContent: 'space-between',
                animation: picked === 'A' ? 'cpj18-shake 0.35s ease' : undefined,
              }}
            >
              <span style={{ padding: '6px 22px', borderRadius: 99, background: '#F3EEFF', border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                PILIHAN A
              </span>
              <ScratchJrBlock kind="say" sayText="Hai!" scale={1.35} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>Balon Kata (Say)</span>
            </button>

            <button
              type="button"
              onClick={() => setPicked('B')}
              className="cpj-card-btn"
              style={{
                borderRadius: 28,
                background: picked === 'B' ? '#ECFDF5' : CPJ.white,
                border: `4px solid ${picked === 'B' ? CPJ.teal : CPJ.charcoal}`,
                boxShadow: picked === 'B' ? `0 0 0 6px ${CPJ.teal}` : `0 6px 0 ${CPJ.charcoal}`,
                padding: 28,
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ padding: '6px 22px', borderRadius: 99, background: '#FFF7ED', border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                PILIHAN B
              </span>
              <ScratchJrBlock kind="wait" waitValue={20} scale={1.35} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>Blok Jeda (Wait)</span>
            </button>
          </div>

          <div
            style={{
              padding: '16px 24px',
              borderRadius: 20,
              background: picked === 'B' ? '#ECFDF5' : picked === 'A' ? '#FEF2F2' : '#FEF9C3',
              border: `3px solid ${CPJ.charcoal}`,
              ...row,
              justifyContent: 'center',
              gap: 12,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 25,
              fontWeight: 700,
            }}
          >
            {picked === 'B' && <IconCheck size={30} />}
            <span>
              {picked === 'B'
                ? 'Benar! Blok Jeda bergambar jam membuat karakter menunggu!'
                : picked === 'A'
                  ? 'Ups! Balon Kata untuk bicara, bukan menunggu. Coba pilih B!'
                  : 'Tunjuk blok yang benar di layarmu ya!'}
            </span>
          </div>
        </div>
      }
      descTitle="Ayo Tebak!"
      bullets={[
        <>
          Pilih <InlineHighlight color={CPJ.tealLight}>A atau B</InlineHighlight>
        </>,
        <>Cari ikon Jam waktu</>,
      ]}
      mascot={picked === 'B' ? 'thumbs-up' : 'thinking'}
      mascotAlt="Biko bertanya blok untuk menunggu"
    />
  );
};

// ============================================================================
// SLIDE 07 — Resep Dialog Dua Sahabat!
// ============================================================================
const Slide07ResepDialog: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Rangkai <Highlight color={CPJ.tealLight}>Kode Dua Sahabat!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
        <div
          style={{
            flex: 1,
            borderRadius: 24,
            background: '#FEF9C3',
            border: `3.5px solid ${CPJ.charcoal}`,
            padding: '20px 30px',
            ...row,
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 18 }}>
            <TicCatSvg size={125} waving />
            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>1. Kucing Tic</div>
              <div style={{ fontSize: 21, fontWeight: 700, color: CPJ.muted }}>Bicara duluan!</div>
            </div>
          </div>

          <div style={{ ...row, gap: 0 }}>
            <ScratchJrBlock kind="start-flag" scale={1.15} />
            <div style={{ marginLeft: -14 }}>
              <ScratchJrBlock kind="say" sayText="Halo!" scale={1.15} />
            </div>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            borderRadius: 24,
            background: '#F3EEFF',
            border: `3.5px solid ${CPJ.charcoal}`,
            padding: '20px 30px',
            ...row,
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 18 }}>
            <WhiteRabbitSvg size={125} />
            <div>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>2. Kelinci</div>
              <div style={{ fontSize: 21, fontWeight: 700, color: CPJ.muted }}>Tunggu 20, lalu balas!</div>
            </div>
          </div>

          <div style={{ ...row, gap: 0 }}>
            <ScratchJrBlock kind="start-flag" scale={1.15} />
            <div style={{ marginLeft: -14 }}>
              <ScratchJrBlock kind="wait" waitValue={20} scale={1.15} />
            </div>
            <div style={{ marginLeft: -14 }}>
              <ScratchJrBlock kind="say" sayText="Hai Tic!" scale={1.15} />
            </div>
          </div>
        </div>
      </div>
    }
    descTitle="Resep Dialog:"
    bullets={[
      <>
        Tic: <InlineHighlight color={CPJ.lavenderLight}>Say</InlineHighlight> langsung
      </>,
      <>
        Kelinci: <InlineHighlight color={CPJ.orangeLight}>Wait 20</InlineHighlight> + Say
      </>,
    ]}
    mascot="point-left"
    mascotAlt="Biko menunjuk resep kode dialog"
  />
);

// ============================================================================
// SLIDE 08 — Tips Jagoan Cerita Dialog
// ============================================================================
const Slide08TipsCerita: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia Obrolan <Highlight color={CPJ.sunnyBright}>Mudah Dibaca!</Highlight>
      </>
    }
    visual={
      <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
        <div
          style={{
            borderRadius: 28,
            background: '#ECFDF5',
            border: `3.5px solid ${CPJ.teal}`,
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 12 }}>
            <IconCheck size={34} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#065F46' }}>
              BOLEH (RAPI!)
            </span>
          </div>

          <div style={{ height: 260, borderRadius: 22, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
            <ParkPlaygroundSvg width="100%" height="100%" />
            <div style={{ position: 'absolute', left: 36, bottom: 12 }}>
              <TicCatSvg size={130} waving sayText="Halo!" />
            </div>
            <div style={{ position: 'absolute', right: 36, bottom: 12 }}>
              <WhiteRabbitSvg size={130} sayText="Hai Tic!" />
            </div>
          </div>

          <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, textAlign: 'center' }}>
            Kata pendek &amp; pakai Blok Jeda!
          </div>
        </div>

        <div
          style={{
            borderRadius: 28,
            background: '#FEF2F2',
            border: `3.5px solid ${CPJ.coral}`,
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ ...row, gap: 12 }}>
            <IconCross size={34} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#991B1B' }}>
              JANGAN (TUMPANG TINDIH!)
            </span>
          </div>

          <div style={{ height: 260, borderRadius: 22, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
            <ParkPlaygroundSvg width="100%" height="100%" />
            <div style={{ position: 'absolute', left: 40, bottom: 8 }}>
              <TicCatSvg size={125} />
            </div>
            <div style={{ position: 'absolute', right: 40, bottom: 8 }}>
              <WhiteRabbitSvg size={125} />
            </div>
            <div style={{ position: 'absolute', left: 30, right: 30, top: 18, padding: '10px 14px', borderRadius: 16, background: CPJ.coral, color: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 18, fontWeight: 700, textAlign: 'center' }}>
              Halo hari ini cerah banget ayo kita main!
            </div>
          </div>

          <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, textAlign: 'center' }}>
            Kalimat kepanjangan &amp; barengan!
          </div>
        </div>
      </div>
    }
    descTitle="Tips Cerita:"
    bullets={[
      <>
        Tulis kata <InlineHighlight color={CPJ.tealLight}>pendek &amp; ramah</InlineHighlight>
      </>,
      <>Selalu pasang Blok Jeda</>,
    ]}
    mascot="thumbs-up"
    mascotAlt="Biko memberi jempol tips dialog"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Ngobrol Seru di Taman!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [step, setStep] = useState<'idle' | 'tic' | 'rabbit'>('idle');

  useEffect(() => {
    if (step === 'idle') return;
    if (step === 'tic') {
      const t = setTimeout(() => setStep('rabbit'), 1200);
      return () => clearTimeout(t);
    }
    if (step === 'rabbit') {
      const t = setTimeout(() => setStep('idle'), 1500);
      return () => clearTimeout(t);
    }
  }, [step]);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Misi <Highlight color={CPJ.tealLight}>Ngobrol Seru di Taman!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 24, alignItems: 'center' }}>
          <div style={{ height: '100%', borderRadius: 24, border: `3.5px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
            <ParkPlaygroundSvg width="100%" height="100%" />
            <div style={{ position: 'absolute', left: 48, bottom: 24 }}>
              <TicCatSvg size={175} waving sayText={step === 'tic' ? 'Halo, apa kabar?' : undefined} />
            </div>
            <div style={{ position: 'absolute', right: 48, bottom: 24 }}>
              <WhiteRabbitSvg
                size={175}
                sayText={step === 'rabbit' ? 'Baik! Main yuk!' : step === 'tic' ? '...tunggu...' : undefined}
                bubbleBg={step === 'tic' ? '#FFF7ED' : '#FEF9C3'}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ padding: '14px 16px', borderRadius: 20, background: '#FEF9C3', border: `3px solid ${CPJ.charcoal}`, ...row, justifyContent: 'center' }}>
              <ScratchJrBlock kind="start-flag" scale={0.82} activeGlow={step === 'tic'} />
              <div style={{ marginLeft: -10 }}>
                <ScratchJrBlock kind="say" sayText="Halo!" scale={0.82} activeGlow={step === 'tic'} />
              </div>
            </div>

            <div style={{ padding: '14px 16px', borderRadius: 20, background: '#F3EEFF', border: `3px solid ${CPJ.charcoal}`, ...row, justifyContent: 'center' }}>
              <ScratchJrBlock kind="start-flag" scale={0.82} activeGlow={step === 'tic' || step === 'rabbit'} />
              <div style={{ marginLeft: -10 }}>
                <ScratchJrBlock kind="wait" waitValue={20} scale={0.82} activeGlow={step === 'tic'} />
              </div>
              <div style={{ marginLeft: -10 }}>
                <ScratchJrBlock kind="say" sayText="Hai Tic!" scale={0.82} activeGlow={step === 'rabbit'} />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep('tic')}
              className="cpj-card-btn"
              style={{
                padding: '16px 24px',
                borderRadius: 20,
                background: CPJ.teal,
                color: CPJ.white,
                border: `3px solid ${CPJ.charcoal}`,
                boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
                ...row,
                justifyContent: 'center',
                gap: 10,
              }}
            >
              <IconFlag size={26} />
              <span>Jalankan Cerita Taman!</span>
            </button>
          </div>
        </div>
      }
      descTitle="Langkah Praktik:"
      bullets={[
        <>
          1. Taman + <InlineHighlight color={CPJ.skyLight}>Tic &amp; Kelinci</InlineHighlight>
        </>,
        <>
          2. Pasang <InlineHighlight color={CPJ.lavenderLight}>Say</InlineHighlight> &amp; <InlineHighlight color={CPJ.orangeLight}>Wait</InlineHighlight>
        </>,
        <>3. Klik Bendera Hijau!</>,
      ]}
      mascot="thumbs-up"
      mascotAlt="Biko menyemangati praktik cerita taman"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 18
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight color={CPJ.sunnyBright}>Penulis Cerita Hebat!</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            ...centerCol,
            justifyContent: 'space-around',
            textAlign: 'center',
          }}
        >
          <div style={{ ...row, gap: 36, alignItems: 'center' }}>
            <div style={{ animation: live ? 'cpj-hop 2.4s ease-in-out infinite' : undefined }}>
              <svg width={260} height={260} viewBox="0 0 240 240" fill="none">
                <path d="M84 152 L66 222 L98 202 L114 224 L118 160 Z" fill={CPJ.lavender} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <path d="M156 152 L174 222 L142 202 L126 224 L122 160 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <circle cx="120" cy="108" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
                <circle cx="120" cy="108" r="68" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={3.5} />
                <path d="M64 78 H114 C118 78 121 81 121 85 V107 C121 111 118 114 114 114 H86 L74 125 V114 H64 C60 114 57 111 57 107 V85 C57 81 60 78 64 78 Z" fill={CPJ.lavender} stroke={CPJ.charcoal} strokeWidth={3.4} strokeLinejoin="round" />
                <circle cx="80" cy="94" r="2.5" fill={CPJ.white} />
                <circle cx="98" cy="94" r="2.5" fill={CPJ.white} />
                <path d="M82 102 Q89 107 96 102" stroke={CPJ.white} strokeWidth={2.8} strokeLinecap="round" fill="none" />
                <path d="M126 94 H176 C180 94 183 97 183 101 V123 C183 127 180 130 176 130 H164 L164 141 L150 130 H126 C122 130 119 127 119 123 V101 C119 97 122 94 126 94 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.4} strokeLinejoin="round" />
                <circle cx="142" cy="110" r="2.5" fill={CPJ.white} />
                <circle cx="160" cy="110" r="2.5" fill={CPJ.white} />
                <path d="M144 118 Q151 123 158 118" stroke={CPJ.white} strokeWidth={2.8} strokeLinecap="round" fill="none" />
                <circle cx="120" cy="64" r="14" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} />
                <path d="M120 56 V64 L126 67" stroke={CPJ.orange} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <TicCatSvg size={220} waving />
          </div>

          <div
            style={{
              padding: '16px 38px',
              borderRadius: 99,
              background: CPJ.sunnyBright,
              border: `3.5px solid ${CPJ.charcoal}`,
              boxShadow: CPJ.softShadow,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 34,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Lencana Sutradara Dialog Sahabat
          </div>
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>
          Jago pakai <InlineHighlight color={CPJ.lavenderLight}>Balon Kata</InlineHighlight>
        </>,
        <>
          Jago atur <InlineHighlight color={CPJ.orangeLight}>Blok Jeda</InlineHighlight>
        </>,
        <>Siap petualangan baru!</>,
      ]}
      mascot="jump"
      mascotAlt="Biko melompat gembira"
    />
  );
};

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 18 — Ngobrol Seru di Taman! 💬
Hari ini kita akan membuat Kucing Tic dan Kelinci mengobrol bergantian di taman ScratchJr dengan Balon Kata dan Blok Jeda!`,

  `Dua misi seru hari ini:
1. Memasang Balon Kata (Say) di atas kepala karakter.
2. Mengatur Blok Jeda (Wait) agar dua sahabat bisa ngobrol bergantian!`,

  `Blok Ungu Baru — Balon Kata (Say):
Tunjukkan ikon gelembung percakapan ungu. Ketuk kotak teksnya untuk menuliskan sapaan ramah seperti "Hai!" atau "Halo!".`,

  `Blok Oranye Baru — Jeda (Wait):
Kenalkan kategori Oranye (Control) dan ikon Jam! Angka 20 di bawahnya menyuruh karakter menunggu sekitar 2 detik supaya teman selesai bicara dulu.`,

  `Rahasia Dialog Seru — Jangan Tabrakan!
Kalau dua karakter langsung pakai Balon Kata bersama-sama tanpa Jeda, tulisannya saling menumpuk dan susah dibaca. Harus bergantian ya!`,

  `Permainan Cepat! Ayo tebak bersama:
Blok mana untuk menunggu giliran bicara — Pilihan A (Balon Kata) atau Pilihan B (Blok Jeda bergambar jam)?`,

  `Resep Dialog Dua Sahabat:
- Kode Kucing Tic: Bendera Hijau -> Say "Halo!"
- Kode Kelinci: Bendera Hijau -> Wait 20 -> Say "Hai Tic!"`,

  `Tips Jagoan Cerita Dialog:
BOLEH pasang Blok Jeda (20) pada penjawab dan tulis kata yang pendek & ramah.
JANGAN bicara barengan tanpa jeda atau menulis kalimat terlalu panjang!`,

  `Waktunya Misi Praktik Ngobrol Seru di Taman:
1. Pasang latar Taman + Kucing Tic & Kelinci. 2. Pasang Say di Tic dan Wait + Say di Kelinci. 3. Klik Bendera Hijau dan baca ceritanya!`,

  `Selamat untuk semua Penulis Cerita Hebat! 🎉
Hari ini kalian berhasil meraih Lencana Sutradara Dialog Sahabat di Pertemuan 18!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 18 — Ngobrol Seru di Taman!',
  createdAt: '2026-11-14T16:12:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03BalonKata,
  Slide04BlokJeda,
  Slide05RahasiaDialog,
  Slide06AyoTebak,
  Slide07ResepDialog,
  Slide08TipsCerita,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
