import { useEffect, useRef, useState } from "react";
import { Mark } from "@/components/logo";
import { AREAS, FACTS, SERVICES } from "@/lib/facts";

/**
 * Hero slide 1 art — "the tape".
 * A tape measure lies across the bottom of the hero: the case wears the client's mark, the blade is
 * logo orange. The blade follows the cursor out of the case; let go (or leave) and it snaps back with a
 * little wobble. Facts hang on the blade at their foot marks and flip up as the blade passes them.
 * Click locks the blade (like the thumb lock on a real tape). Phones: drag the blade, or watch it run
 * out and back on its own. Reduced motion: the blade sits extended, all flags up.
 */
let PX_PER_FT = 112; // set per screen so the whole run (about 10 ft) fits; 12 inch ticks per foot
const FLAGS = [
  { ft: 0.9, big: `${FACTS.years}+`, small: "years building" },
  { ft: 2.8, big: "KB2", small: "licensed contractor" },
  { ft: 4.7, big: `$${FACTS.kb2}M`, small: "build-outs covered" },
  { ft: 6.6, big: String(AREAS.length), small: "cities served" },
  { ft: 8.4, big: String(SERVICES.length), small: "trades, one contract" },
];

const fmt = (px: number) => {
  const inches = Math.max(0, px) / (PX_PER_FT / 12);
  const ft = Math.floor(inches / 12);
  const inch = Math.floor(inches % 12);
  const eighth = Math.round(((inches % 1) * 8)) % 8;
  const frac = ["", "⅛", "¼", "⅜", "½", "⅝", "¾", "⅞"][eighth];
  return `${ft}′ ${inch}${frac ? ` ${frac}` : ""}″`;
};

