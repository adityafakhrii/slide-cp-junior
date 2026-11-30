import { useState, type CSSProperties } from 'react';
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

const SLIDE_ID = 'pertemuan-14-parade-jalan-raya';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const ANIM_CSS = `
@keyframes cpj14-shake {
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
const IconFlag = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path d="M7 4 V24" stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinecap="round" />
    <path d="M8 5 H22 L19 10 L22 15 H8 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.2} strokeLinejoin="round" />
  </svg>
);

const IconPlusCircle = ({ size = 36 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <circle cx="20" cy="20" r="16" fill={CPJ.skyLight} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M20 12 V28 M12 20 H28" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
  </svg>
);

const IconArrowRight = ({ size = 28, color = CPJ.charcoal }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path d="M5 14 H21 M15 8 L22 14 L15 20" stroke={color} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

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

const IconQuestion = ({ size = 44 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="20" fill={CPJ.sunnyLight} stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M18 19 C18 14.5, 29 14.5, 29 19.5 C29 23, 24 24, 24 28" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
    <circle cx="24" cy="34.5" r="2.4" fill={CPJ.charcoal} />
  </svg>
);

const IconTrophy = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path d="M8 5 H20 V12 C20 16, 17 19, 14 19 C11 19, 8 16, 8 12 Z" fill={CPJ.sunnyBright} stroke={CPJ.charcoal} strokeWidth={2.2} />
    <path d="M14 19 V23 M10 23 H18" stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinecap="round" />
  </svg>
);

const RaceCarSvg = ({
  variant = 'red',
  size = 120,
  style,
}: {
  variant?: 'red' | 'blue';
  size?: number;
  style?: CSSProperties;
}) => {
  const body = variant === 'red' ? CPJ.coral : CPJ.sky;
  const stripe = variant === 'red' ? CPJ.sunny : CPJ.white;
  const height = Math.round(size * 0.68);
  return (
    <svg width={size} height={height} viewBox="0 0 140 95" fill="none" style={style}>
      <ellipse cx="70" cy="85" rx="54" ry="7" fill="rgba(30,30,44,0.16)" />
      <path d="M34 42 L48 16 H90 L108 42 Z" fill="#BAE6FD" stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
      <line x1="70" y1="16" x2="70" y2="42" stroke={CPJ.charcoal} strokeWidth={3.5} />
      <rect x="12" y="40" width="116" height="32" rx="14" fill={body} stroke={CPJ.charcoal} strokeWidth={4} />
      <rect x="20" y="51" width="100" height="8" rx="4" fill={stripe} />
      <ellipse cx="122" cy="52" rx="5" ry="6" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.5} />
      <circle cx="40" cy="72" r="14" fill={CPJ.charcoal} />
      <circle cx="40" cy="72" r="6" fill={CPJ.white} />
      <circle cx="100" cy="72" r="14" fill={CPJ.charcoal} />
      <circle cx="100" cy="72" r="6" fill={CPJ.white} />
    </svg>
  );
};

const CityHighwaySvg = ({
  width = 480,
  height = 260,
  showStartLine = true,
}: {
  width?: number | string;
  height?: number | string;
  showStartLine?: boolean;
}) => (
  <svg width={width} height={height} viewBox="0 0 480 260" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="480" height="260" fill="#BAE6FD" />
    <circle cx="418" cy="40" r="20" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <rect x="22" y="46" width="54" height="84" rx="6" fill="#FDE68A" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="86" y="30" width="62" height="100" rx="6" fill="#DDD6FE" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="162" y="56" width="48" height="74" rx="6" fill="#BBF7D0" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="234" y="42" width="66" height="88" rx="6" fill="#FED7AA" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="318" y="60" width="58" height="70" rx="6" fill="#E0E7FF" stroke={CPJ.charcoal} strokeWidth={2.6} />
    <rect x="0" y="122" width="480" height="16" fill="#E2E8F0" stroke={CPJ.charcoal} strokeWidth={2.5} />
    <rect x="0" y="138" width="480" height="122" fill="#475569" stroke={CPJ.charcoal} strokeWidth={3} />
    <line x1="18" y1="199" x2="462" y2="199" stroke={CPJ.sunny} strokeWidth={5} strokeDasharray="24 18" strokeLinecap="round" />
    {showStartLine && (
      <g>
        <rect x="34" y="142" width="14" height="114" fill={CPJ.white} />
        <rect x="34" y="142" width="7" height="19" fill={CPJ.charcoal} />
        <rect x="41" y="161" width="7" height="19" fill={CPJ.charcoal} />
        <rect x="34" y="180" width="7" height="19" fill={CPJ.charcoal} />
        <rect x="41" y="199" width="7" height="19" fill={CPJ.charcoal} />
        <rect x="34" y="218" width="7" height="19" fill={CPJ.charcoal} />
        <rect x="41" y="237" width="7" height="19" fill={CPJ.charcoal} />
      </g>
    )}
  </svg>
);

const TicCatSvg = ({ size = 140, waving = false }: { size?: number; waving?: boolean }) => (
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
);

const ScratchJrBlock = ({
  kind,
  stepNum = 6,
  scale = 1,
}: {
  kind: 'green-flag' | 'move-right' | 'jump';
  stepNum?: number;
  scale?: number;
}) => {
  const isFlag = kind === 'green-flag';
  const fill = isFlag ? CPJ.sunny : CPJ.sky;
  const width = Math.round(136 * scale);
  const height = Math.round((isFlag ? 118 : 138) * scale);

  const bodyPath = isFlag
    ? 'M32 10 H106 C112 10, 116 14, 116 20 V42 C126 42, 130 48, 130 57 C130 66, 126 72, 116 72 V96 C116 102, 112 106, 106 106 H32 C16 106, 8 88, 8 58 C8 28, 16 10, 32 10 Z'
    : 'M14 10 H106 C112 10, 116 14, 116 20 V42 C126 42, 130 48, 130 57 C130 66, 126 72, 116 72 V96 C116 102, 112 106, 106 106 H14 C10 106, 8 102, 8 96 V72 C18 72, 22 66, 22 57 C22 48, 18 42, 8 42 V20 C8 14, 10 10, 14 10 Z';

  return (
    <div style={{ position: 'relative', width, height, display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
      <svg width={width} height={Math.round(118 * scale)} viewBox="0 0 136 118" fill="none">
        <path d={bodyPath} fill={fill} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />

        {kind === 'green-flag' && (
          <>
            <rect x="44" y="27" width="7" height="62" rx="3.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} />
            <circle cx="47.5" cy="25" r="4.5" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.4} />
            <path d="M51 30 C64 25, 76 37, 94 31 L90 58 C75 63, 64 52, 51 56 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
          </>
        )}

        {kind === 'move-right' && (
          <path d="M36 47 H70 V32 L100 58 L70 84 V69 H36 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinejoin="round" />
        )}

        {kind === 'jump' && (
          <>
            <path d="M36 78 C42 28, 76 26, 86 64" fill="none" stroke={CPJ.white} strokeWidth={11} strokeLinecap="round" />
            <path d="M72 60 L88 80 L99 55 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
          </>
        )}
      </svg>

      {!isFlag && (
        <div
          style={{
            marginTop: Math.round(-16 * scale),
            minWidth: Math.round(52 * scale),
            height: Math.round(36 * scale),
            borderRadius: Math.round(12 * scale),
            background: CPJ.white,
            border: `3px solid ${CPJ.charcoal}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: Math.round(22 * scale),
            fontWeight: 700,
            color: CPJ.charcoal,
            ...centerCol,
            padding: '0 10px',
            zIndex: 2,
          }}
        >
          {stepNum}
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
        Parade
        <br />
        <Highlight color={CPJ.sunnyBright}>Jalan Raya!</Highlight>
      </>
    }
    subtitle="Dua Mobil Melaju Serempak dengan Bendera Hijau"
    previews={[
      {
        label: 'Mobil Merah',
        borderColor: CPJ.coral,
        visual: <RaceCarSvg variant="red" size={110} />,
      },
      {
        label: 'Mobil Biru',
        borderColor: CPJ.sky,
        visual: <RaceCarSvg variant="blue" size={110} />,
      },
      {
        label: 'Mulai',
        borderColor: CPJ.teal,
        visual: <ScratchJrBlock kind="green-flag" scale={0.72} />,
      },
    ]}
    heroVisual={
      <div style={{ width: '100%', height: '100%', ...centerCol, gap: 22 }}>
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
          <CityHighwaySvg width="100%" height="100%" />
          <div style={{ position: 'absolute', left: 165, top: 175 }}>
            <RaceCarSvg variant="red" size={160} />
          </div>
          <div style={{ position: 'absolute', left: 235, top: 245 }}>
            <RaceCarSvg variant="blue" size={160} />
          </div>
        </div>
        <div style={{ ...row, gap: 20 }}>
          <div style={{ ...row, gap: 4 }}>
            <ScratchJrBlock kind="green-flag" scale={0.72} />
            <div style={{ marginLeft: -8 }}>
              <ScratchJrBlock kind="move-right" stepNum={8} scale={0.72} />
            </div>
          </div>
          <div style={{ ...row, gap: 4 }}>
            <ScratchJrBlock kind="green-flag" scale={0.72} />
            <div style={{ marginLeft: -8 }}>
              <ScratchJrBlock kind="move-right" stepNum={6} scale={0.72} />
            </div>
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
          Apa <Highlight color={CPJ.skyLight}>Misi Kita</Highlight> Hari Ini?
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
              background: '#EFF6FF',
              border: `3.5px solid ${selected === 0 ? CPJ.sky : CPJ.charcoal}`,
              boxShadow: selected === 0 ? `0 0 0 6px ${CPJ.sunny}` : CPJ.softShadow,
              padding: '32px 24px',
              ...centerCol,
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '6px 22px', borderRadius: 99, background: CPJ.sky, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              MISI 1
            </span>
            <div style={{ width: 295, height: 215, borderRadius: 22, border: `3.5px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
              <CityHighwaySvg width="100%" height="100%" />
              <div style={{ position: 'absolute', left: 80, top: 96 }}>
                <RaceCarSvg variant="red" size={115} />
              </div>
              <div style={{ position: 'absolute', left: 140, top: 146 }}>
                <RaceCarSvg variant="blue" size={115} />
              </div>
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
              Tambah 2 Mobil Balap
            </div>
          </button>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setSelected(1)}
            style={{
              borderRadius: 28,
              background: '#ECFDF5',
              border: `3.5px solid ${selected === 1 ? CPJ.teal : CPJ.charcoal}`,
              boxShadow: selected === 1 ? `0 0 0 6px ${CPJ.sunny}` : CPJ.softShadow,
              padding: '32px 24px',
              ...centerCol,
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '6px 22px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              MISI 2
            </span>
            <div style={{ ...row, gap: 18, height: 215, alignItems: 'center' }}>
              <ScratchJrBlock kind="green-flag" scale={1.15} />
              <ScratchJrBlock kind="green-flag" scale={1.15} />
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
              Melaju Serempak!
            </div>
          </button>
        </div>
      }
      descTitle="Misi Hari Ini:"
      bullets={[
        <>
          Pasang <InlineHighlight color={CPJ.skyLight}>2 mobil</InlineHighlight> di jalan
        </>,
        <>
          Gerakkan <InlineHighlight color={CPJ.tealLight}>serempak</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk misi hari ini"
    />
  );
};

// ============================================================================
// SLIDE 03 — Langkah #1: Siapkan Jalan Raya & 2 Mobil
// ============================================================================
const Slide03SiapkanMobil: Page = () => {
  const [hasBlueCar, setHasBlueCar] = useState(true);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Siapkan <Highlight color={CPJ.sunnyBright}>2 Mobil</Highlight> di Jalan Raya!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', gap: 20 }}>
          <div
            style={{
              width: 210,
              borderRadius: 24,
              background: '#FEF9C3',
              border: `3.5px solid ${CPJ.charcoal}`,
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 21, fontWeight: 700 }}>Daftar Karakter</span>

            <div style={{ width: '100%', height: 130, borderRadius: 18, background: CPJ.white, border: `3px solid ${CPJ.coral}`, ...centerCol, gap: 6 }}>
              <RaceCarSvg variant="red" size={110} />
              <span style={{ fontSize: 17, fontWeight: 800 }}>Mobil Merah</span>
            </div>

            {hasBlueCar ? (
              <div style={{ width: '100%', height: 130, borderRadius: 18, background: CPJ.white, border: `3px solid ${CPJ.sky}`, ...centerCol, gap: 6 }}>
                <RaceCarSvg variant="blue" size={110} />
                <span style={{ fontSize: 17, fontWeight: 800 }}>Mobil Biru</span>
              </div>
            ) : (
              <div style={{ width: '100%', height: 130, borderRadius: 18, background: CPJ.white, border: '2.5px dashed #94A3B8', ...centerCol, color: CPJ.muted, fontSize: 18, fontWeight: 700 }}>
                Kosong
              </div>
            )}

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setHasBlueCar((v) => !v)}
              style={{
                padding: '12px 18px',
                borderRadius: 18,
                background: hasBlueCar ? CPJ.teal : CPJ.sky,
                color: CPJ.white,
                border: `2.5px solid ${CPJ.charcoal}`,
                boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 19,
                fontWeight: 700,
                ...row,
                gap: 8,
              }}
            >
              {hasBlueCar ? <IconCheck size={24} /> : <IconPlusCircle size={24} />}
              <span>{hasBlueCar ? 'Siap!' : 'Tambah'}</span>
            </button>
          </div>

          <div style={{ flex: 1, borderRadius: 24, border: `3.5px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
            <CityHighwaySvg width="100%" height="100%" />
            <div style={{ position: 'absolute', left: 90, top: 340 }}>
              <RaceCarSvg variant="red" size={175} />
            </div>
            {hasBlueCar && (
              <div style={{ position: 'absolute', left: 90, top: 500 }}>
                <RaceCarSvg variant="blue" size={175} />
              </div>
            )}
          </div>
        </div>
      }
      descTitle="Siapkan Panggung:"
      bullets={[
        <>
          Pilih latar <InlineHighlight color={CPJ.skyLight}>Jalan Raya</InlineHighlight>
        </>,
        <>
          Klik <InlineHighlight>Plus (+)</InlineHighlight> tambah 2 mobil
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk dua mobil di jalan"
    />
  );
};

// ============================================================================
// SLIDE 04 — Rahasia Coder: Ruang Kode Milik Sendiri!
// ============================================================================
const Slide04KodeSendiri: Page = () => {
  const [selectedCar, setSelectedCar] = useState<'red' | 'blue'>('red');

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Tiap Mobil Punya <Highlight color={CPJ.tealLight}>Kode Sendiri!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setSelectedCar('red')}
            style={{
              borderRadius: 28,
              background: '#FEF2F2',
              border: `4px solid ${selectedCar === 'red' ? CPJ.coral : CPJ.charcoal}`,
              boxShadow: selectedCar === 'red' ? `0 0 0 6px ${CPJ.sunny}` : `0 6px 0 ${CPJ.coral}`,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <div style={{ padding: '16px 26px', borderRadius: 22, background: CPJ.white, border: `3px solid ${CPJ.coral}` }}>
              <RaceCarSvg variant="red" size={140} />
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
              Ketuk Mobil Merah
            </div>
            <div style={{ width: '100%', padding: '18px 20px', borderRadius: 22, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, ...row, justifyContent: 'center', gap: 4 }}>
              <ScratchJrBlock kind="green-flag" scale={0.85} />
              <ScratchJrBlock kind="move-right" stepNum={6} scale={0.85} />
            </div>
          </button>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setSelectedCar('blue')}
            style={{
              borderRadius: 28,
              background: '#EFF6FF',
              border: `4px solid ${selectedCar === 'blue' ? CPJ.sky : CPJ.charcoal}`,
              boxShadow: selectedCar === 'blue' ? `0 0 0 6px ${CPJ.sunny}` : `0 6px 0 ${CPJ.sky}`,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <div style={{ padding: '16px 26px', borderRadius: 22, background: CPJ.white, border: `3px solid ${CPJ.sky}` }}>
              <RaceCarSvg variant="blue" size={140} />
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
              Ketuk Mobil Biru
            </div>
            <div style={{ width: '100%', padding: '18px 20px', borderRadius: 22, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, ...row, justifyContent: 'center', gap: 4 }}>
              <ScratchJrBlock kind="green-flag" scale={0.85} />
              <ScratchJrBlock kind="move-right" stepNum={6} scale={0.85} />
            </div>
          </button>
        </div>
      }
      descTitle="Ruang Kode Sendiri"
      bullets={[
        <>
          Ketuk <InlineHighlight color={CPJ.coralLight}>Mobil Merah</InlineHighlight>
        </>,
        <>
          Lalu ketuk <InlineHighlight color={CPJ.skyLight}>Mobil Biru</InlineHighlight>
        </>,
        <>Masing-masing punya kode!</>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk ruang kode masing-masing mobil"
    />
  );
};

// ============================================================================
// SLIDE 05 — Jurus Serempak: Dua Bendera Hijau!
// ============================================================================
const Slide05JurusSerempak: Page = () => {
  const [launched, setLaunched] = useState(false);

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Pasang <Highlight color={CPJ.lavenderLight}>Bendera Hijau</Highlight> di Keduanya!
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          <div
            style={{
              flex: 1,
              borderRadius: 24,
              background: '#FEF2F2',
              border: `3.5px solid ${launched ? CPJ.teal : CPJ.coral}`,
              padding: '16px 26px',
              ...row,
              justifyContent: 'space-between',
            }}
          >
            <RaceCarSvg variant="red" size={120} />
            <div style={{ ...row, gap: 6 }}>
              <ScratchJrBlock kind="green-flag" scale={0.88} />
              <IconArrowRight size={28} />
              <ScratchJrBlock kind="move-right" stepNum={6} scale={0.88} />
            </div>
            <div style={{ width: 220, height: 110, borderRadius: 18, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', left: launched ? 105 : 14, top: 22, transition: 'left 550ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
                <RaceCarSvg variant="red" size={92} />
              </div>
            </div>
          </div>

          <div
            style={{
              flex: 1,
              borderRadius: 24,
              background: '#EFF6FF',
              border: `3.5px solid ${launched ? CPJ.teal : CPJ.sky}`,
              padding: '16px 26px',
              ...row,
              justifyContent: 'space-between',
            }}
          >
            <RaceCarSvg variant="blue" size={120} />
            <div style={{ ...row, gap: 6 }}>
              <ScratchJrBlock kind="green-flag" scale={0.88} />
              <IconArrowRight size={28} />
              <ScratchJrBlock kind="move-right" stepNum={6} scale={0.88} />
            </div>
            <div style={{ width: 220, height: 110, borderRadius: 18, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', left: launched ? 105 : 14, top: 22, transition: 'left 550ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
                <RaceCarSvg variant="blue" size={92} />
              </div>
            </div>
          </div>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setLaunched((l) => !l)}
            style={{
              padding: '16px 32px',
              borderRadius: 20,
              background: CPJ.teal,
              color: CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: `0 5px 0 ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 25,
              fontWeight: 700,
              ...row,
              justifyContent: 'center',
              gap: 12,
            }}
          >
            <IconFlag size={28} />
            <span>{launched ? 'Melaju Bareng! (Klik untuk Ulang)' : 'Klik Bendera Hijau: Melaju Bareng!'}</span>
          </button>
        </div>
      }
      descTitle="Jurus Serempak:"
      bullets={[
        <>
          Pasang <InlineHighlight>Bendera Hijau</InlineHighlight> keduanya
        </>,
        <>
          Tekan sekali, <InlineHighlight color={CPJ.tealLight}>jalan bareng!</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk kode serempak"
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Kenapa Mobil Biru Diam?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [choice, setChoice] = useState<'A' | 'B' | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Kenapa <Highlight color={CPJ.pinkLight}>Mobil Biru</Highlight> Diam Saja?
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div style={{ height: 155, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
            <div style={{ borderRadius: 22, background: '#ECFDF5', border: `3px solid ${CPJ.teal}`, padding: '12px 20px', ...row, justifyContent: 'space-between' }}>
              <RaceCarSvg variant="red" size={88} />
              <div style={{ ...row, gap: 4 }}>
                <ScratchJrBlock kind="green-flag" scale={0.72} />
                <ScratchJrBlock kind="move-right" stepNum={5} scale={0.72} />
              </div>
            </div>

            <div style={{ borderRadius: 22, background: '#FEF2F2', border: `3px solid ${CPJ.coral}`, padding: '12px 20px', ...row, justifyContent: 'space-between' }}>
              <RaceCarSvg variant="blue" size={88} />
              <div style={{ ...row, gap: 6 }}>
                {choice === 'A' ? (
                  <ScratchJrBlock kind="green-flag" scale={0.72} />
                ) : (
                  <div style={{ width: 88, height: 82, borderRadius: 16, background: '#FEF9C3', border: `3.5px dashed ${CPJ.coral}`, ...centerCol }}>
                    <IconQuestion size={42} />
                  </div>
                )}
                <ScratchJrBlock kind="move-right" stepNum={5} scale={0.72} />
              </div>
            </div>
          </div>

          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setChoice('A')}
              style={{
                borderRadius: 28,
                background: choice === 'A' ? '#ECFDF5' : CPJ.white,
                border: `4px solid ${choice === 'A' ? CPJ.teal : CPJ.charcoal}`,
                boxShadow: choice === 'A' ? `0 0 0 6px ${CPJ.teal}` : `0 6px 0 ${CPJ.charcoal}`,
                padding: 22,
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ padding: '6px 22px', borderRadius: 99, background: '#FEF9C3', border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                PILIHAN A
              </span>
              <ScratchJrBlock kind="green-flag" scale={1.15} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>Kurang Bendera Hijau</span>
            </button>

            <button
              key={shakeKey}
              type="button"
              className="cpj-card-btn"
              onClick={() => {
                setChoice('B');
                setShakeKey((k) => k + 1);
              }}
              style={{
                borderRadius: 28,
                background: choice === 'B' ? '#FEF2F2' : CPJ.white,
                border: `4px solid ${choice === 'B' ? CPJ.coral : CPJ.charcoal}`,
                boxShadow: `0 6px 0 ${CPJ.charcoal}`,
                padding: 22,
                ...centerCol,
                justifyContent: 'space-between',
                animation: choice === 'B' ? 'cpj14-shake 380ms ease' : undefined,
              }}
            >
              <span style={{ padding: '6px 22px', borderRadius: 99, background: '#EFF6FF', border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                PILIHAN B
              </span>
              <ScratchJrBlock kind="jump" stepNum={3} scale={1.08} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>Kurang Blok Lompat</span>
            </button>
          </div>

          <div
            style={{
              padding: '14px 24px',
              borderRadius: 20,
              background: choice === 'A' ? '#ECFDF5' : choice === 'B' ? '#FEF2F2' : '#FEF9C3',
              border: `3px solid ${CPJ.charcoal}`,
              ...row,
              justifyContent: 'center',
              gap: 12,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            {choice === 'A' && <IconCheck size={28} />}
            <span>
              {choice === 'A'
                ? 'Hebat! Mobil Biru belum punya Bendera Hijau di depan kodenya!'
                : choice === 'B'
                  ? 'Di jalan lurus tidak butuh lompat. Cek kotak kosong paling depan!'
                  : 'Pilih jawaban A atau B untuk menolong Mobil Biru!'}
            </span>
          </div>
        </div>
      }
      descTitle="Ayo Tebak!"
      bullets={[
        <>
          Cek kode <InlineHighlight color={CPJ.skyLight}>Mobil Biru</InlineHighlight>
        </>,
        <>Apa yang kurang?</>,
      ]}
      mascot={choice === 'A' ? 'thumbs-up' : 'thinking'}
      mascotAlt="Biko bertanya kenapa mobil biru diam"
    />
  );
};

// ============================================================================
// SLIDE 07 — Seru-Seruan Balapan: Atur Angka Langkah!
// ============================================================================
const Slide07AngkaBalapan: Page = () => {
  const [raced, setRaced] = useState(true);

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Siapa Melaju <Highlight color={CPJ.tealLight}>Paling Jauh?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div style={{ flex: 1, borderRadius: 24, border: `3.5px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
            <CityHighwaySvg width="100%" height="100%" />

            <div style={{ position: 'absolute', left: raced ? 720 : 80, top: 240, transition: 'left 650ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
              <RaceCarSvg variant="red" size={160} />
            </div>

            <div style={{ position: 'absolute', left: raced ? 460 : 80, top: 350, transition: 'left 650ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
              <RaceCarSvg variant="blue" size={160} />
            </div>

            {raced && (
              <div
                style={{
                  position: 'absolute',
                  right: 20,
                  top: 18,
                  padding: '8px 18px',
                  borderRadius: 99,
                  background: CPJ.sunnyBright,
                  border: `3px solid ${CPJ.charcoal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 20,
                  fontWeight: 700,
                  ...row,
                  gap: 8,
                }}
              >
                <IconTrophy size={24} />
                <span>Mobil Merah di Depan!</span>
              </div>
            )}
          </div>

          <div style={{ ...row, justifyContent: 'space-between', gap: 18 }}>
            <div style={{ ...row, gap: 14, padding: '10px 18px', borderRadius: 18, background: '#FEF2F2', border: `2.5px solid ${CPJ.coral}` }}>
              <RaceCarSvg variant="red" size={78} />
              <ScratchJrBlock kind="move-right" stepNum={8} scale={0.68} />
            </div>
            <div style={{ ...row, gap: 14, padding: '10px 18px', borderRadius: 18, background: '#EFF6FF', border: `2.5px solid ${CPJ.sky}` }}>
              <RaceCarSvg variant="blue" size={78} />
              <ScratchJrBlock kind="move-right" stepNum={5} scale={0.68} />
            </div>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setRaced((r) => !r)}
              style={{
                flex: 1,
                padding: '16px 24px',
                borderRadius: 18,
                background: CPJ.teal,
                color: CPJ.white,
                border: `3px solid ${CPJ.charcoal}`,
                boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 22,
                fontWeight: 700,
                ...row,
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <IconFlag size={24} />
              <span>{raced ? 'Kembali ke Start' : 'Mulai Balapan!'}</span>
            </button>
          </div>
        </div>
      }
      descTitle="Angka Balapan:"
      bullets={[
        <>
          Merah (<InlineHighlight color={CPJ.coralLight}>8</InlineHighlight>) lebih jauh
        </>,
        <>
          Biru (<InlineHighlight color={CPJ.skyLight}>5</InlineHighlight>) lebih santai
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk lintasan balapan"
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Jagoan Parade Jalan Raya
// ============================================================================
const Slide08TipsParade: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia Balapan <Highlight color={CPJ.sunnyBright}>Mulus!</Highlight>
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
              BOLEH (SEREMPAK!)
            </span>
          </div>

          <div style={{ height: 270, borderRadius: 22, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
            <CityHighwaySvg width="100%" height="100%" />
            <div style={{ position: 'absolute', left: 190, top: 130 }}>
              <RaceCarSvg variant="red" size={125} />
            </div>
            <div style={{ position: 'absolute', left: 170, top: 185 }}>
              <RaceCarSvg variant="blue" size={125} />
            </div>
          </div>

          <div
            style={{
              padding: '16px 20px',
              borderRadius: 18,
              background: CPJ.white,
              border: `2.5px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 23,
              fontWeight: 700,
              textAlign: 'center',
            }}
          >
            Pasang Bendera Hijau di Kedua Mobil!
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
              JANGAN (TERTINGGAL!)
            </span>
          </div>

          <div style={{ height: 270, borderRadius: 22, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
            <CityHighwaySvg width="100%" height="100%" />
            <div style={{ position: 'absolute', left: 300, top: 130 }}>
              <RaceCarSvg variant="red" size={125} />
            </div>
            <div style={{ position: 'absolute', left: 45, top: 185 }}>
              <RaceCarSvg variant="blue" size={125} />
            </div>
            <div style={{ position: 'absolute', left: 175, top: 185 }}>
              <IconQuestion size={36} />
            </div>
          </div>

          <div
            style={{
              padding: '16px 20px',
              borderRadius: 18,
              background: CPJ.white,
              border: `2.5px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 23,
              fontWeight: 700,
              textAlign: 'center',
            }}
          >
            Lupa Bendera Hijau di Mobil Kedua!
          </div>
        </div>
      </div>
    }
    descTitle="Tips Parade:"
    bullets={[
      <>
        Pasang <InlineHighlight color={CPJ.tealLight}>Bendera Hijau</InlineHighlight> semua
      </>,
      <>
        Susun rapi di <InlineHighlight>Garis Start</InlineHighlight>
      </>,
    ]}
    mascot="thumbs-up"
    mascotAlt="Biko memberi jempol tips balapan"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Balapan Dua Mobil!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [racing, setRacing] = useState(false);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Misi <Highlight color={CPJ.tealLight}>Parade Jalan Raya!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div style={{ flex: 1, borderRadius: 24, border: `3.5px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
            <CityHighwaySvg width="100%" height="100%" />

            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setRacing((r) => !r)}
              style={{
                position: 'absolute',
                top: 16,
                right: 18,
                padding: '12px 26px',
                borderRadius: 18,
                background: CPJ.teal,
                color: CPJ.white,
                border: `3px solid ${CPJ.charcoal}`,
                boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                ...row,
                gap: 10,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 23,
                fontWeight: 700,
                zIndex: 3,
              }}
            >
              <IconFlag size={26} />
              <span>{racing ? 'Ulang ke Start!' : 'Klik Bendera Hijau!'}</span>
            </button>

            <div style={{ position: 'absolute', left: racing ? 780 : 90, top: 245, transition: 'left 750ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
              <RaceCarSvg variant="red" size={160} />
            </div>

            <div style={{ position: 'absolute', left: racing ? 670 : 90, top: 365, transition: 'left 750ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
              <RaceCarSvg variant="blue" size={160} />
            </div>
          </div>

          <div style={{ height: 145, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div style={{ borderRadius: 22, background: '#FEF2F2', border: `3px solid ${CPJ.coral}`, padding: '0 22px', ...row, justifyContent: 'space-between' }}>
              <RaceCarSvg variant="red" size={96} />
              <div style={{ ...row, gap: 0 }}>
                <ScratchJrBlock kind="green-flag" scale={0.75} />
                <div style={{ marginLeft: -8 }}>
                  <ScratchJrBlock kind="move-right" stepNum={8} scale={0.75} />
                </div>
              </div>
            </div>

            <div style={{ borderRadius: 22, background: '#EFF6FF', border: `3px solid ${CPJ.sky}`, padding: '0 22px', ...row, justifyContent: 'space-between' }}>
              <RaceCarSvg variant="blue" size={96} />
              <div style={{ ...row, gap: 0 }}>
                <ScratchJrBlock kind="green-flag" scale={0.75} />
                <div style={{ marginLeft: -8 }}>
                  <ScratchJrBlock kind="move-right" stepNum={6} scale={0.75} />
                </div>
              </div>
            </div>
          </div>
        </div>
      }
      descTitle="Langkah Praktik:"
      bullets={[
        <>
          1. Pasang <InlineHighlight color={CPJ.skyLight}>Jalan Raya</InlineHighlight> &amp; 2 Mobil
        </>,
        <>
          2. Pasang <InlineHighlight>Bendera + Maju</InlineHighlight>
        </>,
        <>3. Klik Bendera Hijau!</>,
      ]}
      mascot="thumbs-up"
      mascotAlt="Biko menyemangati balapan serempak"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 14
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight color={CPJ.sunnyBright}>Jagoan Balapan Kode!</Highlight>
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
              <svg width={260} height={260} viewBox="0 0 260 260" fill="none">
                <path d="M84 14 L112 96 H148 L176 14 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={5} strokeLinejoin="round" />
                <path d="M104 14 L130 90 L156 14" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <circle cx="130" cy="150" r="92" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={6} />
                <circle cx="130" cy="150" r="74" fill="#FEF3C7" stroke={CPJ.charcoal} strokeWidth={4} />
                <rect x="112" y="96" width="6" height="36" rx="3" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.5} />
                <path d="M118 98 L152 106 L118 118 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinejoin="round" />
                <rect x="76" y="142" width="52" height="18" rx="7" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={3} />
                <circle cx="90" cy="161" r="6" fill={CPJ.charcoal} />
                <circle cx="116" cy="161" r="6" fill={CPJ.charcoal} />
                <rect x="134" y="158" width="52" height="18" rx="7" fill={CPJ.sky} stroke={CPJ.charcoal} strokeWidth={3} />
                <circle cx="148" cy="177" r="6" fill={CPJ.charcoal} />
                <circle cx="174" cy="177" r="6" fill={CPJ.charcoal} />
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
            Lencana Sutradara Parade Jalan Raya
          </div>
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>
          Bisa atur <InlineHighlight color={CPJ.skyLight}>2 karakter</InlineHighlight>
        </>,
        <>
          Jalan <InlineHighlight color={CPJ.tealLight}>serempak</InlineHighlight> bareng!
        </>,
        <>Siap misi berikutnya!</>,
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
  `Selamat datang di Pertemuan 14 — Parade Jalan Raya!
Hari ini kita akan menggelar balapan seru di jalan raya ScratchJr dengan menggerakkan DUA mobil secara bersamaan memakai Bendera Hijau!`,

  `Dua misi seru kita hari ini:
1. Menambahkan 2 karakter Mobil di panggung Jalan Raya.
2. Menggerakkan Mobil Merah dan Mobil Biru melaju serempak bersama-sama!`,

  `Langkah #1 — Siapkan Jalan Raya & 2 Mobil:
Pilih latar Jalan Raya (City) lalu klik tombol Plus (+) di sebelah kiri untuk menambahkan Mobil Merah dan Mobil Biru.`,

  `Rahasia penting ScratchJr:
Setiap karakter punya ruang kode putihnya sendiri! Ketuk ikon Mobil Merah untuk mengatur kode Si Merah, lalu ketuk Mobil Biru untuk mengatur kode Si Biru.`,

  `Jurus Melaju Serempak:
Pasang blok Bendera Hijau di kode Mobil Merah DAN di kode Mobil Biru. Saat Bendera Hijau di atas layar ditekan, keduanya langsung melaju bareng!`,

  `Permainan Cepat! Mobil Merah sudah jalan, tapi kenapa Mobil Biru diam saja?
Apakah Pilihan A (Kurang Bendera Hijau) atau Pilihan B (Kurang Blok Lompat)?`,

  `Seru-seruan Balapan:
Coba atur angka langkah yang berbeda! Mobil Merah dengan angka 8 melaju lebih jauh dibandingkan Mobil Biru dengan angka 5.`,

  `Tips Parade Jalan Raya:
BOLEH memasang Bendera Hijau di kedua mobil dan menyusun rapi di Garis Start.
JANGAN lupa Bendera Hijau di mobil kedua atau menumpuk mobil di satu titik yang sama!`,

  `Waktunya praktik balapan dua mobil di laptop atau tablet:
1. Pasang latar Jalan Raya & 2 Mobil. 2. Pasang Bendera Hijau + Maju di tiap mobil. 3. Klik Bendera Hijau dan lihat balapannya!`,

  `Hore! Selamat untuk semua Sutradara Parade Jalan Raya!
Kalian berhasil menggerakkan 2 karakter serempak dan meraih Lencana Sutradara Parade Jalan Raya!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 14 — Parade Jalan Raya!',
  createdAt: '2026-11-14T15:40:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03SiapkanMobil,
  Slide04KodeSendiri,
  Slide05JurusSerempak,
  Slide06AyoTebak,
  Slide07AngkaBalapan,
  Slide08TipsParade,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
