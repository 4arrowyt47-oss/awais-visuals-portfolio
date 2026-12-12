"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { projectCategories, type Project, type ProjectCategory } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { cn } from "@/lib/utils";

type Filter = ProjectCategory | "all";

export function PortfolioGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [filter, projects],
  );

  const counts = useMemo(() => {
    const map: Partial<Record<Filter, number>> = { all: projects.length };
    for (const p of projects) map[p.category] = (map[p.category] ?? 0) + 1;
    return map;
  }, [projects]);

  const open = useCallback((project: Project, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSelected(project);
  }, []);

  const close = useCallback(() => {
    setSelected(null);
    // Return focus to the card that opened the modal.
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="-mx-5 mt-14 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
        <LayoutGroup>
          <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            {projectCategories.map((category) => {
              const isActive = filter === category.id;
              const count = counts[category.id] ?? 0;
              return (
                <li key={category.id}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFilter(category.id)}
                    className={cn(
                      "relative isolate inline-flex h-11 items-center gap-2 rounded-full border px-5 text-sm whitespace-nowrap transition-colors duration-300",
                      isActive ? "border-lime text-ink" : "border-line-strong text-muted hover:border-fg/40 hover:text-fg",
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="filter-active"
                        className="absolute inset-0 -z-10 rounded-full bg-lime"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    ) : null}
                    {category.label}
                    <span className={cn("font-mono text-[10px]", isActive ? "text-ink/70" : "text-muted/70")}>
                      {count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </LayoutGroup>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      {visible.length === 0 ? (
        <div className="mt-12 rounded-xl border border-dashed border-line-strong p-12 text-center text-muted">
          No projects in this category yet — check back soon.
        </div>
      ) : (
        <motion.ul layout className="mt-12 grid grid-flow-dense gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project) => (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={cn(project.featured && filter === "all" && "sm:col-span-2")}
              >
                <ProjectCard project={project} index={projects.indexOf(project)} onOpen={open} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}

      <ProjectModal project={selected} onClose={close} />
    </>
  );
}
