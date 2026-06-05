import { experience, education, skills } from '@/lib/content'

export default function Experience() {
  return (
    <section id="cv" className="border-t border-line">
      <div className="mx-auto max-w-content px-6 py-20 md:px-10 md:py-28">
        <div className="mb-14 md:flex md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-4">Curriculum Vitae</p>
            <h2 className="font-serif text-3xl font-light leading-tight text-ink md:text-4xl">
              Experience
            </h2>
          </div>
        </div>

        {/* Experience timeline */}
        <ol className="space-y-0">
          {experience.map((job, i) => (
            <li
              key={i}
              className="grid gap-2 border-t border-line py-8 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-3">
                <p className="text-sm font-medium text-accent">{job.period}</p>
              </div>
              <div className="md:col-span-9">
                <h3 className="font-serif text-xl text-ink">
                  {job.role}
                  <span className="text-muted"> · {job.company}</span>
                </h3>
                <p className="mt-2 text-muted">{job.summary}</p>
                {job.highlights && (
                  <ul className="mt-4 space-y-2">
                    {job.highlights.map((h, j) => (
                      <li key={j} className="flex gap-3 text-muted">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>

        {/* Education + Skills */}
        <div className="mt-16 grid gap-12 border-t border-line pt-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <h3 className="eyebrow mb-6">Education</h3>
            <ul className="space-y-5">
              {education.map((e, i) => (
                <li key={i}>
                  <p className="font-serif text-lg text-ink">{e.credential}</p>
                  <p className="text-muted">
                    {e.school} · {e.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <h3 className="eyebrow mb-6">Skills</h3>
            <ul className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-line bg-paper/50 px-4 py-1.5 text-sm text-ink"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
