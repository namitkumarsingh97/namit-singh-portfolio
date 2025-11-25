import { motion } from "framer-motion";
import { type HeroActionVariant, heroContent } from "../../constants/content";
import { buildMotionProps } from "../../utils/motion";

const actionStyles: Record<HeroActionVariant, string> = {
  primary: "bg-cyber text-white hover:shadow-glow hover:-translate-y-1 transition-all duration-300",
  secondary:
    "border border-white/30 text-white hover:border-neon/80 hover:text-neon transition-all duration-300",
};

export const Hero = () => {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden px-6 pt-24 pb-20 text-white md:px-12 lg:px-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid bg-[length:32px_32px] opacity-25" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-cyber/30 via-night/40 to-transparent blur-3xl" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-10 text-center">
        <motion.p
          className="text-sm uppercase tracking-[0.3em] text-neon/80"
          {...buildMotionProps(0.1)}
        >
          {heroContent.tagline}
        </motion.p>

        <motion.h1
          className="font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl"
          {...buildMotionProps(0.25)}
        >
          {heroContent.name}
          <span className="block bg-gradient-to-r from-neoblue via-cyber to-neon bg-clip-text text-transparent">
            {heroContent.roles.join(" • ")}
          </span>
        </motion.h1>

        <motion.p className="max-w-3xl text-lg text-white/80" {...buildMotionProps(0.4)}>
          {heroContent.description}
        </motion.p>

        <motion.div className="flex flex-wrap justify-center gap-4" {...buildMotionProps(0.55)}>
          {heroContent.actions.map((action) => (
            <a
              key={action.label}
              href={action.href}
              className={`rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-wide ${actionStyles[action.variant]}`}
            >
              {action.label}
            </a>
          ))}
        </motion.div>

        <motion.div
          className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3"
          {...buildMotionProps(0.7)}
        >
          {heroContent.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md"
            >
              <p className="text-3xl font-semibold text-neon">{stat.value}</p>
              <p className="mt-2 text-sm uppercase tracking-wide text-white/70">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
