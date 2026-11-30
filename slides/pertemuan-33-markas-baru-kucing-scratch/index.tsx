import { useState, type CSSProperties } from 'react';
import type { Page, SlideMeta } from '@open-slide/core';
import { useIsActivePage } from '@open-slide/core';
import {
  CoverSlide,
  StandardSlide,
  Highlight,
  InlineHighlight,
  CLEAN_DESIGN,
  CLEAN_TRANSITION,
  CPJ,
} from '../../components/CleanSlideKit';

// ============================================================================
// Scoped Keyframes (animations only; .cpj-card-btn comes from CleanSlideKit)
// ============================================================================
const SLIDE_ID = 'pertemuan-33-markas-baru-kucing-scratch';
const STYLE_ID = `osd-styles-${SLIDE_ID}`;

const SCOPED_CSS = `
@keyframes cpj33-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-9px); }
}
@keyframes cpj33-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-7px) rotate(-2deg); }
  75% { transform: translateX(7px) rotate(2deg); }
}
@keyframes cpj33-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.45); }
  50% { box-shadow: 0 0 0 12px rgba(16, 185, 129, 0); }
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

/** Playful friendly synth chime when testing Scratch 3.0 Green Flag / Stage */
function playScratchChime() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(783.99, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.24);
    setTimeout(() => {
      void ctx.close();
    }, 350);
  } catch {
    // Ignore audio blocks
  }
}

export const design = CLEAN_DESIGN;
export const transition = CLEAN_TRANSITION;

const SCRATCH_BLUE = '#4D97FF';

const row: CSSProperties = { display: 'flex', alignItems: 'center' };
const centerCol: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
};

// ============================================================================
// Clean Inline SVG Helpers (Scratch 3.0 UI Icons & Characters)
// ============================================================================
const GreenFlagSvg = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M5 3V21" stroke={CPJ.teal} strokeWidth={2.8} strokeLinecap="round" />
    <path d="M5 4C9 2.5 13 6 19 4V13C13 15 9 11.5 5 13V4Z" fill={CPJ.teal} stroke="#047857" strokeWidth={1.6} strokeLinejoin="round" />
  </svg>
);

const RedStopSvg = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <polygon
      points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8"
      fill={CPJ.coral}
      stroke="#B91C1C"
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
  </svg>
);

const PlusCatSvg = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M6 10L5 5L9 7.5H15L19 5L18 10C19 11.2 19.5 12.6 19.5 14C19.5 17.5 16.2 20 12 20C7.8 20 4.5 17.5 4.5 14C4.5 12.6 5 11.2 6 10Z" fill={CPJ.white} />
    <circle cx="9.5" cy="13.5" r="1.3" fill={SCRATCH_BLUE} />
    <circle cx="14.5" cy="13.5" r="1.3" fill={SCRATCH_BLUE} />
  </svg>
);

const BackdropIconSvg = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="3" y="4" width="18" height="16" rx="3" fill={CPJ.white} />
    <circle cx="8.5" cy="9.5" r="2" fill={CPJ.sunny} />
    <path d="M4.5 18L10 12.5L13.5 16L16.5 13L19.5 18H4.5Z" fill={CPJ.teal} />
  </svg>
);

const TrashMiniSvg = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M5 7H19M9 7V5H15V7M8 7L9 19H15L16 7" stroke={CPJ.white} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ScratchCatSvg = ({ size = 115, waving = false }: { size?: number; waving?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
    <ellipse cx="70" cy="128" rx="34" ry="7" fill="rgba(30,30,44,0.14)" />
    <path d="M40 100 C20 96, 14 78, 25 69 C32 63, 38 71, 35 78 C33 83, 38 90, 46 90" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinecap="round" />
    <ellipse cx="56" cy="120" rx="11" ry="7" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="84" cy="120" rx="11" ry="7" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} />
    <ellipse cx="70" cy="96" rx="25" ry="23" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="70" cy="98" rx="14" ry="14" fill={CPJ.white} />
    <path d="M46 86 C35 90, 35 103, 45 103" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
    <path d={waving ? 'M94 82 C112 72, 114 54, 105 50 C98 46, 92 58, 92 72' : 'M94 86 C105 90, 105 103, 95 103'} fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.6} strokeLinecap="round" />
    <path d="M36 52 L34 16 L60 35 Z" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
    <path d="M104 52 L106 16 L80 35 Z" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} strokeLinejoin="round" />
    <ellipse cx="70" cy="56" rx="38" ry="29" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={3.8} />
    <ellipse cx="70" cy="65" rx="25" ry="16" fill={CPJ.white} />
    <ellipse cx="56" cy="50" rx="7" ry="9" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <ellipse cx="84" cy="50" rx="7" ry="9" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.6} />
    <circle cx="58" cy="50" r="3.4" fill={CPJ.charcoal} />
    <circle cx="82" cy="50" r="3.4" fill={CPJ.charcoal} />
    <line x1="28" y1="58" x2="42" y2="61" stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinecap="round" />
    <line x1="27" y1="67" x2="42" y2="67" stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinecap="round" />
    <line x1="98" y1="61" x2="113" y2="58" stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinecap="round" />
    <line x1="98" y1="67" x2="113" y2="67" stroke={CPJ.charcoal} strokeWidth={2.4} strokeLinecap="round" />
    <polygon points="66,58 74,58 70,63" fill={CPJ.charcoal} />
    <path d="M62 67 Q70 74 78 67" stroke={CPJ.charcoal} strokeWidth={3} strokeLinecap="round" fill="none" />
  </svg>
);

const FriendPuppySvg = ({ size = 78 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <ellipse cx="50" cy="88" rx="26" ry="5" fill="rgba(30,30,44,0.14)" />
    <ellipse cx="26" cy="46" rx="9" ry="18" fill="#92400E" stroke={CPJ.charcoal} strokeWidth={3.2} transform="rotate(15 26 46)" />
    <ellipse cx="74" cy="46" rx="9" ry="18" fill="#92400E" stroke={CPJ.charcoal} strokeWidth={3.2} transform="rotate(-15 74 46)" />
    <ellipse cx="50" cy="68" rx="20" ry="17" fill="#FDE68A" stroke={CPJ.charcoal} strokeWidth={3.4} />
    <circle cx="50" cy="42" r="22" fill="#FDE68A" stroke={CPJ.charcoal} strokeWidth={3.4} />
    <circle cx="42" cy="39" r="3.4" fill={CPJ.charcoal} />
    <circle cx="58" cy="39" r="3.4" fill={CPJ.charcoal} />
    <ellipse cx="50" cy="47" rx="5" ry="3.5" fill={CPJ.charcoal} />
    <path d="M44 52 Q50 57 56 52" stroke={CPJ.charcoal} strokeWidth={2.6} strokeLinecap="round" fill="none" />
  </svg>
);

/** Vertical Scratch 3.0 Stack Block (no push-button shadow) */
const Scratch3StackBlock = ({
  color,
  label,
  isHat = false,
  width = 210,
}: {
  color: string;
  label: string;
  isHat?: boolean;
  width?: number;
}) => (
  <div
    style={{
      width,
      height: isHat ? 44 : 38,
      borderRadius: isHat ? '18px 18px 8px 8px' : 8,
      background: color,
      border: `2.5px solid ${CPJ.charcoal}`,
      padding: '0 14px',
      ...row,
      gap: 8,
      color: isHat ? CPJ.charcoal : CPJ.white,
      fontFamily: 'var(--osd-font-display)',
      fontSize: 15,
      fontWeight: 700,
      flexShrink: 0,
    }}
  >
    {isHat && <GreenFlagSvg size={18} />}
    <span>{label}</span>
  </div>
);

/** Authentic Scratch 3.0 Workspace Interactive Card */
const AuthenticScratch3UI = ({
  highlightZone = 'all',
  running = false,
  hasFriend = false,
  backdrop = 0,
  onToggleRun,
  onAddSprite,
  onCycleBackdrop,
  width = '100%',
  height = '100%',
  compact = false,
}: {
  highlightZone?: 'all' | 'stage' | 'sprites' | 'palette-code' | 'controls';
  running?: boolean;
  hasFriend?: boolean;
  backdrop?: number;
  onToggleRun?: () => void;
  onAddSprite?: () => void;
  onCycleBackdrop?: () => void;
  width?: number | string;
  height?: number | string;
  compact?: boolean;
}) => {
  const categories = [
    { name: 'Gerakan', color: '#4C97FF' },
    { name: 'Tampilan', color: '#9966FF' },
    { name: 'Suara', color: '#CF63CF' },
    { name: 'Kejadian', color: '#FFBF00' },
    { name: 'Kontrol', color: '#FFAB19' },
  ];

  const backdropBg =
    backdrop === 0
      ? CPJ.white
      : backdrop === 1
        ? 'linear-gradient(180deg, #BAE6FD 0%, #BAE6FD 62%, #4ADE80 62%, #4ADE80 100%)'
        : 'linear-gradient(180deg, #FEF08A 0%, #BAE6FD 55%, #FDE68A 55%, #60A5FA 100%)';

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 24,
        background: '#E5F0FF',
        border: `3px solid ${CPJ.skyLight}`,
        boxShadow: CPJ.softShadow,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      {/* Top Scratch 3.0 Blue Bar */}
      <div
        style={{
          height: compact ? 38 : 44,
          background: SCRATCH_BLUE,
          padding: '0 16px',
          ...row,
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div style={{ ...row, gap: 12 }}>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: compact ? 16 : 19, fontWeight: 700, color: CPJ.white }}>
            Scratch 3.0
          </span>
          {!compact && (
            <div style={{ ...row, gap: 6 }}>
              <span style={{ padding: '4px 12px', borderRadius: '10px 10px 0 0', background: CPJ.white, fontSize: 13, fontWeight: 800, color: SCRATCH_BLUE }}>
                Kode
              </span>
              <span style={{ padding: '4px 12px', fontSize: 13, fontWeight: 700, color: '#DBEAFE' }}>
                Kostum
              </span>
              <span style={{ padding: '4px 12px', fontSize: 13, fontWeight: 700, color: '#DBEAFE' }}>
                Suara
              </span>
            </div>
          )}
        </div>

        <span style={{ fontSize: compact ? 12 : 13, fontWeight: 800, color: CPJ.white }}>Proyek Kucing</span>
      </div>

      {/* Main Scratch 3.0 Workspace Split */}
      <div style={{ flex: 1, display: 'flex', minHeight: 0, padding: 10, gap: 10 }}>
        {/* Left: Block Categories + Palette + Code Area */}
        <div
          style={{
            flex: compact ? 1.05 : 1.28,
            display: 'flex',
            borderRadius: 16,
            background: CPJ.white,
            border: `${highlightZone === 'palette-code' ? 4 : 2}px solid ${highlightZone === 'palette-code' ? CPJ.sunny : '#CBD5E1'}`,
            boxShadow: highlightZone === 'palette-code' ? `0 0 0 4px ${CPJ.sunnyLight}` : undefined,
            overflow: 'hidden',
          }}
        >
          {!compact && (
            <div style={{ width: 64, background: '#F8FAFC', borderRight: '2px solid #E2E8F0', padding: '10px 4px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              {categories.map((cat) => (
                <div key={cat.name} style={{ ...centerCol, gap: 2 }}>
                  <span style={{ width: 20, height: 20, borderRadius: 99, background: cat.color, border: `2px solid ${CPJ.charcoal}` }} />
                  <span style={{ fontSize: 9.5, fontWeight: 800, color: CPJ.muted }}>{cat.name}</span>
                </div>
              ))}
            </div>
          )}

          {!compact && (
            <div style={{ width: 162, background: '#F8FAFC', borderRight: '2px solid #E2E8F0', padding: 8, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: CPJ.muted }}>Palet Blok</div>
              <Scratch3StackBlock color="#FFBF00" label="ketika diklik" isHat width={144} />
              <Scratch3StackBlock color="#4C97FF" label="gerak 10 langkah" width={144} />
              <Scratch3StackBlock color="#9966FF" label="katakan Halo!" width={144} />
              <Scratch3StackBlock color="#CF63CF" label="suara Meong" width={144} />
            </div>
          )}

          <div
            style={{
              flex: 1,
              backgroundColor: CPJ.white,
              backgroundImage: 'radial-gradient(#CBD5E1 1.4px, transparent 1.4px)',
              backgroundSize: '18px 18px',
              padding: compact ? 10 : 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              position: 'relative',
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 800, color: CPJ.muted, marginBottom: 4 }}>Area Kode</div>
            <Scratch3StackBlock color="#FFBF00" label="ketika bendera diklik" isHat width={compact ? 185 : 210} />
            <Scratch3StackBlock color="#4C97FF" label="gerak 10 langkah" width={compact ? 185 : 210} />
            <Scratch3StackBlock color="#9966FF" label="katakan Halo!" width={compact ? 185 : 210} />
          </div>
        </div>

        {/* Right: Stage (Top) + Sprite List & Backdrop Panel (Bottom) */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {/* Controls Bar: Green Flag + Stop */}
          <div
            style={{
              height: 42,
              borderRadius: 12,
              background: highlightZone === 'controls' ? '#FEF9C3' : CPJ.white,
              border: `${highlightZone === 'controls' ? 3.5 : 2}px solid ${highlightZone === 'controls' ? CPJ.sunny : '#CBD5E1'}`,
              padding: '0 10px',
              ...row,
              justifyContent: 'space-between',
            }}
          >
            <div style={{ ...row, gap: 8 }}>
              {onToggleRun ? (
                <button
                  type="button"
                  onClick={onToggleRun}
                  className="cpj-card-btn"
                  title="Bendera Hijau (Mulai)"
                  style={{ width: 32, height: 30, borderRadius: 8, background: '#ECFDF5', border: `2px solid ${CPJ.teal}`, ...centerCol, padding: 0 }}
                >
                  <GreenFlagSvg size={18} />
                </button>
              ) : (
                <div style={{ width: 32, height: 30, borderRadius: 8, background: '#ECFDF5', border: `2px solid ${CPJ.teal}`, ...centerCol }}>
                  <GreenFlagSvg size={18} />
                </div>
              )}
              {onToggleRun ? (
                <button
                  type="button"
                  onClick={onToggleRun}
                  className="cpj-card-btn"
                  title="Tombol Stop"
                  style={{ width: 32, height: 30, borderRadius: 8, background: '#FEF2F2', border: `2px solid ${CPJ.coral}`, ...centerCol, padding: 0 }}
                >
                  <RedStopSvg size={18} />
                </button>
              ) : (
                <div style={{ width: 32, height: 30, borderRadius: 8, background: '#FEF2F2', border: `2px solid ${CPJ.coral}`, ...centerCol }}>
                  <RedStopSvg size={18} />
                </div>
              )}
            </div>
            <span style={{ fontSize: 11, fontWeight: 800, color: CPJ.muted }}>
              {running ? 'Berjalan!' : 'Siap'}
            </span>
          </div>

          {/* Stage */}
          <div
            style={{
              flex: 1.2,
              borderRadius: 16,
              background: backdropBg,
              border: `${highlightZone === 'stage' ? 4 : 2}px solid ${highlightZone === 'stage' ? CPJ.sunny : '#CBD5E1'}`,
              boxShadow: highlightZone === 'stage' ? `0 0 0 4px ${CPJ.sunnyLight}` : undefined,
              position: 'relative',
              overflow: 'hidden',
              ...row,
              justifyContent: 'center',
              gap: 14,
            }}
          >
            <div style={{ position: 'relative', transform: running ? 'translateX(18px)' : 'none', transition: 'transform 260ms ease' }}>
              <ScratchCatSvg size={compact ? 86 : 112} waving={running} />
              {running && (
                <div style={{ position: 'absolute', right: -48, top: -4, padding: '4px 10px', borderRadius: 12, background: CPJ.white, border: `2px solid ${CPJ.charcoal}`, fontFamily: 'var(--osd-font-display)', fontSize: 14, fontWeight: 700 }}>
                  Halo!
                </div>
              )}
            </div>
            {hasFriend && <FriendPuppySvg size={compact ? 64 : 84} />}
            <span style={{ position: 'absolute', left: 10, top: 8, fontSize: 11, fontWeight: 800, color: CPJ.muted, background: CPJ.white, padding: '2px 8px', borderRadius: 8, border: '1.5px solid #CBD5E1' }}>
              Panggung (Stage)
            </span>
          </div>

          {/* Sprite List + Stage Backdrop Selector */}
          <div style={{ flex: 0.9, display: 'flex', gap: 8 }}>
            <div
              style={{
                flex: 1,
                borderRadius: 16,
                background: CPJ.white,
                border: `${highlightZone === 'sprites' ? 4 : 2}px solid ${highlightZone === 'sprites' ? CPJ.sunny : '#CBD5E1'}`,
                boxShadow: highlightZone === 'sprites' ? `0 0 0 4px ${CPJ.sunnyLight}` : undefined,
                padding: 8,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 800, color: CPJ.muted }}>Daftar Sprite</div>
              <div style={{ ...row, gap: 8 }}>
                <div style={{ width: 64, height: 64, borderRadius: 14, background: '#EFF6FF', border: `2px solid ${SCRATCH_BLUE}`, ...centerCol, position: 'relative' }}>
                  <ScratchCatSvg size={42} />
                  <span style={{ fontSize: 10, fontWeight: 800 }}>Sprite1</span>
                  <div style={{ position: 'absolute', right: -6, top: -6, width: 18, height: 18, borderRadius: 99, background: SCRATCH_BLUE, ...centerCol }}>
                    <TrashMiniSvg size={11} />
                  </div>
                </div>
                {hasFriend && (
                  <div style={{ width: 64, height: 64, borderRadius: 14, background: '#FEF9C3', border: `2px solid ${CPJ.sunny}`, ...centerCol }}>
                    <FriendPuppySvg size={40} />
                    <span style={{ fontSize: 10, fontWeight: 800 }}>Teman</span>
                  </div>
                )}
              </div>
              {onAddSprite ? (
                <button
                  type="button"
                  onClick={onAddSprite}
                  className="cpj-card-btn"
                  title="Tambah Sprite"
                  style={{ position: 'absolute', right: 8, bottom: 8, width: 34, height: 34, borderRadius: 99, background: SCRATCH_BLUE, border: 'none', ...centerCol, padding: 0 }}
                >
                  <PlusCatSvg size={20} />
                </button>
              ) : (
                <div style={{ position: 'absolute', right: 8, bottom: 8, width: 34, height: 34, borderRadius: 99, background: SCRATCH_BLUE, ...centerCol }}>
                  <PlusCatSvg size={20} />
                </div>
              )}
            </div>

            <div style={{ width: 78, borderRadius: 16, background: CPJ.white, border: '2px solid #CBD5E1', padding: 6, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 10, fontWeight: 800, color: CPJ.muted }}>Latar</span>
              <div style={{ width: '100%', height: 42, borderRadius: 8, background: backdropBg, border: '1.5px solid #CBD5E1' }} />
              {onCycleBackdrop ? (
                <button
                  type="button"
                  onClick={onCycleBackdrop}
                  className="cpj-card-btn"
                  title="Ganti Latar"
                  style={{ width: 32, height: 32, borderRadius: 99, background: CPJ.teal, border: 'none', ...centerCol, padding: 0 }}
                >
                  <BackdropIconSvg size={18} />
                </button>
              ) : (
                <div style={{ width: 32, height: 32, borderRadius: 99, background: CPJ.teal, ...centerCol }}>
                  <BackdropIconSvg size={18} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// SLIDE 01 — Sampul Pertemuan (Cover)
// ============================================================================
const Slide01Cover: Page = () => {
  const [running, setRunning] = useState(false);
  const [hasFriend, setHasFriend] = useState(false);
  const [backdrop, setBackdrop] = useState(1);

  return (
    <CoverSlide
      title={
        <>
          Markas Baru
          <br />
          <Highlight color={CPJ.sunnyBright}>Kucing Scratch!</Highlight>
        </>
      }
      subtitle="Menjelajahi Panggung, Daftar Sprite & Palet Blok"
      previews={[
        {
          label: 'Panggung',
          borderColor: CPJ.sunny,
          visual: (
            <div style={{ width: '100%', height: '100%', borderRadius: 12, background: 'linear-gradient(180deg, #BAE6FD 0%, #BAE6FD 65%, #4ADE80 65%)', ...centerCol }}>
              <ScratchCatSvg size={68} waving />
            </div>
          ),
        },
        {
          label: 'Sprite',
          borderColor: CPJ.sky,
          visual: (
            <div style={{ ...row, gap: 6 }}>
              <ScratchCatSvg size={62} />
              <FriendPuppySvg size={50} />
            </div>
          ),
        },
        {
          label: 'Blok Kode',
          borderColor: CPJ.teal,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <Scratch3StackBlock color="#FFBF00" label="ketika diklik" isHat width={132} />
              <Scratch3StackBlock color="#4C97FF" label="gerak 10" width={132} />
            </div>
          ),
        },
      ]}
      heroVisual={
        <AuthenticScratch3UI
          compact
          running={running}
          hasFriend={hasFriend}
          backdrop={backdrop}
          onToggleRun={() => {
            playScratchChime();
            setRunning((r) => !r);
          }}
          onAddSprite={() => setHasFriend((f) => !f)}
          onCycleBackdrop={() => setBackdrop((b) => (b + 1) % 3)}
          width="100%"
          height={520}
        />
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
            height: 520,
            borderRadius: 28,
            background: '#EFF6FF',
            border: `4px solid ${CPJ.skyLight}`,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.sky, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 1
          </span>
          <div style={{ width: '100%', height: 280 }}>
            <AuthenticScratch3UI compact width="100%" height={280} />
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            4 Bagian Markas Scratch
          </span>
        </div>

        <div
          style={{
            height: 520,
            borderRadius: 28,
            background: '#ECFDF5',
            border: `4px solid ${CPJ.tealLight}`,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 24px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700 }}>
            MISI 2
          </span>
          <div style={{ ...row, gap: 18, height: 280 }}>
            <ScratchCatSvg size={190} waving />
            <div style={{ width: 110, height: 110, borderRadius: 28, background: CPJ.white, border: `4px solid ${CPJ.tealLight}`, ...centerCol }}>
              <GreenFlagSvg size={64} />
            </div>
          </div>
          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, fontWeight: 700, color: CPJ.charcoal }}>
            Sprite &amp; Bendera Hijau
          </span>
        </div>
      </div>
    }
    descTitle="Misi Hari Ini:"
    bullets={[
      <>
        Kenali <InlineHighlight color={CPJ.skyLight}>4 bagian</InlineHighlight> Scratch 3.0
      </>,
      <>
        Kenalan sama <InlineHighlight color={CPJ.tealLight}>Sprite</InlineHighlight>
      </>,
      <>
        Klik <InlineHighlight>Bendera Hijau</InlineHighlight>
      </>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 03 — Tur Markas #1: Panggung (Stage)
// ============================================================================
const Slide03Stage: Page = () => (
  <StandardSlide
    theme="sunnySky"
    title={
      <>
        Ini Namanya <Highlight color={CPJ.sunnyBright}>Panggung</Highlight>
      </>
    }
    visual={<AuthenticScratch3UI highlightZone="stage" backdrop={1} width="100%" height="100%" />}
    descTitle="Panggung (Stage)"
    bullets={[
      <>
        Layar di <InlineHighlight>kanan atas</InlineHighlight>
      </>,
      <>
        Tempat <InlineHighlight color={CPJ.skyLight}>karakter beraksi</InlineHighlight>
      </>,
      <>Seperti layar bioskop</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 04 — Tur Markas #2: Daftar Sprite (Sprite List)
// ============================================================================
const Slide04SpriteList: Page = () => (
  <StandardSlide
    theme="mintSky"
    title={
      <>
        Kenalan Sama <Highlight color={CPJ.tealLight}>Daftar Sprite</Highlight>
      </>
    }
    visual={<AuthenticScratch3UI highlightZone="sprites" hasFriend backdrop={1} width="100%" height="100%" />}
    descTitle="Daftar Sprite"
    bullets={[
      <>
        <InlineHighlight color={CPJ.tealLight}>Sprite</InlineHighlight> = karakter
      </>,
      <>
        Ada di <InlineHighlight color={CPJ.skyLight}>kanan bawah</InlineHighlight>
      </>,
      <>Klik kepala kucing tambah teman</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 05 — Tur Markas #3: Palet Blok & Area Kode
// ============================================================================
const Slide05PaletKode: Page = () => (
  <StandardSlide
    theme="lavenderPeach"
    title={
      <>
        <Highlight color={CPJ.lavenderLight}>Palet Blok</Highlight> &amp;{' '}
        <Highlight color={CPJ.skyLight}>Area Kode</Highlight>
      </>
    }
    visual={<AuthenticScratch3UI highlightZone="palette-code" backdrop={1} width="100%" height="100%" />}
    descTitle="Palet & Area Kode"
    bullets={[
      <>
        <InlineHighlight color={CPJ.lavenderLight}>Palet Blok</InlineHighlight>: rak balok kiri
      </>,
      <>
        <InlineHighlight color={CPJ.skyLight}>Area Kode</InlineHighlight>: susun puzzle
      </>,
      <>Tempel dari atas ke bawah</>,
    ]}
    mascot="point-left"
  />
);

// ============================================================================
// SLIDE 06 — Tur Markas #4: Bendera Hijau & Tombol Stop!
// ============================================================================
const Slide06BenderaStop: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="roseSunny"
      title={
        <>
          <Highlight color={CPJ.tealLight}>Bendera Hijau</Highlight> &amp;{' '}
          <Highlight color={CPJ.pinkLight}>Tombol Stop</Highlight>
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
            gap: 28,
          }}
        >
          <div
            style={{
              flex: 1,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 32,
              alignItems: 'center',
            }}
          >
            <div
              style={{
                height: '100%',
                borderRadius: 28,
                background: '#ECFDF5',
                border: `4px solid ${CPJ.tealLight}`,
                ...centerCol,
                gap: 22,
              }}
            >
              <div
                style={{
                  width: 170,
                  height: 170,
                  borderRadius: 36,
                  background: CPJ.white,
                  border: `4px solid ${CPJ.teal}`,
                  ...centerCol,
                  animation: live ? 'cpj33-pulse 1.8s infinite' : undefined,
                }}
              >
                <GreenFlagSvg size={108} />
              </div>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 36, fontWeight: 700, color: '#047857' }}>
                MULAI
              </span>
            </div>

            <div
              style={{
                height: '100%',
                borderRadius: 28,
                background: '#FEF2F2',
                border: `4px solid ${CPJ.coralLight}`,
                ...centerCol,
                gap: 22,
              }}
            >
              <div
                style={{
                  width: 170,
                  height: 170,
                  borderRadius: 36,
                  background: CPJ.white,
                  border: `4px solid ${CPJ.coral}`,
                  ...centerCol,
                }}
              >
                <RedStopSvg size={108} />
              </div>
              <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 36, fontWeight: 700, color: '#B91C1C' }}>
                BERHENTI
              </span>
            </div>
          </div>

          <div
            style={{
              borderRadius: 22,
              background: '#EFF6FF',
              border: `3px solid ${CPJ.skyLight}`,
              padding: '16px 28px',
              ...row,
              justifyContent: 'center',
              gap: 18,
            }}
          >
            <GreenFlagSvg size={32} />
            <RedStopSvg size={32} />
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: CPJ.charcoal }}>
              Letaknya tepat di atas sudut kiri Panggung
            </span>
          </div>
        </div>
      }
      descTitle="Tombol Kontrol:"
      bullets={[
        <>
          <InlineHighlight color={CPJ.tealLight}>Bendera Hijau</InlineHighlight>: mulai jalan
        </>,
        <>
          <InlineHighlight color="#FECACA">Tombol Merah</InlineHighlight>: berhenti
        </>,
        <>Ada di atas Panggung</>,
      ]}
      mascot="point-left"
    />
  );
};

// ============================================================================
// SLIDE 07 — Permainan Cepat: Ayo Tebak Bagian Layarnya!
// ============================================================================
const Slide07AyoTebak: Page = () => {
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <StandardSlide
      theme="skySunny"
      title={
        <>
          Di Mana Tempat <Highlight color={CPJ.sunnyBright}>Susun Kode?</Highlight>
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
          <button
            type="button"
            onClick={() => {
              playScratchChime();
              setPicked('A');
            }}
            className="cpj-card-btn"
            style={{
              borderRadius: 28,
              background: picked === 'A' ? '#ECFDF5' : '#F8FAFC',
              border: `4px solid ${picked === 'A' ? CPJ.teal : CPJ.skyLight}`,
              boxShadow: CPJ.softShadow,
              padding: 28,
              ...centerCol,
              justifyContent: 'space-between',
            }}
          >
            <span style={{ padding: '8px 22px', borderRadius: 99, background: CPJ.tealLight, fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
              PILIHAN A
            </span>

            <div
              style={{
                width: '100%',
                height: 260,
                borderRadius: 22,
                backgroundColor: CPJ.white,
                backgroundImage: 'radial-gradient(#CBD5E1 2px, transparent 2px)',
                backgroundSize: '20px 20px',
                border: '3px solid #CBD5E1',
                ...centerCol,
                gap: 6,
              }}
            >
              <Scratch3StackBlock color="#FFBF00" label="ketika diklik" isHat width={210} />
              <Scratch3StackBlock color="#4C97FF" label="gerak 10 langkah" width={210} />
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
              Area Kode (Tengah)
            </span>

            {picked === 'A' && (
              <span style={{ padding: '8px 20px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontSize: 21, fontWeight: 800 }}>
                Benar! Ini Area Kode
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setPicked('B')}
            className="cpj-card-btn"
            style={{
              borderRadius: 28,
              background: picked === 'B' ? '#FEF2F2' : '#F8FAFC',
              border: `4px solid ${picked === 'B' ? CPJ.coral : CPJ.skyLight}`,
              boxShadow: CPJ.softShadow,
              padding: 28,
              ...centerCol,
              justifyContent: 'space-between',
              animation: picked === 'B' ? 'cpj33-shake 0.35s ease' : undefined,
            }}
          >
            <span style={{ padding: '8px 22px', borderRadius: 99, background: '#FECACA', fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, color: CPJ.charcoal }}>
              PILIHAN B
            </span>

            <div
              style={{
                width: '100%',
                height: 260,
                borderRadius: 22,
                background: '#EFF6FF',
                border: '3px solid #CBD5E1',
                ...centerCol,
              }}
            >
              <ScratchCatSvg size={165} />
            </div>

            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700, color: CPJ.charcoal }}>
              Panggung / Stage (Kanan)
            </span>

            {picked === 'B' && (
              <span style={{ padding: '8px 20px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontSize: 21, fontWeight: 800 }}>
                Ups! Itu tempat beraksi
              </span>
            )}
          </button>
        </div>
      }
      descTitle={
        picked === 'A' ? (
          <>
            Hebat! <Highlight color={CPJ.tealLight}>Benar!</Highlight>
          </>
        ) : picked === 'B' ? (
          <>
            Coba <Highlight color={CPJ.pinkLight}>Lagi Ya!</Highlight>
          </>
        ) : (
          'Ayo Tebak!'
        )
      }
      bullets={[
        <>
          Pilih kartu <InlineHighlight color={CPJ.tealLight}>A</InlineHighlight> atau{' '}
          <InlineHighlight color={CPJ.pinkLight}>B</InlineHighlight>
        </>,
        picked === 'A' ? (
          <>
            <InlineHighlight color={CPJ.tealLight}>Area Kode</InlineHighlight> tempat susun balok
          </>
        ) : picked === 'B' ? (
          <>
            <InlineHighlight color="#FECACA">Stage</InlineHighlight> tempat kucing beraksi
          </>
        ) : (
          <>Cari tempat susun balok</>
        ),
      ]}
      mascot={picked === 'A' ? 'thumbs-up' : 'thinking'}
    />
  );
};

// ============================================================================
// SLIDE 08 — Tips Jagoan di Markas Baru Scratch 3.0 (BOLEH vs JANGAN)
// ============================================================================
const Slide08TipsMarkas: Page = () => (
  <StandardSlide
    theme="mintRose"
    title={
      <>
        Rahasia Nyaman di <Highlight color={CPJ.tealLight}>Scratch 3.0</Highlight>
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
            background: '#ECFDF5',
            border: `4px solid ${CPJ.tealLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 26px', borderRadius: 99, background: CPJ.teal, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
            BOLEH
          </span>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
            <Scratch3StackBlock color="#FFBF00" label="ketika diklik" isHat width={240} />
            <Scratch3StackBlock color="#4C97FF" label="gerak 10 langkah" width={240} />
            <Scratch3StackBlock color="#9966FF" label="katakan Halo!" width={240} />
          </div>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#047857' }}>
            Susun balok ke bawah
          </span>
        </div>

        <div
          style={{
            borderRadius: 28,
            background: '#FEF2F2',
            border: `4px solid ${CPJ.coralLight}`,
            padding: 28,
            ...centerCol,
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <span style={{ padding: '8px 26px', borderRadius: 99, background: CPJ.coral, color: CPJ.white, fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
            JANGAN
          </span>

          <div style={{ width: 170, height: 170, borderRadius: 28, background: CPJ.white, border: `3.5px solid ${CPJ.coralLight}`, ...centerCol, position: 'relative' }}>
            <ScratchCatSvg size={115} />
            <div style={{ position: 'absolute', right: -12, top: -12, width: 46, height: 46, borderRadius: 99, background: CPJ.coral, ...centerCol }}>
              <TrashMiniSvg size={24} />
            </div>
          </div>

          <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#B91C1C' }}>
            Jangan hapus Kucing Scratch
          </span>
        </div>
      </div>
    }
    descTitle="Aturan Bermain:"
    bullets={[
      <>
        Susun balok <InlineHighlight color={CPJ.tealLight}>ke bawah</InlineHighlight>
      </>,
      <>
        Pilih <InlineHighlight color={CPJ.skyLight}>Sprite</InlineHighlight> dahulu
      </>,
      <>
        Jangan klik <InlineHighlight color="#FECACA">tempat sampah</InlineHighlight>
      </>,
    ]}
    mascot="thumbs-up"
  />
);

// ============================================================================
// SLIDE 09 — Misi Praktik: Jelajahi Markas Scratch 3.0!
// ============================================================================
const Slide09MisiPraktik: Page = () => {
  const [running, setRunning] = useState(false);
  const [hasFriend, setHasFriend] = useState(true);
  const [backdrop, setBackdrop] = useState(1);

  return (
    <StandardSlide
      theme="skyMint"
      title={
        <>
          Ayo Jelajahi <Highlight color={CPJ.tealLight}>Markas Scratch</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div style={{ flex: 1, minHeight: 0 }}>
            <AuthenticScratch3UI
              running={running}
              hasFriend={hasFriend}
              backdrop={backdrop}
              onToggleRun={() => {
                playScratchChime();
                setRunning((r) => !r);
              }}
              onAddSprite={() => setHasFriend((f) => !f)}
              onCycleBackdrop={() => setBackdrop((b) => (b + 1) % 3)}
              width="100%"
              height="100%"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 18 }}>
            <button
              type="button"
              onClick={() => {
                playScratchChime();
                setRunning((r) => !r);
              }}
              className="cpj-card-btn"
              style={{
                padding: '12px 26px',
                borderRadius: 18,
                background: running ? CPJ.coral : CPJ.teal,
                color: CPJ.white,
                border: 'none',
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              {running ? 'Stop Panggung' : 'Klik Bendera Hijau'}
            </button>

            <button
              type="button"
              onClick={() => setHasFriend((f) => !f)}
              className="cpj-card-btn"
              style={{
                padding: '12px 26px',
                borderRadius: 18,
                background: SCRATCH_BLUE,
                color: CPJ.white,
                border: 'none',
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              {hasFriend ? 'Sembunyikan Teman' : 'Tambah Teman'}
            </button>

            <button
              type="button"
              onClick={() => setBackdrop((b) => (b + 1) % 3)}
              className="cpj-card-btn"
              style={{
                padding: '12px 26px',
                borderRadius: 18,
                background: CPJ.sunny,
                color: CPJ.charcoal,
                border: 'none',
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              Ganti Latar
            </button>
          </div>
        </div>
      }
      descTitle="3 Langkah Praktik:"
      bullets={[
        <>
          1. Temukan <InlineHighlight color={CPJ.skyLight}>Kucing</InlineHighlight> di Panggung
        </>,
        <>
          2. Klik <InlineHighlight>Tambah Sprite</InlineHighlight>
        </>,
        <>
          3. Ganti <InlineHighlight color={CPJ.tealLight}>Latar</InlineHighlight> panggung
        </>,
      ]}
      mascot="thumbs-up"
    />
  );
};

// ============================================================================
// SLIDE 10 — Lencana Juara Pertemuan 33
// ============================================================================
const Slide10Lencana: Page = () => {
  const live = useIsActivePage();

  return (
    <StandardSlide
      theme="celebrate"
      title={
        <>
          Hore! Selamat Datang di <Highlight color={CPJ.sunnyBright}>Scratch 3.0</Highlight>
        </>
      }
      visual={
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 28,
            textAlign: 'center',
          }}
        >
          <div style={{ ...row, gap: 40, animation: live ? 'cpj33-float 3.2s ease-in-out infinite' : undefined }}>
            <svg width={280} height={280} viewBox="0 0 240 240" fill="none">
              <path d="M84 152 L66 222 L98 202 L114 224 L118 160 Z" fill={SCRATCH_BLUE} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <path d="M156 152 L174 222 L142 202 L126 224 L122 160 Z" fill={CPJ.orange} stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <circle cx="120" cy="108" r="82" fill={CPJ.sunny} stroke={CPJ.charcoal} strokeWidth={5} />
              <circle cx="120" cy="108" r="68" fill="#FFF7ED" stroke={CPJ.charcoal} strokeWidth={3.5} />
              <path d="M86 98 L83 62 L109 80 Z" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <path d="M154 98 L157 62 L131 80 Z" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={4} strokeLinejoin="round" />
              <ellipse cx="120" cy="108" rx="40" ry="30" fill="#FF8C1A" stroke={CPJ.charcoal} strokeWidth={4} />
              <ellipse cx="120" cy="117" rx="26" ry="16" fill={CPJ.white} />
              <ellipse cx="105" cy="102" rx="7" ry="9" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.5} />
              <ellipse cx="135" cy="102" rx="7" ry="9" fill={CPJ.white} stroke={CPJ.charcoal} strokeWidth={2.5} />
              <circle cx="107" cy="102" r="3.4" fill={CPJ.charcoal} />
              <circle cx="133" cy="102" r="3.4" fill={CPJ.charcoal} />
              <path d="M111 119 Q120 126 129 119" stroke={CPJ.charcoal} strokeWidth={3.2} strokeLinecap="round" fill="none" />
            </svg>

            <ScratchCatSvg size={230} waving />
          </div>

          <div
            style={{
              padding: '16px 38px',
              borderRadius: 99,
              background: CPJ.sunnyBright,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 34,
              fontWeight: 700,
              color: CPJ.charcoal,
            }}
          >
            Lencana Penjelajah Markas Scratch 3.0
          </div>
        </div>
      }
      descTitle="Kamu Hebat!"
      bullets={[
        <>
          Kenal <InlineHighlight color={CPJ.skyLight}>Panggung</InlineHighlight> &amp; Sprite
        </>,
        <>
          Kenal <InlineHighlight>Palet Blok</InlineHighlight>
        </>,
        <>Siap bikin proyek!</>,
      ]}
      mascot="jump"
    />
  );
};

// ============================================================================
// Speaker Notes (Talk Track for Mentors teaching Ages 5–7)
// ============================================================================
export const notes: (string | undefined)[] = [
  `Selamat datang di Pertemuan 33 — Markas Baru Kucing Scratch! 🐱💻
Mulai hari ini kita naik level ke Scratch 3.0 di laptop/komputer dan berkenalan dengan Kucing Scratch!`,

  `Dua misi seru hari ini:
1. Mengenal 4 bagian utama Markas Scratch 3.0.
2. Berkenalan dengan Sprite (karakter) & Bendera Hijau!`,

  `Tur Scratch 3.0 #1 — Panggung (Stage):
Layar di kanan atas adalah tempat semua karakter (Sprite) beraksi seperti layar bioskop!`,

  `Tur Scratch 3.0 #2 — Daftar Sprite (Sprite List):
Di kanan bawah ada Daftar Sprite. "Sprite" adalah sebutan baru untuk karakter. Klik ikon Kepala Kucing (+) untuk menambah teman!`,

  `Tur Scratch 3.0 #3 — Palet Blok & Area Kode:
Di sebelah kiri ada rak Palet Blok warna-warni, dan di tengah ada Area Kode putih tempat menyusun balok seperti puzzle!`,

  `Tur Scratch 3.0 #4 — Bendera Hijau & Tombol Stop:
Tepat di atas Panggung ada Bendera Hijau untuk Mulai dan Tombol Segi Delapan Merah untuk Berhenti seketika!`,

  `Permainan Cepat! Ayo tebak bersama:
Di mana tempat menyusun balok kode di Scratch 3.0 — Pilihan A (Area Kode Tengah) atau Pilihan B (Panggung/Stage Kanan)?`,

  `Tips Jagoan di Scratch 3.0:
BOLEH menyusun balok menempel dari atas ke bawah (vertikal), dan klik Sprite dahulu sebelum memberi kode.
JANGAN memaksa balok menempel ke samping, atau mengklik tanda Tempat Sampah pada Kucing Scratch!`,

  `Misi Praktik Jelajahi Markas Scratch 3.0!
Coba klik ikon Kepala Kucing (+) untuk menambah teman, klik ikon Pemandangan untuk ganti latar, dan klik Bendera Hijau di layar!`,

  `Hore! Selamat Datang di Scratch 3.0! 🎉🏅
Kalian sudah meraih Lencana Penjelajah Markas Scratch 3.0 di Pertemuan 33!`,
];

export const meta: SlideMeta = {
  title: 'Pertemuan 33 — Markas Baru Kucing Scratch!',
  createdAt: '2026-11-16T15:12:00.000Z',
};

export default [
  Slide01Cover,
  Slide02Misi,
  Slide03Stage,
  Slide04SpriteList,
  Slide05PaletKode,
  Slide06BenderaStop,
  Slide07AyoTebak,
  Slide08TipsMarkas,
  Slide09MisiPraktik,
  Slide10Lencana,
] satisfies Page[];
