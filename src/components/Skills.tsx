import { skillBars, techs } from "@/data/site";
import Reveal from "./motion/Reveal";
import SkillBar from "./motion/SkillBar";
import { StaggerGroup, StaggerItem } from "./motion/Stagger";

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-white/5 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-brand uppercase">
            My Expertise
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Skills &amp; Technologies
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* ---- Progress bars ---- */}
          <Reveal className="space-y-6">
            {skillBars.map((bar, i) => (
              <div key={bar.label}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-300">{bar.label}</span>
                  <span className="font-semibold text-brand">{bar.pct}%</span>
                </div>
                <SkillBar pct={bar.pct} delay={i * 0.08} />
              </div>
            ))}
          </Reveal>

          {/* ---- Tech tiles ---- */}
          <StaggerGroup
            stagger={0.055}
            className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5"
          >
            {techs.map(({ name, icon: Icon, color }) => (
              <StaggerItem key={name} y={18} scale={0.92} duration={0.48}>
                <div
                  title={name}
                  className="flex flex-col items-center justify-center gap-2 rounded-xl border border-white/5 bg-surface px-2 py-4 transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:border-brand/40"
                >
                  <Icon className="text-3xl" style={{ color }} aria-hidden="true" />
                  <span className="text-[11px] text-gray-400">{name}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
