import { useEffect } from "react";

// גלילה חלקה ועדינה עם גלגלת. לא נוגעת בגלילה שבתוך רכיבים פנימיים
// (מגירות, תפריטים, רשימות אופקיות) ולא פועלת במסכי מגע או בהעדפת תנועה מופחתת.
export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");
    if (reduced.matches || !fine.matches) return undefined;

    let target = window.scrollY;
    let current = window.scrollY;
    let frame = null;

    const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;
    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = null;
    };

    const tick = () => {
      const max = maxScroll();
      if (target > max) target = max;
      current += (target - current) * 0.18;
      if (Math.abs(target - current) < 0.6) {
        current = target;
        window.scrollTo(0, current);
        stop();
        return;
      }
      window.scrollTo(0, current);
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const innerScroller = (node) => {
      let el = node instanceof Element ? node : null;
      while (el && el !== document.body && el !== document.documentElement) {
        const overflow = window.getComputedStyle(el).overflowY;
        if ((overflow === "auto" || overflow === "scroll") && el.scrollHeight > el.clientHeight + 2) return el;
        el = el.parentElement;
      }
      return null;
    };

    const onWheel = (event) => {
      if (event.ctrlKey || event.defaultPrevented) return;
      if (event.target instanceof Element && event.target.closest("input, textarea, select")) return;
      if (innerScroller(event.target)) return;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      const delta = event.deltaY * unit;
      if (!delta) return;
      if (!frame && Math.abs(window.scrollY - current) > 2) {
        current = window.scrollY;
        target = current;
      }
      event.preventDefault();
      target = Math.max(0, Math.min(maxScroll(), target + delta));
      start();
    };

    const resync = () => {
      if (frame) return;
      current = window.scrollY;
      target = current;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", resync);
    window.addEventListener("keydown", resync);
    window.addEventListener("touchstart", resync, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", resync);
      window.removeEventListener("keydown", resync);
      window.removeEventListener("touchstart", resync);
      stop();
    };
  }, []);

  return null;
}