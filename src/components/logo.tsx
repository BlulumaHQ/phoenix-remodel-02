import { useId, type CSSProperties } from "react";
import { LOGO_GREY, LOGO_ORANGE, MARK_GREY, MARK_HAMMER, MARK_RECT, TAG, WORD_LETTERS, WORD_SHADOW } from "@/lib/logo-paths";

const R = MARK_RECT;

/**
 * The client's logo, traced 1:1. On dark grounds the letters turn bone white (a mechanical single-colour
 * swap, never a redraw); the orange shadow and the mark keep the logo's own colours.
 * Header animation (concept B): the square is measured out left to right, the hammer swings down,
 * the letters are revealed by a tape running across them and the orange shadow slides out last.
 */
export function Logo({ light = true, tag = false, animate = true, className = "" }: { light?: boolean; tag?: boolean; animate?: boolean; className?: string }) {
  const letter = light ? "#F3F2EF" : LOGO_GREY;
  return (
    <svg viewBox="0 7 748 103" className={`logo block h-auto overflow-visible ${animate ? "lg-in" : ""} ${className}`} role="img" aria-label="Phoenix Remodel">
      <g className="lg-mark">
        <rect x={R.x} y={R.y} width={R.w} height={R.h} fill={LOGO_ORANGE} className="lg-sq" />
        <path d={MARK_GREY} fill={light ? "#5A5B5B" : LOGO_GREY} fillRule="evenodd" className="lg-half" />
        <path d={MARK_HAMMER} fill="#fff" fillRule="evenodd" className="lg-hammer" />
      </g>
      <g className="lg-shadow" style={{ ["--dx" as string]: `${WORD_SHADOW.dx}px`, ["--dy" as string]: `${WORD_SHADOW.dy}px` }} transform={`translate(${WORD_SHADOW.dx} ${WORD_SHADOW.dy})`}>
        {WORD_LETTERS.map((d, i) => <path key={i} d={d} fill={LOGO_ORANGE} fillRule="evenodd" />)}
      </g>
      {WORD_LETTERS.map((d, i) => (
        <path key={i} d={d} fill={letter} fillRule="evenodd" className="lg-l" style={{ ["--d" as string]: `${0.5 + i * 0.045}s` }} />
      ))}
      {tag && <path d={TAG} fill={light ? "#BDB9B2" : "#000"} fillRule="evenodd" className="lg-tag" />}
    </svg>
  );
}

/** The square mark alone (orange, charcoal half, white hammer). */
export function Mark({ className = "", style, mono }: { className?: string; style?: CSSProperties; mono?: string }) {
  const id = `mk${useId().replace(/[^a-z0-9]/gi, "")}`;
  return (
    <svg viewBox="0 8 86 101" className={className} style={style} aria-hidden="true">
      {mono === "cast" ? (
        <>
          {/* tonal version for concrete: same shapes, three greys */}
          <rect x={R.x} y={R.y} width={R.w} height={R.h} fill="#9C988F" />
          <path d={MARK_GREY} fill="#76726B" fillRule="evenodd" />
          <path d={MARK_HAMMER} fill="#D6D2CB" fillRule="evenodd" />
        </>
      ) : mono ? (
        <>
          {/* single colour: square at 35%, charcoal half solid, hammer cut out of both */}
          <mask id={id}>
            <rect x={R.x} y={R.y} width={R.w} height={R.h} fill="#fff" />
            <path d={MARK_HAMMER} fill="#000" fillRule="evenodd" />
          </mask>
          <g mask={`url(#${id})`}>
            <rect x={R.x} y={R.y} width={R.w} height={R.h} fill={mono} opacity=".35" />
            <path d={MARK_GREY} fill={mono} fillRule="evenodd" />
          </g>
        </>
      ) : (
        <>
          <rect x={R.x} y={R.y} width={R.w} height={R.h} fill={LOGO_ORANGE} />
          <path d={MARK_GREY} fill={LOGO_GREY} fillRule="evenodd" />
          <path d={MARK_HAMMER} fill="#fff" fillRule="evenodd" />
        </>
      )}
    </svg>
  );
}

/** Hammer only, single colour (bullets, tile pattern). */
export function Hammer({ color = "currentColor", className = "", style }: { color?: string; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 33 86 76" className={className} style={style} aria-hidden="true">
      <path d={MARK_HAMMER} fill={color} fillRule="evenodd" />
    </svg>
  );
}

export const markDataUri = (fill: string, op = 1) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 33 86 76'><path fill='${fill}' fill-opacity='${op}' fill-rule='evenodd' d='${MARK_HAMMER}'/></svg>`)}")`;
