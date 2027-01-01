
import { useEffect, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Coffee,
  Brain,
  Timer,
} from "lucide-react";

type TimerMode = "focus" | "shortBreak" | "longBreak";

const durations: Record<TimerMode, number> = {
  focus: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

const modeLabels: Record<TimerMode, string> = {
  focus: "Focus Session",
  shortBreak: "Short Break",
  longBreak: "Long Break",
};

export function FocusTimer() {
  const [mode, setMode] = useState<TimerMode>("focus");
  const [secondsLeft, setSecondsLeft] = useState(durations.focus);
  const [isRunning, setIsRunning] = useState(false);
  const [completedSessions, setCompletedSessions] = useState(0);

  useEffect(() => {
    if (!isRunning) return;

    const interval = window.setInterval(() => {
      setSecondsLeft((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isRunning]);

  useEffect(() => {
    if (secondsLeft !== 0 || !isRunning) return;

    setIsRunning(false);

    if (mode === "focus") {
      setCompletedSessions((previous) => previous + 1);
    }
  }, [secondsLeft, isRunning, mode]);

  function changeMode(nextMode: TimerMode) {
    setMode(nextMode);
    setSecondsLeft(durations[nextMode]);
    setIsRunning(false);
  }

  function resetTimer() {
    setIsRunning(false);
    setSecondsLeft(durations[mode]);
  }

  const minutes = Math.floor(secondsLeft / 60)
    .toString()
    .padStart(2, "0");

  const seconds = (secondsLeft % 60)
    .toString()
    .padStart(2, "0");

  const progress =
    ((durations[mode] - secondsLeft) / durations[mode]) * 100;

  const ModeIcon = mode === "focus" ? Brain : Coffee;

  return (
    <section className="mt-6 rounded-[2rem] bg-white p-6 md:p-8 shadow-sm">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2">
            <Timer className="text-purple-500" size={22} />
            <h3 className="text-xl font-black">
              Focus Corner
            </h3>
          </div>

          <p className="text-sm text-gray-400 mt-1">
            Work a little. Rest a little. Repeat.
          </p>
        </div>

        <span className="rounded-full bg-purple-50 px-3 py-2 text-xs font-bold text-purple-600">
          {completedSessions} sessions completed
        </span>
      </div>

      {/* MODE SELECTOR */}
      <div className="grid grid-cols-3 gap-2 mb-8">
        {(
          [
            ["focus", "Focus"],
            ["shortBreak", "Short Break"],
            ["longBreak", "Long Break"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            onClick={() => changeMode(value)}
            className={`rounded-xl px-2 py-3 text-sm font-bold transition ${
              mode === value
                ? "bg-purple-600 text-white shadow-sm"
                : "bg-purple-50 text-purple-500 hover:bg-purple-100"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* TIMER */}
      <div className="flex flex-col items-center">
        <div className="relative flex h-56 w-56 items-center justify-center rounded-full border-[10px] border-purple-100">

          <div
            className="absolute inset-0 rounded-full border-[10px] border-purple-500"
            style={{
              clipPath: `inset(0 ${100 - progress}% 0 0)`,
            }}
          />

          <div className="text-center">
            <ModeIcon
              className="mx-auto mb-2 text-purple-500"
              size={27}
            />

            <p className="text-5xl font-black tracking-tight text-purple-900 tabular-nums">
              {minutes}:{seconds}
            </p>

            <p className="mt-2 text-sm font-semibold text-purple-400">
              {modeLabels[mode]}
            </p>
          </div>
        </div>

        {/* CONTROLS */}
        <div className="mt-7 flex items-center gap-3">
          <button
            onClick={() => setIsRunning((previous) => !previous)}
            className="flex items-center gap-2 rounded-2xl bg-purple-600 px-8 py-4 font-bold text-white shadow-md transition hover:bg-purple-700 active:scale-95"
          >
            {isRunning ? <Pause size={20} /> : <Play size={20} />}
            {isRunning ? "Pause" : "Start"}
          </button>

          <button
            onClick={resetTimer}
            aria-label="Reset timer"
            className="rounded-2xl bg-purple-100 p-4 text-purple-600 transition hover:bg-purple-200 active:scale-95"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </div>

      {/* FOOTER */}
      <div className="mt-8 rounded-2xl bg-purple-50 p-4 text-center">
        <p className="text-sm font-bold text-purple-700">
          {mode === "focus"
            ? "🐾 Pawly believes in you!"
            : "☕ Take a breath and recharge!"}
        </p>

        <p className="mt-1 text-xs text-purple-400">
          {mode === "focus"
            ? "Stay focused. Your little companion is cheering for you."
            : "You've earned a little break."}
        </p>
      </div>
    </section>
  );
}
