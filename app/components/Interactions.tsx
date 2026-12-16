"use client";
import Image from "next/image";

import { type ComponentProps, useEffect, useRef, useState } from "react";

const mediaButton = "tw:absolute! tw:text-white! tw:bg-transparent! tw:[font:34px/1_sans-serif]! tw:border-0!";

type Media = { images: string[]; index: number } | { video: string };

export default function Interactions() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [media, setMedia] = useState<Media | null>(null);

  useEffect(() => {
    if (media) dialog.current?.showModal();
  }, [media]);

  useEffect(() => {
    const header = document.querySelector<HTMLElement>("#header")!;
    const bar = header.querySelector<HTMLElement>(".header-main")!;
    const query = new URLSearchParams(location.search).get("s");
    const input = header.querySelector<HTMLInputElement>(".searchform input");
    if (query && input) input.value = query;
    const search = header.querySelector(".search-toggle")!;
    const menu = header.querySelector(".mobile-toggle")!;
    const root = document.documentElement;

    function panel(open: boolean) {
      root.classList.toggle("panel-opened", open);
      document.querySelector(".panel-overlay")?.classList.toggle("active", open);
      menu.setAttribute("aria-expanded", String(open));
    }

    function scroll() {
      const stuck = window.scrollY > header.offsetHeight;
      if (stuck === bar.classList.contains("sticky")) return;
      header.style.height = stuck ? header.offsetHeight + "px" : "";
      header.classList.toggle("sticky-header", stuck);
      bar.classList.toggle("sticky", stuck);
    }

    function resize() {
      root.style.setProperty("--site-scroll-w", window.innerWidth - root.clientWidth + "px");
      const box = bar.querySelector(".container")?.getBoundingClientRect();
      if (!box) return;
      header.querySelectorAll<HTMLElement>(".wide > .popup").forEach((popup) => {
        popup.style.width = box.width + "px";
        popup.style.left = box.left - popup.parentElement!.getBoundingClientRect().left + "px";
      });
    }

    header.querySelectorAll<HTMLAnchorElement>(".menu-item > a").forEach((link) => {
      if (link.pathname === location.pathname && !link.getAttribute("href")?.startsWith("#")) {
        link.parentElement?.classList.add("current-menu-item");
        link.closest(".has-sub")?.classList.add("current-menu-ancestor");
      }
    });

    const controls = ".toggle > label, .accordion-menu .arrow, .site-modal-trigger";
    function click(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const target = event.target;
      if (!target.closest(".searchform-popup")) search.classList.remove("opened");
      const link = target.closest<HTMLAnchorElement>("a");
      const item = target.closest<HTMLElement>(".has-sub");
      const tab = target.closest<HTMLElement>("[data-pane]");
      if (target.closest(".mobile-toggle, .side-nav-panel-close, .panel-overlay")) {
        panel(Boolean(target.closest(".mobile-toggle")));
      } else if (target.closest(".search-toggle")) {
        if (search.classList.toggle("opened")) header.querySelector<HTMLInputElement>(".searchform input")?.focus();
      } else if (tab) {
        document.querySelectorAll<HTMLElement>("[data-pane], [data-tab]").forEach((el) => {
          el.classList.toggle("active", (el.dataset.tab || el.dataset.pane) === tab.dataset.pane);
        });
      } else if (item && (target.closest(".arrow") || link?.getAttribute("href") === "#")) {
        const open = item.classList.toggle("open");
        item.querySelector(":scope > .arrow")?.setAttribute("aria-expanded", String(open));
      } else if (link?.closest(".ui-tta-panel-title")) {
        const panel = link.closest(".ui-tta-panel")!;
        const open = !panel.classList.contains("ui-active");
        panel.parentElement?.querySelectorAll(".ui-tta-panel").forEach((item) => {
          const active = open && item === panel;
          item.classList.toggle("ui-active", active);
          item.querySelector(".ui-tta-panel-title a")?.setAttribute("aria-expanded", String(active));
        });
      } else if (target.closest(".toggle > label")) {
        const section = target.closest(".toggle")!;
        const active = section.classList.toggle("active");
        if (active)
          section
            .closest('[data-view="one-toggle"]')
            ?.querySelectorAll(".toggle.active")
            .forEach((el) => {
              if (el !== section) el.classList.remove("active");
            });
      } else if (link?.dataset.bsToggle === "collapse") {
        const content = document.getElementById(link.hash.slice(1));
        link.setAttribute("aria-expanded", String(content?.classList.toggle("show")));
      } else if (link?.dataset.bsToggle === "tab") {
        link
          .closest(".tabs")
          ?.querySelectorAll(".nav-link,.tab-pane")
          .forEach((el) => {
            const active = el === link || el.id === link.hash.slice(1);
            el.classList.toggle("active", active);
            if (el.classList.contains("nav-link")) {
              el.setAttribute("aria-selected", String(active));
              el.parentElement?.classList.toggle("active", active);
            } else {
              el.classList.toggle("show", active);
            }
          });
      } else if (link?.closest(".site-gallery.lightbox, .block-image_grid_ul")) {
        const images = Array.from(
          link.closest(".lightbox, .block-image_grid_ul")!.querySelectorAll<HTMLAnchorElement>("a"),
          (a) => a.pathname,
        );
        setMedia({ images, index: images.indexOf(link.pathname) });
      } else {
        const url = target.closest<HTMLElement>("[data-trigger-id]")?.dataset.triggerId || link?.href;
        if (!url || !url.startsWith("https://www.youtube.com/watch?")) return;
        const id = new URL(url).searchParams.get("v");
        if (!id) return;
        setMedia({
          video: "https://www.youtube.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0&playsinline=1",
        });
      }
      event.preventDefault();
    }

    function keydown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        panel(false);
        search.classList.remove("opened");
      }
      if (
        (event.key === "Enter" || event.key === " ") &&
        event.target instanceof HTMLElement &&
        event.target.matches(controls)
      ) {
        event.preventDefault();
        event.target.click();
      }
    }

    resize();
    scroll();
    document.fonts.ready.then(resize);
    document.addEventListener("click", click, true);
    document.addEventListener("keydown", keydown);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      document.removeEventListener("click", click, true);
      document.removeEventListener("keydown", keydown);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", resize);
    };
  }, []);

  function step(delta: number) {
    if (!media || !("images" in media)) return;
    const count = media.images.length;
    setMedia({ ...media, index: (media.index + delta + count) % count });
  }

  return (
    <dialog
      className="tw:fixed! tw:inset-0 tw:m-auto! tw:max-w-screen! tw:max-h-screen! tw:bg-transparent! tw:border-0! tw:p-[40px]! tw:text-white! tw:backdrop:bg-black/82"
      ref={dialog}
      aria-label="Media viewer"
      onClose={() => setMedia(null)}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}
    >
      <button
        className={`${mediaButton} tw:top-0 tw:right-0`}
        aria-label="Close"
        onClick={() => dialog.current?.close()}
      >
        ×
      </button>
      {media &&
        ("video" in media ? (
          <iframe
            className="tw:w-[min(90vw,960px)]! tw:aspect-video tw:border-0!"
            title="Video"
            allow="autoplay; fullscreen"
            src={media.video}
          />
        ) : (
          <>
            <button
              className={`${mediaButton} tw:top-1/2 tw:left-0`}
              aria-label="Previous photo"
              onClick={() => step(-1)}
            >
              ‹
            </button>
            <Image
              unoptimized
              width={1920}
              height={1080}
              className="tw:w-auto! tw:h-auto! tw:object-contain tw:max-w-[calc(100vw-80px)]! tw:max-h-[85vh]!"
              src={media.images[media.index]}
              alt="Gallery photo"
            />
            <button className={`${mediaButton} tw:top-1/2 tw:right-0`} aria-label="Next photo" onClick={() => step(1)}>
              ›
            </button>
          </>
        ))}
    </dialog>
  );
}

export function ContactForm(props: ComponentProps<"form">) {
  return <form {...props} onSubmit={(event) => event.preventDefault()} />;
}
