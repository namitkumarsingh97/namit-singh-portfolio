import { achievements } from "../../constants/content";

export const Achievements = () => {
  return (
    <section id="achievements" className="relative px-6 py-20 md:px-12 lg:px-16">
      <div className="mx-auto max-w-5xl rounded-[40px] border border-white/10 bg-gradient-to-r from-night via-dusk to-night p-10 shadow-2xl shadow-cyber/30">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-neon/70">Proof of execution</p>
          <h2 className="font-display text-4xl text-white">Systems engineered for speed & scale</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {achievements.map((item) => (
            <article
              key={item.label}
              className="rounded-3xl border border-white/5 bg-white/5 p-6 text-center backdrop-blur"
            >
              <p className="font-display text-3xl text-neon">{item.value}</p>
              <p className="mt-2 text-sm uppercase tracking-wide text-white/60">{item.label}</p>
              <p className="mt-3 text-sm text-white/70">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
