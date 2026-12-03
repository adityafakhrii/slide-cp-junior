import { useEffect, useRef, useState, type CSSProperties, type DragEvent, type ReactNode } from 'react';
import type { Page, SlideMeta } from '@open-slide/core';
import {
  BikoCorner,
  CLEAN_DESIGN,
  CLEAN_TRANSITION,
  CPJ,
  CleanCanvas,
  Highlight,
  InlineHighlight,
  StandardSlide,
  WhiteBox,
  abs,
} from '../../components/CleanSlideKit';
import imgBatu from '../../assets/pertemuan-6/batu.png';
import imgKaktus from '../../assets/pertemuan-7/kaktus.png';
import imgBendera from '../../assets/pertemuan-7/bendera-finis.png';
import imgPetiHarta from '../../assets/pertemuan-7/peti-harta.png';
import imgPenjelajah from '../../assets/pertemuan-7/penjelajah-anak.jpg';
import imgArrowUp from '../../assets/pertemuan-5/arrow-up.png';
import imgArrowDown from '../../assets/pertemuan-5/arrow-down.png';
import imgArrowLeft from '../../assets/pertemuan-5/arrow-left.png';
import imgArrowRight from '../../assets/pertemuan-5/arrow-right.png';

// ============================================================================
// Scoped Shake Keyframe for Wrong-Choice / Obstacle Feedback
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
// Pertemuan 7 Assets & Shared Helpers: Real Cutouts + Connected ScratchJr Blocks
// ============================================================================
type Dir = 'up' | 'down' | 'left' | 'right';
type ObstacleKind = 'rock' | 'cactus';
type MazeStatus = 'idle' | 'running' | 'win' | 'hit';

const DIR_META: Record<Dir, { label: string; color: string; img: string; dr: number; dc: number }> = {
  up: { label: 'Atas', color: CPJ.teal, img: imgArrowUp, dr: -1, dc: 0 },
  down: { label: 'Bawah', color: CPJ.coral, img: imgArrowDown, dr: 1, dc: 0 },
  left: { label: 'Kiri', color: CPJ.sunny, img: imgArrowLeft, dr: 0, dc: -1 },
  right: { label: 'Kanan', color: CPJ.sky, img: imgArrowRight, dr: 0, dc: 1 },
};

