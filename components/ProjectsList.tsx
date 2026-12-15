"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { projects } from "@/lib/projects";
import ArrowIcon from "@/components/ArrowIcon";

export default function ProjectsList() {
  const listRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [warmThumbs, setWarmThumbs] = useState(false);
  const pos = useRef({ x: 0, y: 0 });

  function moveHandlers() {
    if (!previewRef.current) return null;
    return {
      xTo: gsap.quickTo(previewRef.current, "x", { duration: 0.55, ease: "power3" }),
      yTo: gsap.quickTo(previewRef.current, "y", { duration: 0.55, ease: "power3" }),
    };
  }
  const quick = useRef<ReturnType<typeof moveHandlers>>(null);

  function handleMouseMove(e: React.MouseEvent) {
    if (!active) return;
    pos.current = { x: e.clientX, y: e.clientY };
    if (!quick.current) quick.current = moveHandlers();
    quick.current?.xTo(e.clientX);
    quick.current?.yTo(e.clientY);
  }

  function handleEnter(id: string, x: number, y: number) {
    pos.current = { x, y };
    setActive(id);
  }

  function handleLeave() {
    setActive(null);
    quick.current = null;
  }

  useEffect(() => {
    if (active && previewRef.current) {
      gsap.set(previewRef.current, { x: pos.current.x, y: pos.current.y });
    }
  }, [active]);

  useEffect(() => {
    function hideOnScroll() {
      setActive(null);
      quick.current = null;
    }
    window.addEventListener("scroll", hideOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", hideOnScroll);
  }, []);

  useEffect(() => {
    const w = window as typeof window & {
      requestIdleCallback?: (cb: () => void) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setWarmThumbs(true));
      return () => w.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(() => setWarmThumbs(true), 1500);
    return () => window.clearTimeout(id);
  }, []);

  const activeProject = projects.find((project) => project.id === active) ?? null;

  return (
    <section id="projects" className="relative bg-ink px-5 py-24 md:px-10 md:py-32 lg:px-14">
      <div className="mx-auto max-w-6xl 2xl:max-w-[1400px]">
        <div className="mb-14 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 font-sans text-base font-bold uppercase tracking-[0.3em] text-paper/60 sm:text-lg">
              Selected Projects
            </p>
            <h2 className="font-display text-[13vw] uppercase leading-[0.85] text-paper sm:text-[9vw] lg:text-[5.5vw]">
              Projects
            </h2>
          </div>
          <div className="max-w-xs">
            <p className="font-serif text-paper/50">
              Five pieces — two live websites, two halftone illustrations, and an original brand identity.
            </p>
            <Link
              href="/projects/"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded border border-paper/40 px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-[0.2em] text-paper transition hover:scale-105 hover:border-paper"
            >
              View All Projects
              <ArrowIcon direction="right" />
            </Link>
          </div>
        </div>

        <div ref={listRef} onMouseMove={handleMouseMove} className="border-t border-paper/15">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}/`}
              onMouseEnter={(e) => handleEnter(project.id, e.clientX, e.clientY)}
              onMouseLeave={handleLeave}
              onFocus={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                handleEnter(project.id, rect.left + 60, rect.top + rect.height / 2);
              }}
              onBlur={handleLeave}
              className="group flex cursor-pointer flex-col gap-4 border-b border-paper/15 py-6 outline-none transition-colors hover:bg-paper/[0.03] focus-visible:bg-paper/[0.03] focus-visible:-outline-offset-2 focus-visible:outline-paper md:flex-row md:items-center md:gap-8 md:py-8"
            >
              <span className="font-sans text-sm text-paper/60 md:w-12">{project.index}</span>

              <div className="block h-40 w-full overflow-hidden rounded-lg border border-paper/10 md:hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  sizes="100vw"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 md:flex-1">
                <span className="font-display text-4xl uppercase text-paper transition-all duration-300 group-hover:italic group-hover:tracking-wide sm:text-5xl md:text-6xl">
                  {project.title}
                </span>
                {project.link && (
                  <span className="rounded bg-paper px-3 py-1 font-sans text-xs font-bold uppercase tracking-[0.16em] text-ink">
                    Live site
                  </span>
                )}
              </div>

              <span className="font-sans text-xs uppercase tracking-[0.2em] text-paper/60 md:text-right">
                {project.category}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {warmThumbs && (
        <div className="sr-only" aria-hidden="true">
          {projects.map((project) => (
            <Image
              key={project.id}
              src={project.image}
              alt={project.title}
              width={520}
              height={640}
              sizes="260px"
              loading="eager"
            />
          ))}
        </div>
      )}

      {activeProject && (
        <div
          ref={previewRef}
          className={`pointer-events-none fixed left-0 top-0 z-30 hidden w-[260px] -translate-x-1/2 -translate-y-1/2 md:block ${activeProject.rotate}`}
        >
          <div className="overflow-hidden rounded-xl border border-paper/20 bg-ink shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
            <Image
              src={activeProject.image}
              alt={activeProject.title}
              width={520}
              height={640}
              sizes="260px"
              loading="eager"
              className="h-[320px] w-full object-cover"
            />
          </div>
        </div>
      )}
    </section>
  );
}
