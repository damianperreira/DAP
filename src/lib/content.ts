// ---------------------------------------------------------------------------
// Site content — edit everything here. This is the single source of truth for
// the copy, CV data, and photo list rendered on the page.
//
// Photos: drop image files into /public/photos and set `src` to e.g.
// "/photos/my-shot.jpg". Leave `src` empty ("") to show a styled placeholder.
// ---------------------------------------------------------------------------

export const site = {
  name: 'Damian Perreira',
  role: 'Photographer & [Your Profession]',
  location: 'Fort Lauderdale, FL',
  email: 'damianperreira@gmail.com',
  // Used in the browser tab + social previews
  tagline:
    'A personal home for my work, my photography, and the things I care about.',
  // Formspree endpoint for the contact form (your existing one)
  formspreeEndpoint: 'https://formspree.io/f/xvgaeapy',
  social: [
    { label: 'Email', href: 'mailto:damianperreira@gmail.com' },
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/' },
    { label: 'Strava', href: 'https://strava.com/athletes/1395439' },
  ],
}

export const about = {
  // 2–3 short paragraphs. Keep it personal.
  paragraphs: [
    'I’m a [profession] based in ' +
      site.location +
      '. This is my corner of the internet — a place to share what I build, the photographs I take, and the ideas I’m chasing.',
    'Replace this with a few sentences about who you are, what you do, and what drives you. The tone here is warm and editorial, so write the way you’d talk.',
  ],
}

export type Job = {
  role: string
  company: string
  period: string
  summary: string
  highlights?: string[]
}

// Your CV / work history — most recent first.
export const experience: Job[] = [
  {
    role: 'Senior [Title]',
    company: 'Company Name',
    period: '2022 — Present',
    summary:
      'One-line description of what you do here and the impact you’ve had.',
    highlights: [
      'A concrete accomplishment with a number attached.',
      'Another result or responsibility worth bragging about.',
    ],
  },
  {
    role: '[Title]',
    company: 'Previous Company',
    period: '2019 — 2022',
    summary: 'What this role was about and what you owned.',
    highlights: ['Notable project or outcome.'],
  },
  {
    role: '[Earlier Title]',
    company: 'Earlier Company',
    period: '2016 — 2019',
    summary: 'A short summary of this earlier chapter.',
  },
]

export const education = [
  {
    credential: 'B.S. in [Field]',
    school: 'University Name',
    period: '2012 — 2016',
  },
]

export const skills = [
  'Skill One',
  'Skill Two',
  'Skill Three',
  'Photography',
  'Skill Five',
  'Skill Six',
]

export type Photo = {
  // Put files in /public/photos and reference them as "/photos/name.jpg".
  // Leave "" to render a labeled placeholder tile.
  src: string
  alt: string
  // Optional caption shown under the image.
  caption?: string
}

export const photos: Photo[] = [
  { src: '', alt: 'Photograph one', caption: 'Caption or location' },
  { src: '', alt: 'Photograph two', caption: 'Caption or location' },
  { src: '', alt: 'Photograph three', caption: 'Caption or location' },
  { src: '', alt: 'Photograph four', caption: 'Caption or location' },
  { src: '', alt: 'Photograph five', caption: 'Caption or location' },
  { src: '', alt: 'Photograph six', caption: 'Caption or location' },
]

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'CV', href: '#cv' },
  { label: 'Photography', href: '#photography' },
  { label: 'Contact', href: '#contact' },
]
