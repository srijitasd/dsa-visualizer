"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Step } from "@/lib/types";

export function usePlayer(trace: Step[]) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1); // steps per multiplier
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const last = Math.max(0, trace.length - 1);

  // Reset to the beginning whenever a fresh trace arrives.
  useEffect(() => {
    setIndex(0);
    setPlaying(false);
  }, [trace]);

  useEffect(() => {
    if (!playing) return;
    if (index >= last) {
      setPlaying(false);
      return;
    }
    timer.current = setTimeout(() => setIndex((i) => i + 1), 600 / speed);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [playing, index, last, speed]);

  const step = trace[index] ?? null;
  const play = useCallback(() => {
    if (index >= last) setIndex(0);
    setPlaying(true);
  }, [index, last]);

  return {
    index,
    setIndex,
    step,
    last,
    playing,
    play,
    pause: () => setPlaying(false),
    prev: () => setIndex((i) => Math.max(0, i - 1)),
    next: () => setIndex((i) => Math.min(last, i + 1)),
    speed,
    setSpeed,
  };
}

type PlayerApi = ReturnType<typeof usePlayer>;

const SPEEDS = [0.5, 1, 2, 4] as const;

export function PlayerControls({ p }: { p: PlayerApi }) {
  const pct = p.last === 0 ? 0 : (p.index / p.last) * 100;

  return (
    <div className="flex flex-col gap-4">
      {/* Current step note */}
      <div className="flex min-h-9 items-center gap-2 rounded-lg border border-edge bg-canvas px-3 py-2">
        <span className="rounded bg-surface-strong px-1.5 py-0.5 font-mono text-[11px] text-foreground/50">
          {p.index + 1}/{p.last + 1}
        </span>
        <span className="font-mono text-sm text-accent">
          {p.step?.note || "—"}
        </span>
      </div>

      {/* Scrubber (progress fill sits behind the native range track) */}
      <div className="relative">
        <div className="pointer-events-none absolute left-0 top-1/2 h-1.5 w-full -translate-y-1/2 overflow-hidden rounded-full">
          <div
            className="h-full brand-gradient transition-[width] duration-150"
            style={{ width: `${pct}%` }}
          />
        </div>
        <input
          type="range"
          min={0}
          max={p.last}
          value={p.index}
          onChange={(e) => p.setIndex(Number(e.target.value))}
          className="relative w-full bg-transparent"
          style={{ background: "transparent" }}
          aria-label="Step scrubber"
        />
      </div>

      {/* Transport + speed */}
      <div className="flex items-center gap-2">
        <TransportBtn onClick={() => p.setIndex(0)} disabled={p.index === 0} title="First step">
          ⏮
        </TransportBtn>
        <TransportBtn onClick={p.prev} disabled={p.index === 0} title="Previous">
          ◀
        </TransportBtn>

        {p.playing ? (
          <PlayBtn onClick={p.pause} label="Pause">
            ⏸
          </PlayBtn>
        ) : (
          <PlayBtn onClick={p.play} disabled={p.last === 0} label="Play">
            ▶
          </PlayBtn>
        )}

        <TransportBtn onClick={p.next} disabled={p.index >= p.last} title="Next">
          ▶
        </TransportBtn>
        <TransportBtn
          onClick={() => p.setIndex(p.last)}
          disabled={p.index >= p.last}
          title="Last step"
        >
          ⏭
        </TransportBtn>

        <div className="ml-auto flex items-center gap-1 rounded-lg border border-edge bg-canvas p-1">
          {SPEEDS.map((s) => (
            <button
              key={s}
              onClick={() => p.setSpeed(s)}
              className={`rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                p.speed === s
                  ? "brand-gradient text-white"
                  : "text-foreground/55 hover:text-foreground"
              }`}
            >
              {s}×
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function TransportBtn({
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...rest}
      className="grid h-9 w-9 place-items-center rounded-lg border border-edge bg-surface text-sm transition-colors hover:bg-surface-hover disabled:opacity-35 disabled:hover:bg-surface"
    >
      {children}
    </button>
  );
}

function PlayBtn({
  children,
  label,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      {...rest}
      aria-label={label}
      title={label}
      className="btn btn-primary h-11 w-11 rounded-full text-base"
    >
      {children}
    </button>
  );
}
