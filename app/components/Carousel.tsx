"use client";

import { Children, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Options = {
  items?: number;
  xl?: number;
  lg?: number;
  md?: number;
  sm?: number;
  xs?: number;
  margin?: number;
  stagePadding?: number;
  autoplay?: boolean;
  autoplayTimeout?: number;
  nav?: boolean;
  dots?: boolean;
  loop?: boolean;
};

function columns(width: number, { xs, sm, md, lg, xl, items }: Options) {
  if (width >= 1200) return xl ?? items ?? 1;
  if (width >= 992) return lg ?? md ?? items ?? 1;
  if (width >= 768) return md ?? sm ?? xs ?? 1;
  if (width >= 576) return sm ?? xs ?? 1;
  return xs ?? 1;
}

export default function Carousel({
  children,
  className,
  options,
}: {
  children: ReactNode;
  className: string;
  options: Options;
}) {
  const container = useRef<HTMLDivElement>(null);
  const start = useRef(0);
  const dragged = useRef(false);
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(1440);
  const [scrolling, setScrolling] = useState(className.includes("logo-scrol"));
  const slides = Children.toArray(children);
  const count = columns(width, options);
  const limit = Math.max(0, slides.length - count);
  const current = Math.min(limit, index);
  const gap = options.margin ?? 0;
  const padding = width < 576 ? 0 : (options.stagePadding ?? 0);

  useEffect(() => {
    setScrolling(Boolean(container.current?.closest(".logo-scrol")));
    const resize = () => setWidth(window.innerWidth);
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  useEffect(() => {
    if (!options.autoplay || !limit || scrolling || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % (limit + 1)), options.autoplayTimeout || 5000);
    return () => clearInterval(timer);
  }, [limit, options.autoplay, options.autoplayTimeout, scrolling]);

  function move(step: number) {
    const next = current + step;
    setIndex(options.loop ? (next + limit + 1) % (limit + 1) : Math.min(limit, Math.max(0, next)));
  }

  const spacing = "calc((100% + " + gap + "px) / " + count + ")";
  const track = {
    transform: "translateX(calc(-" + current + " * " + spacing + "))",
    transition: "transform 450ms ease",
    "--hni-shift": "calc(" + slides.length + " * " + spacing + ")",
    animationDuration: scrolling ? slides.length * 1.3 + "s" : undefined,
  } as CSSProperties;

  return (
    <div ref={container} className={className.replace("has-ccols-spacing", "") + " owl-loaded owl-drag"}>
      <div
        className="owl-stage-outer tw:touch-pan-y"
        style={{ marginInline: padding }}
        onPointerDown={(e) => {
          start.current = e.clientX;
          dragged.current = false;
        }}
        onClickCapture={(e) => {
          if (dragged.current && e.detail) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        onDragStart={(e) => e.preventDefault()}
        onPointerUp={(e) => {
          const delta = start.current - e.clientX;
          dragged.current = Math.abs(delta) > 40;
          if (dragged.current) move(Math.sign(delta));
        }}
      >
        <div className="owl-stage tw:flex! tw:flex-nowrap!" style={track}>
          {(scrolling ? slides.concat(slides) : slides).map((slide, i) => (
            <div
              key={i}
              className={"owl-item" + (i >= current && i < current + count ? " active" : "")}
              inert={scrolling ? i >= slides.length : i < current || i >= current + count}
              style={{ flex: "0 0 calc(" + spacing + " - " + gap + "px)", marginRight: gap }}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>
      {options.nav && limit > 0 && (
        <div className="owl-nav">
          <button
            type="button"
            className="owl-prev"
            aria-label="Previous"
            disabled={!options.loop && current === 0}
            onClick={() => move(-1)}
          />
          <button
            type="button"
            className="owl-next"
            aria-label="Next"
            disabled={!options.loop && current === limit}
            onClick={() => move(1)}
          />
        </div>
      )}
      {options.dots && limit > 0 && (
        <div className="owl-dots">
          {Array.from({ length: Math.ceil(slides.length / count) }, (_, i) => (
            <button
              type="button"
              key={i}
              aria-label={"Slide group " + (i + 1)}
              className={"owl-dot" + (current === Math.min(limit, i * count) ? " active" : "")}
              onClick={() => setIndex(i * count)}
            >
              <span />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
