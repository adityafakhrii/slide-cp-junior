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

const SLIDE_ID = 'pertemuan-16-cilukba-kelinci-ajaib';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const ANIM_CSS = `
@keyframes cpj16-shake {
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

const IconArrowRight = ({ size = 26 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path d="M5 14 H21 M15 8 L22 14 L15 20" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const WhiteRabbitSvg = ({
  size = 150,
  ghosted = false,
  style,
}: {
  size?: number;
  ghosted?: boolean;
  style?: CSSProperties;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 150 160"
    fill="none"
    style={{
      transition: 'opacity 320ms ease, transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
      ...style,
    }}
  >
    {!ghosted && <ellipse cx="75" cy="148" rx="40" ry="7" fill="rgba(30,30,44,0.16)" />}
    <ellipse
      cx="54"
      cy="34"
      rx="13"
      ry="30"
      transform="rotate(-10 54 34)"
      fill={ghosted ? 'rgba(255,255,255,0.28)' : CPJ.white}
      stroke={ghosted ? CPJ.lavender : CPJ.charcoal}
      strokeWidth={4}
      strokeDasharray={ghosted ? '7 5' : undefined}
    />
    <ellipse
      cx="96"
      cy="34"
      rx="13"
      ry="30"
      transform="rotate(10 96 34)"
      fill={ghosted ? 'rgba(255,255,255,0.28)' : CPJ.white}
      stroke={ghosted ? CPJ.lavender : CPJ.charcoal}
      strokeWidth={4}
      strokeDasharray={ghosted ? '7 5' : undefined}
    />
    {!ghosted && (
      <>
        <ellipse cx="54" cy="35" rx="6.5" ry="20" transform="rotate(-10 54 35)" fill="#FBCFE8" />
        <ellipse cx="96" cy="35" rx="6.5" ry="20" transform="rotate(10 96 35)" fill="#FBCFE8" />
      </>
    )}
    <circle
      cx="110"
      cy="126"
      r="12"
      fill={ghosted ? 'rgba(255,255,255,0.22)' : CPJ.white}
      stroke={ghosted ? CPJ.lavender : CPJ.charcoal}
      strokeWidth={3.6}
      strokeDasharray={ghosted ? '6 5' : undefined}
    />
    <ellipse
      cx="75"
      cy="115"
      rx="30"
      ry="28"
      fill={ghosted ? 'rgba(255,255,255,0.28)' : CPJ.white}
      stroke={ghosted ? CPJ.lavender : CPJ.charcoal}
      strokeWidth={4}
      strokeDasharray={ghosted ? '7 5' : undefined}
    />
    {!ghosted && <ellipse cx="75" cy="117" rx="17" ry="18" fill="#FCE7F3" />}
    <ellipse
      cx="56"
      cy="141"
      rx="13"
      ry="7"
      fill={ghosted ? 'rgba(255,255,255,0.25)' : CPJ.white}
      stroke={ghosted ? CPJ.lavender : CPJ.charcoal}
      strokeWidth={3.6}
      strokeDasharray={ghosted ? '6 4' : undefined}
    />
    <ellipse
      cx="94"
      cy="141"
      rx="13"
      ry="7"
      fill={ghosted ? 'rgba(255,255,255,0.25)' : CPJ.white}
      stroke={ghosted ? CPJ.lavender : CPJ.charcoal}
      strokeWidth={3.6}
      strokeDasharray={ghosted ? '6 4' : undefined}
    />
    <ellipse
      cx="46"
      cy="108"
      rx="9"
      ry="12"
      transform="rotate(24 46 108)"
      fill={ghosted ? 'rgba(255,255,255,0.25)' : CPJ.white}
      stroke={ghosted ? CPJ.lavender : CPJ.charcoal}
      strokeWidth={3.6}
      strokeDasharray={ghosted ? '5 4' : undefined}
    />
    <ellipse
      cx="104"
      cy="108"
      rx="9"
      ry="12"
      transform="rotate(-24 104 108)"
      fill={ghosted ? 'rgba(255,255,255,0.25)' : CPJ.white}
      stroke={ghosted ? CPJ.lavender : CPJ.charcoal}
      strokeWidth={3.6}
      strokeDasharray={ghosted ? '5 4' : undefined}
    />
    <ellipse
      cx="75"
      cy="74"
      rx="34"
      ry="28"
      fill={ghosted ? 'rgba(255,255,255,0.32)' : CPJ.white}
      stroke={ghosted ? CPJ.lavender : CPJ.charcoal}
      strokeWidth={4}
      strokeDasharray={ghosted ? '7 5' : undefined}
    />
    {!ghosted ? (
      <>
        <circle cx="51" cy="79" r="6" fill="#FBCFE8" />
        <circle cx="99" cy="79" r="6" fill="#FBCFE8" />
        <circle cx="62" cy="69" r="4.5" fill={CPJ.charcoal} />
        <circle cx="88" cy="69" r="4.5" fill={CPJ.charcoal} />
        <circle cx="63.5" cy="67.5" r="1.6" fill={CPJ.white} />
        <circle cx="89.5" cy="67.5" r="1.6" fill={CPJ.white} />
        <polygon points="71,76 79,76 75,81" fill={CPJ.coral} />
        <path d="M68 83 Q75 89 82 83" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
        <path d="M44 73 H32 M44 79 H33 M106 73 H118 M106 79 H117" stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinecap="round" />
      </>
    ) : (
      <>
        <path d="M58 69 Q63 65 68 69" stroke={CPJ.lavender} strokeWidth={3} strokeLinecap="round" fill="none" />
        <path d="M82 69 Q87 65 92 69" stroke={CPJ.lavender} strokeWidth={3} strokeLinecap="round" fill="none" />
        <path d="M114 38 L118 46 L126 49 L118 52 L114 60 L110 52 L102 49 L110 46 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2} />
      </>
    )}
  </svg>
);

const ParkBackdropSvg = ({
  width = 480,
  height = 240,
}: {
  width?: number | string;
  height?: number | string;
}) => (
  <svg width={width} height={height} viewBox="0 0 480 240" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="480" height="240" fill="#DBEAFE" />
    <circle cx="422" cy="40" r="22" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M60 54 C60 44, 76 40, 84 48 C92 38, 114 42, 114 54 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M230 42 C230 34, 244 30, 250 37 C257 29, 276 32, 276 42 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.4} />
    <path d="M0 150 Q140 112 280 148 Q390 174 480 135 V240 H0 Z" fill="#86EFAC" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <path d="M0 178 Q180 155 340 184 Q420 198 480 172 V240 H0 Z" fill="#4ADE80" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <rect x="44" y="96" width="20" height="72" rx="4" fill="#92400E" stroke={CPJ.charcoal} strokeWidth={2.8} />
    <circle cx="54" cy="76" r="36" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="152" cy="198" r="7" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2} />
    <circle cx="152" cy="198" r="3" fill={CPJ.sunny} />
    <circle cx="386" cy="204" r="7" fill={CPJ.lavender} stroke={CPJ.charcoal} strokeWidth={2} />
    <circle cx="386" cy="204" r="3" fill={CPJ.sunny} />
  </svg>
);

const BushForegroundSvg = ({ width = 175 }: { width?: number }) => (
  <svg width={width} height={Math.round(width * 0.56)} viewBox="0 0 180 100" fill="none">
    <path
      d="M16 92 C6 92, 6 62, 28 58 C30 34, 62 24, 82 40 C98 20, 134 26, 140 54 C166 54, 174 88, 156 92 Z"
      fill={CPJ.teal}
      stroke={CPJ.charcoal}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <circle cx="56" cy="70" r="6" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.2} />
    <circle cx="118" cy="66" r="6" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.2} />
    <circle cx="88" cy="56" r="5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.2} />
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

type BlockKind = 'start-tap' | 'start-flag' | 'hide' | 'show';

const ScratchJrBlock = ({
  kind,
  scale = 1,
  activeGlow = false,
}: {
  kind: BlockKind;
  scale?: number;
  activeGlow?: boolean;
}) => {
  const isTrigger = kind === 'start-tap' || kind === 'start-flag';
  const fill = isTrigger ? CPJ.sunny : CPJ.lavender;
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
        filter: activeGlow ? 'drop-shadow(0 0 12px rgba(251, 191, 36, 0.9))' : undefined,
        transform: activeGlow ? 'scale(1.07)' : 'scale(1)',
        transition: 'transform 180ms ease, filter 180ms ease',
      }}
    >
      <svg width={w} height={h} viewBox="0 0 140 120">
        <path d={pathData} fill={fill} stroke={CPJ.charcoal} strokeWidth={5} strokeLinejoin="round" />

        {kind === 'start-tap' && (
          <>
            <circle cx="56" cy="44" r="10.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
            <path d="M38 80 C38 60, 74 60, 74 80 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinejoin="round" />
            <path d="M72 58 L92 73 L85 77 L95 90 L87 94 L77 81 L71 86 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinejoin="round" />
          </>
        )}

        {kind === 'start-flag' && (
          <>
            <line x1="48" y1="30" x2="48" y2="90" stroke={CPJ.charcoal} strokeWidth={5.5} strokeLinecap="round" />
            <path d="M50 33 C68 27, 84 40, 98 35 V62 C84 68, 68 54, 50 61 Z" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinejoin="round" />
          </>
        )}

        {kind === 'hide' && (
          <>
            <circle cx="69" cy="43" r="11" fill="rgba(255,255,255,0.22)" stroke={CPJ.white} strokeWidth={4} strokeDasharray="6 4.5" />
            <path d="M47 84 C47 61, 91 61, 91 84 Z" fill="rgba(255,255,255,0.22)" stroke={CPJ.white} strokeWidth={4} strokeDasharray="7 5" strokeLinejoin="round" />
          </>
        )}

        {kind === 'show' && (
          <>
            <circle cx="69" cy="43" r="11.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} />
            <path d="M47 84 C47 61, 91 61, 91 84 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
          </>
        )}
      </svg>
    </div>
  );
};

// ============================================================================
// SLIDE 01 — Sampul Pertemuan
// ============================================================================
const Slide01Cover: Page = () => {
  const [peeking, setPeeking] = useState(true);

  return (
    <CoverSlide
      title={
        <>
          Cilukba
          <br />
          <Highlight color={CPJ.sunnyBright}>Kelinci Ajaib!</Highlight>
        </>
      }
      subtitle="Main Petak Umpet Pakai Sentuh, Hide & Show"
      previews={[
        {
          label: 'Sentuh',
          borderColor: CPJ.sunny,
          visual: <ScratchJrBlock kind="start-tap" scale={0.72} />,
        },
        {
          label: 'Sembunyi',
          borderColor: CPJ.lavender,
          visual: <ScratchJrBlock kind="hide" scale={0.72} />,
        },
        {
          label: 'Muncul',
          borderColor: CPJ.teal,
          visual: <ScratchJrBlock kind="show" scale={0.72} />,
        },
      ]}
      heroVisual={
        <div style={{ width: '100%', height: '100%', ...centerCol, gap: 20 }}>
          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setPeeking((v) => !v)}
            style={{
              width: 500,
              height: 390,
              borderRadius: 28,
              border: `3.5px solid ${CPJ.charcoal}`,
              position: 'relative',
              overflow: 'hidden',
              padding: 0,
            }}
          >
            <ParkBackdropSvg width="100%" height="100%" />
            <div
              style={{
                position: 'absolute',
                left: 165,
                bottom: peeking ? 54 : -10,
                opacity: peeking ? 1 : 0.25,
                transform: peeking ? 'scale(1)' : 'scale(0.84)',
                transition: 'all 320ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <WhiteRabbitSvg size={185} ghosted={!peeking} />
            </div>
            <div style={{ position: 'absolute', left: 150, bottom: -10, pointerEvents: 'none' }}>
              <BushForegroundSvg width={215} />
            </div>
          </button>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.muted }}>
            {peeking ? 'Klik Taman untuk Sembunyi!' : 'Klik Taman untuk Cilukba!'}
          </span>
        </div>
      }
      mascot="wave"
    />
  );
};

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
              background: '#FEF9C3',
              border: `3.5px solid ${selected === 0 ? CPJ.sunny : CPJ.charcoal}`,
              boxShadow: selected === 0 ? `0 0 0 6px ${CPJ.teal}` : CPJ.softShadow,
              padding: '32px 24px',
              ...centerCol,
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ padding: '6px 22px', borderRadius: 99, background: CPJ.sunny, color: CPJ.charcoal, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
              MISI 1
            </span>
            <ScratchJrBlock kind="start-tap" scale={1.35} />
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
              Sentuh Karakter (Tap)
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
            <div style={{ ...row, gap: 8 }}>
              <ScratchJrBlock kind="hide" scale={1.15} />
              <ScratchJrBlock kind="show" scale={1.15} />
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
              Main Hide &amp; Show!
            </div>
          </button>
        </div>
      }
      descTitle="Misi Hari Ini:"
      bullets={[
        <>
          Kenali blok <InlineHighlight>Sentuh Karakter</InlineHighlight>
        </>,
        <>
          Main pakai <InlineHighlight color={CPJ.lavenderLight}>Hide &amp; Show</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk misi hari ini"
    />
  );
};

// ============================================================================
// SLIDE 03 — Blok Kuning Baru: Sentuh Karakter (Start on Tap)
// ============================================================================
const Slide03SentuhKarakter: Page = () => {
  const [tappedCount, setTappedCount] = useState(0);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Ini Namanya <Highlight color={CPJ.sunnyBright}>Sentuh Karakter!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          <div style={{ ...row, justifyContent: 'center', gap: 28 }}>
            <ScratchJrBlock kind="start-tap" scale={1.45} activeGlow={tappedCount > 0} />
            <div style={{ padding: '16px 28px', borderRadius: 22, background: '#FEF9C3', border: `3px solid ${CPJ.charcoal}` }}>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>Sentuh Karakter</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>(Start on Tap)</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setTappedCount((c) => c + 1)}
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
            <ParkBackdropSvg width="100%" height="100%" />
            <div
              style={{
                position: 'absolute',
                left: '50%',
                bottom: 24,
                transform: `translateX(-50%) ${tappedCount % 2 === 1 ? 'translateY(-22px)' : ''}`,
                transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <WhiteRabbitSvg size={210} />
            </div>
            <div
              style={{
                position: 'absolute',
                right: 24,
                top: 20,
                padding: '10px 22px',
                borderRadius: 99,
                background: CPJ.white,
                border: `3px solid ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              {tappedCount > 0 ? `Klik #${tappedCount}! Jalan!` : 'Klik Kelinci Ini!'}
            </div>
          </button>
        </div>
      }
      descTitle="Start on Tap"
      bullets={[
        <>
          Jalan saat <InlineHighlight>karakter diklik</InlineHighlight>
        </>,
        <>Tidak perlu Bendera Hijau</>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk blok sentuh karakter"
    />
  );
};

