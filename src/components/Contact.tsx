import { site } from '@/lib/content'

export default function Contact() {
  return (
    <section id="contact" className="border-t border-line">
      <div className="mx-auto grid max-w-content gap-12 px-6 py-20 md:grid-cols-12 md:px-10 md:py-28">
        <div className="md:col-span-5">
          <p className="eyebrow mb-4">Contact</p>
          <h2 className="font-serif text-3xl font-light leading-tight text-ink md:text-4xl">
            Let’s talk
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Have a project, a commission, or just want to say hello? Send a note.
          </p>
          <p className="mt-6">
            <a
              href={`mailto:${site.email}`}
              className="text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {site.email}
            </a>
          </p>
          <p className="mt-1 text-muted">{site.location}</p>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <form
            action={site.formspreeEndpoint}
            method="POST"
            className="space-y-5"
          >
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block text-sm font-medium text-ink"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full rounded-xl border border-line bg-cream px-4 py-3 text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-accent"
                placeholder="Your name"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-ink"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full rounded-xl border border-line bg-cream px-4 py-3 text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-accent"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-sm font-medium text-ink"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="w-full rounded-xl border border-line bg-cream px-4 py-3 text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-accent"
                placeholder="What’s on your mind?"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-accent"
            >
              Send message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
