import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Trophy } from "lucide-react";
import { runner as copy } from "../data/content";
import { drawRun, newRun, advance, type Run } from "../components/roofscape";
import "./runner.css";

type Phase = "ready" | "running" | "paused" | "over";
const bestKey = "night-shift-best";
const metres = (run: Run) => Math.floor(run.distance / 12);

export function NightShift() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [best, setBest] = useState(0);
  const [score, setScore] = useState(0);
  const stage = useRef<HTMLButtonElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const run = useRef(newRun());
  const active = phase === "running";

  useEffect(() => {
    try {
      setBest(Number(localStorage.getItem(bestKey)) || 0);
    } catch {
      /* Storage is optional. */
    }
    const pause = () => setPhase((p) => (p === "running" ? "paused" : p));
    const hide = () => {
      if (document.hidden) pause();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.45) pause();
      },
      { threshold: 0.45 },
    );
    observer.observe(stage.current!);
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("blur", pause);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("blur", pause);
    };
  }, []);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const state = run.current;
    const resize = () => {
      const width = Math.round((236 * el.clientWidth) / el.clientHeight);
      if (!Number.isFinite(width) || width <= 0) return;
      state.width = width;
      el.width = width * 2;
      el.height = 472;
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      drawRun(ctx, state, phase === "over");
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();
    let frame = 0,
      last = performance.now();
    function tick(now: number) {
      const hit = advance(state, Math.min(0.05, (now - last) / 1000));
      last = now;
      drawRun(ctx, state, hit);
      const current = metres(state);
      setScore(current);
      if (hit) {
        setPhase("over");
        if (current > best) {
          setBest(current);
          try {
            localStorage.setItem(bestKey, String(current));
          } catch {
            /* Keep the session score. */
          }
        }
      } else frame = requestAnimationFrame(tick);
    }
    if (active) frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [phase, active, best]);

  function jump() {
    if (!active) {
      if (phase !== "paused") {
        run.current = newRun(run.current.width, true);
        setScore(0);
      }
      setPhase("running");
    } else if (run.current.jumps < 2) {
      run.current.jumps++;
      run.current.velocity = 460;
    }
  }

  return (
    <section id="play" className="wrap runner" aria-labelledby="run-title">
      <div className="run-header">
        <h2 id="run-title">{copy.title}</h2>
        <div className="run-stats">
          <span>{score} m</span>
          <span>
            <Trophy size={15} />
            {copy.best} {best} m
          </span>
          <button
            aria-label={active ? copy.pause : copy.resume}
            disabled={!active && phase !== "paused"}
            onClick={() => {
              if (active) setPhase("paused");
              else {
                jump();
                stage.current?.focus({ preventScroll: true });
              }
            }}
          >
            {active ? <Pause size={17} /> : <Play size={17} />}
          </button>
        </div>
      </div>
      <button
        ref={stage}
        className="run-stage"
        aria-label={active ? copy.jump : copy[phase]}
        aria-describedby="run-help"
        onClick={jump}
        onKeyDown={(e) => {
          if (["Space", "ArrowUp", "Enter"].includes(e.code)) {
            e.preventDefault();
            if (!e.repeat) jump();
          } else if (e.code === "Escape" && active) setPhase("paused");
        }}
      >
        <canvas ref={canvas} aria-hidden="true" />
        {!active && (
          <span className="run-action">
            {phase === "over" ? (
              <RotateCcw size={16} />
            ) : (
              <Play size={16} fill="currentColor" />
            )}
            {copy[phase]}
          </span>
        )}
      </button>
      <div className="run-footer">
        <p id="run-help">{copy.instructions}</p>
        <span role="status">
          {phase === "over"
            ? copy.end + " · " + score + " m"
            : phase === "paused"
              ? copy.stopped
              : copy.subtitle}
        </span>
      </div>
    </section>
  );
}
