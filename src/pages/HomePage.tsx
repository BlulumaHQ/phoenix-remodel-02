import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { AREAS, SERVICES, SITE } from "@/lib/site";
import heroImg from "@/assets/hero-commercial.jpg";
import teamImg from "@/assets/about-team.jpg";
import newBuildImg from "@/assets/services-newconstruction.jpg";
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

// Hero工廠 H10 Editorial Cover — magazine-cover layout: issue strip, huge condensed cover line, cover captions.
// Sticky header = amber bar + 80px nav (117px measured on tablet/desktop, 145px on phones where the bar wraps).
// phone: max(440,min(560,100svh-145-120)) · tablet portrait: min(70svh,640) · laptop/desktop: min(80svh,750,100svh-117-64), never <460.
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-265px)))] md:h-[min(70svh,640px)] lg:h-[max(460px,min(80svh,750px,calc(100svh-181px)))]";

function IssueStrip({ no, section }: { no: string; section: string }) {
  return (
    <div data-hero-in className="flex items-center justify-between gap-4 border-b border-bone/25 pb-3 font-display text-xs font-bold uppercase tracking-[0.22em] text-bone/80 md:text-sm">
      <span><span className="text-amber">No. {no}</span> · {section}</span>
      <span className="hidden sm:inline">Phoenix Metro · Arizona</span>
      <span className="hidden lg:inline">KB2 licensed · up to $6M</span>
    </div>
  );
}

function Cover({
  no, section, kicker, title, main = false, caption, cta, aside,
}: {
  no: string; section: string; kicker: string; title: ReactNode; main?: boolean;
  caption: string; cta: { label: string; to: string }; aside?: ReactNode;
}) {
  const H = main ? "h1" : "h2";
  return (
    <div className="wrap flex h-full flex-col pb-16 pt-6 md:pt-8">
      <IssueStrip no={no} section={section} />
      <div className="flex flex-1 flex-col justify-end gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div className="flex flex-col gap-4 md:gap-5">
          <span data-hero-in className="kicker !text-base md:!text-lg">{kicker}</span>
          <H data-hero-title className="display text-[clamp(54px,10.5vw,168px)] !leading-[0.84] tracking-[-0.01em] text-bone">{title}</H>
          <div data-hero-in className="flex flex-wrap gap-3 pt-2">
            <Link to={cta.to} className="btn-amber">{cta.label}</Link>
            <a href={SITE.phoneHref} className="btn-ghost max-sm:hidden">{SITE.phone}</a>
          </div>
        </div>
        <div data-hero-in className="hidden max-w-[300px] shrink-0 flex-col gap-4 border-l-4 border-amber pl-5 lg:flex">
          {aside}
          <p className="text-[15px] leading-snug text-[#D6D1C7]">{caption}</p>
        </div>
      </div>
    </div>
  );
}

const CoverLine = ({ n, label }: { n: string; label: string }) => (
  <div className="flex items-baseline gap-3">
    <span className="font-display text-[44px] font-extrabold leading-none text-amber">{n}</span>
    <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-bone/85">{label}</span>
  </div>
);

const SLIDES: HeroSlide[] = [
  {
    kind: "designed", canvas: "none", reveal: "fade", textFx: "chars",
    content: (
      <Cover
        main no="40" section="The Commercial Construction Issue" kicker="Arizona’s Commercial Contractors"
        title={<>Built right.<br /><span className="outline-amber">Built on time.</span></>}
        caption="Commercial remodeling, office build-outs and new construction across the Phoenix Metro. Fully bonded, licensed and insured."
        aside={<><CoverLine n="40+" label="Years building" /><CoverLine n="KB2" label="Up to $6M projects" /></>}
        cta={{ label: "Get a Free Estimate", to: "/contact" }}
      />
    ),
  },
  {
    kind: "photo", src: heroImg, alt: "Crew on an office build-out in Phoenix with desert views", reveal: "zoom", textFx: "words",
    content: (
      <Cover
        no="41" section="Feature · Commercial Remodels" kicker="Tenant improvements · design build"
        title={<>The build-out<br /><span className="text-amber">issue.</span></>}
        caption="On the cover: an office build-out in progress. Flooring, plumbing, electrical and finishes under one general contractor."
        cta={{ label: "Commercial Remodels", to: "/commercial-remodel" }}
      />
    ),
  },
  {
    kind: "photo", src: newBuildImg, alt: "Steel frame of a new commercial building going up in Phoenix", reveal: "slices", textFx: "lines",
    content: (
      <Cover
        no="42" section="Feature · New Construction" kicker="From steel frame to keys"
        title={<>Ground<br /><span className="outline-amber">up.</span></>}
        caption="Ground-up commercial buildings, custom homes and complete build-outs, with plans, permits and materials handled in-house."
        cta={{ label: "New Construction", to: "/new-construction" }}
      />
    ),
  },
  {
    kind: "photo", src: landscapeImg, alt: "Desert landscaping lit at dusk outside a commercial plaza", reveal: "shutters", textFx: "blur",
    content: (
      <Cover
        no="43" section="Feature · Landscape Design" kicker="Desert-native planting · hardscape"
        title={<>Desert<br /><span className="text-amber">modern.</span></>}
        caption="Desert-native planting and modern hardscaping for commercial and residential properties, finished to match the build."
        cta={{ label: "Landscape Design", to: "/commercial-and-residential-landscaping" }}
      />
    ),
  },
];

function HeroSlider() {
  return (
    <HeroStage
      slides={SLIDES}
      className={`bg-coal ${HERO_H}`}
      overlay="linear-gradient(0deg, rgba(18,18,18,.92) 0%, rgba(18,18,18,.45) 45%, rgba(18,18,18,.55) 100%), linear-gradient(90deg, rgba(18,18,18,.6), rgba(18,18,18,0) 70%)"
      designedBg="linear-gradient(90deg, rgba(46,46,46,.55) 1px, transparent 1px) 0 0 / 80px 80px, linear-gradient(0deg, rgba(46,46,46,.55) 1px, transparent 1px) 0 0 / 80px 80px, radial-gradient(90% 90% at 85% 15%, #2a2418 0%, #1C1C1C 45%, #121212 100%)"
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
