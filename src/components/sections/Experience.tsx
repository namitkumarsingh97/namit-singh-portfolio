import { experiences } from "../../constants/content";

export const Experience = () => {
  return (
    <section id="experience" className="relative px-6 py-20 md:px-12 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-left">
          <p className="text-sm uppercase tracking-[0.4em] text-neon/70">IMPACT TRAIL</p>
          <h2 className="font-display text-4xl text-white">
            Experience across mission-critical teams
          </h2>
          <p className="mt-4 text-white/70">
            I ship across the stack—leading UI modernization, API hardening, and delivery automation
            from kickoff to post-release.
          </p>
        </div>

        <div className="relative space-y-10 border-l border-white/10 pl-10">
          <div className="absolute left-0 top-1 h-full w-px bg-gradient-to-b from-neon/60 to-transparent" />

          {experiences.map((exp) => (
            <article key={`${exp.company}-${exp.role}`} className="relative">
              <span className="absolute -left-11 mt-2 h-5 w-5 rounded-full border border-neon/70 bg-night shadow-glow" />
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3 text-left">
                    {exp.logo && (
                      <img
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        className="h-12 w-12 rounded-2xl border border-white/10 bg-night/40 p-2"
                        loading="lazy"
                      />
                    )}
                    <div>
                      <p className="text-sm uppercase tracking-wide text-neon">
                        {exp.start} — {exp.end}
                      </p>
                      <h3 className="font-display text-2xl text-white">{exp.role}</h3>
                      <p className="text-white/70">{exp.company}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs uppercase tracking-wide text-white/60">
                    {exp.stack.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 px-3 py-1">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-white/80">{exp.summary}</p>
                <ul className="mt-4 space-y-2 text-white/70">
                  {exp.bullets.map((point) => (
                    <li key={point} className="flex gap-3 text-sm">
                      <span className="text-neon">▹</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
