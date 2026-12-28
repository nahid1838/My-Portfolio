import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowLeft, FiArrowRight, FiGithub } from "react-icons/fi";
import { projectCategories, projects, site } from "@/data/site";
import ProjectsGrid from "@/components/ProjectsGrid";
import Reveal from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: `Projects | ${site.brand}`,
  description: `Explore full-stack, frontend, and backend projects built by ${site.fullName}.`,
};

export default function ProjectsPage() {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-gray-400 uppercase transition-colors hover:text-brand"
        >
          <FiArrowLeft aria-hidden="true" /> Back to Home
        </Link>

        {/* Page header */}
        <Reveal immediate y={24} duration={0.62} className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-brand uppercase">
              <span aria-hidden="true">—</span> Project Archive
            </p>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              All Projects
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-gray-400 sm:text-base">
              A collection of web applications and platforms I&apos;ve built —
              from full-stack marketplaces to community tools. Filter by
              category or search by technology.
            </p>
          </div>
          <a
            href={`https://github.com/${site.githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold tracking-wider text-white transition-colors hover:border-brand hover:text-brand sm:self-auto"
          >
            <FiGithub aria-hidden="true" /> MORE ON GITHUB
          </a>
        </Reveal>

        {/* Interactive grid with category filters & search */}
        <Reveal immediate delay={0.14} y={24} duration={0.62} className="mt-10">
          <ProjectsGrid projects={projects} categories={projectCategories} />
        </Reveal>

        {/* Bottom CTA */}
        <Reveal className="mt-16 rounded-2xl border border-white/10 bg-surface p-8 text-center sm:p-10">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Have a project in mind?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-gray-400">
            I&apos;m open to Junior Full Stack Developer roles, collaborations,
            and freelance projects. Let&apos;s build something meaningful.
          </p>
          <Link
            href="/#contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-black transition-colors hover:bg-brand-light"
          >
            LET&apos;S TALK <FiArrowRight aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
