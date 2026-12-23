import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';

const SMPTE_BARS = [
  '#BFBFBF', // Gray
  '#C2BF29', // Yellow
  '#27B4B9', // Cyan
  '#2BB830', // Green
  '#B022AD', // Magenta
  '#B82321', // Red
  '#1A24B5', // Blue
];

const NEURAL_COLUMNS = [
  [22, 48, 74, 100, 126],
  [35, 62, 88, 114],
  [35, 62, 88, 114],
  [48, 74, 100],
];

const BATCH_BLOCKS = Array.from({ length: 16 }, (_, i) => i);
const MATRIX_CELLS = Array.from({ length: 16 }, (_, i) => ({
  row: Math.floor(i / 4),
  col: i % 4,
}));
const OUTPUT_HEATMAP_CELLS = Array.from({ length: 9 }, (_, i) => ({
  row: Math.floor(i / 3),
  col: i % 3,
}));
const POOL_CELLS = Array.from({ length: 7 }, (_, i) => i);

function useAnimatedProgress(durationMs, delayMs = 0) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    let startTime = 0;

    const timeoutId = setTimeout(() => {
      const tick = (now) => {
        if (!startTime) startTime = now;
        const elapsed = now - startTime;
        const linear = Math.min(elapsed / durationMs, 1);
        const eased = 1 - Math.pow(1 - linear, 2.2);
        setProgress(eased);
        if (linear < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [durationMs, delayMs]);

  return progress;
}

function formatTimecode(progress, maxTotalFrames) {
  const totalFrames = Math.round(progress * maxTotalFrames);
  const secs = Math.floor(totalFrames / 30);
  const frames = totalFrames % 30;
  return `00:00:${String(secs).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;
}

function ColdBootPhase() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#080A06]">
      {/* Expanding electric horizontal phosphor line */}
      <motion.div
        initial={{ scaleX: 0.04, scaleY: 1, opacity: 0.3 }}
        animate={{ scaleX: 1, scaleY: [1, 2.4, 1], opacity: [0.45, 1, 1] }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full h-[2px] bg-[#C8FF00] shadow-[0_0_24px_#C8FF00,0_0_64px_rgba(200,255,0,0.7)]"
      />
      {/* Center spark bloom */}
      <motion.div
        initial={{ scale: 0.2, opacity: 0 }}
        animate={{ scale: [0.2, 1.4, 0.9], opacity: [0, 1, 0.8] }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="pointer-events-none absolute w-32 h-10 rounded-full bg-[#C8FF00]/75 blur-xl"
      />
      <motion.div
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: [0.4, 1.15, 0.9], opacity: [0, 1, 0.95] }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="pointer-events-none absolute w-10 h-3 rounded-full bg-white blur-[2px]"
      />
      <span className="absolute top-5 right-5 sm:top-7 sm:right-7 font-mono text-xs tracking-[0.22em] text-[#C8FF00]/85 drop-shadow-[0_0_8px_rgba(200,255,0,0.5)]">
        AV1
      </span>
    </div>
  );
}

function SignalTestPhase({ reducedMotion }) {
  const progress = useAnimatedProgress(1350, 0);
  const timecode = formatTimecode(progress, 44); // 00:00:00:00 -> 00:00:01:14

  return (
    <motion.div
      initial={{ opacity: 0.9 }}
      animate={
        reducedMotion
          ? { opacity: 1 }
          : {
              opacity: [0.92, 1, 0.88, 1],
              x: [0, -1.5, 1.5, 0],
            }
      }
      transition={
        reducedMotion
          ? { duration: 0.35 }
          : { duration: 0.85, repeat: Infinity, ease: 'linear' }
      }
      className="relative w-full h-full flex overflow-hidden"
    >
      {SMPTE_BARS.map((color) => (
        <div
          key={color}
          className="flex-1 h-full"
          style={{ backgroundColor: color }}
        />
      ))}

      {/* Subtle VHS tracking jitter line */}
      <motion.div
        initial={{ y: '78%' }}
        animate={reducedMotion ? { y: '82%' } : { y: ['75%', '86%', '82%'] }}
        transition={{ duration: 1.35, ease: 'linear' }}
        className="pointer-events-none absolute inset-x-0 h-[3px] bg-white/55 blur-[0.8px]"
      />

      {/* Top HUD */}
      <div className="pointer-events-none absolute inset-x-0 top-0 p-4 sm:p-6 flex items-center justify-between font-mono text-[11px] sm:text-sm tracking-[0.16em]">
        <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-black/45 text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] tabular-nums">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.9)]" />
          <span className="text-red-400 font-semibold">REC</span>
          <span>{timecode}</span>
        </span>
        <span className="px-2.5 py-1 rounded bg-black/45 text-[#D8FF33] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
          AV1 / NO SIGNAL
        </span>
      </div>
    </motion.div>
  );
}

function DataTrainingPhase() {
  const progress = useAnimatedProgress(2500, 120);

  const datasetSamples = Math.round(progress * 842500).toLocaleString('en-US');
  const elapsedClock = formatTimecode(progress, 104); // 00:00:00:00 -> 00:00:03:14
  const curveAcc = (progress * 98.7).toFixed(1);
  const epochCount = Math.max(1, Math.round(progress * 100));
  const lossVal = (progress * 0.0421).toFixed(4);
  const accVal = (progress * 98.74).toFixed(2);
  const valLossVal = (progress * 0.0468).toFixed(4);
  const batchPct = Math.round(progress * 100);
  const activeBatchBlocks = Math.round(progress * BATCH_BLOCKS.length);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="relative w-full h-full flex flex-col justify-between px-4 py-4 sm:px-8 sm:py-6 md:px-10 md:py-7 font-mono text-[#C8FF00] max-w-6xl mx-auto"
    >
      {/* Top Status Header */}
      <div className="space-y-1.5 border-b border-[#72B595]/30 pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xs sm:text-base md:text-lg font-semibold tracking-[0.12em] text-[#C8FF00] drop-shadow-[0_0_10px_rgba(200,255,0,0.35)]">
            DATA TRAINING // NEURAL MODEL CALIBRATION
          </h2>
          <span className="px-2.5 py-0.5 border border-[#8AE66E]/45 bg-[#C8FF00]/10 text-[10px] sm:text-xs tracking-[0.16em] text-[#B8F27C]">
            CH 01 — DATA TRAINING
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[10px] sm:text-xs text-[#9CD668] tracking-[0.12em] tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#C8FF00] shadow-[0_0_8px_#C8FF00]" />
            TRAINING DATASET: <span className="text-[#C8FF00]">{datasetSamples}</span> SAMPLES
          </span>
          <span>LEARNING RATE: 0.001 · TIME ELAPSED: {elapsedClock}</span>
        </div>
      </div>

      {/* Main 2-Column Dashboard (Stacks vertically on mobile) */}
      <div className="my-auto py-3 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-5 items-stretch">
        {/* Left: Loss & Validation Curves */}
        <div className="md:col-span-6 rounded-lg border border-[#8AE66E]/35 bg-[#0A0E09]/85 p-3 sm:p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] text-[#9CD668] mb-1.5 tabular-nums">
            <span>LOSS CURVE (TRAINING VS VALIDATION)</span>
            <span className="text-[#C8FF00]">{curveAcc}%</span>
          </div>
          <svg
            viewBox="0 0 320 140"
            className="w-full h-28 sm:h-36 md:h-40 overflow-visible"
            aria-hidden="true"
          >
            {/* Axis ticks */}
            <text x="2" y="23" fill="#9CD668" fontSize="8" fontFamily="monospace">1.24</text>
            <text x="2" y="70" fill="#9CD668" fontSize="8" fontFamily="monospace">0.64</text>
            <text x="12" y="121" fill="#9CD668" fontSize="8" fontFamily="monospace">0</text>
            <text x="294" y="23" fill="#B4F868" fontSize="8" fontFamily="monospace">98.7%</text>
            <text x="294" y="70" fill="#9CD668" fontSize="8" fontFamily="monospace">50%</text>
            <text x="294" y="121" fill="#C8FF00" fontSize="8" fontFamily="monospace">0.042</text>

            {/* Calibration grid */}
            {[22, 46, 70, 94, 118].map((y) => (
              <line
                key={y}
                x1="28"
                y1={y}
                x2="288"
                y2={y}
                stroke="rgba(138,230,110,0.16)"
                strokeWidth="1"
              />
            ))}
            {[80, 132, 184, 236].map((x) => (
              <line
                key={x}
                x1={x}
                y1="14"
                x2={x}
                y2="124"
                stroke="rgba(138,230,110,0.14)"
                strokeWidth="1"
              />
            ))}

            {/* Accuracy / Validation ascent curve */}
            <motion.path
              d="M 30 118 L 62 96 L 98 72 L 138 54 L 184 38 L 236 28 L 288 22"
              fill="none"
              stroke="#B4F868"
              strokeWidth="2.1"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.0, ease: 'easeOut' }}
            />
            {/* Loss descent curve */}
            <motion.path
              d="M 30 22 L 64 56 L 102 82 L 146 98 L 194 108 L 242 114 L 288 117"
              fill="none"
              stroke="#C8FF00"
              strokeWidth="2.3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.0, ease: 'easeOut' }}
            />

            {/* Endpoint nodes appear cleanly right as curves reach 288 */}
            <motion.circle
              cx="288"
              cy="22"
              r="3.5"
              fill="#B4F868"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.95, duration: 0.25 }}
            />
            <motion.circle
              cx="288"
              cy="117"
              r="3.5"
              fill="#C8FF00"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.95, duration: 0.25 }}
            />
          </svg>
        </div>

        {/* Right: Fully Animated Neural Network & Weight Matrix */}
        <div className="md:col-span-6 rounded-lg border border-[#8AE66E]/35 bg-[#0A0E09]/85 p-3 sm:p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] text-[#9CD668] mb-1.5">
            <span>NEURAL TOPOLOGY &amp; WEIGHT MATRIX</span>
            <span className="text-[#C8FF00]">4 LAYERS</span>
          </div>
          <svg
            viewBox="0 0 320 148"
            className="w-full h-28 sm:h-36 md:h-40"
            aria-hidden="true"
          >
            {/* Animated synaptic connections sweeping left-to-right */}
            {NEURAL_COLUMNS.slice(0, -1).map((col, colIdx) =>
              col.map((y1, i) =>
                NEURAL_COLUMNS[colIdx + 1].map((y2, j) => (
                  <motion.line
                    key={`${colIdx}-${i}-${j}`}
                    x1={24 + colIdx * 48}
                    y1={y1}
                    x2={24 + (colIdx + 1) * 48}
                    y2={y2}
                    stroke="#A8E858"
                    strokeWidth="0.9"
                    initial={{ pathLength: 0, opacity: 0.08 }}
                    animate={{ pathLength: 1, opacity: [0.18, 0.55, 0.32] }}
                    transition={{
                      delay: colIdx * 0.35 + ((i + j) % 3) * 0.06,
                      duration: 0.75,
                      ease: 'easeOut',
                    }}
                  />
                ))
              )
            )}

            {/* Animated neural layer nodes */}
            {NEURAL_COLUMNS.map((col, colIdx) =>
              col.map((y, idx) => {
                const isActive = (colIdx + idx) % 2 === 0;
                return (
                  <motion.circle
                    key={`node-${colIdx}-${idx}`}
                    cx={24 + colIdx * 48}
                    cy={y}
                    r="4.2"
                    fill={isActive ? '#C8FF00' : '#0A0E09'}
                    stroke="#A8E858"
                    strokeWidth="1.5"
                    initial={{ scale: 0.4, opacity: 0.2 }}
                    animate={{
                      scale: isActive ? [0.9, 1.28, 1] : [0.85, 1.08, 1],
                      opacity: 1,
                    }}
                    transition={{
                      delay: colIdx * 0.32 + idx * 0.05,
                      duration: 0.6,
                      ease: 'easeOut',
                    }}
                  />
                );
              })
            )}

            {/* Animated bridge arrows into weight matrices */}
            <motion.line
              x1="174"
              y1="68"
              x2="206"
              y2="48"
              stroke="#8AE66E"
              strokeWidth="1.3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1.05, duration: 0.4 }}
            />
            <motion.line
              x1="174"
              y1="80"
              x2="206"
              y2="102"
              stroke="#8AE66E"
              strokeWidth="1.3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1.05, duration: 0.4 }}
            />

            {/* Top 4x4 Weight Matrix */}
            <g>
              <rect
                x="208"
                y="26"
                width="44"
                height="44"
                fill="rgba(10,14,9,0.9)"
                stroke="#8AE66E"
                strokeWidth="1.2"
              />
              {MATRIX_CELLS.map(({ row, col }, i) => (
                <motion.rect
                  key={`top-cell-${i}`}
                  x={210 + col * 10}
                  y={28 + row * 10}
                  width="8.5"
                  height="8.5"
                  fill="#C8FF00"
                  initial={{ opacity: 0.08 }}
                  animate={{ opacity: [0.12, 0.78, 0.28 + ((row + col) % 3) * 0.18] }}
                  transition={{
                    delay: 1.2 + (row + col) * 0.11,
                    duration: 0.85,
                  }}
                />
              ))}
            </g>

            {/* Bottom 4x4 Weight Matrix */}
            <g>
              <rect
                x="208"
                y="80"
                width="44"
                height="44"
                fill="rgba(10,14,9,0.9)"
                stroke="#8AE66E"
                strokeWidth="1.2"
              />
              {MATRIX_CELLS.map(({ row, col }, i) => (
                <motion.rect
                  key={`bot-cell-${i}`}
                  x={210 + col * 10}
                  y={82 + row * 10}
                  width="8.5"
                  height="8.5"
                  fill="#72B595"
                  initial={{ opacity: 0.08 }}
                  animate={{ opacity: [0.12, 0.8, 0.3 + ((row * col) % 3) * 0.18] }}
                  transition={{
                    delay: 1.25 + (row + col) * 0.11,
                    duration: 0.85,
                  }}
                />
              ))}
            </g>

            {/* Vertical Pooling Stack */}
            <motion.line
              x1="252"
              y1="48"
              x2="262"
              y2="48"
              stroke="#C8FF00"
              strokeWidth="1.2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1.65, duration: 0.25 }}
            />
            <motion.line
              x1="252"
              y1="102"
              x2="262"
              y2="102"
              stroke="#C8FF00"
              strokeWidth="1.2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1.65, duration: 0.25 }}
            />

            <g>
              <rect
                x="263"
                y="26"
                width="14"
                height="98"
                fill="rgba(10,14,9,0.95)"
                stroke="#C8FF00"
                strokeWidth="1.2"
              />
              {POOL_CELLS.map((idx) => (
                <motion.rect
                  key={`pool-${idx}`}
                  x="265"
                  y={29 + idx * 13.4}
                  width="10"
                  height="10.5"
                  fill="#C8FF00"
                  initial={{ opacity: 0.1 }}
                  animate={{ opacity: [0.15, 0.9, 0.4 + (idx % 3) * 0.2] }}
                  transition={{
                    delay: 1.75 + idx * 0.09,
                    duration: 0.6,
                  }}
                />
              ))}
            </g>

            {/* Output Heatmap Matrices */}
            <motion.line
              x1="277"
              y1="48"
              x2="285"
              y2="48"
              stroke="#C8FF00"
              strokeWidth="1.2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 2.0, duration: 0.2 }}
            />
            <motion.line
              x1="277"
              y1="102"
              x2="285"
              y2="102"
              stroke="#C8FF00"
              strokeWidth="1.2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 2.0, duration: 0.2 }}
            />

            <g>
              <rect
                x="286"
                y="30"
                width="30"
                height="36"
                fill="rgba(10,14,9,0.95)"
                stroke="#C8FF00"
                strokeWidth="1.2"
              />
              {OUTPUT_HEATMAP_CELLS.map(({ row, col }, i) => (
                <motion.rect
                  key={`out-top-${i}`}
                  x={288 + col * 9}
                  y={32 + row * 11}
                  width="7.5"
                  height="9.5"
                  fill="#C8FF00"
                  initial={{ opacity: 0.1 }}
                  animate={{ opacity: [0.15, 0.95, 0.45 + ((row + col) % 2) * 0.35] }}
                  transition={{ delay: 2.1 + (row + col) * 0.1, duration: 0.65 }}
                />
              ))}
            </g>

            <g>
              <rect
                x="286"
                y="84"
                width="30"
                height="36"
                fill="rgba(10,14,9,0.95)"
                stroke="#8AE66E"
                strokeWidth="1.2"
              />
              {OUTPUT_HEATMAP_CELLS.map(({ row, col }, i) => (
                <motion.rect
                  key={`out-bot-${i}`}
                  x={288 + col * 9}
                  y={86 + row * 11}
                  width="7.5"
                  height="9.5"
                  fill="#B4F868"
                  initial={{ opacity: 0.1 }}
                  animate={{ opacity: [0.15, 0.9, 0.4 + ((row * col) % 2) * 0.35] }}
                  transition={{ delay: 2.15 + (row + col) * 0.1, duration: 0.65 }}
                />
              ))}
            </g>
          </svg>
        </div>
      </div>

      {/* Metrics & Segmented Batch Progress */}
      <div className="space-y-2.5 pb-2">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
          <div className="rounded border border-[#8AE66E]/45 bg-[#0A0E09]/90 px-2.5 py-2 sm:px-3 text-center shadow-[0_0_12px_rgba(200,255,0,0.08)]">
            <span className="text-[10px] sm:text-xs tracking-[0.12em] text-[#9CD668]">
              EPOCH:{' '}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-[#C8FF00] tabular-nums">
              {epochCount}/100
            </span>
          </div>

          <div className="rounded border border-[#8AE66E]/45 bg-[#0A0E09]/90 px-2.5 py-2 sm:px-3 text-center shadow-[0_0_12px_rgba(200,255,0,0.08)]">
            <span className="text-[10px] sm:text-xs tracking-[0.12em] text-[#9CD668]">
              LOSS:{' '}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-[#C8FF00] tabular-nums">
              {lossVal}
            </span>
          </div>

          <div className="rounded border border-[#8AE66E]/45 bg-[#0A0E09]/90 px-2.5 py-2 sm:px-3 text-center shadow-[0_0_12px_rgba(200,255,0,0.08)]">
            <span className="text-[10px] sm:text-xs tracking-[0.12em] text-[#9CD668]">
              ACC:{' '}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-[#C8FF00] tabular-nums">
              {accVal}%
            </span>
          </div>

          <div className="rounded border border-[#8AE66E]/45 bg-[#0A0E09]/90 px-2.5 py-2 sm:px-3 text-center shadow-[0_0_12px_rgba(200,255,0,0.08)]">
            <span className="text-[10px] sm:text-xs tracking-[0.12em] text-[#9CD668]">
              VAL_LOSS:{' '}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-[#C8FF00] tabular-nums">
              {valLossVal}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-[#9CD668] tracking-[0.12em]">
          <span className="hidden sm:inline">TRAINING MODEL BATCHES:</span>
          <div className="inline-flex items-center gap-1 border border-[#8AE66E]/40 px-1.5 py-1 bg-[#0A0E09]">
            {BATCH_BLOCKS.map((idx) => (
              <span
                key={idx}
                className={`w-1.5 sm:w-2 h-2.5 transition-colors duration-100 ${
                  idx < activeBatchBlocks ? 'bg-[#C8FF00]' : 'bg-[#8AE66E]/20'
                }`}
              />
            ))}
          </div>
          <span className="text-[#C8FF00] tabular-nums">
            {batchPct}% {batchPct >= 100 ? 'COMPLETE' : 'PROCESSING...'}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function SystemLockPhase() {
  const progress = useAnimatedProgress(1850, 200);
  const lockPct = Math.round(progress * 100);
  const filledBlocks = Math.round(progress * BATCH_BLOCKS.length);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="relative w-full h-full flex flex-col justify-between p-5 sm:p-8 font-mono"
    >
      {/* Top Corners */}
      <div className="flex items-start justify-between gap-4 text-[10px] sm:text-xs tracking-[0.18em] text-[#8AE66E]">
        <div className="flex items-center gap-3">
          <span className="px-2 py-1 border border-[#8AE66E]/55 rounded-full text-[#C8FF00] font-semibold shadow-[0_0_10px_rgba(200,255,0,0.2)]">
            &lt;PS&gt;
          </span>
          <span className="hidden sm:inline text-[#9CD668]">
            SIGNAL LOCKED // 240p MONO
          </span>
        </div>
        <div className="text-right">
          <span className="inline-block px-2 py-0.5 border border-[#C8FF00]/55 text-[#C8FF00] bg-[#C8FF00]/10">
            LIVE
          </span>
          <p className="mt-1 text-[10px] text-[#9CD668]">CH 01 — LIVE</p>
        </div>
      </div>

      {/* Center Lock Message */}
      <div className="my-auto flex flex-col items-center text-center gap-5 px-2">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="space-y-1 text-[11px] sm:text-xs tracking-[0.18em] text-[#B8F27C]"
        >
          <p>&gt; INITIALIZING &lt;PS&gt; BROADCAST...</p>
          <p>&gt; LOADING: PYTHON / SQL / ML / REACT</p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-5 font-mono font-bold tracking-[0.14em] text-[#C8FF00] text-3xl sm:text-4xl md:text-5xl lg:text-6xl drop-shadow-[0_0_24px_rgba(200,255,0,0.45)]"
        >
          <span>THINK.</span>
          <span>BUILD.</span>
          <span>EVOLVE.</span>
        </motion.h1>
      </div>

      {/* Bottom Calibration Bar */}
      <div className="flex items-center justify-between gap-4 pb-[env(safe-area-inset-bottom)] text-[10px] sm:text-xs tracking-[0.16em] text-[#8AE66E]">
        <span>&gt;_</span>
        <div className="flex items-center gap-2">
          <span>[</span>
          <div className="inline-flex items-center gap-0.5">
            {BATCH_BLOCKS.map((idx) => (
              <span
                key={idx}
                className={`w-1.5 h-2.5 transition-colors duration-75 ${
                  idx < filledBlocks ? 'bg-[#C8FF00]' : 'bg-[#8AE66E]/20'
                }`}
              />
            ))}
          </div>
          <span className="text-[#C8FF00] tabular-nums">{lockPct}% ]</span>
        </div>
        <span className="w-8" aria-hidden="true" />
      </div>
    </motion.div>
  );
}

export default function RetroTVIntro({ onComplete }) {
  const [phase, setPhase] = useState('boot-line');
  const [reducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );
  const completedRef = useRef(false);

  const notifyComplete = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    document.documentElement.classList.remove('retro-intro-active');
    onComplete?.();
  };

  useEffect(() => {
    if (phase === 'done') return undefined;

    const blockInteraction = (e) => {
      e.preventDefault();
      e.stopPropagation();
    };

    const blockedEvents = [
      'keydown',
      'keyup',
      'keypress',
      'mousedown',
      'mouseup',
      'click',
      'contextmenu',
      'wheel',
      'touchmove',
    ];

    blockedEvents.forEach((evt) => {
      window.addEventListener(evt, blockInteraction, { capture: true, passive: false });
    });

    return () => {
      blockedEvents.forEach((evt) => {
        window.removeEventListener(evt, blockInteraction, { capture: true });
      });
    };
  }, [phase]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.documentElement.classList.add('retro-intro-active');
    document.body.style.overflow = 'hidden';

    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    const t1 = setTimeout(() => setPhase('signal'), 700);
    const t2 = setTimeout(() => setPhase('training'), 2200);
    const t3 = setTimeout(() => setPhase('lock'), 5400);
    const t4 = setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      setPhase('done');
    }, 8200);
    const t5 = setTimeout(() => {
      notifyComplete();
    }, 8850);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      document.body.style.overflow = prevOverflow;
      document.documentElement.classList.remove('retro-intro-active');
    };
  }, []);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence onExitComplete={notifyComplete}>
      {phase !== 'done' && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={
            reducedMotion
              ? { opacity: 0, transition: { duration: 0.35 } }
              : {
                  opacity: 0,
                  scaleY: 0.02,
                  transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
                }
          }
          className="fixed inset-0 min-h-screen h-[100dvh] w-screen z-[2147483647] overflow-hidden bg-[#080A06] cursor-none select-none"
        >
          {phase === 'boot-line' && <ColdBootPhase />}
          {phase === 'signal' && <SignalTestPhase reducedMotion={reducedMotion} />}
          {phase === 'training' && <DataTrainingPhase />}
          {phase === 'lock' && <SystemLockPhase />}

          {/* Fine Horizontal Phosphor Scanlines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(0,0,0,0.55) 0px, rgba(0,0,0,0.55) 1px, transparent 1px, transparent 3px)',
            }}
          />

          {/* Subtle Radial Glass Tube Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at center, transparent 58%, rgba(8, 10, 6, 0.72) 100%)',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
