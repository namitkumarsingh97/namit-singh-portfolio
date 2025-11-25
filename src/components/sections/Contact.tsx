import { contact } from "../../constants/content";
import { triggerContactEmail } from "../../services/contactService";

export const Contact = () => {
  return (
    <section id="contact" className="relative px-6 py-20 md:px-12 lg:px-16">
      <div className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-night/80 p-10 backdrop-blur">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-neon/70">Let’s build</p>
            <h2 className="font-display text-4xl text-white">Ready for the next mission</h2>
            <p className="mt-4 text-white/70">
              I am actively seeking full-stack product teams where performance budgets, creative UX,
              and developer tooling matter.
            </p>

            <div className="mt-8 space-y-4 text-white/80">
              <p className="text-lg font-semibold text-neon">{contact.email}</p>
              <p>{contact.phone}</p>
              <p>{contact.location}</p>
            </div>

            <div className="mt-6 flex gap-4">
              {contact.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/70 hover:border-neon hover:text-neon"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              const form = event.currentTarget;
              const formData = new FormData(form);
              triggerContactEmail({
                name: String(formData.get("name") ?? ""),
                company: String(formData.get("company") ?? ""),
                message: String(formData.get("message") ?? ""),
              });
              form.reset();
            }}
          >
            <div>
              <label className="text-sm text-white/70" htmlFor="contact-name">
                Full Name
              </label>
              <input
                id="contact-name"
                name="name"
                required
                className="mt-1 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-neon"
              />
            </div>
            <div>
              <label className="text-sm text-white/70" htmlFor="contact-company">
                Company / Project
              </label>
              <input
                id="contact-company"
                name="company"
                className="mt-1 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-neon"
              />
            </div>
            <div>
              <label className="text-sm text-white/70" htmlFor="contact-message">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                className="mt-1 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-neon"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-2xl bg-gradient-to-r from-cyber to-neoblue px-4 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:shadow-glow"
            >
              Send introduction
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
