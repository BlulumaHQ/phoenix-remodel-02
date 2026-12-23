import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PREVIEW_MODE } from "@/lib/site";
import { PREVIEW_OWNER } from "@/lib/preview";
import { FACTS, NAV, SERVICES } from "@/lib/facts";
import { FakeLink } from "@/components/fake-link";
import { Logo, Mark } from "@/components/logo";
import { Magnetic } from "@/components/parts/motion";

// Header logo (very wide lockup, 7:1 — 品味總管 §1): desktop width 264px, phone 168px; shrink-0. Logo in its own colours on white.
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-white/95 text-ink backdrop-blur">
      <div className="wrap flex h-[68px] items-center justify-between gap-4 md:h-[78px]">
        <Link to="/" className="logo-link shrink-0 no-underline" aria-label="Phoenix Remodel home">
          <Logo light={false} className="w-[168px] md:w-[264px]" />
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {NAV.map((m) => (
            <FakeLink key={m.href} href={m.href} className="navlink text-[16px] font-semibold no-underline">{m.label}</FakeLink>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:gap-4">
          <a href={FACTS.phoneHref} className="hidden font-mono text-[15px] no-underline hover:text-orange-d xl:block">{FACTS.phone}</a>
          <a href="#estimate" className="btn btn-ink !min-h-[46px] !px-5 !text-[16px] max-md:hidden">Request an estimate</a>
          <a href={FACTS.phoneHref} className="grid h-11 w-11 place-items-center rounded-full border border-ink/25 md:hidden" aria-label={`Call ${FACTS.phone}`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
          </a>
          <button className="grid h-11 w-11 place-items-center lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <span className="relative block h-4 w-6" aria-hidden="true">
              <span className={`absolute left-0 top-0 h-[2px] w-6 bg-ink transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-[7px] h-[2px] w-6 bg-orange transition-opacity duration-200 ${open ? "opacity-0" : ""}`} style={{ backgroundImage: "repeating-linear-gradient(90deg,#1E1F1F 0 1px,transparent 1px 4px)" }} />
              <span className={`absolute left-0 top-[14px] h-[2px] w-6 bg-ink transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="wrap pb-6 lg:hidden" aria-label="Mobile">
          {NAV.map((m) => (
            <FakeLink key={m.href} href={m.href} className="block border-b border-ink/15 py-3 font-display text-[34px] font-bold leading-tight no-underline">{m.label}</FakeLink>
          ))}
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#estimate" onClick={() => setOpen(false)} className="btn btn-ink">Request an estimate</a>
            <a href={FACTS.phoneHref} className="btn btn-outline">{FACTS.phone}</a>
          </div>
        </nav>
      )}
    </header>
  );
}

/**
 * Footer moment: a spirit level as long as the page. The bubble drifts away from the cursor the way a
 * bubble runs uphill; bring the cursor to the middle and it settles between the lines and reads LEVEL.
 * Phones: the level rocks slowly by itself. The level's end caps carry the client's mark.
 */
function SpiritLevel() {
  const bar = useRef<HTMLDivElement>(null);
  const [level, setLevel] = useState(false);
  useEffect(() => {
    const el = bar.current!; const bubble = el.querySelector<HTMLElement>(".lv-bubble")!; const body = el.querySelector<HTMLElement>(".lv-body")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setLevel(true); return; }
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const host = el.closest("footer")!;
    let tilt = 0.6, t = 0.6, pos = 0, v = 0, raf = 0, prev = performance.now(), visible = false, isLevel = false, clock = 0;
    const m = (e: PointerEvent) => { const b = el.getBoundingClientRect(); t = Math.max(-1, Math.min(1, ((e.clientX - b.left) / b.width - 0.5) * 2)); };
    if (fine) host.addEventListener("pointermove", m);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { prev = performance.now(); raf = requestAnimationFrame(tick); } }, { threshold: 0.1 });
    io.observe(el);
    function tick(now: number) {
      const dt = Math.min(0.04, (now - prev) / 1000); prev = now;
      if (!fine) { clock += dt; t = Math.sin(clock * 0.7) * 0.8 * (Math.sin(clock * 0.23) > -0.2 ? 1 : 0.05); }
      tilt += (t - tilt) * Math.min(1, dt * 5);
      // the bubble runs to the high end: cursor left = right end lifts
      v += (-tilt * 0.5 - pos) * 30 * dt - v * 6 * dt; pos += v * dt;
      pos = Math.max(-0.46, Math.min(0.46, pos));
      body.style.transform = `rotate(${(tilt * 1.6).toFixed(3)}deg)`;
      bubble.style.left = `${(50 + pos * 100).toFixed(2)}%`;
      const lv = Math.abs(pos) < 0.035 && Math.abs(tilt) < 0.08;
      if (lv !== isLevel) { isLevel = lv; setLevel(lv); }
      if (visible) raf = requestAnimationFrame(tick);
    }
    return () => { cancelAnimationFrame(raf); io.disconnect(); host.removeEventListener("pointermove", m); };
  }, []);
  return (
    <div ref={bar} className="lv relative" role="img" aria-label="A spirit level with the Phoenix Remodel mark">
      <div className="lv-body relative flex h-[66px] items-center md:h-[92px]">
        <span className="lv-cap left-0"><Mark className="h-[62%] w-auto" /></span>
        <span className="lv-vial absolute left-1/2 top-1/2 h-[44%] w-[min(46%,420px)] -translate-x-1/2 -translate-y-1/2">
          <span className="lv-line left-[calc(50%-34px)]" /><span className="lv-line left-[calc(50%+30px)]" />
          <span className="lv-bubble absolute top-1/2 h-[64%] w-[56px] -translate-x-1/2 -translate-y-1/2" />
        </span>
        <span className="lv-read absolute right-[13%] top-1/2 hidden -translate-y-1/2 font-mono text-[13px] uppercase tracking-[.1em] text-ink/70 md:block">{level ? "Level" : "Out of level"}</span>
        <span className="lv-cap right-0"><Mark className="h-[62%] w-auto" /></span>
      </div>
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="wrap relative pt-16 md:pt-24">
        <SpiritLevel />
        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="font-display text-[48px] font-bold leading-[0.98] tracking-[-.02em] md:text-[72px]">Square, plumb<br /><span className="text-orange">and level.</span></p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Magnetic><a href="#estimate" className="btn btn-orange">Request an estimate</a></Magnetic>
              <Magnetic><a href={FACTS.phoneHref} className="btn btn-light">{FACTS.phone}</a></Magnetic>
            </div>
          </div>
          <div className="text-[16px] leading-[1.75]">
            <p className="mb-3 font-mono text-[12px] uppercase tracking-[.1em] text-paper/70">Trades</p>
            {SERVICES.map((s) => <FakeLink key={s.slug} href={s.href} className="block py-0.5 no-underline hover:text-orange">{s.title}</FakeLink>)}
          </div>
          <div className="text-[16px] leading-[1.75]">
            <p className="mb-3 font-mono text-[12px] uppercase tracking-[.1em] text-paper/70">Office</p>
            <a href={FACTS.phoneHref} className="block font-mono text-[24px] no-underline hover:text-orange">{FACTS.phone}</a>
            <a href={`mailto:${FACTS.email}`} className="mt-1 block no-underline hover:text-orange">{FACTS.email}</a>
            <a href={FACTS.maps} target="_blank" rel="noopener" className="block text-paper/75 no-underline hover:text-paper">{FACTS.street}<br />{FACTS.city}</a>
            <p className="mt-3 text-paper/75">Bonded, licensed and insured · KB2</p>
          </div>
        </div>
      </div>
      <div className="relative mt-14 border-t border-paper/15">
        <div className="wrap flex flex-col gap-1.5 py-5 text-[14px] text-paper/70 md:flex-row md:flex-wrap md:justify-between">
          <span>© {year} {FACTS.name}. {FACTS.tagline}.</span>
          <span>Design concept for portfolio purposes only. Not the official website of Phoenix Remodel.</span>
          <span>Concept design by <a href={PREVIEW_OWNER.url} className="no-underline hover:text-orange">{PREVIEW_OWNER.name}</a></span>
          {PREVIEW_MODE && <span className="w-full">Design preview. All images and design © {PREVIEW_OWNER.name} until purchase.</span>}
        </div>
      </div>
    </footer>
  );
}

/** Loader: the blade runs out across the screen to 40 feet, snaps back into the case, the sheet slides away. */
export function Loader() {
  return (
    <div className="ld-sheet" aria-hidden="true">
      <div className="ld-row">
        <div className="ld-case"><Mark className="h-[56%] w-auto" /></div>
        <div className="ld-blade" />
      </div>
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
