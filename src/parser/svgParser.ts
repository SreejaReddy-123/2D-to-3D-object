import { BoxModel } from "../types/box";

export function parseSVG(svg: string): BoxModel {
  const parser = new DOMParser();

  const doc = parser.parseFromString(svg, "image/svg+xml");

  const rects = Array.from(doc.querySelectorAll("rect"));

  return {
    panels: rects.map((r, i) => ({
      id: "panel_" + i,
      x: Number(r.getAttribute("x")),
      y: Number(r.getAttribute("y")),
      width: Number(r.getAttribute("width")),
      height: Number(r.getAttribute("height")),
    })),
  };
}