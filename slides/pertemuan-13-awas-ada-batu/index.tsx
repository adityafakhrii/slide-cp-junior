import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react';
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

const SLIDE_ID = 'pertemuan-13-awas-ada-batu';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const ANIM_CSS = `
@keyframes cpj13-shake {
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

const IconQuestion = ({ size = 48 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="20" fill={CPJ.sunnyLight} stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M18 19 C18 14.5, 29 14.5, 29 19.5 C29 23, 24 24, 24 28" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
    <circle cx="24" cy="34.5" r="2.4" fill={CPJ.charcoal} />
  </svg>
);

const IconWarning = ({ size = 34 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <path d="M18 5 L33 30 H3 Z" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
    <path d="M18 14 V22" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" />
    <circle cx="18" cy="26" r="1.8" fill={CPJ.charcoal} />
  </svg>
);

const TicCatSvg = ({
  size = 140,
  waving = false,
  confused = false,
  spinDeg = 0,
  style,
}: {
  size?: number;
  waving?: boolean;
  confused?: boolean;
  spinDeg?: number;
  style?: CSSProperties;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 140 140"
    fill="none"
    style={{
      transform: `rotate(${spinDeg}deg)`,
      transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
      ...style,
    }}
  >
    <ellipse cx="70" cy="126" rx="34" ry="7" fill="rgba(30,30,44,0.14)" />
    <path
      d="M96 98 C118 96, 126 76, 114 66 C106 60, 100 68, 104 75 C106 80, 100 88, 92 88"
      fill={CPJ.orange}
      stroke={CPJ.charcoal}
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <ellipse cx="56" cy="118" rx="11" ry="7" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="84" cy="118" rx="11" ry="7" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="70" cy="95" rx="27" ry="24" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} />
    <ellipse cx="70" cy="97" rx="16" ry="15" fill="#FEF9C3" />
    <path
      d={waving ? 'M44 82 C26 74, 22 58, 30 52 C37 47, 45 58, 46 72' : 'M45 86 C32 90, 32 104, 42 104 C48 104, 50 96, 48 88'}
      fill={CPJ.orange}
      stroke={CPJ.charcoal}
      strokeWidth={3.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M94 86 C107 90, 107 104, 97 104 C91 104, 89 96, 91 88"
      fill={CPJ.orange}
      stroke={CPJ.charcoal}
      strokeWidth={3.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M38 50 L36 18 L60 36 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
    <path d="M42 44 L41 25 L54 36 Z" fill="#FDBA74" />
    <path d="M102 50 L104 18 L80 36 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
    <path d="M98 44 L99 25 L86 36 Z" fill="#FDBA74" />
    <ellipse cx="70" cy="57" rx="34" ry="29" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} />
    <path d="M64 31 V39 M70 29 V41 M76 31 V39" stroke="#C2410C" strokeWidth={3.5} strokeLinecap="round" />
    <ellipse cx="70" cy="66" rx="22" ry="15" fill={CPJ.white} />
    <circle cx="57" cy="53" r="5" fill={CPJ.charcoal} />
    <circle cx="83" cy="53" r="5" fill={CPJ.charcoal} />
    <circle cx="58.5" cy="51.2" r="1.8" fill={CPJ.white} />
    <circle cx="84.5" cy="51.2" r="1.8" fill={CPJ.white} />
    <polygon points="66,60 74,60 70,65" fill={CPJ.coral} />
    {confused ? (
      <path d="M62 71 Q70 65 78 71" stroke={CPJ.coral} strokeWidth={3.2} strokeLinecap="round" fill="none" />
    ) : (
      <path d="M62 67 Q70 74 78 67" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" fill="none" />
    )}
    <path
      d="M42 58 L28 55 M42 64 L27 66 M98 58 L112 55 M98 64 L113 66"
      stroke={CPJ.charcoal}
      strokeWidth={2.8}
      strokeLinecap="round"
    />
  </svg>
);

const RockBoulderSvg = ({ size = 95 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <ellipse cx="50" cy="86" rx="38" ry="8" fill="rgba(30,30,44,0.18)" />
    <path
      d="M14 78 L18 42 L38 22 L68 24 L86 48 L84 78 C84 82, 14 82, 14 78 Z"
      fill="#94A3B8"
      stroke={CPJ.charcoal}
      strokeWidth={4.2}
      strokeLinejoin="round"
    />
    <path d="M22 72 L26 46 L42 30 L58 32 L48 54 L44 72 Z" fill="#CBD5E1" />
    <path d="M56 54 L66 44 M62 64 L74 58" stroke="#64748B" strokeWidth={3.2} strokeLinecap="round" />
  </svg>
);

const PlaygroundBackdropSvg = ({
  width = 420,
  height = 240,
}: {
  width?: number | string;
  height?: number | string;
}) => (
  <svg width={width} height={height} viewBox="0 0 420 240" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <rect x="0" y="0" width="420" height="240" fill="#BAE6FD" />
    <circle cx="358" cy="48" r="24" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M48 56 C40 56, 38 44, 46 40 C48 30, 62 28, 69 34 C77 30, 88 36, 86 45 C92 48, 90 56, 82 56 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.5} />
    <path d="M188 44 C182 44, 180 35, 187 32 C189 24, 200 23, 206 28 C213 24, 222 29, 220 36 C225 38, 223 44, 217 44 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.2} />
    <path d="M0 156 Q110 128 220 152 Q320 174 420 144 V240 H0 Z" fill="#4ADE80" stroke={CPJ.charcoal} strokeWidth={3} />
    <path d="M0 178 Q160 162 420 178 V240 H0 Z" fill="#22C55E" />
    <rect x="46" y="106" width="16" height="58" rx="4" fill="#B45309" stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="54" cy="92" r="28" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="38" cy="100" r="18" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="70" cy="100" r="18" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={3} />
    <circle cx="136" cy="196" r="5" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={2} />
    <circle cx="248" cy="206" r="5" fill={CPJ.coral} stroke={CPJ.charcoal} strokeWidth={2} />
  </svg>
);

const ScratchJrActionBlock = ({
  kind,
  stepNum = 1,
  scale = 1,
  highlightNumber = false,
  onClick,
}: {
  kind: 'green-flag' | 'move-right' | 'jump' | 'turn-right' | 'turn-left';
  stepNum?: number;
  scale?: number;
  highlightNumber?: boolean;
  onClick?: () => void;
}) => {
  const isFlag = kind === 'green-flag';
  const fill = isFlag ? CPJ.sunny : CPJ.sky;
  const width = Math.round(136 * scale);
  const height = Math.round((isFlag ? 118 : 138) * scale);

  const bodyPath = isFlag
    ? 'M32 10 H106 C112 10, 116 14, 116 20 V42 C126 42, 130 48, 130 57 C130 66, 126 72, 116 72 V96 C116 102, 112 106, 106 106 H32 C16 106, 8 88, 8 58 C8 28, 16 10, 32 10 Z'
    : 'M14 10 H106 C112 10, 116 14, 116 20 V42 C126 42, 130 48, 130 57 C130 66, 126 72, 116 72 V96 C116 102, 112 106, 106 106 H14 C10 106, 8 102, 8 96 V72 C18 72, 22 66, 22 57 C22 48, 18 42, 8 42 V20 C8 14, 10 10, 14 10 Z';

  const svgBody = (
    <svg width={width} height={Math.round(118 * scale)} viewBox="0 0 136 118" fill="none">
      <path d={bodyPath} fill={fill} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />

      {kind === 'green-flag' && (
        <>
          <rect x="44" y="27" width="7" height="62" rx="3.5" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} />
          <circle cx="47.5" cy="25" r="4.5" fill={CPJ.teal} stroke={CPJ.charcoal} strokeWidth={2.4} />
          <path
            d="M51 30 C64 25, 76 37, 94 31 L90 58 C75 63, 64 52, 51 56 Z"
            fill={CPJ.teal}
            stroke={CPJ.charcoal}
            strokeWidth={3.2}
            strokeLinejoin="round"
          />
        </>
      )}

      {kind === 'move-right' && (
        <path
          d="M36 47 H70 V32 L100 58 L70 84 V69 H36 Z"
          fill={CPJ.white}
          stroke={CPJ.charcoal}
          strokeWidth={3.6}
          strokeLinejoin="round"
        />
      )}

      {kind === 'jump' && (
        <>
          <path d="M36 78 C42 28, 76 26, 86 64" fill="none" stroke={CPJ.white} strokeWidth={11} strokeLinecap="round" />
          <path d="M72 60 L88 80 L99 55 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={3} strokeLinejoin="round" />
        </>
      )}

      {kind === 'turn-right' && (
        <>
          <path d="M44 50 C52 28, 86 28, 88 54" fill="none" stroke={CPJ.white} strokeWidth={10} strokeLinecap="round" />
          <path d="M74 52 L90 73 L100 50 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
        </>
      )}

      {kind === 'turn-left' && (
        <>
          <path d="M90 50 C82 28, 48 28, 46 54" fill="none" stroke={CPJ.white} strokeWidth={10} strokeLinecap="round" />
          <path d="M34 50 L44 73 L60 52 Z" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.8} strokeLinejoin="round" />
        </>
      )}
    </svg>
  );

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        userSelect: 'none',
      }}
    >
      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          className="cpj-card-btn"
          style={{ background: 'transparent', border: 'none', padding: 0, display: 'block' }}
        >
          {svgBody}
        </button>
      ) : (
        svgBody
      )}

      {!isFlag && (
        <div
          style={{
            marginTop: Math.round(-16 * scale),
            minWidth: Math.round(52 * scale),
            height: Math.round(36 * scale),
            borderRadius: Math.round(12 * scale),
            background: CPJ.white,
            border: `${highlightNumber ? 4 : 3}px solid ${highlightNumber ? CPJ.sunny : CPJ.charcoal}`,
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
const Slide01Cover: Page = () => {
  const live = useIsActivePage();

  return (
    <CoverSlide
      title={
        <>
          Awas Ada
          <br />
          <Highlight color={CPJ.sunnyBright}>Batu!</Highlight>
        </>
      }
      subtitle="Kombinasi Blok Jalan, Lompat & Berputar"
      previews={[
        {
          label: 'Lompat',
          borderColor: CPJ.sky,
          visual: <ScratchJrActionBlock kind="jump" stepNum={4} scale={0.62} />,
        },
        {
          label: 'Berputar',
          borderColor: CPJ.teal,
          visual: <ScratchJrActionBlock kind="turn-right" stepNum={12} scale={0.62} />,
        },
        {
          label: 'Batu',
          borderColor: CPJ.coral,
          visual: <RockBoulderSvg size={82} />,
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
            <PlaygroundBackdropSvg width="100%" height="100%" />
            <svg width="100%" height="100%" viewBox="0 0 440 280" style={{ position: 'absolute', inset: 0 }}>
              <path d="M60 220 Q220 28 380 220" fill="none" stroke={CPJ.sunny} strokeWidth={8} strokeDasharray="12 10" strokeLinecap="round" />
            </svg>
            <div style={{ position: 'absolute', left: '50%', bottom: 20, transform: 'translateX(-50%)' }}>
              <RockBoulderSvg size={120} />
            </div>
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: 24,
                transform: 'translateX(-50%)',
                animation: live ? 'cpj-hop 2s ease-in-out infinite' : undefined,
              }}
            >
              <TicCatSvg size={145} waving />
            </div>
          </div>

          <div style={{ ...row, gap: 0 }}>
            <ScratchJrActionBlock kind="green-flag" scale={0.72} />
            <div style={{ marginLeft: -8 }}>
              <ScratchJrActionBlock kind="move-right" stepNum={2} scale={0.72} />
            </div>
            <div style={{ marginLeft: -8 }}>
              <ScratchJrActionBlock kind="jump" stepNum={4} scale={0.72} />
            </div>
            <div style={{ marginLeft: -8 }}>
              <ScratchJrActionBlock kind="turn-right" stepNum={12} scale={0.72} />
            </div>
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
            <span
              style={{
                padding: '6px 22px',
                borderRadius: 99,
                background: CPJ.sky,
                color: CPJ.white,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              MISI 1
            </span>
            <div style={{ ...row, gap: 14 }}>
              <ScratchJrActionBlock kind="jump" stepNum={2} scale={1.1} />
              <ScratchJrActionBlock kind="turn-right" stepNum={12} scale={1.1} />
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
              Blok Lompat &amp; Berputar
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
            <span
              style={{
                padding: '6px 22px',
                borderRadius: 99,
                background: CPJ.teal,
                color: CPJ.white,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              MISI 2
            </span>
            <div
              style={{
                width: 280,
                height: 215,
                borderRadius: 22,
                border: `3.5px solid ${CPJ.charcoal}`,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <PlaygroundBackdropSvg width="100%" height="100%" />
              <div style={{ position: 'absolute', left: '50%', bottom: 10, transform: 'translateX(-50%)' }}>
                <RockBoulderSvg size={92} />
              </div>
              <div style={{ position: 'absolute', left: '50%', top: 14, transform: 'translateX(-50%)' }}>
                <TicCatSvg size={105} waving />
              </div>
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
              Lewati Batu Rintangan!
            </div>
          </button>
        </div>
      }
      descTitle="Misi Hari Ini:"
      bullets={[
        <>
          Kenali blok <InlineHighlight color={CPJ.skyLight}>Lompat</InlineHighlight>
        </>,
        <>
          Kenali blok <InlineHighlight color={CPJ.tealLight}>Berputar</InlineHighlight>
        </>,
        <>Lewati batu di taman!</>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk misi hari ini"
    />
  );
};

// ============================================================================
// SLIDE 03 — Blok Biru Baru #1: Lompat (Jump)
// ============================================================================
const Slide03BlokLompat: Page = () => {
  const [jumping, setJumping] = useState(false);

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Ini Namanya Blok <Highlight color={CPJ.sunnyBright}>Lompat!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', ...centerCol, justifyContent: 'space-between' }}>
          <div style={{ ...row, alignItems: 'center', gap: 48 }}>
            <ScratchJrActionBlock
              kind="jump"
              stepNum={2}
              scale={1.7}
              onClick={() => {
                setJumping(true);
                window.setTimeout(() => setJumping(false), 620);
              }}
            />

            <div
              style={{
                width: 480,
                height: 360,
                borderRadius: 28,
                background: '#ECFDF5',
                border: `3.5px solid ${CPJ.charcoal}`,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 74, background: '#4ADE80', borderTop: `3px solid ${CPJ.charcoal}` }} />
              <svg width="480" height="360" viewBox="0 0 480 360" style={{ position: 'absolute', inset: 0 }}>
                <path d="M90 270 Q240 42 390 270" fill="none" stroke={CPJ.sunny} strokeWidth={9} strokeDasharray="12 10" strokeLinecap="round" />
              </svg>
              <div style={{ position: 'absolute', left: '50%', bottom: 28, transform: 'translateX(-50%)' }}>
                <RockBoulderSvg size={108} />
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  bottom: jumping ? 180 : 130,
                  transform: 'translateX(-50%)',
                  transition: 'bottom 300ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <TicCatSvg size={145} waving />
              </div>
            </div>
          </div>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => {
              setJumping(true);
              window.setTimeout(() => setJumping(false), 620);
            }}
            style={{
              padding: '14px 34px',
              borderRadius: 18,
              background: CPJ.sky,
              color: CPJ.white,
              border: `2.5px solid ${CPJ.charcoal}`,
              boxShadow: `0 4px 0 ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 25,
              fontWeight: 700,
            }}
          >
            {jumping ? 'Hap! Kucing Tic Melompat!' : 'Klik untuk Coba Lompat!'}
          </button>
        </div>
      }
      descTitle="Blok Lompat"
      bullets={[
        <>
          Naik lalu <InlineHighlight color={CPJ.skyLight}>turun lagi</InlineHighlight>
        </>,
        <>
          Cocok lewati <InlineHighlight>batu</InlineHighlight>
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk blok lompat"
    />
  );
};

