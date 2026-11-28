import Link from "next/link";
import Image from "next/image";
import {
  FiExternalLink,
  FiGithub,
  FiFolder,
  FiArrowRight,
  FiArrowUpRight,
} from "react-icons/fi";
import { projects } from "@/data/site";

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-white/5 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-brand uppercase">
              Featured Projects
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Some of My Recent Work
            </h2>
          </div>
          <a
            href="https://github.com/nahid1838"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-brand px-5 py-2.5 text-xs font-semibold tracking-wider text-brand transition-colors hover:bg-brand hover:text-black sm:self-auto"
          >
            VIEW ALL PROJECTS <FiArrowRight aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-surface transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-[0_20px_45px_-25px_rgba(249,115,22,0.35)]"
            >
              {/* Screenshot inside a mini browser window */}
              <Link
                href={`/projects/${project.slug}`}
                className="relative flex aspect-video flex-col overflow-hidden bg-gradient-to-br from-[#1f1f26] to-[#121215]"
                aria-label={`View details of ${project.title}`}
              >
                <div className="flex h-7 shrink-0 items-center gap-1.5 border-b border-white/5 bg-black/30 px-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500/60" />
                  <span className="h-1.5 w-1.5 rounded-full bg-yellow-500/60" />
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500/60" />
                </div>
                <div className="relative flex-1 overflow-hidden">
                  {project.image ? (
                    <>
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent"
                      />
                    </>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span className="rounded-2xl bg-brand/10 p-5 text-5xl text-brand/60 transition-colors group-hover:text-brand">
                        <FiFolder />
                      </span>
                    </div>
                  )}
                </div>
              </Link>

              {/* Body */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold leading-snug">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-brand"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-lg text-gray-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                  />
                </div>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-400">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-gray-500">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>

                {/* View details + quick links */}
                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-xs font-bold text-black transition-colors hover:bg-brand-light"
                  >
                    VIEW DETAILS
                    <FiArrowRight
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </Link>
                  <div className="flex gap-2">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Live demo"
                        aria-label={`${project.title} live preview`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-gray-400 transition-colors hover:border-brand hover:text-brand"
                      >
                        <FiExternalLink aria-hidden="true" />
                      </a>
                    )}
                    {project.frontendRepo && (
                      <a
                        href={project.frontendRepo}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Frontend repository"
                        aria-label={`${project.title} frontend repository`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-gray-400 transition-colors hover:border-brand hover:text-brand"
                      >
                        <FiGithub aria-hidden="true" />
                      </a>
                    )}
                    {project.backendRepo && (
                      <a
                        href={project.backendRepo}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Backend repository"
                        aria-label={`${project.title} backend repository`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-gray-400 transition-colors hover:border-brand hover:text-brand"
                      >
                        <FiGithub aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
