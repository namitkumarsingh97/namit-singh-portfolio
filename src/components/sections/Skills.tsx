import { skills } from "../../constants/content";

export const Skills = () => {
  return (
    <section id="skills" className="relative px-6 py-16 md:px-12 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-4 text-left">
          <p className="text-sm uppercase tracking-[0.4em] text-neon/70">STACK</p>
          <h2 className="font-display text-4xl text-white">Full-spectrum delivery</h2>
          <p className="text-white/70">
            From composable frontends to secure backends and cloud deployments, I thrive at every
            layer of production systems.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((category) => (
            <article
              key={category.title}
              className="rounded-3xl border border-white/10 bg-gradient-to-br from-dusk/80 to-night/70 p-6 shadow-2xl shadow-cyber/20"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl text-white">{category.title}</h3>
                <span className="text-sm text-white/50">{category.items.length} Skills</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 backdrop-blur"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
