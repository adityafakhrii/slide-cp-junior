import { useEffect, type CSSProperties, type ReactNode } from 'react';
import type { DesignSystem, SlideTransition } from '@open-slide/core';

import bikoWave from '../assets/biko/biko-wave.png';
import bikoPointLeft from '../assets/biko/biko-point-left.png';
import bikoThumbsUp from '../assets/biko/biko-thumbs-up.png';
import bikoThinking from '../assets/biko/biko-thinking.png';
import bikoJump from '../assets/biko/biko-jump.png';
import bikoLaptop from '../assets/biko/biko-laptop.png';
import bikoDetective from '../assets/biko/biko-detective.png';
import imgLogoCdpl from '../Gambar/logo cdpl.png';

export type BikoPose =
  | 'wave'
  | 'point-left'
  | 'thumbs-up'
  | 'thinking'
  | 'jump'
  | 'laptop'
  | 'detective';

export const BIKO_ASSETS: Record<BikoPose, string> = {
  wave: bikoWave,
  'point-left': bikoPointLeft,
  'thumbs-up': bikoThumbsUp,
  thinking: bikoThinking,
  jump: bikoJump,
  laptop: bikoLaptop,
  detective: bikoDetective,
};

// ============================================================================
// Webfont & Global Clean Slide Styles (loaded once in <head>)
// ============================================================================
const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap';
const FONT_LINK_ID = 'osd-webfont-cpj-clean-kit';
const STYLE_ID = 'osd-styles-cpj-clean-kit';

const KIT_CSS = `
.cpj-card-btn {
  transition: transform 150ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 150ms ease;
  cursor: pointer;
}
.cpj-card-btn:hover {
  transform: translateY(-3px);
}
.cpj-card-btn:active {
  transform: translateY(2px);
}
@keyframes cpj-hop {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-8px) scale(1.03); }
}
`;

export function useCleanKitStyles() {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    let link = document.getElementById(FONT_LINK_ID) as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.id = FONT_LINK_ID;
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
    if (link.href !== FONT_HREF) link.href = FONT_HREF;

    let style = document.getElementById(STYLE_ID);
    if (!style) {
      style = document.createElement('style');
      style.id = STYLE_ID;
      document.head.appendChild(style);
    }
    if (style.textContent !== KIT_CSS) style.textContent = KIT_CSS;
  }, []);
}

if (typeof document !== 'undefined') {
  let link = document.getElementById(FONT_LINK_ID) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.id = FONT_LINK_ID;
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }
  if (link.href !== FONT_HREF) link.href = FONT_HREF;

  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = STYLE_ID;
    document.head.appendChild(style);
  }
  if (style.textContent !== KIT_CSS) style.textContent = KIT_CSS;
}

// ============================================================================
// Design System & Palette Tokens (Aligned 100% with Pertemuan 1)
// ============================================================================
export const CLEAN_DESIGN: DesignSystem = {
  palette: {
    bg: '#FFF6D6',
    text: '#1E1E2C',
    accent: '#10B981',
  },
  fonts: {
    display: '"Fredoka", "Plus Jakarta Sans", system-ui, sans-serif',
    body: '"Plus Jakarta Sans", system-ui, sans-serif',
  },
  typeScale: {
    hero: 84,
    body: 28,
  },
  radius: 36,
};

const EASE_OUT = 'cubic-bezier(0, 0, 0.2, 1)';
const EASE_IN = 'cubic-bezier(0.4, 0, 1, 1)';
const HOLD: Keyframe[] = [{ opacity: 1 }, { opacity: 1 }];

