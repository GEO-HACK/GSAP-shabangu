"use client";

import { useRef, useLayoutEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugin once on module load
if (typeof window !== "undefined" && gsap.core && !gsap.core.globals().ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const containerRef = useRef(null);
  const imageWrapRef = useRef(null);
  const mainImageRef = useRef(null);
  const textRef = useRef(null);
  const cropRefs = useRef([]);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Initial state
      gsap.set([mainImageRef.current, imageWrapRef.current], { opacity: 0, y: 40 });
      gsap.set(textRef.current?.querySelectorAll(".hero-stagger"), { opacity: 0, y: 20 });
      cropRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.set(el, {
          opacity: 0,
          x: i % 2 === 0 ? -80 : 80,
          y: 20,
          filter: "blur(4px)",
        });
      });

      // Animation 1: On Page Load
      const tlLoad = gsap.timeline({ defaults: { ease: "power2.out" } });
      tlLoad
        .to([mainImageRef.current, imageWrapRef.current], {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.05,
        })
        .to(
          textRef.current?.querySelectorAll(".hero-stagger"),
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.12,
          },
          "<0.1"
        );

      // Animation 2: On Scroll
      // Parallax upward movement on the entire image stack
      ScrollTrigger.matchMedia({
        // base
        all: function () {
          gsap.to(imageWrapRef.current, {
            y: -60,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "+=120%",
              scrub: true,
            },
          });

          // Each crop slides in from sides with slight stagger as user scrolls
          cropRefs.current.forEach((el, i) => {
            if (!el) return;
            gsap.to(el, {
              opacity: 1,
              x: 0,
              y: 0,
              filter: "blur(0px)",
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: containerRef.current,
                start: `top+=${100 + i * 60} center`,
                end: `top+=${120 + i * 60} center`,
                scrub: true,
              },
            });
          });
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Utility to set crop refs
  const setCropRef = (el, index) => {
    cropRefs.current[index] = el;
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full bg-black text-white overflow-hidden"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-20 md:flex-row md:items-center md:gap-12 lg:px-10">
        {/* Left: Futuristic stacked image */}
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px] select-none md:mx-0 md:flex-1">
          {/* Image stack wrapper for parallax */}
          <div ref={imageWrapRef} className="relative h-full w-full">
            {/* Base main image */}
            <div ref={mainImageRef} className="relative h-full w-full">
              <Image
                src="/hero/main.png"
                alt="Futuristic hero"
                fill
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 40vw, 520px"
                priority
                className="object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
              />
            </div>

            {/* Crop layers */}
            <div
              ref={(el) => setCropRef(el, 0)}
              className="pointer-events-none absolute inset-0"
            >
              <Image
                src="/hero/crop1.png"
                alt="Layer 1"
                fill
                className="object-contain mix-blend-screen opacity-90"
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 40vw, 520px"
              />
            </div>

            <div
              ref={(el) => setCropRef(el, 1)}
              className="pointer-events-none absolute inset-0"
            >
              <Image
                src="/hero/crop2.png"
                alt="Layer 2"
                fill
                className="object-contain mix-blend-screen opacity-90"
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 40vw, 520px"
              />
            </div>

            <div
              ref={(el) => setCropRef(el, 2)}
              className="pointer-events-none absolute inset-0"
            >
              <Image
                src="/hero/crop3.png"
                alt="Layer 3"
                fill
                className="object-contain mix-blend-screen opacity-90"
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 40vw, 520px"
              />
            </div>

            {/* Subtle gradient halo */}
            <div className="pointer-events-none absolute -inset-10 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.25),transparent_60%)] blur-2xl" />
          </div>
        </div>

        {/* Right: Text */}
        <div ref={textRef} className="md:flex-1">
          <h1 className="hero-stagger text-balance bg-gradient-to-b from-white to-zinc-300 bg-clip-text text-4xl font-semibold leading-tight text-transparent sm:text-5xl lg:text-6xl">
            The Future, Rendered in Motion
          </h1>
          <p className="hero-stagger mt-4 max-w-prose text-base text-zinc-300 sm:text-lg">
            Build cinematic web experiences with a futuristic touch. Smooth, layered
            motion powered by GSAP and ScrollTrigger.
          </p>
          <div className="hero-stagger mt-8 flex items-center gap-4">
            <a
              href="#get-started"
              className="inline-flex select-none items-center justify-center rounded-md bg-white px-5 py-3 text-sm font-medium text-black shadow-[0_10px_30px_rgba(255,255,255,0.15)] outline-none transition hover:translate-y-[-1px] hover:shadow-[0_14px_34px_rgba(255,255,255,0.2)] active:translate-y-[0px]"
            >
              Get Started
            </a>
            <a
              href="#learn-more"
              className="inline-flex select-none items-center justify-center rounded-md border border-white/20 px-5 py-3 text-sm font-medium text-white/90 backdrop-blur transition hover:bg-white/10"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[40vh] w-[60vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.10),transparent_60%)] blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[30vh] w-[40vw] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.10),transparent_60%)] blur-3xl" />
      </div>
    </section>
  );
}
