"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { gsap } from "gsap";

export default function PageTransition() {
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const initialPathname = useRef(pathname);

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    const logo = logoRef.current;
    if (!overlay || !logo) return;

    if (
      pathname === initialPathname.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.set(overlay, { autoAlpha: 0 });
      return;
    }

    gsap.set(overlay, { autoAlpha: 1 });
    gsap.set(logo, { opacity: 0, scale: 0.85 });

    const tl = gsap.timeline({ delay: 0.1 });
    tl.to(logo, { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" })
      .to(logo, { opacity: 0, scale: 0.9, duration: 0.25, ease: "power2.in" }, "+=0.3")
      .to(overlay, { autoAlpha: 0, duration: 0.4, ease: "power2.inOut" }, "-=0.05");

    return () => {
      tl.kill();
    };
  }, [pathname]);

  return (
    <div
      ref={overlayRef}
      className="pointer-events-none invisible fixed inset-0 z-[100] flex items-center justify-center bg-ink"
      aria-hidden="true"
    >
      <div ref={logoRef} className="w-28 sm:w-36">
        <Image src="/images/RCLOGO.webp" alt="Romeo Culp logo" width={110} height={110} className="h-auto w-full" />
      </div>
    </div>
  );
}