export const CLEAN_TRANSITION: SlideTransition = {
  duration: 240,
  exit: { duration: 240, easing: EASE_IN, keyframes: HOLD },
  enter: {
    duration: 240,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateY(8px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
  },
};

export const CPJ = {
  white: '#FFFFFF',
  charcoal: '#1E1E2C',
  muted: '#4B5563',
  teal: '#10B981',
  tealLight: '#A7F3D0',
  coral: '#F45B49',
  coralLight: '#FDA4AF',
  sunny: '#FBBF24',
  sunnyBright: '#FDE047',
  sunnyLight: '#FDE68A',
  sky: '#38BDF8',
  skyLight: '#BAE6FD',
  lavender: '#A78BFA',
  lavenderLight: '#DDD6FE',
  pinkLight: '#FBCFE8',
  orange: '#FB923C',
  orangeLight: '#FED7AA',
  softShadow: '0 14px 34px rgba(30, 30, 44, 0.08)',
};

export type SlideThemeName =
  | 'cover'
  | 'skyMint'
  | 'sunnySky'
  | 'mintSky'
  | 'lavenderPeach'
  | 'roseSunny'
  | 'mintRose'
  | 'skySunny'
  | 'celebrate';

export interface SlideTheme {
  bg: string;
  blobA: string;
  blobB: string;
  borderColor: string;
  highlightColor: string;
  bulletColor: string;
}

export const SLIDE_THEMES: Record<SlideThemeName, SlideTheme> = {
  cover: {
    bg: 'linear-gradient(135deg, #FFF3B0 0%, #FFFDF5 48%, #D8F3FF 100%)',
    blobA: '#FDE047',
    blobB: '#7DD3FC',
    borderColor: CPJ.sunny,
    highlightColor: CPJ.sunnyBright,
    bulletColor: CPJ.teal,
  },
  skyMint: {
    bg: 'linear-gradient(135deg, #E0F2FE 0%, #FFFDF5 52%, #D1FAE5 100%)',
    blobA: CPJ.skyLight,
    blobB: CPJ.tealLight,
    borderColor: CPJ.skyLight,
    highlightColor: CPJ.skyLight,
    bulletColor: CPJ.sky,
  },
  sunnySky: {
    bg: 'linear-gradient(135deg, #FEF3C7 0%, #FFFDF5 52%, #E0F2FE 100%)',
    blobA: CPJ.sunnyLight,
    blobB: CPJ.skyLight,
    borderColor: CPJ.sunnyLight,
    highlightColor: CPJ.sunnyBright,
    bulletColor: CPJ.sunny,
  },
  mintSky: {
    bg: 'linear-gradient(135deg, #DCFCE7 0%, #FFFDF5 52%, #DBEAFE 100%)',
    blobA: CPJ.tealLight,
    blobB: CPJ.skyLight,
    borderColor: CPJ.tealLight,
    highlightColor: CPJ.tealLight,
    bulletColor: CPJ.teal,
  },
  lavenderPeach: {
    bg: 'linear-gradient(135deg, #EDE9FE 0%, #FFFDF5 52%, #FFEDD5 100%)',
    blobA: CPJ.lavenderLight,
    blobB: CPJ.sunnyLight,
    borderColor: CPJ.lavenderLight,
    highlightColor: CPJ.lavenderLight,
    bulletColor: CPJ.lavender,
  },
  roseSunny: {
    bg: 'linear-gradient(135deg, #FFE4E6 0%, #FFFDF5 52%, #FEF3C7 100%)',
    blobA: CPJ.pinkLight,
    blobB: CPJ.sunnyLight,
    borderColor: CPJ.coralLight,
    highlightColor: CPJ.pinkLight,
    bulletColor: CPJ.coral,
  },
  mintRose: {
    bg: 'linear-gradient(135deg, #D1FAE5 0%, #FFFDF5 52%, #FFE4E6 100%)',
    blobA: CPJ.tealLight,
    blobB: CPJ.pinkLight,
    borderColor: CPJ.tealLight,
    highlightColor: CPJ.tealLight,
    bulletColor: CPJ.teal,
  },
  skySunny: {
    bg: 'linear-gradient(135deg, #E0F2FE 0%, #FFFDF5 52%, #FEF3C7 100%)',
    blobA: CPJ.skyLight,
    blobB: CPJ.sunnyLight,
    borderColor: CPJ.skyLight,
    highlightColor: CPJ.sunnyBright,
    bulletColor: CPJ.sky,
  },
  celebrate: {
    bg: 'linear-gradient(135deg, #FEF9C3 0%, #FFFDF5 48%, #D1FAE5 100%)',
    blobA: CPJ.sunnyLight,
    blobB: CPJ.tealLight,
    borderColor: CPJ.sunny,
    highlightColor: CPJ.sunnyBright,
    bulletColor: CPJ.teal,
  },
};

export const abs = (
  left: number,
  top: number,
  width?: number,
  height?: number,
): CSSProperties => ({
  position: 'absolute',
  left,
  top,
  width,
  height,
  boxSizing: 'border-box',
});

// ============================================================================
// Core Clean Primitives
// ============================================================================
export const CleanCanvas = ({
  theme = 'skyMint',
  bg,
  blobA,
  blobB,
  children,
}: {
  theme?: SlideThemeName;
  bg?: string;
  blobA?: string;
  blobB?: string;
  children: ReactNode;
}) => {
  useCleanKitStyles();
  const t = SLIDE_THEMES[theme];
  return (
    <div
      data-osd-interactive="true"
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: bg ?? t.bg,
        color: CPJ.charcoal,
        fontFamily: 'var(--osd-font-body)',
        overflow: 'hidden',
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      <div
        aria-hidden
        style={{
          position: 'absolute',
          left: -110,
          bottom: -120,
          width: 420,
          height: 420,
          borderRadius: 999,
          background: blobA ?? t.blobA,
          opacity: 0.35,
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden
        style={{
          position: 'absolute',
          right: -90,
          top: -100,
          width: 360,
          height: 360,
          borderRadius: 999,
          background: blobB ?? t.blobB,
          opacity: 0.35,
          pointerEvents: 'none',
        }}
      />

      {/* Codepolitan Logo in Top-Right on Every Slide */}
      <img
        src={imgLogoCdpl}
        alt="Logo CODEPOLITAN"
        draggable={false}
        style={{
          position: 'absolute',
          right: 76,
          top: 44,
          height: 46,
          width: 'auto',
          objectFit: 'contain',
          display: 'block',
          zIndex: 10,
          pointerEvents: 'none',
        }}
      />

      {children}
    </div>
  );
};

export const SlideHeading = ({ children }: { children: ReactNode }) => (
  <h2
    style={{
      ...abs(96, 56, 1440),
      margin: 0,
      fontFamily: 'var(--osd-font-display)',
      fontSize: 54,
      fontWeight: 700,
      lineHeight: 1.15,
      letterSpacing: '-0.015em',
      color: CPJ.charcoal,
    }}
  >
    {children}
  </h2>
);

export const Highlight = ({
  children,
  color = CPJ.sunnyBright,
}: {
  children: ReactNode;
  color?: string;
}) => (
  <span
    style={{
      background: color,
      padding: '2px 18px 6px',
      borderRadius: 16,
      boxDecorationBreak: 'clone',
      WebkitBoxDecorationBreak: 'clone',
      display: 'inline-block',
    }}
  >
    {children}
  </span>
);

export const InlineHighlight = ({
  children,
  color = CPJ.sunnyBright,
}: {
  children: ReactNode;
  color?: string;
}) => (
  <mark
    style={{
      background: color,
      color: CPJ.charcoal,
      fontWeight: 800,
      padding: '2px 10px 3px',
      borderRadius: 8,
    }}
  >
    {children}
  </mark>
);

export const WhiteBox = ({
  children,
  left,
  top,
  width,
  height,
  padding = 36,
  borderColor = CPJ.sunnyLight,
  style,
}: {
  children: ReactNode;
  left: number;
  top: number;
  width: number;
  height: number;
  padding?: number;
  borderColor?: string;
  style?: CSSProperties;
}) => (
  <div
    style={{
      ...abs(left, top, width, height),
      background: CPJ.white,
      borderRadius: 36,
      border: `4px solid ${borderColor}`,
      boxShadow: CPJ.softShadow,
      padding,
      overflow: 'hidden',
      ...style,
    }}
  >
    {children}
  </div>
);

export const BulletList = ({
  items,
  bulletColor = CPJ.teal,
  fontSize = 28,
  gap = 16,
}: {
  items: ReactNode[];
  bulletColor?: string;
  fontSize?: number;
  gap?: number;
}) => (
  <ul
    style={{
      margin: 0,
      padding: 0,
      listStyle: 'none',
      display: 'flex',
      flexDirection: 'column',
      gap,
    }}
  >
    {items.map((item, idx) => (
      <li
        key={idx}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          fontSize,
          fontWeight: 700,
          lineHeight: 1.35,
          color: CPJ.charcoal,
        }}
      >
        <span
          aria-hidden
          style={{
            width: 14,
            height: 14,
            borderRadius: 99,
            background: bulletColor,
            flexShrink: 0,
          }}
        />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export const BikoCorner = ({
  pose = 'point-left',
  alt = 'Biko',
  width = 355,
  right = 72,
  bottom = 18,
}: {
  pose?: BikoPose;
  alt?: string;
  width?: number;
  right?: number;
  bottom?: number;
}) => (
  <img
    src={BIKO_ASSETS[pose]}
    alt={alt}
    draggable={false}
    style={{
      position: 'absolute',
      right,
      bottom,
      width,
      height: 'auto',
      display: 'block',
      pointerEvents: 'none',
      userSelect: 'none',
    }}
  />
);

/** Standard Content Slide Template (Aligned 100% with Pertemuan 1) */
export const StandardSlide = ({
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
  mascot?: BikoPose | null;
  mascotAlt?: string;
}) => {
  const t = SLIDE_THEMES[theme];
  return (
    <CleanCanvas theme={theme}>
      <SlideHeading>{title}</SlideHeading>

      <WhiteBox
        left={96}
        top={168}
        width={1110}
        height={820}
        padding={36}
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
        left={1250}
        top={168}
        width={574}
        height={400}
        padding={38}
        borderColor={t.borderColor}
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 20,
        }}
      >
        <h3
          style={{
            margin: 0,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 35,
            fontWeight: 700,
            lineHeight: 1.2,
            color: CPJ.charcoal,
          }}
        >
          {descTitle}
        </h3>
        <BulletList items={bullets} bulletColor={bulletColor ?? t.bulletColor} fontSize={27} gap={16} />
      </WhiteBox>

      {mascot && <BikoCorner pose={mascot} alt={mascotAlt} width={355} right={72} bottom={18} />}
    </CleanCanvas>
  );
};

/** Cheerful Kid-Friendly Cover Slide Template (Aligned 100% with Pertemuan 1 Slide 1) */
export const CoverSlide = ({
  title,
  subtitle,
  previews,
  heroVisual,
  mascot = 'wave',
}: {
  title: ReactNode;
  subtitle: ReactNode;
  previews?: { label: string; visual: ReactNode; borderColor?: string }[];
  heroVisual: ReactNode;
  mascot?: BikoPose | null;
}) => (
  <CleanCanvas theme="cover">
    <div
      style={{
        ...abs(96, 130, 710, 840),
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 28,
      }}
    >
      <h1
        style={{
          margin: 0,
          fontFamily: 'var(--osd-font-display)',
          fontSize: 82,
          fontWeight: 700,
          lineHeight: 1.12,
          letterSpacing: '-0.02em',
          color: CPJ.charcoal,
        }}
      >
        {title}
      </h1>

      <p
        style={{
          margin: 0,
          fontFamily: 'var(--osd-font-display)',
          fontSize: 33,
          fontWeight: 700,
          color: '#0F766E',
          lineHeight: 1.3,
        }}
      >
        {subtitle}
      </p>

      {previews && previews.length > 0 && (
        <div style={{ display: 'flex', gap: 18, marginTop: 6 }}>
          {previews.slice(0, 3).map((item) => (
            <div
              key={item.label}
              style={{
                background: CPJ.white,
                borderRadius: 24,
                border: `4px solid ${item.borderColor ?? CPJ.sky}`,
                boxShadow: CPJ.softShadow,
                padding: 12,
                width: 180,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 146,
                  height: 100,
                  borderRadius: 14,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                }}
              >
                {item.visual}
              </div>
              <span
                style={{
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 21,
                  fontWeight: 700,
                  color: CPJ.charcoal,
                  textAlign: 'center',
                }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>

    <WhiteBox
      left={846}
      top={160}
      width={615}
      height={745}
      padding={36}
      borderColor={CPJ.sunny}
      style={{
        borderRadius: 44,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}
    >
      <div
        aria-hidden
        style={{
          position: 'absolute',
          width: 460,
          height: 460,
          borderRadius: 999,
          background: 'radial-gradient(circle, #FEF08A 0%, #E0F2FE 65%, rgba(255,255,255,0) 75%)',
        }}
      />
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {heroVisual}
      </div>
    </WhiteBox>

    <BikoCorner pose={mascot} alt="Biko menyapa" width={390} right={52} bottom={20} />
  </CleanCanvas>
);
