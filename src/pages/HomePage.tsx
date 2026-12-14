import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { AREAS, SERVICES, SITE } from "@/lib/site";
import heroImg from "@/assets/hero-commercial.jpg";
import teamImg from "@/assets/about-team.jpg";
import newConstructionImg from "@/assets/services-newconstruction.jpg";
import landscapeImg from "@/assets/services-landscape.jpg";
import type { ReactNode } from "react";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";

const STATS = [
  { value: "40+", label: "Years construction experience" },
  { value: "KB2", label: "Licensed for projects up to $6M" },
  { value: "B·L·I", label: "Bonded, licensed & insured" },
  { value: "AZ", label: "Locally owned & operated" },
];

const WHY = [
  "40+ years of construction and remodeling in the Phoenix Metro Area",
  "Fully bonded, licensed and insured — KB2 licensing for build-outs up to $6 million",
  "Locally owned and operated general contractor with a full range of services",
  "Creative quality designs, plans, permits and material selections all under one roof",
];

/* ---------- HERO — H10 Editorial Cover ----------
   Each slide is a magazine cover: ruled issue bar, huge condensed cover line, cover-line teasers.
   Header is sticky (amber bar + 80px nav), so the hero sits below it. */
const HERO_H = "h-[max(460px,min(560px,calc(100svh-256px)))] md:h-[min(70svh,660px)] lg:h-[max(520px,min(80svh,750px,calc(100svh-176px)))]";

const COVER_LINES = [
  { n: "02", t: "Office build-outs", to: "/commercial-remodel" },
  { n: "03", t: "Ground-up builds", to: "/new-construction" },
  { n: "04", t: "Desert landscape", to: "/commercial-and-residential-landscaping" },
];

