"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  FiCompass,
  FiLayers,
  FiZap,
  FiFeather,
  FiTarget,
  FiArrowLeft,
  FiArrowRight,
} from "react-icons/fi";
import type { IconType } from "react-icons";

type StoryBlock = {
  title: string;
  text: string;
};

const blockMeta: { icon: IconType; tags: string[] }[] = [
  {
    icon: FiCompass,
    tags: [
      "HTML · CSS · JS",
      "Programming Hero (Batch 14)",
      "REST APIs",
      "Auth Systems",
      "Role-Based Dashboards",
    ],
  },
  {
    icon: FiLayers,
    tags: [
      "Responsive UI",
      "Secure Backend",
      "Interactive Dashboards",
      "Real-World Solutions",
    ],
  },
  {
    icon: FiZap,
    tags: [
      "Clean Code",
      "Thoughtful Architecture",
      "Problem Solving",
      "AI-Powered Workflow",
    ],
  },
  {
    icon: FiFeather,
    tags: ["Web Design", "Visual Aesthetics", "AI Video Content"],
  },
  {
    icon: FiTarget,
    tags: [
      "Junior Full Stack Developer",
      "Team Collaboration",
      "Continuous Growth",
    ],
  },
];

/** Splits long prose cleanly into balanced, easy-to-read short paragraphs. */
function splitParagraphs(text: string): string[] {
  if (text.length < 320) return [text];
  const sentences = text.match(/[^.!?]+[.!?]+(?:\s+|$)/g) ?? [text];
  if (sentences.length <= 2) return [text];
  const mid = Math.ceil(sentences.length / 2);
  return [
    sentences.slice(0, mid).join("").trim(),
    sentences.slice(mid).join("").trim(),
  ];
}

export default function AboutStory({ blocks }: { blocks: StoryBlock[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = blocks[activeIndex];
  const meta = blockMeta[activeIndex] ?? { icon: FiCompass, tags: [] };
  const ActiveIcon = meta.icon;
  const paragraphs = splitParagraphs(current.text);

  function goPrev() {
    setActiveIndex((prev) => (prev - 1 + blocks.length) % blocks.length);
  }

  function goNext() {
    setActiveIndex((prev) => (prev + 1) % blocks.length);
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-surface via-surface to-brand/[0.03] p-5 sm:p-7 lg:p-8">
      {/* Tab navigation bar */}
      <div
        role="tablist"
        aria-label="About me sections"
        className="flex flex-wrap gap-2 border-b border-white/5 pb-5"
      >
        {blocks.map((block, i) => {
          const isActive = i === activeIndex;
          const Icon = blockMeta[i]?.icon ?? FiCompass;
          return (
            <button
              key={block.title}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`about-panel-${i}`}
              id={`about-tab-${i}`}
              onClick={() => setActiveIndex(i)}
              className={`relative inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:px-4 sm:py-2.5 sm:text-sm ${
                isActive
                  ? "text-black"
                  : "border border-white/10 bg-white/[0.02] text-gray-400 hover:border-brand/40 hover:text-gray-200"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="about-active-tab"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-brand"
                />
              )}
              <Icon className="relative z-10 text-sm" aria-hidden="true" />
              <span className="relative z-10">{block.title}</span>
            </button>
          );
        })}
      </div>

      {/* Focused active panel */}
      <div className="min-h-[190px] pt-6 sm:pt-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.title}
            id={`about-panel-${activeIndex}`}
            role="tabpanel"
            aria-labelledby={`about-tab-${activeIndex}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10"
          >
            {/* Left visual label */}
            <div className="flex items-center gap-4 lg:w-56 lg:shrink-0">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-2xl text-brand">
                <ActiveIcon aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[11px] tracking-widest text-brand uppercase">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(blocks.length).padStart(2, "0")}
                </p>
                <h3 className="mt-0.5 text-lg font-bold text-white sm:text-xl">
                  {current.title}
                </h3>
              </div>
            </div>

            {/* Right readable content + scannable highlights */}
            <div className="flex-1">
              <div className="max-w-3xl space-y-4 text-sm leading-7 text-gray-300 sm:text-[15.5px] sm:leading-7">
                {paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              {meta.tags.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {meta.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom prev / next stepper */}
      <div className="mt-7 flex items-center justify-between border-t border-white/5 pt-5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {blocks.map((block, i) => (
            <button
              key={block.title}
              type="button"
              tabIndex={-1}
              onClick={() => setActiveIndex(i)}
              className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "w-6 bg-brand"
                  : "w-1.5 bg-white/15 hover:bg-white/30"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous about section"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 text-gray-400 transition-colors hover:border-brand hover:text-brand"
          >
            <FiArrowLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next about section"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 text-gray-400 transition-colors hover:border-brand hover:text-brand"
          >
            <FiArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
