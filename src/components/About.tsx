import {
  FiUser,
  FiMail,
  FiMapPin,
  FiClock,
  FiDownload,
  FiExternalLink,
} from "react-icons/fi";
import { about, site } from "@/data/site";
import Reveal from "./motion/Reveal";
import AboutStory from "./AboutStory";

const infoRows = [
  { icon: FiUser, label: "Name", value: site.fullName },
  { icon: FiMail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: FiMapPin, label: "Location", value: site.location },
  { icon: FiClock, label: "Availability", value: site.availability },
];

const highlights = [
  "Full Stack Developer",
  "Programming Hero · Batch 14",
  "Open to Junior Roles",
];

export default function About() {
  return (
    <section id="about" className="border-t border-white/5 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ---- Top Row: Clear Summary | Profile Snapshot ---- */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: heading, intro, quick highlight pills, resume CTAs */}
          <Reveal y={26} duration={0.68} className="lg:col-span-7">
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-brand uppercase">
              <span aria-hidden="true">—</span> {about.eyebrow}
            </p>
            <h2 className="mt-5 text-3xl leading-[1.15] font-extrabold tracking-tight sm:text-4xl lg:text-[2.7rem]">
              {about.title}
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-300/90 sm:text-base sm:leading-7">
              {about.intro}
            </p>

            {/* At-a-glance pills for instant scanning */}
            <div className="mt-6 flex flex-wrap gap-2">
              {highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center rounded-full border border-brand/25 bg-brand/[0.08] px-3.5 py-1.5 text-xs font-medium text-brand-light"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Signature & Resume Actions */}
            <div className="mt-8 flex flex-col gap-5 border-t border-white/5 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <p
                className="signature -rotate-2 text-4xl text-white/90 sm:text-5xl"
                aria-hidden="true"
              >
                {site.lastName}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={site.resume}
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-2.5 text-xs font-bold tracking-wider text-black shadow-[0_0_25px_rgba(249,115,22,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-brand-light hover:shadow-[0_0_35px_rgba(249,115,22,0.45)] active:scale-[0.98]"
                >
                  DOWNLOAD RESUME <FiDownload aria-hidden="true" />
                </a>
                <a
                  href={site.resumeDrive}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold tracking-wider text-gray-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:text-brand active:scale-[0.98]"
                >
                  VIEW ONLINE <FiExternalLink aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right: profile snapshot card + compact quick facts */}
          <Reveal delay={0.14} y={26} duration={0.68} className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-surface p-5 sm:p-6">
              <ul className="space-y-4">
                {infoRows.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-center gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-base text-brand">
                      <Icon aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] tracking-wider text-gray-500 uppercase">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="block truncate text-sm font-medium text-gray-200 transition-colors hover:text-brand"
                        >
                          {value}
                        </a>
                      ) : label === "Availability" ? (
                        <p className="flex items-center gap-2 truncate text-sm font-medium text-gray-200">
                          <span
                            className="h-2 w-2 shrink-0 rounded-full bg-green-500"
                            aria-hidden="true"
                          />
                          {value}
                        </p>
                      ) : (
                        <p className="truncate text-sm font-medium text-gray-200">
                          {value}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {about.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-white/5 bg-white/[0.03] p-3.5 transition-colors hover:border-white/10"
                >
                  <p className="text-[10px] tracking-wider text-gray-500 uppercase">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-xs font-medium text-gray-200 sm:text-sm">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* ---- Bottom Row: Modern Interactive Story Tabs ---- */}
        <Reveal delay={0.1} y={28} scale={0.98} duration={0.7} className="mt-12">
          <AboutStory blocks={about.blocks} />
        </Reveal>
      </div>
    </section>
  );
}
