import { Suspense, useState, useRef } from "react";
import { MotionConfig, motion, useScroll } from "framer-motion";
import { Sun, Moon, Menu, X, ArrowUpRight, Rocket } from "lucide-react";
const logo = "/logo.svg";
import { profile as p, nav, ui } from "./data/content";
import { usePage, dance } from "./hooks/usePage";
import { Hero } from "./sections/Hero";
import { Playground } from "./sections/Playground";
import { About, Experience, Socials } from "./sections/Profile";
import { Projects } from "./sections/Projects";

export function App() {
  const active = usePage(),
    { scrollYProgress } = useScroll(),
    clicks = useRef(0);
  const [light, toggle] = useState(false),
    [open, set] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <div className={light ? "site light" : "site"} id="top">
        <div id="glow" />
        <header>
          <motion.div
            className="progress"
            style={{ scaleX: scrollYProgress }}
          />
          <div className="wrap flex items-center justify-between">
            <a
              className="logo"
              href="#top"
              onClick={() => {
                if (++clicks.current % 5 === 0) dance();
                set(false);
              }}
            >
              <img src={logo} width="36" alt="" />
              {p.name.split(" ")[0]}
              <span>{p.suffix}</span>
            </a>
            <nav className={open ? "open" : ""}>
              {nav.map((n) => (
                <a
                  key={n}
                  href={"#" + n.toLowerCase()}
                  aria-current={n === active ? "location" : undefined}
                  onClick={() => set(false)}
                >
                  {n}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <button
                className="icon"
                aria-label={ui.theme}
                aria-pressed={light}
                onClick={() => toggle(!light)}
              >
                {light ? <Moon /> : <Sun />}
              </button>
              <a
                className="btn talk"
                href="#socials"
                onClick={() => set(false)}
              >
                {ui.talk}
                <ArrowUpRight size={17} />
              </a>
              <button
                className="menu icon"
                aria-expanded={open}
                aria-label={ui.menu}
                onClick={() => set(!open)}
              >
                {open ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </header>
        <main>
          <Suspense>
            <Hero />
          </Suspense>
          <Suspense>
            <Playground />
          </Suspense>
          <Suspense>
            <About />
          </Suspense>
          <Suspense>
            <Projects />
          </Suspense>
          <Suspense>
            <Experience />
          </Suspense>
          <Suspense>
            <Socials />
          </Suspense>
        </main>
        <footer className="wrap flex items-center justify-between gap-4">
          <small>
            © {new Date().getFullYear()} {p.name}. {ui.rights}
          </small>
          <a className="btn" href="#top">
            <Rocket size={18} />
            {ui.top}
          </a>
        </footer>
      </div>
    </MotionConfig>
  );
}