export function Tape() {
  const host = useRef<HTMLDivElement>(null);
  const blade = useRef<HTMLDivElement>(null);
  const caseEl = useRef<HTMLDivElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const [locked, setLocked] = useState(false);
  const [ft, setFt] = useState(112);
  PX_PER_FT = ft;
  useEffect(() => {
    const fit = () => { const w = host.current!.getBoundingClientRect().width - (caseEl.current?.offsetWidth ?? 100); setFt(Math.round(Math.max(40, Math.min(120, w / 10.4)))); };
    fit(); addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);
  const lockedRef = useRef(false);
  lockedRef.current = locked;

  useEffect(() => {
    const el = host.current!; const bl = blade.current!; const cs = caseEl.current!; const ro = readout.current!;
    const hero = el.closest("section") ?? el;
    const flags = [...el.querySelectorAll<HTMLElement>(".tp-flag")];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const max = () => el.getBoundingClientRect().width - cs.offsetWidth - 8;
    let ext = 0, vel = 0, target = 0, lastMove = -1e9, dragging = false, raf = 0, visible = true, prev = performance.now();
    let auto = 0; // phone/idle loop clock

    const paint = () => {
      bl.style.width = `${Math.max(0, ext)}px`;
      ro.textContent = fmt(ext);
      flags.forEach((f) => { const at = Number(f.dataset.ft) * PX_PER_FT; f.classList.toggle("is-up", ext >= at + 30); });
      cs.style.transform = `rotate(${Math.max(-6, Math.min(6, -vel / 400)).toFixed(2)}deg)`;
    };
    if (reduce) { ext = max(); paint(); return; }

    const toX = (clientX: number) => clientX - cs.getBoundingClientRect().right;
    const move = (e: PointerEvent) => { if (!fine && !dragging) return; target = Math.max(0, Math.min(max(), toX(e.clientX))); lastMove = performance.now(); };
    const down = (e: PointerEvent) => { if (fine) return; const r = el.getBoundingClientRect(); if (e.clientY < r.top - 20 || e.clientY > r.bottom + 20) return; dragging = true; target = Math.max(0, Math.min(max(), toX(e.clientX))); lastMove = performance.now(); };
    const up = () => { dragging = false; };
    hero.addEventListener("pointermove", move);
    el.addEventListener("pointerdown", down); addEventListener("pointerup", up); addEventListener("pointercancel", up);

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { prev = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); } }, { threshold: 0.05 });
    io.observe(el);

    function tick(now: number) {
      const dt = Math.min(0.04, (now - prev) / 1000); prev = now;
      const idle = !dragging && now - lastMove > (fine ? 2200 : 3200);
      if (lockedRef.current) { /* keep target */ }
      else if (idle) {
        if (fine && lastMove > 0 && now - lastMove < 9000) target = 0; // let go: snap back
        else {
          // run out, hold, run back in
          auto += dt; const T = 8.5; const t = auto % T;
          target = t < 2.6 ? max() * Math.min(1, t / 2.4) : t < 6.2 ? max() : 0;
        }
      }
      const k = target < ext - 40 ? 140 : 46, c = target < ext - 40 ? 13 : 11; // retracting is faster and springier
      vel += (k * (target - ext) - c * vel) * dt;
      ext += vel * dt;
      if (ext < -6) { ext = -6; vel *= -0.35; }
      paint();
      if (visible) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); hero.removeEventListener("pointermove", move); el.removeEventListener("pointerdown", down); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); };
  }, []);

  return (
    <div ref={host} className="tp relative h-full w-full select-none" onClick={() => setLocked((v) => !v)} aria-hidden="true">
      <div className="absolute inset-x-0 bottom-[30px] flex items-center">
        <div ref={caseEl} className="tp-case relative z-10 shrink-0 origin-bottom-right">
          <Mark className="tp-sticker absolute left-1/2 top-1/2 w-[46%] -translate-x-1/2 -translate-y-1/2" />
          <span className={`tp-lock absolute right-[14%] top-[-9px] ${locked ? "is-on" : ""}`} />
          <span className="tp-clip absolute -left-[9px] top-[24%] h-[52%] w-[12px]" />
        </div>
        <div className="relative -ml-[6px] mt-[28%] h-[clamp(36px,4.2vw,48px)] flex-1 md:mt-[3%]">
          <div ref={blade} className="tp-blade absolute left-0 top-0 h-full" style={{ width: 0 }}>
            <div className="absolute inset-0 overflow-hidden">
              <div className="tp-ticks absolute inset-y-0 left-0 w-[2800px]" style={{ backgroundSize: `${ft / 12}px 26%, ${ft / 2}px 42%, ${ft}px 60%` }} />
              {Array.from({ length: 14 }, (_, i) => (
                <span key={i} className="tp-num absolute bottom-[4px] font-mono" style={{ left: (i + 1) * ft - 4 }}>{i + 1}<small>F</small></span>
              ))}
            </div>
            {FLAGS.map((f, fi) => (
              <span key={f.ft} data-ft={f.ft} className={`tp-flag absolute bottom-full ${fi % 2 ? "tp-flag-hi" : ""} ${fi >= 1 ? "tp-flag-rm" : ""}`} style={{ left: f.ft * ft - 2 }}>
                <span className="tp-flag-card block">
                  <b className="block font-display text-[clamp(26px,2.6vw,38px)] leading-none">{f.big}</b>
                  <span className="tp-small mt-1 block whitespace-nowrap font-mono text-[11px] uppercase tracking-[.08em]">{f.small}</span>
                </span>
              </span>
            ))}
            <span className="tp-hook absolute right-[-7px] top-[-6px] h-[calc(100%+12px)] w-[9px]" />
          </div>
        </div>
      </div>
      <p className="tp-read absolute bottom-[1%] left-0 font-mono text-[13px] text-ink/70">
        <span ref={readout}>0′ 0″</span>
        <span className="ml-3 hidden md:inline">{locked ? "Locked. Click to let it go." : "Move to pull the tape · click to lock"}</span>
      </p>
    </div>
  );
}
