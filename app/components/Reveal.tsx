"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type RevealProps = {
  className: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  "data-appear-animation"?: string;
  "data-appear-animation-delay"?: string;
  "data-appear-animation-duration"?: string;
  "data-counter-value"?: string;
  "data-speed"?: string;
  "data-separator"?: string;
} & ({ as: "a"; href: string } | { as: "div" | "h1" | "h2" | "hr" | "p"; href?: never });

export default function Reveal({ as: tag, children, className, href, ...props }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [number, setNumber] = useState(0);
  const animation = props["data-appear-animation"];
  const value = props["data-counter-value"];
  const duration = Number(props["data-speed"]) * 1000;

  useEffect(() => {
    let frame = 0;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setVisible(true);
      if (!value) return;
      const start = performance.now();
      function count(now: number) {
        const progress = reduced ? 1 : Math.min(1, (now - start) / duration);
        setNumber(Math.round(Number(value) * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(count);
      }
      count(start);
    });
    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [duration, value]);

  const effect = visible && animation ? " animated appeared " + animation : "";
  const timing = animation
    ? {
        animationDelay: (props["data-appear-animation-delay"] || 0) + "ms",
        animationDuration: (props["data-appear-animation-duration"] || 1000) + "ms",
      }
    : {};

  const attributes = {
    ...props,
    ref: (element: HTMLElement | null) => {
      ref.current = element;
    },
    className: className + effect,
    style: { ...props.style, ...timing },
  };
  if (tag === "a")
    return (
      <Link href={href} {...attributes}>
        {children}
      </Link>
    );
  const Tag = tag;
  return (
    <Tag {...attributes}>
      {value ? (props["data-separator"] === "," ? number.toLocaleString("en-US") : number) : children}
    </Tag>
  );
}
