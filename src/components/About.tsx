import { about } from '@/lib/content'

export default function About() {
  return (
    <section id="about" className="border-t border-line bg-paper/40">
      <div className="mx-auto grid max-w-content gap-10 px-6 py-20 md:grid-cols-12 md:px-10 md:py-28">
        <div className="md:col-span-4">
          <p className="eyebrow mb-4">About</p>
          <h2 className="font-serif text-3xl font-light leading-tight text-ink md:text-4xl">
            A little about me
          </h2>
        </div>
        <div className="space-y-6 md:col-span-7 md:col-start-6">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="text-lg leading-relaxed text-muted">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
