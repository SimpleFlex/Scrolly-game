// Next, React
import { FC, useState } from "react";
import pkg from "../../../package.json";

// ❌ DO NOT EDIT ANYTHING ABOVE THIS LINE

export const HomeView: FC = () => {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      {/* HEADER – fake Scrolly feed tabs */}
      <header className="flex items-center justify-center border-b border-white/10 py-3">
        <div className="flex items-center gap-2 rounded-full bg-white/5 px-2 py-1 text-[11px]">
          <button className="rounded-full bg-slate-900 px-3 py-1 font-semibold text-white">
            Feed
          </button>
          <button className="rounded-full px-3 py-1 text-slate-400">
            Casino
          </button>
          <button className="rounded-full px-3 py-1 text-slate-400">
            Kids
          </button>
        </div>
      </header>

      {/* MAIN – central game area (phone frame) */}
      <main className="flex flex-1 items-center justify-center px-4 py-3">
        <div className="relative aspect-[9/16] w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 shadow-[0_0_40px_rgba(56,189,248,0.35)]">
          {/* Fake “feed card” top bar inside the phone */}
          <div className="flex items-center justify-between px-3 py-2 text-[10px] text-slate-400">
            <span className="rounded-full bg-white/5 px-2 py-1 text-[9px] uppercase tracking-wide">
              Scrolly Game
            </span>
            <span className="text-[9px] opacity-70">#NoCodeJam</span>
          </div>

          {/* The game lives INSIDE this phone frame */}
          <div className="flex h-[calc(100%-26px)] flex-col items-center justify-start px-3 pb-3 pt-1">
            <GameSandbox />
          </div>
        </div>
      </main>

      {/* FOOTER – tiny version text */}
      <footer className="flex h-5 items-center justify-center border-t border-white/10 px-2 text-[9px] text-slate-500">
        <span>Scrolly · v{pkg.version}</span>
      </footer>
    </div>
  );
};

// ✅ THIS IS THE ONLY PART YOU EDIT FOR THE JAM
// Replace this entire GameSandbox component with the one AI generates.
// Keep the name `GameSandbox` and the `FC` type.

const GameSandbox: FC = () => {
  const GRID_SIZE = 25;

  // Level config
  const LEVELS = [
    { rounds: 5, maxSteps: 15 },
    { rounds: 5, maxSteps: 10 },
  ];

  const [level, setLevel] = useState(0);
  const [starIndex, setStarIndex] = useState(
    Math.floor(Math.random() * GRID_SIZE)
  );
  const [revealed, setRevealed] = useState<boolean[]>(
    Array(GRID_SIZE).fill(false)
  );
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [stepsLeft, setStepsLeft] = useState(LEVELS[0].maxSteps);
  const [status, setStatus] = useState<"playing" | "gameover">("playing");
  const [flashIndex, setFlashIndex] = useState<number | null>(null);
  const [flashColor, setFlashColor] = useState<string>("");

  // Sound effects
  const tapSound =
    typeof Audio !== "undefined" ? new Audio("/sounds/tap.mp3") : null;
  const starSound =
    typeof Audio !== "undefined" ? new Audio("/sounds/star.mp3") : null;
  const gameOverSound =
    typeof Audio !== "undefined" ? new Audio("/sounds/gameover.mp3") : null;

  const tapCell = (index: number) => {
    if (status !== "playing" || stepsLeft <= 0) return;

    const nextRevealed = [...revealed];
    nextRevealed[index] = true;
    setRevealed(nextRevealed);

    if (index === starIndex) {
      // Star found
      setScore((s) => s + 10);
      setFlashIndex(index);
      setFlashColor("green");
      starSound?.play();
      setTimeout(() => setFlashIndex(null), 300);

      setTimeout(() => {
        if (round >= LEVELS[level].rounds) {
          alert(
            `Congratulations! You won Level ${level + 1} with score ${
              score + 10
            }!`
          );
          if (level + 1 < LEVELS.length) {
            setLevel(level + 1);
            setRound(1);
            setStepsLeft(LEVELS[level + 1].maxSteps);
          } else {
            setStatus("gameover");
            gameOverSound?.play();
          }
        } else {
          setRound((r) => r + 1);
          setStepsLeft(LEVELS[level].maxSteps);
        }
        setStarIndex(Math.floor(Math.random() * GRID_SIZE));
        setRevealed(Array(GRID_SIZE).fill(false));
      }, 250);
    } else {
      // Empty cell tap
      tapSound?.play();
      setStepsLeft((s) => s - 1);
      setFlashIndex(index);
      setFlashColor("red");
      setTimeout(() => setFlashIndex(null), 300);

      if (stepsLeft - 1 <= 0) {
        setStatus("gameover");
        gameOverSound?.play();
      }
    }
  };

  const resetGame = () => {
    setLevel(0);
    setStarIndex(Math.floor(Math.random() * GRID_SIZE));
    setRevealed(Array(GRID_SIZE).fill(false));
    setRound(1);
    setScore(0);
    setStepsLeft(LEVELS[0].maxSteps);
    setStatus("playing");
    setFlashIndex(null);
  };

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-3xl bg-gradient-to-b from-purple-800 via-indigo-900 to-slate-950 p-4 text-white shadow-lg">
      {/* Game Title */}
      <h1 className="text-center text-lg font-extrabold text-yellow-300 mb-2 drop-shadow-lg animate-pulse">
        Mystery Tap
      </h1>

      {/* HUD */}
      <div className="flex w-full justify-between text-[12px] font-semibold mb-2">
        <span>Score: {score}</span>
        <span>Steps Left: {stepsLeft}</span>
        <span>
          Level: {level + 1} | Round: {round}/{LEVELS[level].rounds}
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-5 gap-1 flex-1">
        {Array.from({ length: GRID_SIZE }).map((_, i) => {
          const isRevealed = revealed[i];
          const isStar = i === starIndex;
          const isFlashing = flashIndex === i;

          let bgColor = "bg-gradient-to-br from-slate-700 to-slate-800";
          if (isFlashing && flashColor === "green") bgColor = "bg-green-400";
          if (isFlashing && flashColor === "red") bgColor = "bg-red-500";
          if (isRevealed && isStar && !isFlashing) bgColor = "bg-green-300/50";

          return (
            <button
              key={i}
              onClick={() => tapCell(i)}
              disabled={status !== "playing"}
              className={`flex h-14 w-14 items-center justify-center rounded-xl border text-xl font-bold transition-all duration-200 shadow-md hover:scale-105 ${bgColor} ${
                isFlashing ? "animate-pulse" : ""
              }`}
            >
              {isRevealed && isStar ? "⭐" : ""}
            </button>
          );
        })}
      </div>

      {/* Game Over */}
      {status === "gameover" && (
        <div className="mt-4 flex flex-col items-center gap-2 text-center">
          <div className="text-2xl font-extrabold text-red-400 animate-bounce">
            GAME OVER
          </div>
          <div className="text-sm opacity-80">Final Score: {score}</div>
          <div className="text-xs opacity-70">
            Steps Exhausted · Next player
          </div>
          <button
            onClick={resetGame}
            className="mt-2 rounded-full bg-yellow-400 px-6 py-2 text-xs font-bold text-black hover:scale-105 transition-transform"
          >
            Restart
          </button>
        </div>
      )}
    </div>
  );
};