const ScratchJrBlockImg = ({
  dir,
  size = 64,
  style,
}: {
  dir: Dir;
  size?: number;
  style?: CSSProperties;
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
      ...style,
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

/** Pure Real-Photo Cutout Helpers (no boxy borders or X stickers) */
const RockPhoto = ({ size = 64 }: { size?: number }) => (
  <img
    src={imgBatu}
    alt="Batu rintangan"
    draggable={false}
    style={{
      width: size,
      height: Math.round(size * 0.72),
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
      filter: 'drop-shadow(0 3px 4px rgba(15,23,42,0.18))',
    }}
  />
);

const CactusPhoto = ({ size = 64 }: { size?: number }) => (
  <img
    src={imgKaktus}
    alt="Kaktus berduri rintangan"
    draggable={false}
    style={{
      width: Math.round(size * 0.68),
      height: size,
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
      filter: 'drop-shadow(0 3px 4px rgba(15,23,42,0.16))',
    }}
  />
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
// Reusable Interactive Maze Runner Hook + Box-Free Connected Code Builder
// ============================================================================
interface MazePuzzleConfig {
  rows: number;
  cols: number;
  start: [number, number];
  goal: [number, number];
  obstacles: Record<string, ObstacleKind>;
  slotCount: number;
  solution: Dir[];
  idlePrompt: string;
  winText: string;
  onObstacleFeedback?: (kind: ObstacleKind, stepNum: number) => string;
}

function useMazeRunner(config: MazePuzzleConfig) {
  useShakeKeyframe();
  const [slots, setSlots] = useState<(Dir | null)[]>(() => Array(config.slotCount).fill(null));
  const [bikoPos, setBikoPos] = useState<[number, number]>(config.start);
  const [trail, setTrail] = useState<Record<string, Dir>>({});
  const [activeSlot, setActiveSlot] = useState<number | null>(null);
  const [hitTile, setHitTile] = useState<string | null>(null);
  const [showGuide, setShowGuide] = useState(false);
  const [status, setStatus] = useState<MazeStatus>('idle');
  const [message, setMessage] = useState<{ kind?: 'win' | 'hit' | 'bulb'; text: string }>({
    text: config.idlePrompt,
  });
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const resetProgressOnly = (msg?: { kind?: 'win' | 'hit' | 'bulb'; text: string }) => {
    setStatus('idle');
    setBikoPos(config.start);
    setTrail({});
    setActiveSlot(null);
    setHitTile(null);
    setShowGuide(false);
    if (msg) setMessage(msg);
  };

  const addBlock = (dir: Dir) => {
    if (status === 'running') return;
    const emptyIdx = slots.findIndex((s) => s === null);
    if (emptyIdx === -1) return;
    const next = [...slots];
    next[emptyIdx] = dir;
    setSlots(next);
    resetProgressOnly({ text: config.idlePrompt });
  };

  const clearSlot = (idx: number) => {
    if (status === 'running') return;
    const next = [...slots];
    next[idx] = null;
    setSlots(next);
    resetProgressOnly({ text: config.idlePrompt });
  };

  const handleDropSlot = (idx: number) => (e: DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (status === 'running') return;
    const dir = e.dataTransfer.getData('text/plain') as Dir;
    if (!DIR_META[dir]) return;
    const next = [...slots];
    next[idx] = dir;
    setSlots(next);
    resetProgressOnly({ text: config.idlePrompt });
  };

  const fillHint = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setSlots([...config.solution]);
    resetProgressOnly({ kind: 'bulb', text: 'Petunjuk siap! Klik "Jalan!" ya.' });
  };

  const resetGame = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setSlots(Array(config.slotCount).fill(null));
    resetProgressOnly({ text: config.idlePrompt });
  };

  const runMaze = () => {
    if (status === 'running') return;
    const activeSteps = slots
      .map((dir, slotIdx) => (dir ? { dir, slotIdx } : null))
      .filter((x): x is { dir: Dir; slotIdx: number } => x !== null);

    if (activeSteps.length === 0) {
      setMessage({ text: 'Susun panah dulu ya!' });
      return;
    }

    if (timerRef.current) window.clearTimeout(timerRef.current);
    setStatus('running');
    setBikoPos(config.start);
    setTrail({});
    setActiveSlot(null);
    setHitTile(null);
    setShowGuide(false);
    setMessage({ text: 'Biko mulai berjalan...' });

    let [r, c] = config.start;
    const curTrail: Record<string, Dir> = {};

    const stepNext = (i: number) => {
      if (i >= activeSteps.length) {
        setActiveSlot(null);
        if (r === config.goal[0] && c === config.goal[1]) {
          setStatus('win');
          setShowGuide(false);
          setMessage({ kind: 'win', text: config.winText });
        } else {
          setStatus('hit');
          setShowGuide(true);
          setMessage({ kind: 'hit', text: 'Belum sampai! Lihat arah jalan yang benar ya.' });
        }
        return;
      }

      const step = activeSteps[i];
      setActiveSlot(step.slotIdx);
      const nr = r + DIR_META[step.dir].dr;
      const nc = c + DIR_META[step.dir].dc;

      if (nr < 0 || nr >= config.rows || nc < 0 || nc >= config.cols) {
        setStatus('hit');
        setShowGuide(true);
        setMessage({ kind: 'hit', text: `Langkah ${i + 1}: Ups, keluar peta! Ikuti jalan hijau ya.` });
        return;
      }

      const key = `${nr},${nc}`;
      const obs = config.obstacles[key];
      if (obs) {
        setStatus('hit');
        setHitTile(key);
        setShowGuide(true);
        const defaultHint =
          obs === 'rock'
            ? `Ada Batu! Hindari batu, ikuti jalur aman!`
            : `Awas Kaktus! Jangan ditabrak, ikuti jalur aman!`;
        setMessage({
          kind: 'hit',
          text: config.onObstacleFeedback ? config.onObstacleFeedback(obs, i + 1) : defaultHint,
        });
        return;
      }

      curTrail[`${r},${c}`] = step.dir;
      r = nr;
      c = nc;
      setTrail({ ...curTrail });
      setBikoPos([r, c]);
      setMessage({ text: `Langkah ${i + 1}: Jalan ke ${DIR_META[step.dir].label}` });

      if (r === config.goal[0] && c === config.goal[1]) {
        timerRef.current = window.setTimeout(() => {
          setActiveSlot(null);
          setStatus('win');
          setShowGuide(false);
          setMessage({ kind: 'win', text: config.winText });
        }, 320);
        return;
      }

      timerRef.current = window.setTimeout(() => stepNext(i + 1), 520);
    };

    timerRef.current = window.setTimeout(() => stepNext(0), 220);
  };

  return {
    obstacles: config.obstacles,
    slots,
    bikoPos,
    trail,
    activeSlot,
    hitTile,
    showGuide,
    status,
    message,
    addBlock,
    clearSlot,
    handleDropSlot,
    fillHint,
    resetGame,
    runMaze,
  };
}

/** Shared Box-Free Connected ScratchJr Palette + Interlocking Sequence Track */
const ConnectedCodeWorkspace = ({
  slots,
  activeSlot,
  status,
  message,
  onAddBlock,
  onClearSlot,
  onDropSlot,
  onRun,
  onHint,
  onReset,
  paletteSize = 94,
  slotSize = 98,
  paletteTitle = '1. Klik atau Tarik Panah:',
  dockTitle = '2. Kode Nyambung:',
}: {
  slots: (Dir | null)[];
  activeSlot: number | null;
  status: MazeStatus;
  message: { kind?: 'win' | 'hit' | 'bulb'; text: string };
  onAddBlock: (dir: Dir) => void;
  onClearSlot: (idx: number) => void;
  onDropSlot: (idx: number) => (e: DragEvent<HTMLButtonElement>) => void;
  onRun: () => void;
  onHint?: () => void;
  onReset: () => void;
  paletteSize?: number;
  slotSize?: number;
  paletteTitle?: string;
  dockTitle?: string;
}) => {
  const overlapPx = Math.round(slotSize * 0.17);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '6px 0' }}>
      {/* Bare ScratchJr Palette (no boxes around blocks) */}
      <div>
        <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 24, fontWeight: 700, marginBottom: 10 }}>
          {paletteTitle}
        </div>
        <div style={{ ...row, gap: 16 }}>
          {(['up', 'down', 'left', 'right'] as Dir[]).map((d) => (
            <button
              key={d}
              type="button"
              draggable
              className="cpj-card-btn"
              aria-label={`Tambah panah ${DIR_META[d].label}`}
              onDragStart={(e) => e.dataTransfer.setData('text/plain', d)}
              onClick={() => onAddBlock(d)}
              style={{
                background: 'transparent',
                border: 'none',
                padding: 4,
                ...centerCol,
                gap: 4,
              }}
            >
              <ScratchJrBlockImg dir={d} size={paletteSize} />
              <span
                style={{
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 17,
                  fontWeight: 700,
                  color: CPJ.charcoal,
                }}
              >
                {DIR_META[d].label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Box-Free Interlocking Code Dock */}
      <div>
        <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 22, fontWeight: 700, color: CPJ.muted, marginBottom: 10 }}>
          {dockTitle}
        </div>
        <div
          style={{
            minHeight: Math.round(slotSize * 1.15) + 22,
            padding: '12px 18px',
            borderRadius: 22,
            background: '#F8FAFC',
            border: `2.5px solid ${status === 'win' ? CPJ.teal : status === 'hit' ? CPJ.coral : CPJ.charcoal}`,
            ...row,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {slots.map((dir, idx) => {
            const isActiveSlot = activeSlot === idx;
            const prevFilled = idx > 0 && slots[idx - 1] !== null && dir !== null;
            return (
              <button
                key={idx}
                type="button"
                className="cpj-card-btn"
                onClick={() => onClearSlot(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={onDropSlot(idx)}
                aria-label={dir ? `Hapus blok ${DIR_META[dir].label} posisi ${idx + 1}` : `Slot kode ${idx + 1}`}
                style={{
                  position: 'relative',
                  zIndex: isActiveSlot ? 20 : slots.length - idx,
                  marginLeft: prevFilled ? -overlapPx : idx > 0 ? 10 : 0,
                  width: dir ? undefined : Math.round(slotSize * 0.88),
                  height: dir ? undefined : Math.round(slotSize * 0.96),
                  borderRadius: dir ? 0 : 18,
                  background: dir ? 'transparent' : '#E2E8F0',
                  border: dir ? 'none' : '3px dashed #64748B',
                  padding: 0,
                  transform: isActiveSlot ? 'scale(1.1) translateY(-3px)' : undefined,
                  transition: 'margin-left 180ms ease, transform 160ms ease',
                  ...centerCol,
                }}
                title={dir ? 'Klik untuk lepas blok' : `Slot ${idx + 1}`}
              >
                {dir ? (
                  <ScratchJrBlockImg
                    dir={dir}
                    size={slotSize}
                    style={{
                      filter: isActiveSlot
                        ? 'drop-shadow(0 0 10px #FDE047) drop-shadow(0 4px 6px rgba(15,23,42,0.22))'
                        : 'drop-shadow(0 3px 5px rgba(15,23,42,0.18))',
                    }}
                  />
                ) : (
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 26, fontWeight: 700, color: '#64748B' }}>
                    {idx + 1}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Feedback Banner & Action Buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div
          style={{
            padding: '12px 16px',
            borderRadius: 16,
            background: status === 'win' ? '#ECFDF5' : status === 'hit' ? '#FEF2F2' : '#FEF9C3',
            border: `2.5px solid ${status === 'win' ? CPJ.teal : status === 'hit' ? CPJ.coral : CPJ.charcoal}`,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 21,
            fontWeight: 700,
            color: status === 'win' ? '#047857' : status === 'hit' ? '#B91C1C' : CPJ.charcoal,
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
            onClick={onRun}
            style={{
              flex: 1,
              padding: '13px 18px',
              borderRadius: 18,
              background: CPJ.teal,
              color: CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: CPJ.softShadow,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 23,
              fontWeight: 700,
              ...row,
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <PlayTriangleSvg size={20} />
            <span>{status === 'running' ? 'Berjalan...' : 'Jalan!'}</span>
          </button>

          {onHint && (
            <button
              type="button"
              className="cpj-card-btn"
              onClick={onHint}
              style={{
                padding: '13px 16px',
                borderRadius: 18,
                background: CPJ.sunny,
                color: CPJ.charcoal,
                border: `3px solid ${CPJ.charcoal}`,
                boxShadow: CPJ.softShadow,
                fontFamily: 'var(--osd-font-display)',
                fontSize: 21,
                fontWeight: 700,
                ...row,
                gap: 6,
              }}
            >
              <BulbIconSvg size={21} />
              <span>Petunjuk</span>
            </button>
          )}

          <button
            type="button"
            className="cpj-card-btn"
            onClick={onReset}
            style={{
              padding: '13px 16px',
              borderRadius: 18,
              background: CPJ.white,
              color: CPJ.charcoal,
              border: `3px solid ${CPJ.charcoal}`,
              boxShadow: CPJ.softShadow,
              fontFamily: 'var(--osd-font-display)',
              fontSize: 21,
              fontWeight: 700,
              ...row,
              gap: 6,
            }}
          >
            <ResetIconSvg size={19} />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// SLIDE 01 — Cover (Judul Lebih Besar & Menonjol + Batu & Kaktus Tanpa X/Kotak)
// ============================================================================
const Slide01Cover: Page = () => {
  const previewCards = [
    {
      label: 'Batu & Kaktus',
      borderColor: CPJ.coral,
      visual: (
        <div style={{ ...row, gap: 10 }}>
          <RockPhoto size={58} />
          <CactusPhoto size={62} />
        </div>
      ),
    },
    {
      label: 'Belok Aman',
      borderColor: CPJ.sky,
      visual: (
        <div style={{ ...row, justifyContent: 'center' }}>
          <ScratchJrBlockImg dir="up" size={56} />
          <div style={{ marginLeft: -10 }}>
            <ScratchJrBlockImg dir="right" size={56} />
          </div>
        </div>
      ),
    },
    {
      label: 'Finis & Harta',
      borderColor: CPJ.teal,
      visual: (
        <div style={{ ...row, gap: 8 }}>
          <FlagPhoto size={58} />
          <ChestPhoto size={58} />
        </div>
      ),
    },
  ];

  return (
    <CleanCanvas theme="cover">
      <div
        style={{
          ...abs(96, 112, 720, 860),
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
            fontSize: 98,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: '-0.025em',
            color: CPJ.charcoal,
            textShadow: '0 4px 0 rgba(255,255,255,0.9)',
          }}
        >
          Awas Ada
          <br />
          <span
            style={{
              display: 'inline-block',
              marginTop: 6,
              background: CPJ.sunnyBright,
              padding: '4px 26px 10px',
              borderRadius: 24,
              border: `4.5px solid ${CPJ.charcoal}`,
              boxShadow: '0 8px 0 rgba(30,30,44,0.16)',
            }}
          >
            Rintangan!
          </span>
        </h1>

        <p
          style={{
            margin: 0,
            fontFamily: 'var(--osd-font-display)',
            fontSize: 34,
            fontWeight: 700,
            color: '#0F766E',
            lineHeight: 1.3,
          }}
        >
          Cari Jalan Aman Lewati Labirin
        </p>

        <div style={{ display: 'flex', gap: 18, marginTop: 4 }}>
          {previewCards.map((item) => (
            <div
              key={item.label}
              style={{
                background: CPJ.white,
                borderRadius: 24,
                border: `4px solid ${item.borderColor}`,
                boxShadow: CPJ.softShadow,
                padding: 12,
                width: 180,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <div style={{ width: 146, height: 100, ...centerCol }}>{item.visual}</div>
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
      </div>

      {/* Right Hero Preview (Batu & Kaktus bebas kotak & tanpa tanda X) */}
      <WhiteBox
        left={846}
        top={156}
        width={615}
        height={750}
        padding={32}
        borderColor={CPJ.sunny}
        style={{ borderRadius: 44, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}
      >
        <div
          style={{
            flex: 1,
            width: '100%',
            borderRadius: 28,
            background: 'linear-gradient(170deg, #FEF9C3 0%, #FFF7ED 55%, #ECFDF5 100%)',
            border: `3.5px solid ${CPJ.charcoal}`,
            padding: 20,
            ...centerCol,
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 146px)', gridTemplateRows: 'repeat(2, 138px)', gap: 14 }}>
            <div style={{ borderRadius: 18, background: '#ECFDF5', border: `3px dashed ${CPJ.teal}`, ...centerCol }}>
              <ScratchJrBlockImg dir="right" size={62} />
            </div>
            <div style={{ borderRadius: 18, background: '#ECFDF5', border: `3px dashed ${CPJ.teal}`, ...centerCol }}>
              <ScratchJrBlockImg dir="right" size={62} />
            </div>
            <div style={{ borderRadius: 18, background: '#FEF9C3', border: `2.5px solid ${CPJ.charcoal}`, ...centerCol }}>
              <FlagPhoto size={92} />
            </div>
            <div style={{ borderRadius: 18, background: '#EFF6FF', border: `2.5px solid ${CPJ.charcoal}`, ...centerCol }}>
              <BikoTokenSvg size={84} />
            </div>
            <div style={{ ...centerCol }}>
              <RockPhoto size={96} />
            </div>
            <div style={{ ...centerCol }}>
              <CactusPhoto size={98} />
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
            gap: 20,
          }}
        >
          <ScratchJrBlockImg dir="up" size={64} />
          <ScratchJrBlockImg dir="down" size={64} />
          <ScratchJrBlockImg dir="left" size={64} />
          <ScratchJrBlockImg dir="right" size={64} />
        </div>
      </WhiteBox>

      <BikoCorner pose="wave" alt="Biko menyapa" width={390} right={52} bottom={20} />
    </CleanCanvas>
  );
};

// ============================================================================
// SLIDE 02 — Rahasia #1: Susun & Jalankan Kode Hindari Batu & Kaktus!
// ============================================================================
const SLIDE2_GUIDE_DIRS: Record<string, Dir> = {
  '1,0': 'up',
  '0,0': 'right',
  '0,1': 'right',
};

const Slide02Rahasia: Page = () => {
  const maze = useMazeRunner({
    rows: 3,
    cols: 3,
    start: [1, 0],
    goal: [0, 2],
    obstacles: {
      '1,1': 'rock',
      '2,0': 'cactus',
      '2,2': 'rock',
    },
    slotCount: 3,
    solution: ['up', 'right', 'right'],
    idlePrompt: 'Susun panah & klik Jalan! Coba cek jika kena batu/kaktus.',
    winText: 'Hebat! Biko aman melewati batu & kaktus ke Finis!',
    onObstacleFeedback: (kind) =>
      kind === 'rock'
        ? 'Ada Batu di depan! Belok Atas, lalu Kanan 2x ke Finis!'
        : 'Awas Kaktus berduri! Belok Atas, lalu Kanan 2x ke Finis!',
  });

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
            padding: 22,
            display: 'grid',
            gridTemplateColumns: '454px 1fr',
            gap: 24,
            alignItems: 'center',
          }}
        >
          {/* Left: Interactive 3x3 Labyrinth Grid */}
          <div style={{ ...centerCol, gap: 14 }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 140px)',
                gridTemplateRows: 'repeat(3, 140px)',
                gap: 12,
              }}
            >
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => {
                  const key = `${r},${c}`;
                  const hasBiko = maze.bikoPos[0] === r && maze.bikoPos[1] === c;
                  const isRock = key === '1,1' || key === '2,2';
                  const isCactus = key === '2,0';
                  const isFlag = r === 0 && c === 2;
                  const isHitHere = maze.hitTile === key;
                  const guideDir = maze.showGuide ? SLIDE2_GUIDE_DIRS[key] : undefined;
                  const trailDir = maze.trail[key];

                  return (
                    <div
                      key={key}
                      style={{
                        borderRadius: 20,
                        background: isHitHere
                          ? '#FEE2E2'
                          : guideDir
                            ? '#ECFDF5'
                            : isFlag
                              ? '#FEF9C3'
                              : trailDir
                                ? '#EFF6FF'
                                : CPJ.white,
                        border: isHitHere
                          ? `4px solid ${CPJ.coral}`
                          : guideDir
                            ? `3.5px dashed ${CPJ.teal}`
                            : hasBiko
                              ? `4px solid ${CPJ.sky}`
                              : `2.5px solid ${CPJ.charcoal}`,
                        boxShadow: hasBiko ? `0 0 0 5px ${CPJ.sunnyBright}` : undefined,
                        ...centerCol,
                        position: 'relative',
                        animation: isHitHere ? 'cpj7-shake 0.35s ease' : undefined,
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

                      {isRock && <RockPhoto size={86} />}
                      {isCactus && <CactusPhoto size={86} />}
                      {isFlag && !hasBiko && <FlagPhoto size={92} />}
                      {!hasBiko && guideDir && (
                        <ScratchJrBlockImg dir={guideDir} size={56} style={{ opacity: 0.92 }} />
                      )}
                      {!hasBiko && !guideDir && trailDir && <ScratchJrBlockImg dir={trailDir} size={54} />}

                      {hasBiko && (
                        <div style={{ ...centerCol }}>
                          <BikoTokenSvg
                            size={86}
                            alert={maze.status === 'hit'}
                            style={{ animation: maze.status === 'win' ? 'cpj-hop 1s ease-in-out infinite' : undefined }}
                          />
                          {maze.status === 'win' && (
                            <span
                              style={{
                                position: 'absolute',
                                top: -10,
                                right: -10,
                                padding: '3px 11px',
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

            {maze.showGuide && (
              <div
                style={{
                  padding: '8px 16px',
                  borderRadius: 14,
                  background: '#ECFDF5',
                  border: `2.5px solid ${CPJ.teal}`,
                  fontFamily: 'var(--osd-font-display)',
                  fontSize: 19,
                  fontWeight: 700,
                  color: '#047857',
                }}
              >
                Jalur Benar: Atas → Kanan → Kanan
              </div>
            )}
          </div>

          {/* Right: Interactive Connected ScratchJr Code Builder */}
          <ConnectedCodeWorkspace
            slots={maze.slots}
            activeSlot={maze.activeSlot}
            status={maze.status}
            message={maze.message}
            onAddBlock={maze.addBlock}
            onClearSlot={maze.clearSlot}
            onDropSlot={maze.handleDropSlot}
            onRun={maze.runMaze}
            onHint={maze.fillHint}
            onReset={maze.resetGame}
            paletteSize={94}
            slotSize={100}
            paletteTitle="1. Pilih Panah ScratchJr:"
            dockTitle="2. Susun Kode Jalan:"
          />
        </div>
      }
      descTitle="Cek Jalan Dulu:"
      bullets={[
        <>
          <InlineHighlight color="#FECACA">Batu &amp; kaktus</InlineHighlight> halangi jalan
        </>,
        <>
          Susun panah ke <InlineHighlight color={CPJ.tealLight}>kotak kosong</InlineHighlight>
        </>,
      ]}
      mascot={maze.status === 'win' ? 'thumbs-up' : 'detective'}
    />
  );
};

// ============================================================================
// SLIDE 03 — Jurus Maju & Belok! (Interaktif Visual & Minim Teks)
// ============================================================================
const Slide03Jurus: Page = () => {
  const [phase, setPhase] = useState<0 | 1 | 2>(0);

  // Position on 3x2 visual board: 0 = Start [1,0], 1 = Belok [0,0], 2 = Finis [0,2]
  const bikoPos: [number, number] = phase === 0 ? [1, 0] : phase === 1 ? [0, 0] : [0, 2];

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
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr) auto',
            gap: 18,
          }}
        >
          {/* Top 3 Minimal Interactive Step Pills */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
            {(
              [
                { idx: 0, num: '1', label: 'Cek', bg: '#FEE2E2', border: CPJ.coral },
                { idx: 1, num: '2', label: 'Belok', bg: '#FEF9C3', border: CPJ.sunny },
                { idx: 2, num: '3', label: 'Finis!', bg: '#ECFDF5', border: CPJ.teal },
              ] as const
            ).map((step) => {
              const active = phase === step.idx;
              return (
                <button
                  key={step.num}
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setPhase(step.idx)}
                  style={{
                    padding: '12px 18px',
                    borderRadius: 20,
                    background: active ? step.bg : CPJ.white,
                    border: `3.5px solid ${active ? CPJ.charcoal : step.border}`,
                    boxShadow: active ? `0 0 0 4px ${CPJ.sunnyBright}, ${CPJ.softShadow}` : CPJ.softShadow,
                    ...row,
                    justifyContent: 'center',
                    gap: 12,
                    fontFamily: 'var(--osd-font-display)',
                    fontSize: 28,
                    fontWeight: 700,
                    color: CPJ.charcoal,
                  }}
                >
                  <span
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 99,
                      background: step.border,
                      border: `2.5px solid ${CPJ.charcoal}`,
                      color: step.num === '2' ? CPJ.charcoal : CPJ.white,
                      fontSize: 22,
                      ...centerCol,
                    }}
                  >
                    {step.num}
                  </span>
                  <span>{step.label}</span>
                </button>
              );
            })}
          </div>

          {/* Center Interactive Visual Map + Connected ScratchJr Action */}
          <div
            style={{
              background: '#F8FAFC',
              borderRadius: 26,
              border: `3px solid ${CPJ.charcoal}`,
              padding: '20px 26px',
              display: 'grid',
              gridTemplateColumns: '1.15fr 0.85fr',
              gap: 24,
              alignItems: 'center',
            }}
          >
            {/* Interactive 3x2 Mini-Board: Click Obstacles / Safe Path / Flag */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 174px)', gridTemplateRows: 'repeat(2, 166px)', gap: 14, justifyContent: 'center' }}>
              {[0, 1].map((r) =>
                [0, 1, 2].map((c) => {
                  const hasBiko = bikoPos[0] === r && bikoPos[1] === c;
                  const isRock = r === 1 && c === 1;
                  const isCactus = r === 1 && c === 2;
                  const isFlag = r === 0 && c === 2;
                  const isDetour = (r === 0 && c === 0) || (r === 0 && c === 1);
                  const litObstacle = phase === 0 && (isRock || isCactus);
                  const litDetour = phase >= 1 && (isDetour || isFlag);

                  return (
                    <button
                      key={`${r}-${c}`}
                      type="button"
                      className="cpj-card-btn"
                      onClick={() => {
                        if (isRock || isCactus) setPhase(0);
                        else if (isDetour) setPhase(1);
                        else if (isFlag) setPhase(2);
                      }}
                      style={{
                        borderRadius: 20,
                        background: litObstacle
                          ? '#FEE2E2'
                          : isFlag
                            ? '#FEF9C3'
                            : litDetour
                              ? '#ECFDF5'
                              : CPJ.white,
                        border: hasBiko
                          ? `4px solid ${CPJ.teal}`
                          : litObstacle
                            ? `3.5px solid ${CPJ.coral}`
                            : litDetour
                              ? `3px dashed ${CPJ.teal}`
                              : `2.5px solid ${CPJ.charcoal}`,
                        boxShadow: hasBiko
                          ? `0 0 0 5px ${CPJ.sunnyBright}`
                          : litObstacle
                            ? `0 0 0 4px ${CPJ.coralLight}`
                            : undefined,
                        ...centerCol,
                        position: 'relative',
                        padding: 0,
                      }}
                    >
                      {isRock && <RockPhoto size={92} />}
                      {isCactus && <CactusPhoto size={94} />}
                      {isFlag && !hasBiko && <FlagPhoto size={98} />}
                      {r === 1 && c === 0 && !hasBiko && <ScratchJrBlockImg dir="up" size={58} />}
                      {r === 0 && c === 0 && !hasBiko && phase >= 1 && <ScratchJrBlockImg dir="right" size={58} />}
                      {r === 0 && c === 1 && !hasBiko && phase === 2 && <ScratchJrBlockImg dir="right" size={58} />}
                      {hasBiko && (
                        <BikoTokenSvg
                          size={96}
                          style={{ animation: phase === 2 ? 'cpj-hop 1s ease-in-out infinite' : undefined }}
                        />
                      )}
                    </button>
                  );
                }),
              )}
            </div>

            {/* Right Interactive Visual Action Card (No Boxed Blocks, Minimal Text) */}
            <div style={{ ...centerCol, gap: 20 }}>
              {phase === 0 && (
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setPhase(1)}
                  style={{
                    background: '#FEF2F2',
                    borderRadius: 26,
                    border: `3.5px solid ${CPJ.coral}`,
                    padding: '24px 28px',
                    ...centerCol,
                    gap: 14,
                  }}
                >
                  <div style={{ ...row, gap: 16 }}>
                    <RockPhoto size={92} />
                    <CactusPhoto size={96} />
                  </div>
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700 }}>
                    Klik &amp; Cek!
                  </span>
                </button>
              )}

              {phase === 1 && (
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setPhase(2)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    padding: 8,
                    ...centerCol,
                    gap: 14,
                  }}
                >
                  <div style={{ ...row, alignItems: 'center' }}>
                    <ScratchJrBlockImg dir="up" size={112} style={{ position: 'relative', zIndex: 3 }} />
                    <ScratchJrBlockImg dir="right" size={112} style={{ position: 'relative', zIndex: 2, marginLeft: -20 }} />
                    <ScratchJrBlockImg dir="right" size={112} style={{ position: 'relative', zIndex: 1, marginLeft: -20 }} />
                  </div>
                  <span
                    style={{
                      padding: '8px 22px',
                      borderRadius: 16,
                      background: CPJ.sunnyBright,
                      border: `3px solid ${CPJ.charcoal}`,
                      fontFamily: 'var(--osd-font-display)',
                      fontSize: 26,
                      fontWeight: 700,
                    }}
                  >
                    Klik untuk Jalan!
                  </span>
                </button>
              )}

              {phase === 2 && (
                <button
                  type="button"
                  className="cpj-card-btn"
                  onClick={() => setPhase(0)}
                  style={{
                    background: '#ECFDF5',
                    borderRadius: 26,
                    border: `3.5px solid ${CPJ.teal}`,
                    padding: '22px 28px',
                    ...centerCol,
                    gap: 12,
                  }}
                >
                  <div style={{ ...row, gap: 14 }}>
                    <FlagPhoto size={100} />
                    <ChestPhoto size={96} />
                  </div>
                  <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 28, fontWeight: 700, color: '#047857' }}>
                    FINIS! Ulangi?
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Bottom Ultra-Short Visual Cue Strip */}
          <div
            style={{
              ...row,
              justifyContent: 'space-between',
              padding: '12px 24px',
              borderRadius: 18,
              background: CPJ.white,
              border: `3px solid ${CPJ.charcoal}`,
            }}
          >
            <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 25, fontWeight: 700 }}>
              {phase === 0 && '1. Klik batu/kaktus dulu!'}
              {phase === 1 && '2. Klik blok panah nyambung!'}
              {phase === 2 && '3. Yeay! Biko sampai Finis!'}
            </span>
            <button
              type="button"
              className="cpj-card-btn"
              onClick={() => setPhase(((phase + 1) % 3) as 0 | 1 | 2)}
              style={{
                padding: '10px 24px',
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
              <span>Lanjut</span>
            </button>
          </div>
        </div>
      }
      descTitle="3 Jurus Pintar:"
      bullets={[
        <>
          1. <InlineHighlight color="#FECACA">Cek</InlineHighlight> rintangan
        </>,
        <>
          2. <InlineHighlight>Belok</InlineHighlight> aman
        </>,
        <>
          3. <InlineHighlight color={CPJ.tealLight}>Finis!</InlineHighlight>
        </>,
      ]}
      mascot={phase === 2 ? 'thumbs-up' : 'point-left'}
    />
  );
};

// ============================================================================
// SLIDE 04 — Latihan Rute #1: Anak Menyusun Blok Nyambung (Tanpa Kotak!)
// ============================================================================
const Slide04Latihan1: Page = () => {
  const maze = useMazeRunner({
    rows: 2,
    cols: 3,
    start: [1, 0],
    goal: [0, 2],
    obstacles: {
      '1,1': 'rock',
      '1,2': 'cactus',
    },
    slotCount: 3,
    solution: ['up', 'right', 'right'],
    idlePrompt: 'Susun 3 panah nyambung menuju bendera finis!',
    winText: 'Hebat! Urutan Atas → Kanan → Kanan pas!',
    onObstacleFeedback: (kind) =>
      kind === 'rock'
        ? 'Ada Batu di kanan! Coba mulai dengan Atas dulu ya.'
        : 'Ada Kaktus di situ! Lewat jalur atas ya.',
  });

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
            padding: 22,
            display: 'grid',
            gridTemplateColumns: '474px 1fr',
            gap: 24,
            alignItems: 'center',
          }}
        >
          {/* Left: 3x2 Route Grid */}
          <div style={{ ...centerCol, gap: 18 }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 148px)',
                gridTemplateRows: 'repeat(2, 168px)',
                gap: 14,
              }}
            >
              {[0, 1].map((r) =>
                [0, 1, 2].map((c) => {
                  const key = `${r},${c}`;
                  const hasBiko = maze.bikoPos[0] === r && maze.bikoPos[1] === c;
                  const isRock = r === 1 && c === 1;
                  const isCactus = r === 1 && c === 2;
                  const isFlag = r === 0 && c === 2;
                  const isHitHere = maze.hitTile === key;
                  const trailDir = maze.trail[key];

                  return (
                    <div
                      key={key}
                      style={{
                        borderRadius: 22,
                        background: isHitHere
                          ? '#FEE2E2'
                          : isFlag
                            ? '#FEF9C3'
                            : trailDir
                              ? '#ECFDF5'
                              : CPJ.white,
                        border: isHitHere
                          ? `4px solid ${CPJ.coral}`
                          : hasBiko
                            ? `4px solid ${CPJ.teal}`
                            : `3px solid ${CPJ.charcoal}`,
                        boxShadow: hasBiko ? `0 0 0 5px ${CPJ.sunnyBright}` : undefined,
                        ...centerCol,
                        position: 'relative',
                        animation: isHitHere ? 'cpj7-shake 0.35s ease' : undefined,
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
                      {isFlag && !hasBiko && <FlagPhoto size={100} />}
                      {isRock && <RockPhoto size={94} />}
                      {isCactus && <CactusPhoto size={96} />}
                      {!hasBiko && trailDir && <ScratchJrBlockImg dir={trailDir} size={58} />}
                      {hasBiko && (
                        <div style={{ ...centerCol }}>
                          <BikoTokenSvg
                            size={96}
                            alert={maze.status === 'hit'}
                            style={{ animation: maze.status === 'win' ? 'cpj-hop 1s ease-in-out infinite' : undefined }}
                          />
                          {maze.status === 'win' && (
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
          </div>

          {/* Right: Connected Box-Free ScratchJr Code Builder */}
          <ConnectedCodeWorkspace
            slots={maze.slots}
            activeSlot={maze.activeSlot}
            status={maze.status}
            message={maze.message}
            onAddBlock={maze.addBlock}
            onClearSlot={maze.clearSlot}
            onDropSlot={maze.handleDropSlot}
            onRun={maze.runMaze}
            onHint={maze.fillHint}
            onReset={maze.resetGame}
            paletteSize={94}
            slotSize={100}
            paletteTitle="1. Klik atau Tarik Panah:"
            dockTitle="2. Sambung 3 Blok Kode:"
          />
        </div>
      }
      descTitle="Misi Rute #1:"
      bullets={[
        <>
          Hindari <InlineHighlight color="#FECACA">batu &amp; kaktus</InlineHighlight>
        </>,
        <>
          Susun <InlineHighlight color={CPJ.tealLight}>3 panah</InlineHighlight> ke finis
        </>,
      ]}
      mascot={maze.status === 'win' ? 'jump' : 'thumbs-up'}
    />
  );
};

// ============================================================================
// SLIDE 05 — Permainan Cepat: Biko Harus Belok ke Mana? (Tanpa Tanda X)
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
          {/* Top 3x3 Mini Puzzle Map (Batu & Kaktus tanpa tanda X) */}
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
                      {isRock && <RockPhoto size={54} />}
                      {isCactus && !isBikoMovedDown && <CactusPhoto size={58} />}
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
// SLIDE 06 — Latihan Rute #2: Susun Kode Rute Zig-Zag! (Seperti Slide 4)
// ============================================================================
const Slide06Latihan2: Page = () => {
  const maze = useMazeRunner({
    rows: 3,
    cols: 3,
    start: [1, 0],
    goal: [0, 2],
    obstacles: {
      '0,0': 'cactus',
      '1,2': 'rock',
      '2,0': 'cactus',
      '2,2': 'rock',
    },
    slotCount: 3,
    solution: ['right', 'up', 'right'],
    idlePrompt: 'Susun 3 panah Zig-Zag melewati batu & kaktus!',
    winText: 'Keren! Rute Zig-Zag sampai bendera finis!',
    onObstacleFeedback: (kind) =>
      kind === 'cactus'
        ? 'Awas ada Kaktus! Coba ke kanan dulu, baru naik!'
        : 'Ada Batu di depan! Naik ke atas dulu sebelum ke finis!',
  });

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
            padding: 22,
            display: 'grid',
            gridTemplateColumns: '454px 1fr',
            gap: 24,
            alignItems: 'center',
          }}
        >
          {/* Left: 3x3 Zig-Zag Labyrinth Grid */}
          <div style={{ ...centerCol }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 140px)',
                gridTemplateRows: 'repeat(3, 140px)',
                gap: 12,
              }}
            >
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => {
                  const key = `${r},${c}`;
                  const hasBiko = maze.bikoPos[0] === r && maze.bikoPos[1] === c;
                  const obs = maze.obstacles[key];
                  const isFlag = r === 0 && c === 2;
                  const isHitHere = maze.hitTile === key;
                  const trailDir = maze.trail[key];

                  return (
                    <div
                      key={key}
                      style={{
                        borderRadius: 18,
                        background: isHitHere
                          ? '#FEE2E2'
                          : isFlag
                            ? '#FEF9C3'
                            : trailDir
                              ? '#ECFDF5'
                              : CPJ.white,
                        border: isHitHere
                          ? `4px solid ${CPJ.coral}`
                          : hasBiko
                            ? `3.5px solid ${CPJ.teal}`
                            : `2.5px solid ${CPJ.charcoal}`,
                        boxShadow: hasBiko ? `0 0 0 4px ${CPJ.sunnyBright}` : undefined,
                        ...centerCol,
                        position: 'relative',
                        animation: isHitHere ? 'cpj7-shake 0.35s ease' : undefined,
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
                      {obs === 'cactus' && <CactusPhoto size={86} />}
                      {obs === 'rock' && <RockPhoto size={84} />}
                      {isFlag && !hasBiko && <FlagPhoto size={88} />}
                      {!hasBiko && trailDir && <ScratchJrBlockImg dir={trailDir} size={52} />}
                      {hasBiko && (
                        <div style={{ ...centerCol }}>
                          <BikoTokenSvg
                            size={84}
                            alert={maze.status === 'hit'}
                            style={{ animation: maze.status === 'win' ? 'cpj-hop 1s ease-in-out infinite' : undefined }}
                          />
                          {maze.status === 'win' && (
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
          </div>

          {/* Right: Connected Box-Free ScratchJr Code Builder */}
          <ConnectedCodeWorkspace
            slots={maze.slots}
            activeSlot={maze.activeSlot}
            status={maze.status}
            message={maze.message}
            onAddBlock={maze.addBlock}
            onClearSlot={maze.clearSlot}
            onDropSlot={maze.handleDropSlot}
            onRun={maze.runMaze}
            onHint={maze.fillHint}
            onReset={maze.resetGame}
            paletteSize={94}
            slotSize={100}
            paletteTitle="1. Klik atau Tarik Panah:"
            dockTitle="2. Susun Rute Zig-Zag:"
          />
        </div>
      }
      descTitle="Tantangan Zig-Zag:"
      bullets={[
        <>
          Hindari <InlineHighlight color="#FECACA">kaktus &amp; batu</InlineHighlight>
        </>,
        <>
          Susun <InlineHighlight color={CPJ.tealLight}>kode zig-zag</InlineHighlight> ke finis
        </>,
      ]}
      mascot={maze.status === 'win' ? 'jump' : 'point-left'}
    />
  );
};

// ============================================================================
// SLIDE 07 — Misi Praktik: Labirin Digital! (Kode Nyambung Tanpa Kotak)
// ============================================================================
const Slide07MisiPraktik: Page = () => {
  const maze = useMazeRunner({
    rows: 3,
    cols: 3,
    start: [2, 0],
    goal: [0, 2],
    obstacles: {
      '1,0': 'cactus',
      '2,2': 'rock',
      '0,1': 'rock',
    },
    slotCount: 4,
    solution: ['right', 'up', 'right', 'up'],
    idlePrompt: 'Susun 4 panah nyambung menuju Peti Harta Karun!',
    winText: 'Yeay! Biko dapat Peti Harta Karun!',
    onObstacleFeedback: (kind, stepNum) =>
      kind === 'cactus'
        ? `Langkah ${stepNum}: Awas ada Kaktus! Belok kanan dulu ya.`
        : `Langkah ${stepNum}: Ada Batu besar! Cari kotak kosong lain ya.`,
  });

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
                const key = `${r},${c}`;
                const hasBiko = maze.bikoPos[0] === r && maze.bikoPos[1] === c;
                const obs = maze.obstacles[key];
                const isGoal = r === 0 && c === 2;
                const isHitHere = maze.hitTile === key;
                const trailDir = maze.trail[key];

                return (
                  <div
                    key={key}
                    style={{
                      borderRadius: 18,
                      background: isHitHere
                        ? '#FEE2E2'
                        : isGoal
                          ? '#FEF9C3'
                          : trailDir
                            ? '#ECFDF5'
                            : CPJ.white,
                      border: isHitHere
                        ? `4px solid ${CPJ.coral}`
                        : hasBiko
                          ? `3.5px solid ${CPJ.sky}`
                          : `2.5px solid ${CPJ.charcoal}`,
                      boxShadow: hasBiko ? `0 0 0 4px ${CPJ.sunnyBright}` : undefined,
                      ...centerCol,
                      position: 'relative',
                      animation: isHitHere ? 'cpj7-shake 0.35s ease' : undefined,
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
                    {obs === 'cactus' && <CactusPhoto size={78} />}
                    {obs === 'rock' && <RockPhoto size={76} />}
                    {isGoal && !hasBiko && <ChestPhoto size={86} />}
                    {!hasBiko && trailDir && <ScratchJrBlockImg dir={trailDir} size={50} />}
                    {hasBiko && (
                      <BikoTokenSvg
                        size={80}
                        alert={maze.status === 'hit'}
                        style={{ animation: maze.status === 'win' ? 'cpj-hop 1s ease-in-out infinite' : undefined }}
                      />
                    )}
                  </div>
                );
              }),
            )}
          </div>

          {/* Right Controls: Box-Free Connected 4-Block ScratchJr Chain */}
          <ConnectedCodeWorkspace
            slots={maze.slots}
            activeSlot={maze.activeSlot}
            status={maze.status}
            message={maze.message}
            onAddBlock={maze.addBlock}
            onClearSlot={maze.clearSlot}
            onDropSlot={maze.handleDropSlot}
            onRun={maze.runMaze}
            onHint={maze.fillHint}
            onReset={maze.resetGame}
            paletteSize={96}
            slotSize={98}
            paletteTitle="1. Klik atau Tarik Panah ScratchJr:"
            dockTitle="2. Kode Nyambung (4 Langkah):"
          />
        </div>
      }
      descTitle="3 Langkah Main:"
      bullets={[
        <>
          1. Amati <InlineHighlight color="#FECACA">batu &amp; kaktus</InlineHighlight>
        </>,
        <>
          2. Sambung <InlineHighlight color={CPJ.skyLight}>4 blok panah</InlineHighlight>
        </>,
        <>
          3. Klik <InlineHighlight color={CPJ.tealLight}>Jalan!</InlineHighlight>
        </>,
      ]}
      mascot={maze.status === 'win' ? 'jump' : 'thumbs-up'}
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
        Kenal <InlineHighlight color="#FECACA">batu &amp; kaktus</InlineHighlight>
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
  `Halo Penjelajah Cilik! Di Pertemuan 7 hari ini, Biko siap melewati labirin rintangan!
Misi kita: mengenali rintangan batu dan kaktus, lalu menyusun kode panah ScratchJr menuju bendera finis & peti harta karun.`,

  `Rahasia Penjelajah #1: Awas Ada Rintangan!
Ajak anak mencoba menyusun blok panah di layar lalu tekan Jalan! Kalau Biko menabrak batu atau kaktus, layar akan memberi instruksi belok dan menunjukkan jalur hijau yang benar.`,

  `Jurus Maju & Belok!
Klik langkah 1 untuk cek batu & kaktus, langkah 2 klik blok panah yang menyambung agar Biko berbelok, dan langkah 3 maju ke bendera finis!`,

  `Latihan Rute #1: Yuk susun 3 blok panah yang menyambung!
Klik atau tarik blok Atas, Kanan, Kanan, lalu tekan Jalan! supaya Biko belok menghindari batu dan kaktus menuju bendera finis.`,

  `Permainan Cepat! Amati peta di layar:
Di depan Biko ada batu besar, di bawah ada kaktus berduri, dan di atas ada jalan aman. Pilih Belok Atas atau Belok Bawah?`,

  `Latihan Rute #2: Tantangan Rute Zig-Zag!
Ajak anak menyusun sendiri 3 blok panah nyambung (Kanan, Atas, Kanan) untuk melewati jalur zig-zag menghindari kaktus dan batu!`,

  `Ayo main Misi Labirin Digital!
Amati letak kaktus & batu, sambungkan 4 blok panah ScratchJr tanpa kotak menuju peti harta karun (Kanan, Atas, Kanan, Atas), lalu tekan Jalan!`,

  `Selamat untuk semua Penjelajah Pintar!
Kamu resmi meraih Lencana Penjelajah Labirin karena sudah jago menghindari batu dan kaktus!`,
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
