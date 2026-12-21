import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download, ArrowDown } from "lucide-react";
import { profile as p, experience, socials, ui } from "../data/content";

const resume = [
  p.name,
  p.email,
  ...p.bio,
  p.motto,
  p.education,
  ...socials.filter((s) => !s.url.startsWith("mailto:")).map((s) => s.url),
  Object.entries(p.skills)
    .map(([skill, level]) => skill + " — " + level)
    .join("\n"),
  ...experience.map((e) =>
    [e.role, e.org, e.dates, ...e.items, e.certificate]
      .filter(Boolean)
      .join("\n"),
  ),
].join("\n\n");
function Typewriter() {
  const reduce = useReducedMotion();
  const [state, set] = useState({
    index: 0,
    count: p.roles[0].length,
    erase: false,
  });
  const { index, count, erase } = state;
  const role = p.roles[index];
  useEffect(() => {
    if (reduce) return;
    const full = count === role.length;
    const t = setTimeout(
      () =>
        set(
          erase
            ? count
              ? { index, count: count - 1, erase }
              : { index: (index + 1) % p.roles.length, count: 1, erase: false }
            : full
              ? { index, count, erase: true }
              : { index, count: count + 1, erase },
        ),
      erase ? 48 : full ? 3000 : 90,
    );
    return () => clearTimeout(t);
  }, [index, count, erase, role, reduce]);
  return (
    <span className="type">
      <span className="sr-only">{p.roles.join(", ")}</span>
      <span aria-hidden>{reduce ? p.roles[0] : role.slice(0, count)}</span>
    </span>
  );
}
export function Hero() {
  return (
    <section className="hero">
      <div className="wrap heroInner">
        <div className="intro">
          <div className="badge">
            <i />
            {p.status}
          </div>
          <h1>
            {p.name.split(" ")[0]}
            <br />
            {p.name.split(" ").slice(1).join(" ")}
            <span>.</span>
          </h1>
          <div className="role">
            <Typewriter />
          </div>
          <p>{p.tagline}</p>
          <div className="actions flex flex-wrap gap-3 mt-8">
            <a className="btn primary" href="#projects">
              {ui.work}
              <ArrowUpRight size={19} />
            </a>
            <a
              className="btn"
              download={p.name + (p.resumeUrl ? ".pdf" : ".txt")}
              href={
                p.resumeUrl ||
                "data:text/plain;charset=utf-8," + encodeURIComponent(resume)
              }
            >
              <Download size={17} />
              {ui.resume}
            </a>
          </div>
          <div className="hero-socials">
            {socials.map((s) => (
              <a key={s.name} href={s.url} aria-label={s.name} title={s.name}>
                <s.icon size={20} />
              </a>
            ))}
          </div>
        </div>
        <figure className="scene">
          <img className="contours" src="/contours.svg" alt="" />
          <img
            className="hero-portrait"
            src="/adarsh-portrait.webp"
            width="1254"
            height="1254"
            alt={p.portraitAlt}
            fetchPriority="high"
          />
        </figure>
      </div>
      <div className="wrap hero-end">
        <a href="#play">
          <ArrowDown size={16} />
          {p.scroll}
        </a>
      </div>
    </section>
  );
}
