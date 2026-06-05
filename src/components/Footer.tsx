import { site } from '@/lib/content'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-paper/40">
      <div className="mx-auto flex max-w-content flex-col gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-10">
        <p className="font-serif text-lg text-ink">{site.name}</p>

        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {site.social.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-sm text-muted transition-colors hover:text-accent"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-sm text-muted">
          © {year} {site.name}
        </p>
      </div>
    </footer>
  )
}