// ============================================================================
// SLIDE 04 — Blok Biru Baru #2: Berputar (Turn)
// ============================================================================
const Slide04BlokBerputar: Page = () => {
  const [spinDeg, setSpinDeg] = useState(0);

  return (
    <StandardSlide
      theme="mintSky"
      title={
        <>
          Ini Namanya Blok <Highlight color={CPJ.tealLight}>Berputar!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          <div style={{ ...row, justifyContent: 'space-around', alignItems: 'center' }}>
            <div style={{ ...centerCol, gap: 10 }}>
              <ScratchJrActionBlock
                kind="turn-right"
                stepNum={12}
                scale={1.35}
                onClick={() => setSpinDeg((d) => d + 360)}
              />
              <button
                type="button"
                className="cpj-card-btn"
                onClick={() => setSpinDeg((d) => d + 360)}
                style={{
                  padding: '10px 24px',
                  borderRadius: 16,
                  background: CPJ.sky,
                  color: CPJ.white,
                  border: `2.5px solid ${CPJ.charcoal}`,
                  boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                Putar Kanan
              </button>
            </div>

            <div style={{ ...centerCol, gap: 10 }}>
              <ScratchJrActionBlock
                kind="turn-left"
                stepNum={12}
                scale={1.35}
                onClick={() => setSpinDeg((d) => d - 360)}
              />
              <button
                type="button"
                className="cpj-card-btn"
                onClick={() => setSpinDeg((d) => d - 360)}
                style={{
                  padding: '10px 24px',
                  borderRadius: 16,
                  background: CPJ.teal,
                  color: CPJ.white,
                  border: `2.5px solid ${CPJ.charcoal}`,
                  boxShadow: `0 4px 0 ${CPJ.charcoal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                Putar Kiri
              </button>
            </div>
          </div>

          <div
            style={{
              flex: 1,
              borderRadius: 26,
              background: '#FEF9C3',
              border: `3px solid ${CPJ.charcoal}`,
              ...centerCol,
            }}
          >
            <TicCatSvg size={220} waving spinDeg={spinDeg} />
          </div>
        </div>
      }
      descTitle="Blok Berputar"
      bullets={[
        <>
          Putar ke <InlineHighlight color={CPJ.skyLight}>kanan</InlineHighlight> atau <InlineHighlight color={CPJ.tealLight}>kiri</InlineHighlight>
        </>,
        <>
          Angka <InlineHighlight>12</InlineHighlight> = putar penuh
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk blok berputar"
    />
  );
};

// ============================================================================
// SLIDE 05 — Jurus Kombinasi: Jalan, Lompat & Berputar!
// ============================================================================
const Slide05JurusKombinasi: Page = () => {
  const [activeStep, setActiveStep] = useState<1 | 2 | 3>(2);

  const steps: Array<{ num: 1 | 2 | 3; color: string; soft: string; label: string }> = [
    { num: 1, color: CPJ.sky, soft: '#EFF6FF', label: 'Jalan dekat batu' },
    { num: 2, color: CPJ.sunny, soft: '#FEF9C3', label: 'Lompat atas batu!' },
    { num: 3, color: CPJ.teal, soft: '#ECFDF5', label: 'Berputar gembira!' },
  ];

  return (
    <StandardSlide
      theme="lavenderPeach"
      title={
        <>
          Jurus <Highlight color={CPJ.lavenderLight}>Jalan, Lompat &amp; Berputar!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
          <div style={{ ...row, justifyContent: 'space-between', gap: 14 }}>
            {steps.map((s, idx) => {
              const active = activeStep === s.num;
              return (
                <Fragment key={s.num}>
                  <button
                    type="button"
                    className="cpj-card-btn"
                    onClick={() => setActiveStep(s.num)}
                    style={{
                      flex: 1,
                      height: 150,
                      borderRadius: 24,
                      background: s.soft,
                      border: `3.5px solid ${CPJ.charcoal}`,
                      boxShadow: active ? `0 0 0 5px ${CPJ.sunny}, 0 5px 0 ${CPJ.charcoal}` : `0 5px 0 ${CPJ.charcoal}`,
                      padding: '16px 20px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      textAlign: 'left',
                    }}
                  >
                    <span
                      style={{
                        padding: '4px 14px',
                        borderRadius: 99,
                        background: s.color,
                        color: s.color === CPJ.sunny ? CPJ.charcoal : CPJ.white,
                        border: `2px solid ${CPJ.charcoal}`,
                        fontFamily: 'var(--osd-font-display)',
                        fontSize: 19,
                        fontWeight: 700,
                      }}
                    >
                      Langkah {s.num}
                    </span>
                    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700 }}>{s.label}</span>
                  </button>
                  {idx < 2 && <IconArrowRight size={28} />}
                </Fragment>
              );
            })}
          </div>

          <div
            style={{
              flex: 1,
              borderRadius: 26,
              background: '#F8FAFC',
              border: `3px solid ${CPJ.charcoal}`,
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.muted }}>
              Rangkaian Kode Lengkap:
            </div>
            <div style={{ ...row, justifyContent: 'center', gap: 0 }}>
              <ScratchJrActionBlock kind="green-flag" scale={1.15} />
              <div style={{ marginLeft: -12, outline: activeStep === 1 ? `5px solid ${CPJ.sunny}` : 'none', borderRadius: 18 }}>
                <ScratchJrActionBlock kind="move-right" stepNum={2} scale={1.15} onClick={() => setActiveStep(1)} />
              </div>
              <div style={{ marginLeft: -12, outline: activeStep === 2 ? `5px solid ${CPJ.sunny}` : 'none', borderRadius: 18 }}>
                <ScratchJrActionBlock kind="jump" stepNum={4} scale={1.15} onClick={() => setActiveStep(2)} />
              </div>
              <div style={{ marginLeft: -12, outline: activeStep === 3 ? `5px solid ${CPJ.teal}` : 'none', borderRadius: 18 }}>
                <ScratchJrActionBlock kind="turn-right" stepNum={12} scale={1.15} onClick={() => setActiveStep(3)} />
              </div>
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
              {activeStep === 1 && 'Langkah 1: Maju 2 kotak ke depan batu!'}
              {activeStep === 2 && 'Langkah 2: Lompat tinggi 4 melewati atas batu!'}
              {activeStep === 3 && 'Langkah 3: Berputar penuh 12 tanda berhasil!'}
            </div>
          </div>
        </div>
      }
      descTitle="Jurus Kombinasi:"
      bullets={[
        <>
          1. <InlineHighlight color={CPJ.skyLight}>Jalan</InlineHighlight> ke batu
        </>,
        <>
          2. <InlineHighlight>Lompat</InlineHighlight> atas batu
        </>,
        <>
          3. <InlineHighlight color={CPJ.tealLight}>Berputar</InlineHighlight> gembira
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk rangkaian kombinasi"
    />
  );
};

// ============================================================================
// SLIDE 06 — Permainan Cepat: Blok Apa untuk Lewati Batu?
// ============================================================================
const Slide06AyoTebak: Page = () => {
  const [choice, setChoice] = useState<'A' | 'B' | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          Blok Apa untuk <Highlight color={CPJ.pinkLight}>Lewati Batu?</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div
            style={{
              height: 155,
              borderRadius: 24,
              background: '#F8FAFC',
              border: `3px solid ${CPJ.charcoal}`,
              padding: '14px 24px',
              display: 'grid',
              gridTemplateColumns: '1.1fr 1fr',
              gap: 24,
              alignItems: 'center',
            }}
          >
            <div style={{ height: 122, borderRadius: 16, border: `2.5px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
              <PlaygroundBackdropSvg width="100%" height="100%" />
              <div
                style={{
                  position: 'absolute',
                  left: choice === 'A' ? '64%' : '26%',
                  top: choice === 'A' ? '26%' : '56%',
                  transform: 'translate(-50%, -50%)',
                  transition: 'left 450ms ease, top 450ms ease',
                }}
              >
                <TicCatSvg size={86} waving />
              </div>
              <div style={{ position: 'absolute', left: '54%', bottom: 6, transform: 'translateX(-50%)' }}>
                <RockBoulderSvg size={64} />
              </div>
            </div>

            <div style={{ ...row, justifyContent: 'center', gap: 14 }}>
              <ScratchJrActionBlock kind="green-flag" scale={0.85} />
              <IconArrowRight size={32} />
              {choice === 'A' ? (
                <ScratchJrActionBlock kind="jump" stepNum={4} scale={0.85} />
              ) : (
                <div
                  style={{
                    width: 112,
                    height: 98,
                    borderRadius: 20,
                    background: '#FEF9C3',
                    border: `3.5px dashed ${CPJ.coral}`,
                    ...centerCol,
                  }}
                >
                  <IconQuestion size={50} />
                </div>
              )}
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
              <span style={{ padding: '6px 22px', borderRadius: 99, background: '#ECFDF5', border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                PILIHAN A
              </span>
              <ScratchJrActionBlock kind="jump" stepNum={4} scale={1.15} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>Blok Lompat</span>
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
                animation: choice === 'B' ? 'cpj13-shake 380ms ease' : undefined,
              }}
            >
              <span style={{ padding: '6px 22px', borderRadius: 99, background: '#EFF6FF', border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700 }}>
                PILIHAN B
              </span>
              <ScratchJrActionBlock kind="turn-right" stepNum={12} scale={1.15} />
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700 }}>Blok Berputar</span>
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
                ? 'Tepat! Blok Lompat bikin Kucing Tic melewati atas batu!'
                : choice === 'B'
                  ? 'Kalau berputar saja, batunya belum terlewati. Coba pilih A!'
                  : 'Pilih blok yang benar untuk melompati batu!'}
            </span>
          </div>
        </div>
      }
      descTitle="Ayo Tebak!"
      bullets={[
        <>
          Pilih <InlineHighlight color={CPJ.tealLight}>A atau B</InlineHighlight>
        </>,
        <>Bantu Tic lewati batu</>,
      ]}
      mascot={choice === 'A' ? 'thumbs-up' : 'thinking'}
      mascotAlt="Biko bertanya blok untuk melewati batu"
    />
  );
};

// ============================================================================
// SLIDE 07 — Rahasia Angka: Atur Tinggi Lompatan!
// ============================================================================
const Slide07TinggiLompatan: Page = () => {
  const [selectedHeight, setSelectedHeight] = useState<'2' | '5'>('5');

  return (
    <StandardSlide
      theme="mintRose"
      title={
        <>
          Atur <Highlight color={CPJ.tealLight}>Tinggi Lompatan!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setSelectedHeight('2')}
            style={{
              flex: 1,
              borderRadius: 26,
              background: '#EFF6FF',
              border: `3.5px solid ${CPJ.charcoal}`,
              boxShadow: selectedHeight === '2' ? `0 0 0 6px ${CPJ.sunny}, 0 6px 0 ${CPJ.charcoal}` : `0 6px 0 ${CPJ.sky}`,
              padding: '18px 28px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 0.9fr',
              alignItems: 'center',
              gap: 20,
              textAlign: 'left',
            }}
          >
            <div style={{ ...row, gap: 18 }}>
              <ScratchJrActionBlock kind="jump" stepNum={2} scale={1.0} highlightNumber />
              <div>
                <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>Angka Kecil (2)</div>
                <div style={{ fontSize: 21, fontWeight: 700, color: CPJ.muted }}>Lompat Pendek</div>
              </div>
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700 }}>Untuk batu kecil</div>
            <div style={{ height: 170, borderRadius: 20, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 38, background: '#86EFAC', borderTop: `2.5px solid ${CPJ.charcoal}` }} />
              <div style={{ position: 'absolute', left: '50%', bottom: 16, transform: 'translateX(-50%)' }}>
                <RockBoulderSvg size={48} />
              </div>
              <div style={{ position: 'absolute', left: '50%', bottom: 66, transform: 'translateX(-50%)' }}>
                <TicCatSvg size={82} waving />
              </div>
            </div>
          </button>

          <button
            type="button"
            className="cpj-card-btn"
            onClick={() => setSelectedHeight('5')}
            style={{
              flex: 1,
              borderRadius: 26,
              background: '#ECFDF5',
              border: `3.5px solid ${CPJ.charcoal}`,
              boxShadow: selectedHeight === '5' ? `0 0 0 6px ${CPJ.sunny}, 0 6px 0 ${CPJ.charcoal}` : `0 6px 0 ${CPJ.teal}`,
              padding: '18px 28px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 0.9fr',
              alignItems: 'center',
              gap: 20,
              textAlign: 'left',
            }}
          >
            <div style={{ ...row, gap: 18 }}>
              <ScratchJrActionBlock kind="jump" stepNum={5} scale={1.0} highlightNumber />
              <div>
                <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>Angka Besar (5)</div>
                <div style={{ fontSize: 21, fontWeight: 700, color: CPJ.muted }}>Lompat Tinggi!</div>
              </div>
            </div>
            <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700 }}>Lewati batu besar!</div>
            <div style={{ height: 170, borderRadius: 20, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 38, background: '#4ADE80', borderTop: `2.5px solid ${CPJ.charcoal}` }} />
              <svg width="100%" height="100%" viewBox="0 0 240 170" style={{ position: 'absolute', inset: 0 }}>
                <path d="M36 130 Q120 12 204 130" fill="none" stroke={CPJ.sunny} strokeWidth={5} strokeDasharray="8 8" />
              </svg>
              <div style={{ position: 'absolute', left: '50%', bottom: 14, transform: 'translateX(-50%)' }}>
                <RockBoulderSvg size={70} />
              </div>
              <div style={{ position: 'absolute', left: '50%', top: 10, transform: 'translateX(-50%)' }}>
                <TicCatSvg size={82} waving />
              </div>
            </div>
          </button>
        </div>
      }
      descTitle="Tinggi Lompatan:"
      bullets={[
        <>
          Angka <InlineHighlight color={CPJ.skyLight}>kecil</InlineHighlight> = pendek
        </>,
        <>
          Angka <InlineHighlight color={CPJ.tealLight}>besar</InlineHighlight> = tinggi
        </>,
      ]}
      mascot="point-left"
      mascotAlt="Biko menunjuk perbedaan tinggi lompatan"
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Jagoan Melewati Rintangan
// ============================================================================
const Slide08TipsAksi: Page = () => (
  <StandardSlide
    theme="skySunny"
    title={
      <>
        Rahasia Mulus <Highlight color={CPJ.sunnyBright}>Lewati Batu!</Highlight>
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
              BOLEH (MULUS!)
            </span>
          </div>

          <div style={{ height: 270, borderRadius: 22, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 55, background: '#86EFAC', borderTop: `3px solid ${CPJ.charcoal}` }} />
            <svg width="100%" height="100%" viewBox="0 0 420 270" style={{ position: 'absolute', inset: 0 }}>
              <path d="M70 210 Q210 15 350 210" fill="none" stroke={CPJ.teal} strokeWidth={7} strokeDasharray="10 10" />
            </svg>
            <div style={{ position: 'absolute', left: '50%', bottom: 20, transform: 'translateX(-50%)' }}>
              <RockBoulderSvg size={92} />
            </div>
            <div style={{ position: 'absolute', left: '50%', top: 18, transform: 'translateX(-50%)' }}>
              <TicCatSvg size={115} waving />
            </div>
          </div>

          <div
            style={{
              padding: '16px 20px',
              borderRadius: 18,
              background: CPJ.white,
              border: `2.5px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
              textAlign: 'center',
            }}
          >
            Lompat Tinggi melewati batu!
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
              JANGAN (KENA BATU!)
            </span>
          </div>

          <div style={{ height: 270, borderRadius: 22, background: CPJ.white, border: `3px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 55, background: '#FED7AA', borderTop: `3px solid ${CPJ.charcoal}` }} />
            <div style={{ position: 'absolute', left: '56%', bottom: 20, transform: 'translateX(-50%)' }}>
              <RockBoulderSvg size={102} />
            </div>
            <div style={{ position: 'absolute', left: '34%', bottom: 32, transform: 'translateX(-50%)' }}>
              <TicCatSvg size={115} confused />
            </div>
            <div style={{ position: 'absolute', left: '46%', top: 55 }}>
              <IconWarning size={40} />
            </div>
          </div>

          <div
            style={{
              padding: '16px 20px',
              borderRadius: 18,
              background: CPJ.white,
              border: `2.5px solid ${CPJ.charcoal}`,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 24,
              fontWeight: 700,
              textAlign: 'center',
            }}
          >
            Lompat pendek bisa menabrak!
          </div>
        </div>
      </div>
    }
    descTitle="Tips Aksi:"
    bullets={[
      <>
        Tambah <InlineHighlight color={CPJ.tealLight}>batu</InlineHighlight> di panggung
      </>,
      <>
        Atur <InlineHighlight>lompat tinggi</InlineHighlight>
      </>,
    ]}
    mascot="thumbs-up"
    mascotAlt="Biko memberi tips lompat mulus"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Lewati Batu Rintangan!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [phase, setPhase] = useState<0 | 1 | 2 | 3>(0);
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef<number | null>(null);

  const stopTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => stopTimer(), []);

  const handlePlay = () => {
    stopTimer();
    setPhase(0);
    setPlaying(true);
    let step = 0;
    timerRef.current = window.setInterval(() => {
      step += 1;
      if (step > 3) {
        stopTimer();
        setPlaying(false);
        return;
      }
      setPhase(step as 1 | 2 | 3);
    }, 650);
  };

  const catLeft = phase === 0 ? 70 : phase === 1 ? 240 : phase === 2 ? 430 : 680;
  const catBottom = phase === 2 ? 175 : 44;

  return (
    <StandardSlide
      theme="sunnySky"
      title={
        <>
          Misi <Highlight color={CPJ.tealLight}>Lompati Batu!</Highlight>
        </>
      }
      visual={
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div style={{ flex: 1, borderRadius: 24, border: `3.5px solid ${CPJ.charcoal}`, position: 'relative', overflow: 'hidden' }}>
            <PlaygroundBackdropSvg width="100%" height="100%" />

            <button
              type="button"
              className="cpj-card-btn"
              onClick={handlePlay}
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
              <span>{playing ? 'Beraksi...' : 'Klik Bendera Hijau!'}</span>
            </button>

            <div style={{ position: 'absolute', left: 430, bottom: 24, zIndex: 2 }}>
              <RockBoulderSvg size={115} />
            </div>

            <div
              style={{
                position: 'absolute',
                left: catLeft,
                bottom: catBottom,
                transition: 'left 450ms cubic-bezier(0.22, 1, 0.36, 1), bottom 360ms cubic-bezier(0.22, 1, 0.36, 1)',
                zIndex: 3,
              }}
            >
              <TicCatSvg size={140} waving={phase === 3} spinDeg={phase === 3 ? 360 : 0} />
            </div>
          </div>

          <div
            style={{
              height: 158,
              borderRadius: 22,
              background: '#F8FAFC',
              border: `3px solid ${CPJ.charcoal}`,
              padding: '0 22px',
              ...row,
              justifyContent: 'space-between',
            }}
          >
            <div style={{ ...row, gap: 0 }}>
              <ScratchJrActionBlock kind="green-flag" scale={0.85} />
              <div style={{ marginLeft: -10, outline: phase === 1 ? `4px solid ${CPJ.sunny}` : 'none', borderRadius: 16 }}>
                <ScratchJrActionBlock kind="move-right" stepNum={2} scale={0.85} />
              </div>
              <div style={{ marginLeft: -10, outline: phase === 2 ? `4px solid ${CPJ.sunny}` : 'none', borderRadius: 16 }}>
                <ScratchJrActionBlock kind="jump" stepNum={5} scale={0.85} />
              </div>
              <div style={{ marginLeft: -10, outline: phase === 3 ? `4px solid ${CPJ.teal}` : 'none', borderRadius: 16 }}>
                <ScratchJrActionBlock kind="turn-right" stepNum={12} scale={0.85} />
              </div>
            </div>

            <div
              style={{
                padding: '12px 20px',
                borderRadius: 16,
                background: phase === 3 ? '#ECFDF5' : '#FEF9C3',
                border: `2.5px solid ${CPJ.charcoal}`,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 21,
                fontWeight: 700,
              }}
            >
              {phase === 0 && 'Siap di Panggung!'}
              {phase === 1 && '1. Maju ke Batu!'}
              {phase === 2 && '2. Lompat Tinggi!'}
              {phase === 3 && '3. Berputar! Berhasil!'}
            </div>
          </div>
        </div>
      }
      descTitle="Langkah Praktik:"
      bullets={[
        <>
          1. Tambah <InlineHighlight color={CPJ.skyLight}>karakter Batu</InlineHighlight>
        </>,
        <>
          2. Rangkai <InlineHighlight>Jalan-Lompat-Putar</InlineHighlight>
        </>,
        <>3. Klik Bendera Hijau!</>,
      ]}
      mascot="thumbs-up"
      mascotAlt="Biko menyemangati praktik lompati batu"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 13
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hebat! Kamu <Highlight color={CPJ.sunnyBright}>Jagoan Akrobat!</Highlight>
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
                <path d="M82 170 Q130 98 178 170" fill="none" stroke={CPJ.teal} strokeWidth={6} strokeDasharray="8 6" />
                <path d="M102 192 L106 168 L124 156 L146 160 L158 178 L154 192 Z" fill="#94A3B8" stroke={CPJ.charcoal} strokeWidth={3.5} strokeLinejoin="round" />
                <circle cx="130" cy="126" r="18" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={3.2} />
                <path d="M114 116 L112 102 L124 110 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinejoin="round" />
                <path d="M146 116 L148 102 L136 110 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinejoin="round" />
                <circle cx="124" cy="124" r="2.5" fill={CPJ.charcoal} />
                <circle cx="136" cy="124" r="2.5" fill={CPJ.charcoal} />
                <path d="M125 131 Q130 135 135 131" stroke={CPJ.charcoal} strokeWidth={2.5} strokeLinecap="round" />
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
            Lencana Jagoan Lompat &amp; Berputar
          </div>
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>
          Mahir blok <InlineHighlight color={CPJ.skyLight}>Lompat</InlineHighlight>
        </>,
        <>
          Mahir blok <InlineHighlight color={CPJ.tealLight}>Berputar</InlineHighlight>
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
  `Selamat datang di Pertemuan 13 — Awas Ada Batu!
Hari ini Kucing Tic harus melewati batu besar di taman bermain dengan kombinasi blok Jalan, Lompat, dan Berputar!`,

  `Dua misi seru hari ini:
1. Mengenal Blok Biru baru: Lompat dan Berputar!
2. Menggabungkan blok untuk melewati batu rintangan di panggung ScratchJr!`,

  `Blok Biru Baru #1 — Blok Lompat (Jump):
Bergambar panah melengkung naik-turun. Bikin karakter melompat ke atas lalu turun lagi, pas sekali untuk melompati batu!`,

  `Blok Biru Baru #2 — Blok Berputar (Turn):
Ada Putar Kanan dan Putar Kiri. Kalau diisi angka 12, Kucing Tic akan berputar satu lingkaran penuh dengan gembira!`,

  `Jurus Kombinasi melewati rintangan:
1. Jalan mendekati batu (Maju 2). 2. Lompat melewati atas batu (Lompat 4). 3. Berputar merayakan keberhasilan (Berputar 12)!`,

  `Permainan Cepat! Kucing Tic berdiri tepat di depan batu besar:
Blok mana yang harus dipilih setelah Bendera Hijau — Pilihan A (Blok Lompat) atau Pilihan B (Blok Berputar)?`,

  `Rahasia Angka — Atur Tinggi Lompatan!
Angka kecil (2) hanya lompat pendek, sedangkan angka besar (5) bikin Kucing Tic melompat tinggi melewati batu besar dengan aman!`,

  `Tips Jagoan Aksi:
BOLEH tambahkan batu dulu di panggung dan atur angka lompat yang cukup tinggi.
JANGAN pasang angka lompat terlalu pendek sampai kena batu, atau membiarkan blok terpisah!`,

  `Waktunya praktik langsung:
1. Klik + dan tambah karakter Batu. 2. Rangkai Jalan + Lompat + Berputar. 3. Klik Bendera Hijau dan lihat aksi akrobat Kucing Tic!`,

  `Hebat sekali untuk semua Jagoan Akrobat!
Kalian resmi meraih Lencana Jagoan Lompat & Berputar di Pertemuan 13!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 13 — Awas Ada Batu!',
  createdAt: '2026-11-14T15:35:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03BlokLompat,
  Slide04BlokBerputar,
  Slide05JurusKombinasi,
  Slide06AyoTebak,
  Slide07TinggiLompatan,
  Slide08TipsAksi,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