// ============================================================================
// SLIDE 04 — Blok Ungu Baru #1: Sembunyi (Hide)
// ============================================================================
const Slide04BlokSembunyi: Page = () => {
  const [isHidden, setIsHidden] = useState(true);

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Blok <Highlight color={CPJ.lavenderLight}>Sembunyi</Highlight> (Hide)
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          <div style={{ ...row, justifyContent: 'center', gap: 28 }}>
            <ScratchJrBlock kind="hide" scale={1.45} />
            <div style={{ padding: '16px 26px', borderRadius: 22, background: '#F3EEFF', border: `3px solid ${CPJ.lavender}` }}>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>Garis Putus-Putus</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>Artinya menghilang!</div>
            </div>
          </div>

          <div style={{ flex: 1, borderRadius: 24, border: `3.5px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
            <ParkBackdropSvg width="100%" height="100%" />
            <div style={{ position: 'absolute', left: '50%', bottom: 20, transform: 'translateX(-50%)' }}>
              <WhiteRabbitSvg size={210} ghosted={isHidden} />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsHidden((v) => !v)}
            className="cpj-card-btn"
            style={{
              padding: '14px 28px',
              borderRadius: 18,
              background: isHidden ? CPJ.lavender : CPJ.white,
              color: isHidden ? CPJ.white : CPJ.charcoal,
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: `0 4px 0 ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            {isHidden ? 'Wuuush! Menghilang (Klik Muncul)' : 'Klik untuk Sembunyi (Hide)!'}
          </button>
        </div>
      }
      descTitle="Blok Sembunyi"
      bullets={[
        <>
          Bikin karakter <InlineHighlight color={CPJ.lavenderLight}>menghilang</InlineHighlight>
        </>,
        <>Ikonnya garis putus-putus</>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk blok sembunyi"
    />
  );
};

// ============================================================================
// SLIDE 05 — Blok Ungu Baru #2: Muncul (Show)
// ============================================================================
const Slide05BlokMuncul: Page = () => {
  const live = useIsActivePage();
  const [popped, setPopped] = useState(true);

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Blok <Highlight color={CPJ.tealLight}>Muncul</Highlight> (Show)
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          <div style={{ ...row, justifyContent: 'center', gap: 28 }}>
            <ScratchJrBlock kind="show" scale={1.45} />
            <div style={{ padding: '16px 26px', borderRadius: 22, background: '#ECFDF5', border: `3px solid ${CPJ.teal}` }}>
              <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>Siluet Putih Penuh</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: CPJ.muted }}>Artinya tampil kembali!</div>
            </div>
          </div>

          <div style={{ flex: 1, borderRadius: 24, border: `3.5px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
            <ParkBackdropSvg width="100%" height="100%" />
            <div
              style={{
                position: 'absolute',
                left: '50%',
                bottom: popped ? 20 : -35,
                transform: 'translateX(-50%)',
                opacity: popped ? 1 : 0.2,
                transition: 'all 320ms cubic-bezier(0.22, 1, 0.36, 1)',
                animation: popped && live ? 'cpj-hop 2s ease-in-out infinite' : undefined,
              }}
            >
              <WhiteRabbitSvg size={210} ghosted={!popped} />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPopped((v) => !v)}
            className="cpj-card-btn"
            style={{
              padding: '14px 28px',
              borderRadius: 18,
              background: popped ? CPJ.teal : CPJ.white,
              color: popped ? CPJ.white : CPJ.charcoal,
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: `0 4px 0 ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            {popped ? 'Cilukba! Muncul Lagi (Klik Umpetin)' : 'Klik untuk Muncul (Show)!'}
          </button>
        </div>
      }
      descTitle="Blok Muncul"
      bullets={[
        <>
          Bikin karakter <InlineHighlight color={CPJ.tealLight}>tampil lagi</InlineHighlight>
        </>,
        <>Ikonnya siluet penuh</>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk blok muncul"
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Pilih Blok yang Benar!
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Blok Mana Bikin Kelinci <Highlight color={CPJ.pinkLight}>Menghilang?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
            <button
              type="button"
              onClick={() => setPicked('A')}
              className="cpj-card-btn"
              style={{
                borderRadius: 28,
                background: picked === 'A' ? '#ECFDF5' : CPJ.white,
                border: `4px solid ${picked === 'A' ? CPJ.teal : CPJ.charcoal}`,
                boxShadow: picked === 'A' ? `0 0 0 6px ${CPJ.teal}` : `0 6px 0 ${CPJ.charcoal}`,
                padding: 28,
                ...centerCol,
                justifyContent: 'space-between',
              }}
            >
              <span style={{ padding: '6px 22px', borderRadius: 99, background: CPJ.sunnyBright, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                PILIHAN A
              </span>
              <ScratchJrBlock kind="hide" scale={1.45} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>Sembunyi (Hide)</span>
            </button>

            <button
              key={shakeKey}
              type="button"
              onClick={() => {
                setPicked('B');
                setShakeKey((k) => k + 1);
              }}
              className="cpj-card-btn"
              style={{
                borderRadius: 28,
                background: picked === 'B' ? '#FEF2F2' : CPJ.white,
                border: `4px solid ${picked === 'B' ? CPJ.coral : CPJ.charcoal}`,
                boxShadow: `0 6px 0 ${CPJ.charcoal}`,
                padding: 28,
                ...centerCol,
                justifyContent: 'space-between',
                animation: picked === 'B' ? 'cpj16-shake 0.35s ease' : undefined,
              }}
            >
              <span style={{ padding: '6px 22px', borderRadius: 99, background: '#F3EEFF', border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                PILIHAN B
              </span>
              <ScratchJrBlock kind="show" scale={1.45} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>Muncul (Show)</span>
            </button>
          </div>

          <div
            style={{
              padding: '16px 24px',
              borderRadius: 20,
              background: picked === 'A' ? '#ECFDF5' : picked === 'B' ? '#FEF2F2' : '#FEF9C3',
              border: `3px solid ${CPJ.charcoal}`,
              ...row,
              justifyContent: 'center',
              gap: 12,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 25,
              fontWeight: 700,
            }}
          >
            {picked === 'A' && <IconCheck size={30} />}
            <span>
              {picked === 'A'
                ? 'Benar! Ikon garis putus-putus membuat kelinci menghilang!'
                : picked === 'B'
                  ? 'Ups! Siluet penuh untuk muncul kembali. Coba pilih A!'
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
        <>Cari ikon putus-putus</>,
      ]}
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
      mascotAlt="Biko bertanya blok sembunyi"
    />
  );
};

// ============================================================================
// SLIDE 07 — Jurus Cilukba: Gabung Sentuh, Hide & Show!
// ============================================================================
const Slide07JurusCilukba: Page = () => {
  const [phase, setPhase] = useState<'idle' | 'tap' | 'hide' | 'show'>('idle');

  useEffect(() => {
    if (phase === 'idle') return;
    if (phase === 'tap') {
      const t = setTimeout(() => setPhase('hide'), 550);
      return () => clearTimeout(t);
    }
    if (phase === 'hide') {
      const t = setTimeout(() => setPhase('show'), 1050);
      return () => clearTimeout(t);
    }
    if (phase === 'show') {
      const t = setTimeout(() => setPhase('idle'), 1500);
      return () => clearTimeout(t);
    }
  }, [phase]);

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Rangkai <Highlight color={CPJ.tealLight}>Sulap Cilukba!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          <div style={{ ...row, justifyContent: 'space-between', gap: 12 }}>
            {[
              { num: '1', label: 'Sentuh Karakter', bg: '#FEF9C3', active: phase === 'tap' },
              { num: '2', label: 'Sembunyi (Hide)', bg: '#F3EEFF', active: phase === 'hide' },
              { num: '3', label: 'Muncul (Show)', bg: '#ECFDF5', active: phase === 'show' },
            ].map((s, i) => (
              <div key={s.num} style={{ flex: 1, ...row, gap: 10 }}>
                <div
                  style={{
                    flex: 1,
                    padding: '16px 18px',
                    borderRadius: 20,
                    background: s.bg,
                    border: `3px solid ${s.active ? CPJ.teal : CPJ.charcoal}`,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 23,
                    fontWeight: 700,
                    textAlign: 'center',
                  }}
                >
                  {s.num}. {s.label}
                </div>
                {i < 2 && <IconArrowRight size={24} />}
              </div>
            ))}
          </div>

          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'center' }}>
            <div style={{ ...centerCol, gap: 20 }}>
              <div style={{ padding: '24px 20px', borderRadius: 24, background: '#F8FAFC', border: `3px solid ${CPJ.charcoal}`, ...row }}>
                <ScratchJrBlock kind="start-tap" scale={1.1} activeGlow={phase === 'tap'} />
                <div style={{ marginLeft: -14 }}>
                  <ScratchJrBlock kind="hide" scale={1.1} activeGlow={phase === 'hide'} />
                </div>
                <div style={{ marginLeft: -14 }}>
                  <ScratchJrBlock kind="show" scale={1.1} activeGlow={phase === 'show'} />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPhase('tap')}
                className="cpj-card-btn"
                style={{
                  padding: '14px 28px',
                  borderRadius: 18,
                  background: CPJ.sunnyBright,
                  border: `3px solid ${CPJ.charcoal}`,
                  boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 24,
                  fontWeight: 700,
                }}
              >
                Klik Kelinci untuk Tes!
              </button>
            </div>

            <button
              type="button"
              onClick={() => setPhase('tap')}
              className="cpj-card-btn"
              style={{
                height: '100%',
                borderRadius: 24,
                border: `3.5px solid ${CPJ.charcoal}`,
                position: 'relative',
                overflow: 'hidden',
                padding: 0,
              }}
            >
              <ParkBackdropSvg width="100%" height="100%" />
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  bottom: 24,
                  transform: `translateX(-50%) ${phase === 'show' ? 'scale(1.08) translateY(-10px)' : 'scale(1)'}`,
                  opacity: phase === 'hide' ? 0.14 : 1,
                  transition: 'all 280ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <WhiteRabbitSvg size={200} ghosted={phase === 'hide'} />
              </div>
              {phase === 'show' && (
                <div
                  style={{
                    position: 'absolute',
                    top: 18,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    padding: '8px 24px',
                    borderRadius: 99,
                    background: CPJ.sunnyBright,
                    border: `3px solid ${CPJ.charcoal}`,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 26,
                    fontWeight: 700,
                  }}
                >
                  Cilukba!
                </div>
              )}
            </button>
          </div>
        </div>
      }
      descTitle="Urutan Cilukba:"
      bullets={[
        <>
          1. <InlineHighlight>Sentuh Karakter</InlineHighlight>
        </>,
        <>
          2. <InlineHighlight color={CPJ.lavenderLight}>Hide</InlineHighlight> lalu <InlineHighlight color={CPJ.tealLight}>Show</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk rangkaian cilukba"
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Jagoan Petak Umpet
// ============================================================================
const Slide08TipsSulap: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia Kelinci <Highlight color={CPJ.sunnyBright}>Tidak Hilang Terus!</Highlight>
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
              BOLEH (CILUKBA!)
            </span>
          </div>

          <div style={{ padding: 20, borderRadius: 22, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, ...row, justifyContent: 'center' }}>
            <ScratchJrBlock kind="start-tap" scale={0.9} />
            <div style={{ marginLeft: -10 }}>
              <ScratchJrBlock kind="hide" scale={0.9} />
            </div>
            <div style={{ marginLeft: -10 }}>
              <ScratchJrBlock kind="show" scale={0.9} />
            </div>
          </div>

          <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, textAlign: 'center' }}>
            Pasang Muncul setelah Sembunyi!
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
              JANGAN (HILANG TERUS!)
            </span>
          </div>

          <div style={{ padding: 20, borderRadius: 22, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, ...row, justifyContent: 'center', gap: 16 }}>
            <div style={{ ...row }}>
              <ScratchJrBlock kind="start-flag" scale={0.9} />
              <div style={{ marginLeft: -10 }}>
                <ScratchJrBlock kind="hide" scale={0.9} />
              </div>
            </div>
            <WhiteRabbitSvg size={95} ghosted />
          </div>

          <div style={{ padding: '16px 20px', borderRadius: 18, background: CPJ.white, border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 23, fontWeight: 700, textAlign: 'center' }}>
            Pakai Sembunyi saja tanpa Muncul!
          </div>
        </div>
      </div>
    }
    descTitle="Tips Sulap:"
    bullets={[
      <>
        Selalu pasang <InlineHighlight color={CPJ.tealLight}>Muncul</InlineHighlight> setelah Sembunyi
      </>,
      <>Gunakan Sentuh Karakter</>,
    ]}
    mascot="detective"
    mascotAlt="Biko detektif memeriksa kode"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Petak Umpet Kelinci Ajaib!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [practicePhase, setPracticePhase] = useState<'ready' | 'hiding' | 'cilukba'>('ready');

  const triggerPractice = () => {
    if (practicePhase !== 'ready') return;
    setPracticePhase('hiding');
    setTimeout(() => setPracticePhase('cilukba'), 900);
    setTimeout(() => setPracticePhase('ready'), 2300);
  };

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Misi <Highlight color={CPJ.sunnyBright}>Cilukba Kelinci!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 24, alignItems: 'center' }}>
          <button
            type="button"
            onClick={triggerPractice}
            className="cpj-card-btn"
            style={{
              height: '100%',
              borderRadius: 24,
              border: `3.5px solid ${CPJ.charcoal}`,
              position: 'relative',
              overflow: 'hidden',
              padding: 0,
            }}
          >
            <ParkBackdropSvg width="100%" height="100%" />
            <div
              style={{
                position: 'absolute',
                left: '50%',
                bottom: 36,
                opacity: practicePhase === 'hiding' ? 0.14 : 1,
                transform: `translateX(-50%) ${practicePhase === 'cilukba' ? 'scale(1.08) translateY(-14px)' : 'scale(1)'}`,
                transition: 'all 260ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <WhiteRabbitSvg size={235} ghosted={practicePhase === 'hiding'} />
            </div>
            <div
              style={{
                position: 'absolute',
                top: 20,
                left: '50%',
                transform: 'translateX(-50%)',
                padding: '10px 24px',
                borderRadius: 99,
                background: practicePhase === 'cilukba' ? CPJ.sunnyBright : CPJ.white,
                border: `3px solid ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 25,
                fontWeight: 700,
              }}
            >
              {practicePhase === 'cilukba' ? 'Cilukba!' : practicePhase === 'hiding' ? 'Menghilang...' : 'Klik Kelinci!'}
            </div>
          </button>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div style={{ padding: '16px 22px', borderRadius: 18, background: '#EFF6FF', border: `2.5px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700, textAlign: 'center' }}>
              Kode Kelinci Putih:
            </div>

            <div style={{ padding: '26px 16px', borderRadius: 22, background: '#F8FAFC', border: `3px solid ${CPJ.charcoal}`, ...row, justifyContent: 'center' }}>
              <ScratchJrBlock kind="start-tap" scale={1.1} activeGlow={practicePhase === 'ready'} />
              <div style={{ marginLeft: -12 }}>
                <ScratchJrBlock kind="hide" scale={1.1} activeGlow={practicePhase === 'hiding'} />
              </div>
              <div style={{ marginLeft: -12 }}>
                <ScratchJrBlock kind="show" scale={1.1} activeGlow={practicePhase === 'cilukba'} />
              </div>
            </div>

            <button
              type="button"
              onClick={triggerPractice}
              className="cpj-card-btn"
              style={{
                padding: '18px 24px',
                borderRadius: 20,
                background: CPJ.sunnyBright,
                border: `3px solid ${CPJ.charcoal}`,
                boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 25,
                fontWeight: 700,
              }}
            >
              Coba Klik Kelinci Sekarang!
            </button>
          </div>
        </div>
      }
      descTitle="Langkah Praktik:"
      bullets={[
        <>
          1. Tambah <InlineHighlight color={CPJ.skyLight}>Kelinci</InlineHighlight> di taman
        </>,
        <>
          2. Rangkai <InlineHighlight>Sentuh + Hide + Show</InlineHighlight>
        </>,
        <>3. Klik kelincinya!</>,
      ]}
      mascot="thumbs-up"
      mascotAlt="Biko menyemangati praktik cilukba"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 16
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Kamu <Highlight color={CPJ.sunnyBright}>Pesulap Cilukba!</Highlight>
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
                <path d="M156 152 L174 222 L142 202 L126 224 L122 160 Z" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
                <circle cx="120" cy="108" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
                <circle cx="120" cy="108" r="68" fill="#FEF9C3" stroke={CPJ.charcoal} strokeWidth={3.5} />
                <ellipse cx="101" cy="64" rx="10" ry="24" transform="rotate(-14 101 64)" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.4} />
                <ellipse cx="139" cy="64" rx="10" ry="24" transform="rotate(14 139 64)" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3.4} />
                <ellipse cx="101" cy="65" rx="4.5" ry="14" transform="rotate(-14 101 65)" fill="#FBCFE8" />
                <ellipse cx="139" cy="65" rx="4.5" ry="14" transform="rotate(14 139 65)" fill="#FBCFE8" />
                <path d="M88 122 L95 72 H145 L152 122 Z" fill={CPJ.charcoal} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
                <rect x="91" y="109" width="58" height="11" rx="3" fill={CPJ.lavender} stroke={CPJ.charcoal} strokeWidth={2.2} />
                <ellipse cx="120" cy="123" rx="50" ry="11" fill={CPJ.charcoal} />
                <path d="M120 77 L124 88 L135 90 L126 97 L129 108 L120 101 L111 108 L114 97 L105 90 L116 88 Z" fill={CPJ.sunny} stroke={CPJ.white} strokeWidth={1.8} strokeLinejoin="round" />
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
            Lencana Pesulap Petak Umpet
          </div>
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>
          Mahir <InlineHighlight>Sentuh Karakter</InlineHighlight>
        </>,
        <>
          Mahir <InlineHighlight color={CPJ.lavenderLight}>Hide &amp; Show</InlineHighlight>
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
  `Selamat datang di Pertemuan 16 — Cilukba Kelinci Ajaib! 🐰
Hari ini kita akan bermain petak umpet interaktif di ScratchJr: kalau kelinci kita diklik, kelincinya bersembunyi lalu muncul lagi!`,

  `Dua misi seru hari ini:
1. Mengenal blok pemicu Kuning baru: Sentuh Karakter (Start on Tap).
2. Menggabungkan blok Ungu Sembunyi (Hide) dan Muncul (Show) untuk main cilukba!`,

  `Blok Kuning Baru — Sentuh Karakter (Start on Tap):
Berbeda dengan Bendera Hijau, kode di belakang blok ini baru berjalan ketika anak-anak menyentuh/mengklik langsung badan Kelincinya di panggung!`,

  `Blok Ungu Baru #1 — Sembunyi (Hide):
Lihat ikonnya bergaris putus-putus! Blok ini menyulap karakter menjadi menghilang dari layar, seperti sedang ngumpet di balik semak.`,

  `Blok Ungu Baru #2 — Muncul (Show):
Ikonnya siluet penuh putih! Setelah bersembunyi, blok Show membuat Kelinci tampil kembali sambil berseru "Cilukba!"`,

  `Permainan Cepat! Ayo tebak bersama:
Blok mana untuk bikin Kelinci menghilang — Pilihan A (Garis putus-putus / Sembunyi) atau Pilihan B (Siluet penuh / Muncul)?`,

  `Jurus Cilukba Ajaib!
Rangkai 3 blok berurutan: 1. Sentuh Karakter (Kuning) -> 2. Sembunyi/Hide (Ungu) -> 3. Muncul/Show (Ungu). Coba klik Kelinci di layar untuk melihat aksinya!`,

  `Tips Jagoan Petak Umpet:
BOLEH pasang blok Muncul setelah Sembunyi dan klik badan kelinci langsung.
JANGAN pasang Sembunyi sendirian tanpa Muncul (nanti kelincinya hilang terus!), atau salah pakai Bendera Hijau padahal maunya diklik!`,

  `Waktunya Misi Praktik Cilukba Kelinci Ajaib:
1. Tambah karakter Kelinci di taman. 2. Rangkai Sentuh + Sembunyi + Muncul. 3. Klik Kelincinya dan mainkan cilukba berulang kali!`,

  `Selamat untuk semua Pesulap Cilukba! 🎉
Hari ini kalian berhasil meraih Lencana Pesulap Petak Umpet karena mahir memakai Sentuh Karakter, Hide, & Show!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 16 — Cilukba Kelinci Ajaib!',
  createdAt: '2026-11-14T15:54:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03SentuhKarakter,
  Slide04BlokSembunyi,
  Slide05BlokMuncul,
  Slide06AyoTebak,
  Slide07JurusCilukba,
  Slide08TipsSulap,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
