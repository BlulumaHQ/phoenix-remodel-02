import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Tape } from "@/components/tape";
import { FakeLink } from "@/components/fake-link";
import { Magnetic } from "@/components/parts/motion";
import { FACTS, PHOTOS } from "@/lib/facts";

// Hero 工廠 v2 — L02 statement top / art band below (photos: words bottom-left) · B custom "the tape"
// (a tape measure across the hero: the blade follows the cursor out of a case wearing the client's mark,
// facts hang at their foot marks, it snaps back when let go, click locks it; phones drag or watch it run)
// · R custom tape pull (photo unrolled behind an orange blade) / folding rule (five bands unfold) / level bubble (circle)
// · T custom tick-in letters / words slide from a mask / lines drop · C custom ruler with a sliding marker and foot labels.
// Heights (品味總管 §1): phone max(620, min(700, 100svh−header−40)); tablet min(72svh, 680);
// laptop/desktop max(520, min(80svh, 750, 100svh−header−100)).
const HERO_H =
  "h-[max(620px,min(700px,calc(100svh-104px)))] md:h-[min(72svh,680px)] lg:h-[max(520px,min(80svh,750px,calc(100svh-178px)))]";

type Reveal = "none" | "pull" | "fold" | "level";
type Fx = "tick" | "slide" | "drop";
type Slide = { key: string; img?: string; alt?: string; pos?: string; reveal: Reveal; fx: Fx; kicker: string; title: string[]; body: string; ctas: ReactNode; mark: string; tab: string };

const SLIDES: Slide[] = [
  {
    key: "tape", reveal: "none", fx: "tick", mark: "0′", tab: "Start",
    kicker: "Commercial & residential contractors · Phoenix, AZ",
    title: ["Measured twice.", "Built once."],
    body: `Remodels, tenant improvements and new construction across the Phoenix Metro, from one locally owned general contractor with ${FACTS.years}+ years on the job.`,
    ctas: (
      <>
        <Magnetic><a href="#estimate" className="btn btn-ink">Request an estimate</a></Magnetic>
        <Magnetic><a href={FACTS.phoneHref} className="btn btn-outline">{FACTS.phone}</a></Magnetic>
      </>
    ),
  },
  {
    key: "office", img: PHOTOS.office.src, alt: PHOTOS.office.alt, pos: "50% 55%", reveal: "pull", fx: "slide", mark: "10′", tab: "Remodels",
    kicker: "Commercial remodels",
    title: ["Offices that work", "the day you move in."],
    body: "Tenant improvements, design build, flooring, plumbing and electrical, managed by one general contractor.",
    ctas: (
      <>
        <FakeLink href="/commercial-remodel" className="btn btn-orange">Commercial remodels</FakeLink>
        <a href="#estimate" className="btn btn-light">Request an estimate</a>
      </>
    ),
  },
  {
    key: "site", img: PHOTOS.site.src, alt: PHOTOS.site.alt, pos: "50% 50%", reveal: "fold", fx: "drop", mark: "20′", tab: "New builds",
    kicker: "New construction",
    title: ["From permit", "to punch list."],
    body: "Ground-up commercial construction with the designs, plans, permits and material selections handled in-house.",
    ctas: (
      <>
        <FakeLink href="/new-construction" className="btn btn-orange">New construction</FakeLink>
        <a href="#estimate" className="btn btn-light">Request an estimate</a>
      </>
    ),
  },
  {
    key: "fence", img: "/images/commercial-iron-fencing-phoenix.webp", alt: "Black iron fence along a commercial walkway", pos: "50% 50%", reveal: "level", fx: "tick", mark: "30′", tab: "Details",
    kicker: "Fencing · painting · insulation",
    title: ["The details,", "done in-house."],
    body: "Iron, steel and aluminum fencing, block walls, interior and exterior painting and spray foam insulation.",
    ctas: (
      <>
        <FakeLink href="/commercial-fencing" className="btn btn-orange">Fencing</FakeLink>
        <a href="#scope" className="btn btn-light">All six trades</a>
      </>
    ),
  },
];

const DUR = 7500;
const BANDS = 5;

function Title({ lines, fx, main, light }: { lines: string[]; fx: Fx; main: boolean; light: boolean }) {
  const Tag = main ? "h1" : "h2";
  let n = 0;
  return (
    <Tag className={`hx hx-${fx} ${main ? "text-[clamp(50px,7vw,108px)]" : "text-[clamp(44px,5.6vw,88px)]"} leading-[0.95]`}>
      {lines.map((l, li) => (
        <span key={li} className={`block ${li === lines.length - 1 ? (light ? "text-orange" : "text-orange-d") : ""} ${fx !== "tick" ? "overflow-hidden pb-[.08em]" : ""}`}>
          {fx === "drop" ? (
            <span className="hx-p inline-block" style={{ ["--i" as string]: li }}>{l}</span>
          ) : fx === "slide" ? (
            l.split(" ").map((w, wi) => <span key={wi} className="hx-p inline-block pr-[.24em]" style={{ ["--i" as string]: n++ }}>{w}</span>)
          ) : (
            l.split(" ").map((w, wi) => (
              <span key={wi} className="inline-block whitespace-nowrap pr-[.24em]">
                {w.split("").map((c, ci) => <span key={ci} className="hx-p inline-block" style={{ ["--i" as string]: n++ }}>{c}</span>)}
              </span>
            ))
          )}
        </span>
      ))}
    </Tag>
  );
}

