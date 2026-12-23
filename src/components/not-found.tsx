import { Link } from "@tanstack/react-router";
import { FACTS } from "@/lib/facts";

// 404: the tape stops at 404 inches. Somebody measured wrong.
export function NotFound() {
  return (
    <section className="relative overflow-hidden bg-paper">
      <div className="grid-paper pointer-events-none absolute inset-0" />
      <div className="wrap relative py-16 md:py-24">
        <p className="kicker text-orange-d">Error 404</p>
        <h1 className="mt-3 text-[64px] leading-[0.95] md:text-[120px]">Off by <span className="text-orange-d">a few feet.</span></h1>
        <p className="mt-6 max-w-[46ch] text-[18px] text-grey">This page isn't where we measured it. Head back to the homepage, or call <a href={FACTS.phoneHref} className="text-ink underline">{FACTS.phone}</a> and talk to a person.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="btn btn-ink">Back to the homepage</Link>
          <a href={`mailto:${FACTS.email}`} className="btn btn-outline">Email us</a>
        </div>
        <div className="nf-tape relative mt-14 h-[56px]" aria-hidden="true">
          <span className="nf-blade absolute inset-y-0 left-0" />
          <span className="nf-flag absolute bottom-full font-mono text-[13px]">404″ ≠ the page you wanted</span>
        </div>
      </div>
    </section>
  );
}
