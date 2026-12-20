import { useId, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import {
  Video,
  UserRound,
  FileText,
  Sparkles,
  RotateCw,
  ArrowUpRight,
  Columns3,
  ExternalLink,
  Github,
  Pause,
  Play,
  X,
  Layers,
} from "lucide-react";
import coupe from "../assets/coupe.svg";
import { SectionHeading, Tags } from "../components/Common";
import { type Project, projects, ui, nav } from "../data/content";
function Preview({ p }: { p: Project }) {
  const showcase = p.showcase;
  if (showcase.kind === "study")
    return (
      <div className="preview study-room" style={{ color: p.color }}>
        <div className="flex items-center gap-2">
          <Video size={16} />
          {showcase.title}
          <i className="ml-auto" />
        </div>
        <div className="study-grid">
          <div className="participants" aria-hidden="true">
            {["#b699ff", "#54e0ef", "#f698bc", "#bdf576"].map((color) => (
              <span key={color} style={{ color }}>
                <UserRound size={18} />
              </span>
            ))}
          </div>
          <div className="study-tools">
            <span>
              <FileText size={15} />
              {showcase.prompt}
            </span>
            <span>
              <Sparkles size={15} />
              {showcase.quiz}
            </span>
          </div>
        </div>
      </div>
    );
  if (showcase.kind === "marketplace")
    return (
      <img
        className="preview"
        src={coupe}
        width={320}
        height={140}
        alt={showcase.title}
        style={{ color: p.color }}
      />
    );
  if (showcase.kind === "traffic")
    return (
      <div className="preview signal-plan" style={{ color: p.color }}>
        <div className="flex items-center justify-between gap-2">
          {showcase.title}
          <span className="signal-lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>
        {showcase.plans.map((plan) => (
          <div className="timing" key={plan.label}>
            <span>{plan.label}</span>
            <div>
              <span style={{ flex: plan.northSouth }}>
                {showcase.directions[0]} {plan.northSouth}s
              </span>
              <span style={{ flex: plan.eastWest }}>
                {showcase.directions[1]} {plan.eastWest}s
              </span>
            </div>
          </div>
        ))}
      </div>
    );
  return (
    <div className="preview hiring" style={{ color: p.color }}>
      <div className="flex items-center gap-2">
        <Columns3 size={16} />
        {p.showcase.title}
      </div>
      <div className="lanes" aria-hidden="true">
        {showcase.stages.slice(0, 3).map((stage, i) => (
          <div key={stage}>
            <span>{stage}</span>
            {Array.from({ length: [3, 2, 1][i] }, (_, j) => (
              <div className="candidate" key={j}>
                <i />
                <span />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
function ProjectCard({
  p,
  copy,
  flipped,
  flip,
  select,
}: {
  p: Project;
  copy: number;
  flipped: boolean;
  flip: () => void;
  select: (p: Project) => void;
}) {
  const tabIndex = copy ? -1 : 0;
  const faceId = useId();
  const [hovered, setHovered] = useState(false);
  const showingBack = flipped || hovered;
  return (
    <article
      className="glass project-card"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && !flipped) setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
    >
      <h3>
        {p.github ? (
          <a
            className="repo-title"
            tabIndex={tabIndex}
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            {p.title}
            <ArrowUpRight size={17} aria-hidden />
          </a>
        ) : (
          p.title
        )}
      </h3>
      <div className="flip-area">
        <div className={showingBack ? "faces turned" : "faces"}>
          <div
            id={faceId + "-front"}
            className="face front"
            aria-hidden={showingBack}
          >
            <Preview p={p} />
            <p>{p.description}</p>
          </div>
          <div
            id={faceId + "-back"}
            className="face back"
            aria-hidden={!showingBack}
          >
            <p>{p.detail}</p>
            <strong>{ui.stack}</strong>
            <Tags items={p.tags} />
          </div>
        </div>
        <button
          className="flip-trigger"
          tabIndex={tabIndex}
          aria-label={(showingBack ? ui.back : ui.flip) + " · " + p.title}
          aria-pressed={showingBack}
          aria-describedby={faceId + (showingBack ? "-back" : "-front")}
          onClick={(event) => {
            if (hovered) {
              setHovered(false);
              return;
            }
            if (!flipped) {
              event.currentTarget
                .closest("article")
                ?.scrollIntoView({ block: "nearest", inline: "nearest" });
            }
            flip();
          }}
        >
          <RotateCw size={16} />
          {showingBack ? ui.back : ui.flip}
        </button>
      </div>
      <div className="project-links">
        {p.live && (
          <a
            tabIndex={tabIndex}
            href={p.live}
            aria-label={ui.demo + " " + p.title}
          >
            <ExternalLink size={18} />
          </a>
        )}
        {p.github && (
          <a
            tabIndex={tabIndex}
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ui.source + " " + p.title}
          >
            <Github size={18} />
          </a>
        )}
        <button
          tabIndex={tabIndex}
          onClick={() => select(p)}
          aria-haspopup="dialog"
          aria-label={ui.details + " · " + p.title}
        >
          {ui.details}
          <ArrowUpRight size={17} />
        </button>
      </div>
    </article>
  );
}
function Marquee({
  items,
  reverse,
  paused,
  select,
}: {
  items: Project[];
  reverse: boolean;
  paused: boolean;
  select: (p: Project) => void;
}) {
  const [copies, setCopies] = useState(3);
  const [flipped, setFlipped] = useState<Project | null>(null);
  const ref = useRef<HTMLDivElement>(null),
    reduce = useReducedMotion(),
    visible = useInView(ref);
  useEffect(() => {
    const el = ref.current!;
    const strip = el.firstElementChild as HTMLElement;
    const observer = new ResizeObserver(() => {
      if (strip.offsetWidth)
        setCopies(
          Math.max(3, Math.ceil(el.clientWidth / strip.offsetWidth) + 1),
        );
    });
    observer.observe(el);
    observer.observe(strip);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const el = ref.current!;
    if (!visible || paused || flipped || reduce) return;
    let frame = 0,
      last = performance.now(),
      pos = el.scrollLeft;
    function tick(now: number) {
      const width = el.scrollWidth / copies;
      if (
        el.matches(":active") ||
        !!el.querySelector(":focus-visible") ||
        (matchMedia("(hover:hover)").matches && el.matches(":hover"))
      )
        pos = el.scrollLeft;
      else {
        pos =
          (pos +
            width +
            (reverse ? -1 : 1) * Math.min(now - last, 60) * 0.035) %
          width;
        el.scrollLeft = pos;
      }
      last = now;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused, reverse, reduce, visible, flipped, copies]);
  return (
    <div className="marquee" ref={ref}>
      {Array.from({ length: copies }, (_, copy) => (
        <div className="strip" key={copy} aria-hidden={copy !== 0}>
          {items.map((p) => (
            <ProjectCard
              key={p.title}
              p={p}
              copy={copy}
              flipped={flipped === p}
              flip={() => setFlipped(flipped === p ? null : p)}
              select={select}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
function Details({ p, close }: { p: Project; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const modal = ref.current!;
    modal.showModal();
    return () => modal.close();
  }, []);
  return (
    <dialog
      ref={ref}
      onClose={close}
      aria-labelledby="title"
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="grid gap-4 p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 id="title">
            {p.github ? (
              <a
                className="repo-title"
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                {p.title}
                <ArrowUpRight size={17} />
              </a>
            ) : (
              p.title
            )}
          </h3>
          <button className="icon" aria-label={ui.close} onClick={close}>
            <X />
          </button>
        </div>
        <p>{p.detail}</p>
        <Preview p={p} />
        {p.showcase.kind === "hiring" && <Tags items={p.showcase.stages} />}
        <ul className="list-disc pl-5 grid gap-2">
          {p.showcase.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <strong>{ui.stack}</strong>
        <Tags items={[...p.tags, ...p.showcase.tools]} />
        {(p.live || p.github) && (
          <div className="flex gap-3">
            {p.live && (
              <a className="btn" href={p.live}>
                {ui.demo}
              </a>
            )}
            {p.github && (
              <a
                className="btn"
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github />
                {ui.source}
              </a>
            )}
          </div>
        )}
      </div>
    </dialog>
  );
}
export function Projects() {
  const [p, select] = useState<Project | null>(null),
    [paused, set] = useState(false);
  const area = useRef<HTMLElement>(null);
  const ready = useInView(area, { once: true, margin: "500px" });
  const mid = Math.ceil(projects.length / 2);
  return (
    <section className="blockSection" id="projects" ref={area}>
      <div className="wrap flex justify-between items-center">
        <SectionHeading>
          <Layers />
          {nav[1]}
        </SectionHeading>
        <button
          className="icon"
          aria-label={paused ? ui.play : ui.pause}
          onClick={() => set(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </div>
      {ready &&
        [projects.slice(0, mid), projects.slice(mid)].map((items, i) => (
          <Marquee
            key={i}
            items={items}
            reverse={!!i}
            paused={paused || !!p}
            select={select}
          />
        ))}
      {p && <Details p={p} close={() => select(null)} />}
    </section>
  );
}
