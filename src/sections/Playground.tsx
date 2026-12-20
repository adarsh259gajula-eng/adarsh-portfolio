import { useRef, useState, useEffect, lazy, Suspense } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowDownUp,
  ChartColumn,
  RefreshCw,
  Table2,
  ChartSpline,
} from "lucide-react";
import { models, stats, ui } from "../data/content";
import { GlassCard, SectionHeading } from "../components/Common";
const Charts = lazy(() => import("../components/Charts"));
function DataTable({ data }: { data: typeof models }) {
  const [sort, set] = useState({ column: -1, dir: 1 });
  const key = (["name", "accuracy", "f1", "latency"] as const)[sort.column];
  const rows = key
    ? [...data].sort(
        (a, b) => sort.dir * (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0),
      )
    : data;
  return (
    <table>
      <thead>
        <tr>
          {ui.columns.map((c, i) => (
            <th
              key={c}
              aria-sort={
                sort.column !== i
                  ? "none"
                  : sort.dir === 1
                    ? "ascending"
                    : "descending"
              }
            >
              <button
                onClick={() =>
                  set({ column: i, dir: i === sort.column ? -sort.dir : 1 })
                }
              >
                {c}
                {sort.column === i ? (
                  sort.dir === 1 ? (
                    " ↑"
                  ) : (
                    " ↓"
                  )
                ) : (
                  <ArrowDownUp size={11} />
                )}
              </button>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((m, i) => (
          <motion.tr
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            key={m.name}
          >
            <td>
              <i style={{ background: m.color }} />
              {m.name}
            </td>
            <td>{m.accuracy.toFixed(1)}%</td>
            <td>{m.f1.toFixed(2)}</td>
            <td>{m.latency} ms</td>
          </motion.tr>
        ))}
      </tbody>
    </table>
  );
}
function StatCounter({
  value,
  label,
  suffix,
}: {
  value: number;
  label: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLDivElement>(null),
    seen = useInView(ref, { once: true }),
    reduce = useReducedMotion();
  const [n, set] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const a = animate(0, value, {
      duration: reduce ? 0 : 1.4,
      onUpdate: (x) => set(Math.round(x)),
    });
    return () => a.stop();
  }, [seen, value, reduce]);
  return (
    <div ref={ref}>
      <strong>
        {n}
        {suffix}
      </strong>
      {label}
    </div>
  );
}
export function Playground() {
  const [data, set] = useState(models);
  const ref = useRef<HTMLDivElement>(null),
    visible = useInView(ref, { once: true });
  return (
    <section className="wrap lab">
      <div className="flex items-center justify-between gap-2">
        <SectionHeading>
          <Activity />
          {ui.lab}
        </SectionHeading>
        <button
          className="refresh"
          aria-label={ui.refresh}
          title={ui.refresh}
          onClick={() =>
            set(
              models.map((m) => ({
                ...m,
                accuracy: m.accuracy + Math.random() * 4 - 2,
                f1: m.f1 + Math.random() * 0.04 - 0.02,
                latency: m.latency + Math.round(Math.random() * 6) - 3,
              })),
            )
          }
        >
          <i />
          {ui.live}
          <RefreshCw size={14} />
        </button>
      </div>
      <div className="charts" ref={ref}>
        <GlassCard>
          <h3>
            <Table2 />
            {ui.table}
          </h3>
          <DataTable data={data} />
        </GlassCard>
        {[false, true].map((line) => (
          <GlassCard key={String(line)}>
            <h3>
              {line ? <ChartSpline /> : <ChartColumn />}
              {line ? ui.line : ui.bar}
            </h3>
            <div className="graph">
              {visible && (
                <Suspense>
                  <Charts line={line} data={data} />
                </Suspense>
              )}
            </div>
          </GlassCard>
        ))}
      </div>
      <div className="stats">
        {stats.map((s) => (
          <StatCounter key={s.label} {...s} />
        ))}
      </div>
    </section>
  );
}
