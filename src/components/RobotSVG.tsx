import { useId, useRef, useEffect } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
export function RobotSVG({
  tone = 0,
  sheet = false,
}: {
  tone?: number;
  sheet?: boolean;
}) {
  const id = useId().replace(/[^a-z0-9]/gi, ""),
    eyes = useRef<SVGGElement>(null),
    reduce = useReducedMotion();
  const bot = useRef<HTMLDivElement>(null);
  const visible = useInView(bot);
  const accent = ["#9f78ff", "#38ecff", "#ff87cf"][tone],
    led = tone ? accent : "#58f6ff";
  const paint = (key: string) => "url(#" + id + key + ")";
  useEffect(() => {
    if (!visible || reduce || !matchMedia("(pointer:fine)").matches) return;
    const move = (e: PointerEvent) => {
      const el = eyes.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.setAttribute(
        "transform",
        "translate(" +
          Math.tanh((e.clientX - r.left - r.width / 2) / 260) * 6 +
          " " +
          Math.tanh((e.clientY - r.top - r.height / 2) / 260) * 4 +
          ")",
      );
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, visible]);
  return (
    <motion.div
      aria-hidden
      ref={bot}
      className="bot"
      animate={
        !visible || reduce
          ? {}
          : { y: [0, -14, 4, 0], x: [0, 9, -7, 0], rotate: [0, 3, -2, 0] }
      }
      transition={{
        duration: 7 + tone * 1.3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <svg className="dancer" viewBox="0 0 320 320" style={{ color: accent }}>
        <defs>
          {Object.entries({
            shell: ["#fff", "#f5f6ff", "#c5c8ef", "#807bc1", accent],
            trim: ["#fff", accent, accent, "#452487", "#231457"],
            glass: ["#505482", "#151738", "#080b22", "#121033", "#433578"],
            body: ["#fff", "#e5e9ff", "#b2b7e9", "#6965ad", accent],
          }).map(([key, colors]) => (
            <radialGradient id={id + key} key={key} cx="38%" cy="19%" r="85%">
              {colors.map((c, n) => (
                <stop key={n} offset={n / 4} stopColor={c} />
              ))}
            </radialGradient>
          ))}
          <linearGradient id={id + "shine"} x2="0" y2="1">
            <stop stopColor="white" stopOpacity=".36" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g transform="rotate(8 156 220)">
          <path
            d="M118 258Q112 303 135 303Q153 303 150 262M171 262Q166 301 183 301Q205 301 202 256"
            fill={paint("trim")}
          />
          <path
            d="M108 188C76 225 112 287 157 287S235 225 210 188Z"
            fill={paint("body")}
            stroke={accent}
            strokeWidth="2"
          />
          <ellipse cx="157" cy="202" rx="53" ry="17" fill="#30265f" />
          <rect
            x="128"
            y="228"
            width="55"
            height="33"
            rx="15"
            fill={paint("glass")}
            stroke="#fff"
            strokeWidth="2"
          />
          {[0, 1, 2].map((n) => (
            <rect
              key={n}
              x={141 + n * 10}
              y={244 - n * 4}
              width="6"
              height={7 + n * 4}
              rx="3"
              fill={led}
            />
          ))}
          <g className="arm">
            <ellipse cx="222" cy="213" rx="14" ry="17" fill={paint("trim")} />
            <path
              d="M225 220C245 255 289 187 266 177Q250 169 225 198Q216 207 225 220"
              fill={paint("shell")}
              stroke={accent}
              strokeWidth="2"
            />
          </g>
          <ellipse cx="96" cy="218" rx="16" ry="17" fill={paint("trim")} />
          <ellipse
            cx="76"
            cy="236"
            rx="18"
            ry="34"
            transform="rotate(42 76 236)"
            fill={paint("shell")}
            stroke={accent}
            strokeWidth="2"
          />
        </g>
        <g transform="rotate(-7 160 137)">
          <path d="M160 69V24" stroke="#b6abf7" strokeWidth="7" />
          <circle
            className="pulse"
            cx="160"
            cy="24"
            r="12"
            fill={paint("trim")}
            stroke={accent}
            strokeWidth="2"
          />
          <circle cx="157" cy="20" r="4" fill="white" />
          {[40, 268].map((x) => (
            <g key={x}>
              <rect
                x={x - 12}
                y="106"
                width="35"
                height="65"
                rx="17"
                fill={paint("trim")}
                stroke={accent}
                strokeWidth="2"
              />
              <rect
                x={x + (x === 40 ? -9 : 13)}
                y="121"
                width="6"
                height="34"
                rx="3"
                fill={led}
              />
            </g>
          ))}
          <path
            d="M47 136C47 73 77 53 159 53S273 73 273 136Q273 209 160 209T47 136"
            fill={paint("shell")}
            stroke={accent}
            strokeWidth="2.5"
          />
          <path
            d="M69 96Q82 60 162 60"
            fill="none"
            stroke="white"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <rect
            x="62"
            y="81"
            width="193"
            height="112"
            rx="51"
            fill={paint("trim")}
          />
          <rect
            x="66"
            y="86"
            width="185"
            height="103"
            rx="48"
            fill={paint("glass")}
          />
          <path
            d="M76 133Q78 91 124 92H195Q226 92 237 116Q169 104 76 149"
            fill={paint("shine")}
          />
          <g
            ref={eyes}
            fill={led}
            style={{ filter: "drop-shadow(0 0 6px " + led + ")" }}
          >
            <g className="blink">
              {[116, 200].map((x) => (
                <rect
                  key={x}
                  x={x - 10}
                  y="117"
                  width="20"
                  height="34"
                  rx="10"
                />
              ))}
            </g>
            <path
              d="M145 151Q157 168 171 151"
              fill="none"
              stroke={led}
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>
          {[101, 215].map((x) => (
            <ellipse
              key={x}
              cx={x}
              cy="157"
              rx="10"
              ry="4"
              fill="#ff81c8"
              opacity=".85"
            />
          ))}
        </g>
        {sheet && (
          <g transform="translate(-18 201) rotate(10)">
            <rect
              width="100"
              height="73"
              rx="12"
              fill="#181c54"
              fillOpacity=".94"
              stroke="#71deff"
              strokeWidth="2"
            />
            <path
              d="M13 14h30m-30 8h14"
              stroke="#978aff"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {[19, 31, 24, 43, 53].map((h, n) => (
              <rect
                key={n}
                x={13 + n * 16}
                y={62 - h}
                width="10"
                height={h}
                rx="3"
                fill={n % 2 ? "#ac82ff" : led}
              />
            ))}
          </g>
        )}
      </svg>
    </motion.div>
  );
}