function Cover({ issue, section, kicker, title, body, main = false, primary, secondary }: {
  issue: string; section: string; kicker: string; title: ReactNode; body: string; main?: boolean;
  primary: { label: string; to: string }; secondary?: { label: string; to: string };
}) {
  const H = main ? "h1" : "h2";
  const btn = "max-md:px-5 max-md:py-3 max-md:text-base";
  return (
    <div className="wrap flex h-full flex-col pb-16 pt-6 md:pt-8">
      {/* issue bar */}
      <div data-hero-in className="flex items-center gap-4 border-y border-bone/30 py-2 font-display text-xs font-bold uppercase tracking-[0.22em] text-bone/85 md:text-sm">
        <span className="text-amber">No. {issue}</span>
        <span className="h-px flex-1 bg-bone/25" />
        <span className="hidden sm:inline">Phoenix Remodel · The Commercial Issue</span>
        <span className="h-px flex-1 bg-bone/25 max-sm:hidden" />
        <span>{section}</span>
      </div>

      <div className="flex flex-1 flex-col justify-center">
        <span data-hero-in className="kicker max-md:text-base">{kicker}</span>
        <H data-hero-title className="display mt-2 max-w-[1100px] text-[clamp(50px,9.6vw,150px)] text-bone md:mt-3">{title}</H>
      </div>

      <div className="grid items-end gap-6 lg:grid-cols-[1fr_340px] lg:gap-16">
        <div>
          <p data-hero-in className="max-w-[560px] text-base leading-relaxed max-sm:line-clamp-3 text-[#D6D1C7] md:text-lg">{body}</p>
          <div data-hero-in className="mt-5 flex flex-wrap gap-3 md:mt-7">
            <Link to={primary.to} className={`btn-amber ${btn}`}>{primary.label}</Link>
            {secondary ? <Link to={secondary.to} className={`btn-ghost ${btn}`}>{secondary.label}</Link>
              : <a href={SITE.phoneHref} className={`btn-ghost ${btn}`}>{SITE.phone}</a>}
          </div>
        </div>
        {/* cover lines (desktop) */}
        <ul data-hero-in className="hidden border-t-4 border-amber lg:block">
          {COVER_LINES.map((c) => (
            <li key={c.n} className="border-b border-bone/20">
              <Link to={c.to} className="flex items-baseline gap-4 py-3 font-display text-xl font-bold uppercase tracking-[0.06em] text-bone hover:text-amber">
                <span className="text-sm text-amber">{c.n}</span>{c.t}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const SLIDES: HeroSlide[] = [
  {
    kind: "designed", canvas: "none", reveal: "fade", textFx: "chars",
    content: <Cover main issue="01" section="Est. 40+ years" kicker="Arizona’s Commercial Contractors"
      title={<>Built right.<br /><span className="outline-amber">Built on time.</span></>}
      body="Commercial remodeling, office build-outs and new construction across the Phoenix Metro. 40+ years of experience, fully bonded, licensed and insured."
      primary={{ label: "Get a Free Estimate", to: "/contact" }} />,
  },
  {
    kind: "photo", src: heroImg, alt: "Crew on a commercial office build-out in Phoenix at sunset", reveal: "shutters", textFx: "lines",
    content: <Cover issue="02" section="Commercial Remodels" kicker="The build-out issue"
      title={<>Open by<br /><span className="text-amber">opening day.</span></>}
      body="Tenant improvements, office remodels and design-build. Plans, permits and materials handled under one roof."
      primary={{ label: "Commercial Remodels", to: "/commercial-remodel" }} secondary={{ label: "Free Estimate", to: "/contact" }} />,
  },
  {
    kind: "photo", src: newConstructionImg, alt: "Steel frame of a new commercial building in Phoenix", reveal: "diagonal", textFx: "words",
    content: <Cover issue="03" section="New Construction" kicker="KB2 licensed · up to $6M"
      title={<>From steel<br /><span className="text-amber">to keys.</span></>}
      body="Ground-up commercial buildings, restaurants and custom builds, licensed for projects up to six million dollars."
      primary={{ label: "New Construction", to: "/new-construction" }} />,
  },
  {
    kind: "photo", src: landscapeImg, alt: "Desert landscaping lit at dusk outside a commercial property", reveal: "circle", textFx: "blur",
    content: <Cover issue="04" section="Landscape & Exteriors" kicker="Curb appeal, built in"
      title={<>The last<br /><span className="text-amber">ten feet.</span></>}
      body="Desert-native planting, hardscape, iron fencing and exterior paint, so the property looks finished from the street."
      primary={{ label: "Landscape Design", to: "/commercial-and-residential-landscaping" }} secondary={{ label: "Start a Project", to: "/contact" }} />,
  },
];

function HeroSlider() {
  return (
    <HeroStage
      slides={SLIDES}
      className={`bg-coal ${HERO_H}`}
      overlay="linear-gradient(90deg, rgba(18,18,18,.92) 0%, rgba(18,18,18,.72) 50%, rgba(18,18,18,.35) 100%)"
      designedBg="linear-gradient(rgba(244,241,234,.045) 1px, transparent 1px) 0 0 / 48px 48px, linear-gradient(90deg, rgba(244,241,234,.045) 1px, transparent 1px) 0 0 / 48px 48px, radial-gradient(90% 80% at 85% 20%, #2a2418 0%, #121212 60%)"
      accent="#F2A900"
    />
  );
}

export default function HomePage() {
  useScrollReveal();
  const [feature, second, ...rest] = SERVICES;

  return (
    <>
      {/* HERO */}
      <HeroSlider />

      {/* STATS */}
      <section className="border-t-4 border-amber bg-steel">
        <div className="wrap grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col gap-1 border-iron py-9 pr-4 [&:not(:last-child)]:lg:border-r lg:px-6 lg:first:pl-0">
              <span className="font-display text-[52px] font-extrabold leading-none text-amber md:text-[64px]">{s.value}</span>
              <span className="text-[15px] text-ash">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 md:py-32">
        <div className="wrap flex flex-col gap-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="display text-[56px] md:text-[92px]">
              What we <span className="outline-amber">build</span>
            </h2>
            <p className="max-w-[420px] text-lg text-ash">
              A full range of custom construction services, from commercial remodels to ground-up builds.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {[feature, second].map((s, i) => (
              <Link
                key={s.path}
                to={s.path}
                className={`group relative flex min-h-[460px] items-end overflow-hidden ${i === 0 ? "lg:col-span-2" : ""}`}
              >
                <img src={s.img} alt={s.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/30 to-transparent" />
                <div className="relative flex flex-col gap-2 p-8">
                  {i === 0 && <span className="self-start bg-amber px-3 py-1 font-display text-base font-bold tracking-[0.1em] text-coal">CORE SERVICE</span>}
                  <span className="font-display text-[40px] font-extrabold uppercase leading-none md:text-[48px]">{s.title}</span>
                  <span className="max-w-[460px] text-base text-[#D6D1C7]">{s.short}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((s) => (
              <Link key={s.path} to={s.path} className="group flex flex-col bg-steel">
                <div className="overflow-hidden">
                  <img src={s.img} alt={s.title} className="h-[200px] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <span className="px-6 pb-1.5 pt-6 font-display text-[28px] font-bold uppercase leading-none group-hover:text-amber">{s.title}</span>
                <span className="px-6 pb-7 text-[15px] leading-snug text-ash">{s.short}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="bg-bone py-24 text-coal md:py-32">
        <div className="wrap grid items-center gap-16 lg:grid-cols-2">
          <div className="relative">
            <img src={teamImg} alt="Phoenix Remodel team reviewing plans" className="h-[420px] w-full object-cover md:h-[540px]" />
            <div className="absolute -bottom-4 -left-2 bg-amber px-7 py-5 font-display text-2xl font-extrabold uppercase leading-none md:-left-4">
              Design · Plans · Permits
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="display text-[52px] md:text-[80px]">Why Phoenix Remodel</h2>
            <p className="text-lg leading-relaxed text-[#4C4842]">
              A highly reputable Arizona general contractor delivering design-build and remodeling services — high-quality work at an affordable price, and peace of mind under one roof.
            </p>
            <ol className="flex flex-col border-t-2 border-coal">
              {WHY.map((w, i) => (
                <li key={w} className="flex gap-5 border-b border-[#D2CCC0] py-4 text-[17px] leading-snug">
                  <span className="font-display text-2xl font-extrabold text-[#9A6B00]">{String(i + 1).padStart(2, "0")}</span>
                  {w}
                </li>
              ))}
            </ol>
            <Link to="/about-us" className="btn-coal self-start">About Us</Link>
          </div>
        </div>
      </section>

      {/* AREAS */}
      <section className="py-24 md:py-32">
        <div className="wrap flex flex-col gap-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="display text-[52px] md:text-[80px]">
              Areas we <span className="text-amber">serve</span>
            </h2>
            <p className="max-w-[420px] text-lg text-ash">Fast, friendly, detailed estimates for any project across the Phoenix Metro Area and beyond.</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {AREAS.map((a) => (
              <span key={a} className="border border-iron px-5 py-3 font-display text-xl font-semibold uppercase tracking-[0.06em]">
                {a}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
