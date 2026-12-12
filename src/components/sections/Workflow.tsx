"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { workflowSteps } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Workflow() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="workflow" aria-labelledby="workflow-title" className="relative border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 py-28 sm:px-8 lg:grid-cols-12 lg:py-36">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              index="05"
              eyebrow="Workflow"
              id="workflow-title"
              title={
                <>
                  From brief <span className="text-lime">to final cut.</span>
                </>
              }
              description="A clear, collaborative process — so you always know where your project stands and what comes next."
            />
          </div>
        </div>

        <ol ref={listRef} className="relative lg:col-span-7">
          {/* Track + scroll-linked progress */}
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-5.5 w-px bg-line-strong" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute top-2 bottom-2 left-5.5 w-px origin-top bg-lime shadow-[0_0_14px_rgb(184_255_101/0.8)]"
          />

          {workflowSteps.map((step, i) => (
            <motion.li
              key={step.title}
              className="group relative flex gap-6 pb-14 last:pb-0 sm:gap-8"
              initial={{ opacity: 0.35 }}
              whileInView={{ opacity: 1 }}
              viewport={{ margin: "-35% 0px -35% 0px" }}
              transition={{ duration: 0.5 }}
            >
              <span className="relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong bg-ink font-mono text-xs text-lime transition-colors duration-500 group-hover:border-lime">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="pt-1.5">
                <h3 className="font-display text-3xl tracking-wide uppercase sm:text-4xl">{step.title}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-muted">{step.description}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
