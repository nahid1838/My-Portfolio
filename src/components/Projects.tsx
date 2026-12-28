import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { featuredProjects, projects } from "@/data/site";
import ProjectCard from "./ProjectCard";
import Reveal from "./motion/Reveal";
import { StaggerGroup, StaggerItem } from "./motion/Stagger";

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-white/5 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-brand uppercase">
              Featured Projects
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Some of My Recent Work
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 self-start rounded-full border border-brand px-5 py-2.5 text-xs font-semibold tracking-wider text-brand transition-colors hover:bg-brand hover:text-black sm:self-auto"
          >
            VIEW ALL PROJECTS ({projects.length}) <FiArrowRight aria-hidden="true" />
          </Link>
        </Reveal>

        <StaggerGroup
          stagger={0.12}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {featuredProjects.map((project) => (
            <StaggerItem key={project.slug} y={30} scale={0.96} className="flex">
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
