import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { projects } from "../../constants/content";
import { enforceHttps } from "../../middleware/security";
import { projectCtaLabel } from "../../models/project";

export const Projects = () => {
  return (
    <section id="projects" className="relative px-6 py-20 md:px-12 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-left">
          <p className="text-sm uppercase tracking-[0.4em] text-neon/70">Signature builds</p>
          <h2 className="font-display text-4xl text-white">
            Modern web systems shipped end-to-end
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-dusk/80 via-night/80 to-night/60 p-6"
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="absolute inset-0 bg-gradient-to-br from-cyber/20 via-transparent to-neon/20 blur-3xl" />
              </div>
              <div className="relative flex h-full flex-col">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-2xl text-white">{project.title}</h3>
                  <div className="flex gap-2 text-white/70">
                    {project.live && (
                      <a
                        href={enforceHttps(project.live)}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-white/10 p-2 hover:border-neon/70 hover:text-neon"
                      >
                        <FiExternalLink />
                      </a>
                    )}
                    {project.code && (
                      <a
                        href={enforceHttps(project.code)}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-white/10 p-2 hover:border-neon/70 hover:text-neon"
                      >
                        <FiGithub />
                      </a>
                    )}
                  </div>
                </div>
                <p className="mt-4 text-white/70">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-2 text-xs uppercase tracking-wide text-white/60">
                  {project.stack.map((tech) => (
                    <span key={tech} className="rounded-full border border-white/10 px-3 py-1">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-auto pt-6 text-sm text-white/50">{projectCtaLabel(project)}</div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
