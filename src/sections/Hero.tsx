import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import { profile as p, experience, socials, ui } from "../data/content";
import { RobotSVG } from "../components/RobotSVG";
const resume = [
  p.name,
  p.email,
  p.bio,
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
            {p.greeting} {p.name.split(" ")[0]} <span className="wave">👋</span>
            <br />
            <Typewriter />
          </h1>
          <p>{p.tagline}</p>
          <div className="actions flex flex-wrap gap-3 mt-8">
            <a className="btn primary" href="#projects">
              {ui.work}
              <ArrowDownRight size={19} />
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
        </div>
        <div className="scene" aria-hidden>
          <div className="orbit" />
          <div className="orbit second" />
          <div className="portal">
            <div />
            <div />
            <div />
          </div>
          {Array.from({ length: 40 }, (_, n) => (
            <b
              key={n}
              className="star"
              style={{
                left: ((n * 37 + 7) % 96) + "%",
                top: ((n * n * 13 + 17) % 92) + "%",
                animationDelay: -n * 0.37 + "s",
                color: ["#9467fb", "#49e5ff", "#ff87cf"][n % 3],
              }}
            >
              {n % 5 === 0 ? "✦" : "•"}
            </b>
          ))}
          <span className="code">{"</>"}</span>
          <span className="code braces">{"{ }"}</span>
          <div className="scout">
            <RobotSVG tone={1} />
          </div>
          <div className="mainbot">
            <RobotSVG sheet />
          </div>
          <div className="mini">
            <RobotSVG tone={2} />
          </div>
        </div>
      </div>
    </section>
  );
}
