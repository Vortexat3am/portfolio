"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const links = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const hasOpenedRef = useRef(false);

  useEffect(() => {
    if (!open) return;

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key === "Tab") {
        const items = [
          ...(toggleRef.current ? [toggleRef.current] : []),
          ...Array.from(panelRef.current?.querySelectorAll<HTMLElement>("a") ?? []),
        ];
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const panel = panelRef.current;
    const leftPanel = leftPanelRef.current;
    const rightPanel = rightPanelRef.current;
    if (!panel || !leftPanel || !rightPanel) return;

    let animation: gsap.core.Timeline;
    const previousOverflow = document.body.style.overflow;
    const linksInPanel = panel.querySelectorAll(".menu-link-content");
    const emailInPanel = panel.querySelectorAll(".menu-email");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (open) {
      hasOpenedRef.current = true;
      document.body.style.overflow = "hidden";
      gsap.set(panel, { display: "flex", pointerEvents: "auto" });
      animation = gsap.timeline();

      if (reducedMotion) {
        gsap.set([leftPanel, rightPanel], { xPercent: 0, scale: 1 });
        gsap.set(linksInPanel, { yPercent: 0, opacity: 1 });
        gsap.set(emailInPanel, { y: 0, opacity: 1 });
      } else {
        animation
          .fromTo(
            leftPanel,
            { xPercent: -100, scale: 1.04 },
            { xPercent: 0, scale: 1, duration: 0.85, ease: "power3.inOut" },
            0
          )
          .fromTo(
            rightPanel,
            { xPercent: 100, scale: 1.04 },
            { xPercent: 0, scale: 1, duration: 0.85, ease: "power3.inOut" },
            0
          )
          .fromTo(
            linksInPanel,
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.1,
              ease: "power3.out",
            },
            0.35
          )
          .fromTo(
            emailInPanel,
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
            0.7
          );
      }

      panel.querySelector<HTMLElement>("a")?.focus();
    } else {
      gsap.set(panel, { pointerEvents: "none" });
      if (!hasOpenedRef.current) return;

      animation = gsap.timeline({
        onComplete: () => gsap.set(panel, { display: "none" }),
      });

      if (reducedMotion) {
        gsap.set(leftPanel, { xPercent: -100, scale: 1.04 });
        gsap.set(rightPanel, { xPercent: 100, scale: 1.04 });
        gsap.set(linksInPanel, { yPercent: 110, opacity: 0 });
        gsap.set(emailInPanel, { y: 12, opacity: 0 });
        gsap.set(panel, { display: "none" });
      } else {
        animation
          .to(
            linksInPanel,
            { yPercent: 110, opacity: 0, duration: 0.3, stagger: 0.03, ease: "power2.in" },
            0
          )
          .to(emailInPanel, { y: 12, opacity: 0, duration: 0.2, ease: "power2.in" }, 0)
          .to(leftPanel, { xPercent: -100, duration: 0.65, ease: "power3.inOut" }, 0)
          .to(rightPanel, { xPercent: 100, duration: 0.65, ease: "power3.inOut" }, 0);
      }
    }

    return () => {
      animation.kill();
      if (open) document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      <header
        className="pointer-events-none fixed top-0 left-0 right-0 z-50 flex h-20 items-center justify-between px-4 md:px-6"
      >
        <Link
          href="/"
          aria-label="Romeo Culp — home"
          onClick={() => setOpen(false)}
          className="pointer-events-auto relative flex h-12 w-16 shrink-0 items-center justify-center overflow-visible"
        >
          <Image
            src="/images/RCLOGO.webp"
            alt="Romeo Culp emblem"
            width={110}
            height={110}
            className="h-[72px] w-[72px] max-w-none object-contain"
            priority
          />
        </Link>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="pointer-events-auto flex h-[52px] shrink-0 items-center gap-2 rounded border border-paper/25 bg-ink/60 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-paper backdrop-blur transition-colors hover:border-paper/60"
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span className="relative flex h-3 w-4 flex-col justify-between">
            <span
              className={`h-[1.5px] w-full bg-paper transition-transform duration-300 ${
                open ? "translate-y-[5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[1.5px] w-full bg-paper transition-opacity duration-300 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`h-[1.5px] w-full bg-paper transition-transform duration-300 ${
                open ? "-translate-y-[5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </header>

      <div
        ref={panelRef}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Primary navigation"
        aria-hidden={!open}
        className="fixed inset-0 z-40 hidden flex-col items-center justify-center gap-8 overflow-hidden text-ink"
        style={{ display: "none" }}
      >
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
            <div ref={leftPanelRef} className="absolute inset-0 bg-paper" />
          </div>
          <div className="absolute inset-y-0 right-0 w-1/2 overflow-hidden">
            <div ref={rightPanelRef} className="absolute inset-0 bg-paper" />
          </div>
        </div>

        <nav
          aria-label="Primary"
          className="relative z-10 flex flex-col items-center gap-4 px-5 xl:flex-row xl:gap-12"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => {
                setOpen(false);
                toggleRef.current?.focus();
              }}
              className="menu-link group relative font-display text-5xl uppercase tracking-tight transition-transform duration-300 ease-out hover:-translate-y-1 hover:italic focus-visible:-translate-y-1 sm:text-6xl md:text-7xl"
            >
              <span className="menu-link-content relative inline-block after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100">
                {link.label}
              </span>
            </Link>
          ))}
        </nav>
        <span className="menu-email relative z-10 font-serif text-ink/60">romeoculp@icloud.com</span>
      </div>
    </>
  );
}
