"use client";

import { useRef, useLayoutEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugin once on module load
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const plantRefs = useRef<HTMLDivElement[]>([]);
  const leftTextRefs = useRef<HTMLDivElement[]>([]);
  const rightTextRefs = useRef<HTMLDivElement[]>([]);
  const welcomeRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
  // Initial state
      gsap.set(imageWrapRef.current, { opacity: 0, y: 40 });
  gsap.set(welcomeRef.current, { opacity: 0, y: 10 });
      // Plants hidden by default
      plantRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.set(el, {
          opacity: 0,
          y: 40,
          x: i === 1 ? -60 : i === 2 ? 60 : 0,
          scale: 0.95,
          filter: "blur(4px)",
        });
      });
      // Left/Right texts hidden by default
      leftTextRefs.current.forEach((el) => {
        if (!el) return;
        gsap.set(el, { opacity: 0, x: -60, y: 0, filter: "blur(4px)" });
      });
      rightTextRefs.current.forEach((el) => {
        if (!el) return;
        gsap.set(el, { opacity: 0, x: 60, y: 0, filter: "blur(4px)" });
      });

      // Animation 1: On Page Load
      const tlLoad = gsap.timeline({ defaults: { ease: "power2.out" } });
      tlLoad
        .to(welcomeRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0)
        .to(imageWrapRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.9,
        })
        ;

      // Animation 2: Scroll sequence - pin hero and reveal each plant independently
      const master = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: containerRef.current!,
          start: "top top",
          end: "+=500%",
          scrub: 1,
          pin: true,
          pinSpacing: true,
        },
      });

      // Parallax on the whole image stack during scroll
      master.to(
        imageWrapRef.current,
        { y: -100, ease: "none", duration: 3 },
        0
      );

      // Fade the welcome banner as scrolling starts
      master.to(welcomeRef.current, { opacity: 0, y: -20, duration: 0.6 }, 0.2);

      // Segment 1: Basil in -> out (with texts)
      master
        .addLabel("basil", 0)
        .to(
          plantRefs.current[0],
          { opacity: 1, y: 0, x: 0, scale: 1, filter: "blur(0px)", duration: 0.9 },
          "basil"
        )
        .to(leftTextRefs.current[0], {
           opacity: 1,
            x: 0,
            filter: "blur(0px)",
            duration: 1.2,
            rotate: 0,
            ease: "power3.out",
            scale: 1.02,
            startAt:{
              x: -60,
              rotate: -10,
              scale: 0.98,
              filter: "blur(6px)",
              opacity: 0

            }

             }, "basil+=0.1")
        .to(rightTextRefs.current[0], {
           opacity: 1,
            x: 0,
            filter: "blur(0px)",
            duration: 0.7,
            rotate: 0,
            ease: "power3.out",
            scale: 1.02,
            startAt:{
              x: 60,
              rotate: 10,
              scale: 0.98,
              filter: "blur(6px)",
              opacity: 0
            }
             }, "basil+=0.2")
        .addLabel("basil-out", ">+=0.8")
        .to([leftTextRefs.current[0], rightTextRefs.current[0]], { opacity: 0, x: (i) => (i === 0 ? -40 : 40), duration: 0.5 }, "basil-out")
        .to(plantRefs.current[0], { opacity: 0, y: -20, duration: 0.5 }, "basil-out");

      // Segment 2: Rosemary in -> out (with texts)
      master
        .addLabel("rosemary", 1.2)
        .to(
          plantRefs.current[1],
          { opacity: 1, y: 0, x: 0, scale: 1, filter: "blur(0px)", duration: 0.9 },
          "rosemary"
        )
        .to(leftTextRefs.current[1], { 
          opacity: 1,
          x: 0,
          filter: "blur(0px)",
          duration: 0.7,
          rotate: 0,
          ease: "power3.out",
          scale: 1.02,
          startAt:{ 
            x: -60,
            rotate: -10,
            scale: 0.98,
            filter: "blur(6px)",
            opacity: 0
          }
         }, "rosemary+=0.1")
        .to(rightTextRefs.current[1], {
          opacity: 1,
          x: 0,
          filter: "blur(0px)",
          duration: 0.7,
          rotate: 0,
          ease: "power3.out",
          scale: 1.02,
          startAt:{
            x: 60,
            rotate: 10,
            scale: 0.98,
            filter: "blur(6px)",
            opacity: 0
          }
         }, "rosemary+=0.2")
        .addLabel("rosemary-out", ">+=0.8")
        .to([leftTextRefs.current[1], rightTextRefs.current[1]], { opacity: 0, x: (i) => (i === 0 ? -40 : 40), duration: 0.5 }, "rosemary-out")
        .to(plantRefs.current[1], { opacity: 0, y: -20, duration: 0.5 }, "rosemary-out");

      // Segment 3: Thyme in -> end (with texts)
      master
        .addLabel("thyme", 2.4)
        .to(
          plantRefs.current[2],
          { opacity: 1, y: 2, x: 0, scale: 1, filter: "blur(0px)", duration: 1.2},
          "thyme"
        )
        .to(leftTextRefs.current[2], {
          opacity: 1,
           x: 0,
           filter: "blur(0px)",
           duration: 0.7,
            rotate: 0,
            ease: "power3.out",
            scale: 1.02,
            startAt:{
              x: -60,
              rotate: -10,
              scale: 0.98,
              filter: "blur(6px)",
              opacity: 0
            }
           }, "thyme+=0.1")
        .to(rightTextRefs.current[2], { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.7 }, "thyme+=0.2");
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Utility to set plant refs
  const setPlantRef = (el: HTMLDivElement | null, index: number) => {
    if (!el) return;
    plantRefs.current[index] = el;
  };
  const setLeftTextRef = (el: HTMLDivElement | null, index: number) => {
    if (!el) return;
    leftTextRefs.current[index] = el;
  };
  const setRightTextRef = (el: HTMLDivElement | null, index: number) => {
    if (!el) return;
    rightTextRefs.current[index] = el;
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full bg-white text-slate-900 overflow-hidden flex flex-col justify-start items-start"
    >
        {/* Welcome Banner */}
        <div ref={welcomeRef} className="absolute  px-4 flex flex-col gap-4">
            <h1 className="text-7xl sm:text-8xl font-bold text-center text-emerald-600 text-left mt-8">Discover the <br/> Beauty of Herbs</h1>
            <p className="text-xl sm:text-2xl text-md mt-4 text-emerald-600 text-left">Explore the vibrant world of  <span className="bg-green-600 px-3  rounded rounded-xl text-center  text-white">fresh herbs</span> and their unique charm.</p>
            <div className="flex flex-row mt-24 justify-between gap-10">
                <div className="flex flex-col gap-2 text-left">
                    <h1 className="text-4xl text-green-600 font-semibold">50+</h1>
                    <p className="text-xl font-semibold">Fresh Herbs</p>
                </div>
                  <div className="flex flex-col gap-2 text-left">
                    <h1 className="text-4xl text-green-600 font-semibold">24/7</h1>
                    <p className="text-xl font-semibold">supply</p>
                </div>
                  <div className="flex flex-col gap-2 text-left">
                    <h1 className="text-4xl text-green-600 font-semibold">100%</h1>
                    <p className="text-xl font-semibold">organic</p>
                </div>
            </div>
        </div>
 

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 md:grid-cols-[1fr_minmax(280px,520px)_1fr] items-center gap-8 px-6 py-8 lg:px-10">
        {/* Left Text Column */}
        <div className="relative min-h-[220px] md:h-full">
          {/* Basil text - left */}
          <div ref={(el) => setLeftTextRef(el, 0)} className="absolute inset-0 flex items-center justify-end p-4">
            <div className="max-w-sm text-right">
              <h2 className="text-6xl sm:text-6xl font-bold bg-gradient-to-b from-emerald-700 to-emerald-500 bg-clip-text text-transparent">Basil</h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">Vibrant, aromatic leaves perfect for fresh green aesthetics.</p>
            </div>
          </div>
          {/* Rosemary text - left */}
          <div ref={(el) => setLeftTextRef(el, 1)} className="absolute inset-0 flex items-center justify-end p-4">
            <div className="max-w-sm text-right">
              <h2 className="text-6xl sm:text-6xl font-semibold bg-gradient-to-b from-emerald-700 to-emerald-500 bg-clip-text text-transparent">Rosemary</h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">Earthy sprigs with a bold silhouette and clean geometry.</p>
            </div>
          </div>
          {/* Thyme text - left */}
          <div ref={(el) => setLeftTextRef(el, 2)} className="absolute inset-0 flex items-center justify-end p-4">
            <div className="max-w-sm text-right">
              <h2 className="text-6xl sm:text-6xl font-semibold bg-gradient-to-b from-emerald-700 to-emerald-500 bg-clip-text text-transparent">Thyme</h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">Delicate clusters adding fine-grain detail and motion depth.</p>
            </div>
          </div>
        </div>

        {/* Center: Image Stack */}
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px] select-none">
          {/* Image stack wrapper for parallax and sequences */}
          <div ref={imageWrapRef} className="relative h-full w-full">
            {/* Plant 1: Basil */}
            <div ref={(el) => setPlantRef(el, 0)} className="pointer-events-none absolute inset-0">
              <Image
                src="/basil1.png"
                alt="Basil"
                fill
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 40vw, 520px"
                priority
                className="object-contain"
              />
            </div>

            {/* Plant 2: Rosemary */}
            <div ref={(el) => setPlantRef(el, 1)} className="pointer-events-none absolute inset-0">
              <Image
                src="/rosemary1.png"
                alt="Rosemary"
                fill
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 40vw, 520px"
                className="object-contain"
              />
            </div>

            {/* Plant 3: Thyme */}
            <div ref={(el) => setPlantRef(el, 2)} className="pointer-events-none absolute inset-0">
              <Image
                src="/thime2.png"
                alt="Thyme"
                fill
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 40vw, 520px"
                className="object-contain"
              />
            </div>

            {/* Subtle gradient halo */}
            <div className="pointer-events-none absolute -inset-10 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.22),transparent_60%)] blur-2xl" />
          </div>
        </div>

        {/* Right Text Column */}
        <div className="relative min-h-[220px] md:h-full">
          {/* Basil text - right */}
          <div ref={(el) => setRightTextRef(el, 0)} className="absolute inset-0 flex items-center justify-start p-4">
            <div className="max-w-sm">
              <p className="text-sm uppercase tracking-wide text-emerald-600/80">Fresh & Bright</p>
              <p className="mt-2 text-sm sm:text-base text-slate-600">Soft highlights and rounded contours. Ideal for airy, minimal layouts.</p>
            </div>
          </div>
          {/* Rosemary text - right */}
          <div ref={(el) => setRightTextRef(el, 1)} className="absolute inset-0 flex items-center justify-start p-4">
            <div className="max-w-sm">
              <p className="text-sm uppercase tracking-wide text-emerald-600/80">Sharp & Structured</p>
              <p className="mt-2 text-sm sm:text-base text-slate-600">Crisp lines with confident presence. Great for contrast and balance.</p>
            </div>
          </div>
          {/* Thyme text - right */}
          <div ref={(el) => setRightTextRef(el, 2)} className="absolute inset-0 flex items-center justify-start p-4">
            <div className="max-w-sm">
              <p className="text-sm uppercase tracking-wide text-emerald-600/80">Fine & Textural</p>
              <p className="mt-2 text-sm sm:text-base text-slate-600">Micro-movements and subtle layers bring scenes to life.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[40vh] w-[60vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.10),transparent_60%)] blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[30vh] w-[40vw] rounded-full bg-[radial-gradient(circle,rgba(52,211,153,0.12),transparent_60%)] blur-3xl" />
      </div>
    </section>
  );
}