export function Hero() {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const go = useCallback((n: number) => setCur((n + SLIDES.length) % SLIDES.length), []);
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true); }, []);
  useEffect(() => {
    window.clearTimeout(timer.current);
    if (paused) return;
    timer.current = window.setTimeout(() => go(cur + 1), cur === 0 ? DUR + 3000 : DUR);
    return () => window.clearTimeout(timer.current);
  }, [cur, paused, go]);

  return (
    <section className={`hero relative isolate overflow-hidden bg-paper text-ink ${HERO_H}`} aria-roledescription="carousel" aria-label="Phoenix Remodel" onFocusCapture={() => setPaused(true)}>
      <div className="grid-paper pointer-events-none absolute inset-0" />
      {SLIDES.map((s, i) => {
        const on = i === cur;
        const photo = !!s.img;
        return (
          <div key={s.key} className={`slide absolute inset-0 ${on ? "is-on" : ""}`} aria-hidden={!on} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${SLIDES.length}`}>
            {photo ? (
              <div className={`rv rv-${s.reveal} absolute inset-0 bg-ink`}>
                {s.reveal === "fold" ? (
                  <div className="absolute inset-0 flex flex-col">
                    {Array.from({ length: BANDS }, (_, k) => (
                      <div key={k} className="rv-band relative flex-1 overflow-hidden" style={{ ["--k" as string]: k, transformOrigin: k % 2 ? "bottom" : "top" }}>
                        <img src={s.img} alt={k === 0 ? s.alt : ""} className="absolute left-0 w-full max-w-none object-cover" style={{ height: `${BANDS * 100}%`, top: `${-k * 100}%`, objectPosition: s.pos }} loading="lazy" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <img src={s.img} alt={s.alt} className="rv-img absolute inset-0 h-full w-full object-cover" style={{ objectPosition: s.pos }} loading={i === 1 ? "eager" : "lazy"} />
                )}
                {s.reveal === "pull" && <span className="rv-blade absolute inset-y-0 w-[34px]" aria-hidden="true" />}
                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(30,31,31,.94)_0%,rgba(30,31,31,.78)_40%,rgba(30,31,31,.1)_78%)] md:bg-[linear-gradient(20deg,rgba(30,31,31,.94)_0%,rgba(30,31,31,.72)_38%,rgba(30,31,31,0)_70%)]" />
              </div>
            ) : (
              <div className="absolute inset-x-0 bottom-[64px] h-[45%] md:bottom-[70px] md:h-[46%]">
                <div className="wrap h-full">{(on || i === 0) && <Tape />}</div>
              </div>
            )}
            <div className={`wrap relative flex h-full flex-col ${photo ? "justify-end pb-[92px] md:pb-[100px]" : "justify-start pt-[34px] md:pt-[52px] lg:pt-[60px]"}`}>
              <div className={photo ? "max-w-[680px] text-paper" : "max-w-[900px]"}>
                <p className={`hin kicker ${photo ? "text-orange" : "text-orange-d"}`} style={{ ["--i" as string]: 0 }}>{s.kicker}</p>
                <div className="mt-3"><Title lines={s.title} fx={s.fx} main={i === 0} light={photo} /></div>
                <div className={`flex flex-col gap-5 ${photo ? "" : "lg:flex-row lg:items-end lg:gap-10"}`}>
                  <p className={`hin mt-4 max-w-[48ch] text-[17px] leading-[1.55] md:text-[18px] ${photo ? "text-paper/90" : "text-grey"}`} style={{ ["--i" as string]: 2 }}>{s.body}</p>
                  <div className="hin hero-ctas flex shrink-0 flex-wrap gap-3" style={{ ["--i" as string]: 3 }}>{s.ctas}</div>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Controls: a ruler with a sliding marker; each slide sits at a foot mark */}
      <div className="wrap pointer-events-none absolute inset-x-0 bottom-0 z-10 pb-4 md:pb-5">
        <div className={`ruler pointer-events-auto relative flex h-11 items-stretch ${cur ? "on-photo" : ""}`} role="tablist" aria-label="Choose slide">
          <span className="ruler-marker absolute top-0 h-full" style={{ left: `${(cur / SLIDES.length) * 100}%`, width: `${100 / SLIDES.length}%` }} aria-hidden="true">
            <span className="ruler-fill absolute inset-y-0 left-0 block" style={{ animationDuration: `${cur === 0 ? DUR + 3000 : DUR}ms`, animationPlayState: paused ? "paused" : "running" }} key={`f${cur}`} />
          </span>
          {SLIDES.map((s, i) => (
            <button key={s.key} role="tab" aria-selected={i === cur} aria-label={`Slide ${i + 1}: ${s.kicker}`} onClick={() => { go(i); setPaused(true); }} className="ruler-seg relative flex-1 text-left">
              <span className="absolute left-2 top-1/2 -translate-y-1/2 font-mono text-[12px]">{s.mark}<span className="ml-2 hidden md:inline">{s.tab}</span></span>
            </button>
          ))}
          <button className="ruler-btn" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play slides" : "Pause slides"}><span aria-hidden="true" className="text-[12px]">{paused ? "▶" : "❚❚"}</span></button>
        </div>
      </div>
    </section>
  );
}
