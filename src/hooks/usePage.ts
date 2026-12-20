import { useEffect, useState } from "react";
import { nav } from "../data/content";
export function dance() {
  document.body.classList.add("dance");
  setTimeout(() => document.body.classList.remove("dance"), 3200);
}
export function usePage() {
  const [active, set] = useState("");
  useEffect(() => {
    let letters = "";
    const key = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      )
        return;
      letters = (letters + e.key.toLowerCase()).slice(-5);
      if (letters === "robot") dance();
    };
    const cursor = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = document.getElementById("glow");
      if (el)
        el.style.transform =
          "translate(" + (e.clientX - 170) + "px," + (e.clientY - 170) + "px)";
    };
    const scroll = () =>
      set(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 4
          ? nav[3]
          : nav
              .filter(
                (n) =>
                  (document
                    .getElementById(n.toLowerCase())
                    ?.getBoundingClientRect().top ?? Infinity) <
                  innerHeight * 0.38,
              )
              .pop() || "",
      );
    scroll();
    window.addEventListener("scroll", scroll);
    window.addEventListener("keydown", key);
    window.addEventListener("pointermove", cursor);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointermove", cursor);
    };
  }, []);
  return active;
}
