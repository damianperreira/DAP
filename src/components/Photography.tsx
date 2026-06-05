import { photos } from '@/lib/content'

// Cycle a few aspect ratios for an editorial, varied-height masonry feel.
const ratios = ['aspect-[4/5]', 'aspect-[1/1]', 'aspect-[3/4]', 'aspect-[5/4]']

export default function Photography() {
  return (
    <section id="photography" className="border-t border-line bg-paper/40">
      <div className="mx-auto max-w-content px-6 py-20 md:px-10 md:py-28">
        <div className="mb-14 max-w-2xl">
          <p className="eyebrow mb-4">Photography</p>
          <h2 className="font-serif text-3xl font-light leading-tight text-ink md:text-4xl">
            Selected frames
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            A rotating selection of recent work. Drop images into{' '}
            <code className="rounded bg-paper px-1.5 py-0.5 text-sm text-ink">
              /public/photos
            </code>{' '}
            and list them in{' '}
            <code className="rounded bg-paper px-1.5 py-0.5 text-sm text-ink">
              src/lib/content.ts
            </code>
            .
          </p>
        </div>

        {/* Masonry via CSS columns */}
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {photos.map((photo, i) => (
            <figure key={i} className="mb-5 break-inside-avoid">
              {photo.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full rounded-2xl object-cover"
                />
              ) : (
                <div
                  className={`flex w-full items-center justify-center rounded-2xl bg-paper ${
                    ratios[i % ratios.length]
                  }`}
                >
                  <span className="font-serif text-sm italic text-muted">
                    {photo.alt}
                  </span>
                </div>
              )}
              {photo.caption && (
                <figcaption className="mt-2 text-sm text-muted">
                  {photo.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
