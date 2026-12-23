import { useEffect, useRef, useState, type FormEvent } from "react";
import { Hero } from "@/components/hero";
import { FakeLink } from "@/components/fake-link";
import { Hammer, Mark, markDataUri } from "@/components/logo";
import { Magnetic } from "@/components/parts/motion";
import { AREAS, FACTS, ONE_ROOF, SERVICES, WHY } from "@/lib/facts";
import { useContact } from "@/lib/use-contact";

function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.classList.add("is-in"); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return ref;
}

function Count({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(to);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setV(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => { const k = Math.min(1, (t - t0) / 1200); setV(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref} className="tabular-nums">{prefix}{v}{suffix}</span>;
}

/* 1 · Dimensions: four numbers, each with its own dimension line that draws itself */
function Dimensions() {
  const ref = useInView<HTMLDivElement>(0.35);
  const items = [
    { n: <Count to={FACTS.years} suffix="+" />, l: "years of construction and remodeling" },
    { n: <Count to={FACTS.kb2} prefix="$" suffix="M" />, l: "build-outs covered by KB2 licensing" },
    { n: <Count to={AREAS.length} />, l: "cities across Arizona" },
    { n: <Count to={SERVICES.length} />, l: "trades under one contract" },
  ];
  return (
    <section className="relative bg-paper py-16 md:py-20">
      <div ref={ref} className="wrap dims grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
        {items.map((it, i) => (
          <div key={i} className="dim" style={{ ["--i" as string]: i }}>
            <p className="font-display text-[64px] font-bold leading-none tracking-[-.03em] md:text-[84px]">{it.n}</p>
            <span className="dim-line mt-4 block" aria-hidden="true" />
            <p className="mt-3 max-w-[22ch] font-mono text-[13px] uppercase leading-[1.5] tracking-[.04em] text-grey">{it.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* 2 · Scope sheet: the six trades as rows of an estimate sheet; the row's photo follows the cursor */
function Scope() {
  const box = useRef<HTMLDivElement>(null);
  const pic = useRef<HTMLDivElement>(null);
  const [hot, setHot] = useState<number | null>(null);
  useEffect(() => {
    const el = box.current!; const p = pic.current!;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const loop = () => { x += (tx - x) * (reduce ? 1 : 0.16); y += (ty - y) * (reduce ? 1 : 0.16); p.style.transform = `translate(${x}px,${y}px) rotate(${((tx - x) * 0.04).toFixed(2)}deg)`; raf = requestAnimationFrame(loop); };
    const m = (e: PointerEvent) => { const b = el.getBoundingClientRect(); tx = e.clientX - b.left + 28; ty = e.clientY - b.top - 120; };
    el.addEventListener("pointermove", m); raf = requestAnimationFrame(loop);
    return () => { el.removeEventListener("pointermove", m); cancelAnimationFrame(raf); };
  }, []);
  return (
    <section id="scope" className="relative bg-paper pb-24 md:pb-32">
      <div className="wrap">
        <div className="grid gap-6 border-t-2 border-ink pt-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <p className="kicker text-orange-d">Scope of work</p>
            <h2 className="mt-3 text-[48px] leading-[0.98] md:text-[80px]">Six trades.<br /><span className="text-orange-d">One contract.</span></h2>
          </div>
          <p className="max-w-[46ch] text-[18px] text-grey lg:justify-self-end">From the first wall to the fence at the curb, each trade runs through one licensed general contractor, so nothing falls between two companies.</p>
        </div>
        <div ref={box} className="relative mt-12" onPointerLeave={() => setHot(null)}>
          <div ref={pic} className={`scope-pic pointer-events-none absolute left-0 top-0 z-20 hidden w-[300px] lg:block ${hot === null ? "opacity-0" : "opacity-100"}`} aria-hidden="true">
            {SERVICES.map((s, i) => <img key={s.slug} src={s.img} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${hot === i ? "opacity-100" : "opacity-0"}`} />)}
          </div>
          <div className="scope-head hidden grid-cols-[90px_1.1fr_1.6fr_150px] gap-6 bg-ink px-5 py-3 font-mono text-[12px] uppercase tracking-[.08em] text-paper/80 md:grid">
            <span>Item</span><span>Trade</span><span>Includes</span><span className="text-right">Details</span>
          </div>
          <ol>
            {SERVICES.map((s, i) => (
              <li key={s.slug} onPointerEnter={() => setHot(i)}>
                <FakeLink href={s.href} className="scope-row group grid grid-cols-[64px_1fr] gap-x-4 gap-y-2 border-b border-ink/20 px-1 py-6 no-underline md:grid-cols-[90px_1.1fr_1.6fr_150px] md:items-center md:gap-6 md:px-5">
                  <span className="font-mono text-[14px] text-orange-d md:text-[15px]">{String(i + 1).padStart(2, "0")}.00</span>
                  <span className="font-display text-[32px] font-bold leading-[1.02] tracking-[-.01em] md:text-[40px]">{s.title}</span>
                  <span className="col-span-2 text-[16px] leading-[1.55] text-grey md:col-span-1">
                    <img src={s.img} alt="" loading="lazy" className="mb-3 aspect-[16/9] w-full object-cover md:hidden" />
                    {s.short}
                  </span>
                  <span className="col-span-2 inline-flex items-center gap-2 text-[16px] font-semibold md:col-span-1 md:justify-self-end">Details<span className="scope-arrow" aria-hidden="true">→</span></span>
                </FakeLink>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* 3 · Charcoal slab: one contractor, one number; the process as flags on a tape */
function OneContract() {
  const ref = useInView<HTMLDivElement>(0.3);
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-paper md:py-28">
      <div className="pointer-events-none absolute -bottom-[18%] -right-[8%] w-[46%] max-w-[620px] opacity-[.06] max-md:w-[90%]" aria-hidden="true"><Mark mono="#F3F2EF" className="h-auto w-full" /></div>
      <div className="wrap relative grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <p className="kicker text-orange">Under one roof</p>
          <h2 className="mt-3 text-[48px] leading-[0.98] md:text-[80px]">One contractor.<br /><span className="text-orange">One number.</span></h2>
          <a href={FACTS.phoneHref} className="mt-8 inline-block font-mono text-[30px] text-paper no-underline hover:text-orange md:text-[40px]">{FACTS.phone}</a>
          <ul className="mt-10 space-y-4">
            {WHY.map((w) => (
              <li key={w} className="flex gap-4 text-[17px] leading-snug text-paper/90"><Hammer color="#DA752E" className="mt-1 h-[18px] w-[20px] shrink-0" />{w}</li>
            ))}
          </ul>
        </div>
        <div ref={ref} className="process self-center">
          <p className="font-mono text-[13px] uppercase tracking-[.08em] text-paper/70">How a job runs</p>
          <div className="relative mt-16">
            <span className="process-tape absolute left-0 right-0 top-0 h-[34px]" aria-hidden="true" />
            <ol className="relative grid grid-cols-5">
              {ONE_ROOF.map((s, i) => (
                <li key={s} className="process-flag" style={{ ["--i" as string]: i }}>
                  <span className="process-pin block" aria-hidden="true" />
                  <span className="mt-4 block font-mono text-[12px] text-orange">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-1 block font-display text-[14px] font-bold leading-tight sm:text-[20px] xl:text-[24px]">{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-12 max-w-[44ch] text-[17px] text-paper/80">Designs, plans, permits and material selections stay in-house, so the people who drew it are the people who build it.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic><a href="#estimate" className="btn btn-orange">Start with an estimate</a></Magnetic>
            <Magnetic><FakeLink href="/about-us" className="btn btn-light">About us</FakeLink></Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 4 · Service area: the 18 cities as embossed label tape on a pegboard of hammer marks */
function Areas() {
  const ref = useInView<HTMLUListElement>(0.2);
  return (
    <section className="relative overflow-hidden bg-paper2 py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: markDataUri("#1E1F1F", 0.05), backgroundSize: "54px 48px", backgroundPosition: "center" }} />
      <div className="wrap relative grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <div>
          <p className="kicker text-orange-d">Service area</p>
          <h2 className="mt-3 text-[48px] leading-[0.98] md:text-[80px]">Flagstaff<br />to <span className="text-orange-d">Tucson.</span></h2>
          <p className="mt-6 max-w-[42ch] text-[18px] text-grey">Fast, friendly, detailed estimates across the Phoenix Metro Area and beyond. Office on N Tatum Blvd in Phoenix.</p>
          <div className="mt-8"><Magnetic><FakeLink href="/service-areas" className="btn btn-ink">All service areas</FakeLink></Magnetic></div>
        </div>
        <ul ref={ref} className="labels flex flex-wrap gap-x-3 gap-y-4">
          {AREAS.map((a, i) => <li key={a} className="label" style={{ ["--i" as string]: i, ["--r" as string]: `${((i * 37) % 7) - 3}deg` }}>{a}</li>)}
        </ul>
      </div>
    </section>
  );
}

/* 5 · Estimate request, set out like a work order */
function Estimate() {
  const { state, send } = useContact();
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const type = String(f.get("type") || "");
    send({ name: f.get("name"), email: f.get("email"), phone: f.get("phone"), message: `${type ? `Project: ${type}\n` : ""}${f.get("message") || ""}`, company_website: f.get("company_website") });
  };
  return (
    <section id="estimate" className="relative bg-paper py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="kicker text-orange-d">Estimate request</p>
          <h2 className="mt-3 text-[48px] leading-[0.98] md:text-[80px]">Give us the<br /><span className="text-orange-d">measurements.</span></h2>
          <p className="mt-6 max-w-[42ch] text-[18px] text-grey">A few lines about the space, the timing and the trade. We will come back with a detailed estimate and next steps.</p>
          <dl className="mt-10 grid gap-5 border-t border-ink/25 pt-6 text-[17px]">
            <div><dt className="font-mono text-[12px] uppercase tracking-[.08em] text-grey">Call</dt><dd><a href={FACTS.phoneHref} className="font-display text-[34px] font-bold no-underline hover:text-orange-d">{FACTS.phone}</a></dd></div>
            <div><dt className="font-mono text-[12px] uppercase tracking-[.08em] text-grey">Email</dt><dd><a href={`mailto:${FACTS.email}`} className="font-semibold no-underline hover:text-orange-d">{FACTS.email}</a></dd></div>
            <div><dt className="font-mono text-[12px] uppercase tracking-[.08em] text-grey">Office</dt><dd><a href={FACTS.maps} target="_blank" rel="noopener" className="no-underline hover:text-orange-d">{FACTS.street}, {FACTS.city}</a></dd></div>
          </dl>
        </div>
        <div className="workorder relative">
          <div className="flex items-center justify-between border-b-2 border-ink px-6 py-4 md:px-9">
            <p className="font-display text-[24px] font-bold">Work order</p>
            <Mark className="h-9 w-auto" />
          </div>
          {state === "done" ? (
            <div className="grid min-h-[380px] place-items-center p-8 text-center">
              <div>
                <p className="font-display text-[44px] font-bold leading-none">Received.</p>
                <p className="mt-3 text-[17px] text-grey">Thanks. The team will be in touch. For anything urgent call {FACTS.phone}.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-x-6 gap-y-5 p-6 sm:grid-cols-2 md:p-9">
              <label className="wfield">Name<input name="name" required autoComplete="name" /></label>
              <label className="wfield">Phone<input name="phone" type="tel" autoComplete="tel" /></label>
              <label className="wfield sm:col-span-2">Email<input name="email" type="email" required autoComplete="email" /></label>
              <fieldset className="sm:col-span-2">
                <legend className="mb-3 text-[15px] font-semibold">Trade</legend>
                <div className="flex flex-wrap gap-2">
                  {[...SERVICES.map((s) => s.title), "Not sure yet"].map((t) => (
                    <label key={t} className="chip"><input type="radio" name="type" value={t} className="sr-only" /><span>{t}</span></label>
                  ))}
                </div>
              </fieldset>
              <label className="wfield sm:col-span-2">Scope<textarea name="message" rows={4} required placeholder="Location, size, timing" /></label>
              <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                <Magnetic><button type="submit" className="btn btn-orange" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send the work order"}</button></Magnetic>
                {state === "error" && <p className="text-[15px] font-semibold text-[#9B2C1C]">That didn't send. Please call {FACTS.phone}.</p>}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/** One tape runs down the left edge of the whole page and fills as you scroll. */
function PageTape() {
  const fill = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const f = fill.current!; const host = f.parentElement!.parentElement!;
    let raf = 0;
    const upd = () => { raf = 0; const r = host.getBoundingClientRect(); const k = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height)); f.style.transform = `scaleY(${k.toFixed(4)})`; };
    const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
    upd(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  return (
    <div className="page-tape pointer-events-none absolute bottom-0 left-0 top-0 z-[5] w-[14px] md:w-[22px]" aria-hidden="true">
      <span ref={fill} className="page-tape-fill absolute inset-0 origin-top" />
    </div>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <div className="relative">
        <PageTape />
        <Dimensions />
        <Scope />
        <OneContract />
        <Areas />
        <Estimate />
      </div>
    </>
  );
}
