import Link from 'next/link'
import { site } from '@/lib/content'

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto grid max-w-content items-end gap-10 px-6 pb-20 pt-36 md:grid-cols-12 md:px-10 md:pb-28 md:pt-44"
    >
      <div className="md:col-span-7">
        <p className="eyebrow mb-6">{site.role}</p>
        <h1 className="font-serif text-5xl font-light leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl">
          {site.name}
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
          {site.tagline}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="#photography"
            className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-accent"
          >
            View photography
          </Link>
          <Link
            href="#cv"
            className="rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Read my CV
          </Link>
        </div>
      </div>

      {/* Asymmetric editorial portrait block */}
      <div className="md:col-span-5">
        <div className="relative ml-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] bg-paper">
          <div className="flex h-full w-full items-center justify-center text-center">
            <span className="px-6 font-serif text-sm italic text-muted">
              Add a portrait —<br />
              /public/photos/portrait.jpg
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
