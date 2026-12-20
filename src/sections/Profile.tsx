import { useRef, useState } from "react";
import { motion, useScroll, useReducedMotion } from "framer-motion";
import {
  ExternalLink,
  UserRound,
  Route,
  Send,
  MessagesSquare,
} from "lucide-react";
import { profile as p, experience, socials, nav, ui } from "../data/content";
import { GlassCard, SectionHeading, Tags } from "../components/Common";
import { RobotSVG } from "../components/RobotSVG";
export function About() {
  return (
    <section className="wrap blockSection" id="about">
      <SectionHeading>
        <UserRound />
        {nav[0]}
      </SectionHeading>
      <div className="pair">
        <GlassCard className="portrait">
          <RobotSVG tone={1} />
          <h3>{p.name}</h3>
          <p>{p.bio}</p>
        </GlassCard>
        <GlassCard>
          <h3>{ui.skills}</h3>
          <dl>
            {Object.entries(p.skills).map(([name, level]) => (
              <motion.div
                key={name}
                className="skill"
                initial={{ y: 8 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
              >
                <dt>{name}</dt>
                <dd className="tag">{level}</dd>
              </motion.div>
            ))}
          </dl>
        </GlassCard>
      </div>
      <h3 className="mt-6">{ui.facts}</h3>
      <div className="grid gap-3 md:grid-cols-3">
        {p.facts.map((t) => (
          <GlassCard key={t.title}>
            <strong>{t.title}</strong>
            <p className="mt-2">{t.detail}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
export function Experience() {
  const ref = useRef<HTMLDivElement>(null),
    { scrollYProgress } = useScroll({
      target: ref,
      offset: ["start 80%", "end 70%"],
    }),
    reduce = useReducedMotion();
  return (
    <section className="wrap blockSection" id="experience">
      <SectionHeading>
        <Route />
        {nav[2]}
      </SectionHeading>
      <div ref={ref} className="timeline">
        <motion.div
          className="rail"
          style={{ scaleY: reduce ? 1 : scrollYProgress }}
        />
        {experience.map((e) => (
          <motion.div
            className="event"
            key={e.role}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span>
              <e.icon />
            </span>
            <GlassCard>
              <small>{e.dates}</small>
              <h3>{e.role}</h3>
              <strong>
                {e.website ? (
                  <a href={e.website} target="_blank" rel="noopener noreferrer">
                    {e.org} ↗
                  </a>
                ) : (
                  e.org
                )}
              </strong>
              <ul className="list-disc pl-5 my-4">
                {e.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <Tags items={e.tags} />
              {e.certificate && (
                <a
                  href={e.certificate}
                  className="btn mt-4 w-fit"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ui.certificate}
                  <ExternalLink size={16} />
                </a>
              )}
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
export function Socials() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "pending" | "error"
  >("idle");
  const sending = status === "sending";
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (key: string) => String(data.get(key) ?? "").trim();
    const email = field("email");
    const phone = field("phone");
    setStatus("sending");
    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/" + p.formSubmitId,
        {
          method: "POST",
          headers: {
            Accept: "application/json",
          },
          signal: AbortSignal.timeout(45000),
          body: new URLSearchParams({
            name: field("name"),
            email,
            ...(phone ? { phone } : {}),
            message: field("message"),
            _replyto: email,
            _subject: ui.subject,
            _honey: field("_honey"),
          }),
        },
      );
      const result = await response.json();
      if (/activat|confirm your (form|email)/i.test(result?.message ?? "")) {
        setStatus("pending");
      } else if (
        response.ok &&
        (result?.success === true || result?.success === "true")
      ) {
        form.reset();
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }
  return (
    <section className="wrap blockSection" id="socials">
      <SectionHeading>
        <MessagesSquare />
        {nav[3]}
      </SectionHeading>
      <div className="pair">
        <div>
          <h3 className="call">{ui.contact}</h3>
          <div className="networks">
            {socials.map((s) => (
              <a className="glass" href={s.url} key={s.name} title={s.url}>
                <s.icon />
                {s.name}
              </a>
            ))}
          </div>
          <a
            href={"mailto:" + p.email}
            className="mt-5 block break-all text-center"
          >
            {p.email}
          </a>
        </div>
        <form
          className="glass relative grid gap-4"
          action={"https://formsubmit.co/" + p.formSubmitId}
          method="post"
          aria-busy={sending}
          onChange={() => setStatus("idle")}
          onSubmit={submit}
        >
          <input
            name="_honey"
            type="text"
            hidden
            tabIndex={-1}
            autoComplete="off"
          />
          <div className="peek">
            <RobotSVG tone={2} />
          </div>
          <fieldset disabled={sending} className="grid gap-4 min-w-0">
            <label>
              {ui.name} *
              <input
                name="name"
                autoComplete="name"
                required
                pattern=".*\S.*"
                maxLength={100}
              />
            </label>
            <label>
              {ui.email} *
              <input type="email" name="email" autoComplete="email" required />
            </label>
            <label>
              {ui.phone}
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                maxLength={28}
                onChange={(e) => {
                  const value = e.currentTarget.value.trim();
                  const digits = value.replace(/\D/g, "").length;
                  const valid =
                    !value ||
                    (/^\+?[0-9 ().-]+$/.test(value) &&
                      digits >= 7 &&
                      digits <= 15);
                  e.currentTarget.setCustomValidity(
                    valid ? "" : ui.invalidPhone,
                  );
                }}
              />
            </label>
            <label>
              {ui.message} *
              <textarea
                name="message"
                rows={4}
                required
                maxLength={1200}
                onChange={(e) =>
                  e.target.setCustomValidity(
                    e.target.value.trim() ? "" : ui.required,
                  )
                }
              />
            </label>
            <small className="text-[var(--muted)]">{ui.notice}</small>
            <button
              className="primary btn disabled:opacity-60 disabled:cursor-wait"
              type="submit"
            >
              {sending ? ui.sending : ui.send}
              <Send size={17} />
            </button>
          </fieldset>
          {!sending && status !== "idle" && (
            <motion.p
              role={status === "error" ? "alert" : "status"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {ui[status]}{" "}
              {status !== "success" && (
                <a className="underline break-all" href={"mailto:" + p.email}>
                  {p.email}
                </a>
              )}
            </motion.p>
          )}
        </form>
      </div>
    </section>
  );
}
