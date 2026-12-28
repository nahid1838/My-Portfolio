"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiSearch, FiX, FiFolder } from "react-icons/fi";
import type { Project, ProjectCategory } from "@/data/site";
import ProjectCard from "./ProjectCard";

type FilterValue = "All" | ProjectCategory;

export default function ProjectsGrid({
  projects,
  categories,
}: {
  projects: Project[];
  categories: ProjectCategory[];
}) {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("All");
  const [query, setQuery] = useState("");

  const filterOptions: FilterValue[] = ["All", ...categories];

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.category === activeCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;

      return (
        project.title.toLowerCase().includes(normalized) ||
        project.description.toLowerCase().includes(normalized) ||
        project.tags.some((tag) => tag.toLowerCase().includes(normalized)) ||
        (project.projectType?.toLowerCase().includes(normalized) ?? false)
      );
    });
  }, [projects, activeCategory, query]);

  const hasFilters = activeCategory !== "All" || query.trim() !== "";

  function resetFilters() {
    setActiveCategory("All");
    setQuery("");
  }

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-white/5 bg-surface p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {filterOptions.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-wider transition-colors ${
                  isActive
                    ? "bg-brand text-black"
                    : "border border-white/10 bg-white/[0.03] text-gray-300 hover:border-brand/50 hover:text-brand"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:max-w-xs">
          <FiSearch
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-gray-500"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or tech..."
            aria-label="Search projects"
            className="w-full rounded-xl border border-white/10 bg-surface-2 py-2.5 pr-9 pl-10 text-sm text-gray-200 placeholder:text-gray-500 transition-colors focus:border-brand focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-gray-500 transition-colors hover:text-white"
            >
              <FiX aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Results count */}
      <div className="mt-6 flex items-center justify-between gap-4 text-xs text-gray-500 sm:text-sm">
        <p>
          Showing{" "}
          <span className="font-semibold text-gray-200">
            {filteredProjects.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-200">{projects.length}</span>{" "}
          {projects.length === 1 ? "project" : "projects"}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="cursor-pointer font-semibold text-brand transition-colors hover:text-brand-light"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Grid or Empty State */}
      <AnimatePresence mode="wait">
        {filteredProjects.length > 0 ? (
          <motion.div
            key="grid"
            layout
            className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: -10 }}
                  transition={{
                    opacity: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                    scale: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
                    y: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                    layout: { type: "spring", stiffness: 280, damping: 28 },
                  }}
                  className="flex"
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-white/5 bg-surface px-6 py-16 text-center"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-2xl text-brand">
              <FiFolder aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-white">
              No matching projects
            </h3>
            <p className="mt-2 max-w-sm text-sm text-gray-400">
              No projects matched your current search or category filter. Try a
              different keyword or reset the filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 cursor-pointer rounded-full bg-brand px-6 py-2.5 text-xs font-bold tracking-wider text-black transition-colors hover:bg-brand-light"
            >
              RESET FILTERS
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
