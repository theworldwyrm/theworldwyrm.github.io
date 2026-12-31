import { useEffect, useRef, useState } from 'react';
import { Mail, Linkedin, Github, FileText, ArrowUpRight, Menu, X } from 'lucide-react';

const BASE = import.meta.env.BASE_URL;

const LINKS = {
  email: 'mailto:otoidea@myumanitoba.ca',
  emailText: 'otoidea@myumanitoba.ca',
  linkedin: 'https://www.linkedin.com/in/anthonyotoide/',
  github: 'https://github.com/theworldwyrm',
  resume: `${BASE}Anthony_Otoide_Resume.pdf`,
  photography: `${BASE}photography/`,
};

type Project = {
  title: string;
  kind: string;
  when?: string;
  problem: string;
  did: string[];
  outcome?: string;
  tags: string[];
  link?: { label: string; href: string };
  media?: Media[];
};

type Media = { src: string; alt: string; video?: boolean; poster?: string; wide?: boolean };

const img = (file: string) => `${BASE}images/projects/${file}`;

const PROJECTS: Project[] = [
  {
    title: 'Ice Ridge Detection with Deep Learning',
    kind: 'Research · University of Manitoba',
    when: 'Summer 2026',
    problem:
      'Ice ridges are hard to map by hand across large areas of satellite radar imagery. The goal is an automated way to find them, starting with Lake Winnipeg.',
    did: [
      'Pre-processed Sentinel-1 SAR scenes in ESA SNAP and MATLAB.',
      'Cut the scenes into image tiles, picked a varied set, and marked ice ridges by hand to build a training set of 1,900+ images.',
      'Wrote the MATLAB training code for a U-Net model that learns to find ice ridges.',
      'Applied image-processing techniques to improve data quality across large datasets.',
    ],
    outcome: 'Hosted a research seminar presenting the work. Model training continues over the 2026 winter break.',
    tags: ['MATLAB', 'U-Net', 'ESA SNAP', 'SAR', 'Image Processing'],
    media: [
      { src: img('sar-presentation.mp4'), poster: img('sar-presentation-poster.jpg'), video: true, alt: 'Presenting SAR data processing in SNAP at the research seminar' },
      { src: img('sar-snap-patch.png'), alt: 'Processed SAR image patch from SNAP, used for training data' },
      { src: img('sar-team-1.jpg'), alt: 'The research group after the seminar' },
      { src: img('sar-team-2.jpg'), alt: 'The research group after the seminar' },
    ],
  },
  {
    title: 'Precision Agriculture Sensing & Weather Station',
    kind: 'Research · University of Manitoba',
    when: 'Summer 2025',
    problem:
      'Field sensors for agriculture have to keep working reliably in Manitoba conditions, including the cold.',
    did: [
      'Helped build a field weather station.',
      'Ran cold-environment temperature tests to evaluate sensor performance.',
      'Learned and applied FreeRTOS for real-time task scheduling.',
      'Operated Ground Penetrating Radar (GPR) to collect field data for a Master’s research project.',
      'Designed and tested a low-cost weather station (under $50 CAD) using an ESP32 with BME280 and DHT20 sensors, verified outdoors, at room temperature and in a cold lab.',
    ],
    outcome:
      'Presented a poster, “Optical Sensors: Applications in Remote Sensing”, at the UManitoba undergraduate research showcase.',
    tags: ['FreeRTOS', 'Sensors', 'GPR', 'Field Testing'],
    link: { label: 'Weather station repo', href: 'https://github.com/mdzaidkhan1/RSL_WeatherStation' },
    media: [
      { src: img('intern-poster-presentation.jpg'), alt: 'Presenting the poster “Design and Test of a Low-Cost Weather Station” (Centre for Earth Observation Science)', wide: true },
      { src: img('intern-drone-1.jpg'), alt: 'Drone field survey, view from the controller' },
      { src: img('intern-drone-2.jpg'), alt: 'Flying the survey drone with the research team' },
      { src: img('intern-weather-station.jpg'), alt: 'Weather station test setup in the field' },
      { src: img('intern-sensor-board.jpg'), alt: 'Wiring the ESP32 sensor board' },
    ],
  },
  {
    title: 'Smart Water Quality Monitor',
    kind: 'Personal project',
    problem: 'Water quality testing equipment is often expensive. This is a low-cost alternative.',
    did: [
      'Built an ESP32-based system that measures pH, turbidity and temperature.',
      'Wrote embedded firmware in C, with Python for working with the data.',
    ],
    tags: ['ESP32', 'C', 'Python', 'Embedded Systems'],
  },
  {
    title: 'Digital Clock on FPGA',
    kind: 'Course project',
    when: 'Fall 2025',
    problem: 'Implement accurate timekeeping directly in hardware.',
    did: [
      'Designed a full hours/minutes/seconds clock in Verilog.',
      'Implemented FSM-based timing logic and clock division.',
    ],
    tags: ['Verilog', 'FPGA', 'Digital Logic'],
  },
  {
    title: 'Desktop Weather App',
    kind: 'Personal project',
    when: '2022',
    problem: 'Get comfortable with GUI programming and live data from a web API.',
    did: [
      'Built a Python/PyQt5 desktop app that displays real-time data from an open weather API.',
      'Learned PyQt5 and API integration from scratch and shipped it in two weeks.',
    ],
    tags: ['Python', 'PyQt5', 'REST API'],
  },
  {
    title: 'Chess Engine',
    kind: 'Personal project',
    problem: 'Model a complete game of chess in software.',
    did: ['Built a working chess engine with move validation and game-state management.'],
    tags: ['Python', 'Pygame', 'Tkinter'],
  },
];

const EXPERIENCE = [
  {
    role: 'Data Acquisition Team Member',
    org: 'UMSAE Formula Electric',
    when: 'Current',
    points: ['Member of the data acquisition sub-team on the University of Manitoba’s student-built electric race car.'],
  },
  {
    role: 'Undergraduate Research Assistant: Remote Sensing & ML',
    org: 'University of Manitoba',
    when: 'Summer 2026',
    points: ['Training data and a deep-learning model for finding ice ridges in Sentinel-1 SAR imagery (see Projects).'],
  },
  {
    role: 'Undergraduate Research Assistant: Precision Agriculture',
    org: 'University of Manitoba',
    when: 'Summer 2025',
    points: ['Weather station build, cold-environment sensor testing, FreeRTOS and GPR field work (see Projects).'],
  },
  {
    role: 'Freelance Python Developer',
    org: 'Remote, clients in Nigeria',
    when: '2022',
    points: ['Wrote Python code to help clients complete projects on strict deadlines.'],
  },
  {
    role: 'Python Programming Tutor',
    org: 'Complete Computers',
    when: '2021',
    points: ['Taught Python syntax and introductory programming concepts to children aged 8–10.'],
  },
];

const LEADERSHIP = [
  {
    role: 'Webmaster & Seminar Organizer',
    org: 'IEEE GRSS Winnipeg Student Chapter',
    when: '2026',
    text: 'I’m the chapter’s webmaster, and I created and run its LinkedIn page. I also helped organize the GRSS–CRSS Student Chapters seminar at UManitoba in October 2026.',
  },
  {
    role: 'Marketing Director & Campus Ministry Representative',
    org: 'St. Paul’s College Student Council',
    when: '2024 – Present',
    text: 'I lead marketing for council events and volunteer regularly at college and campus ministry events.',
  },
];

const SKILLS: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'C', 'C++', 'Java', 'MATLAB', 'ARM Assembly', 'Verilog', 'HTML'] },
  { group: 'Embedded & Hardware', items: ['ESP32', 'Arduino', 'FreeRTOS', 'FPGA', 'Sensor testing', 'Ground Penetrating Radar', 'Electronic circuits'] },
  { group: 'ML & Data', items: ['TensorFlow', 'U-Net segmentation', 'Image processing', 'Dataset labelling', 'ESA SNAP', 'SAR imagery'] },
  { group: 'Tools', items: ['Git & GitHub', 'VS Code', 'PyQt5', 'REST APIs', 'React', 'Tailwind CSS'] },
];

const NAV: [string, string][] = [
  ['Work', 'work'],
  ['Experience', 'experience'],
  ['Skills', 'skills'],
  ['Contact', 'contact'],
];

function Heading({ id, children, note }: { id: string; children: React.ReactNode; note?: string }) {
  return (
    <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12 items-baseline">
      <h2 id={id} className="text-[clamp(1.9rem,1.2rem+2.4vw,3rem)] font-semibold tracking-[-0.025em] leading-[1.05] text-ink">{children}</h2>
      {note && <p className="text-base text-muted max-w-[52ch]">{note}</p>}
    </div>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted" aria-label="Tools used">
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}

function MediaGrid({ media }: { media: Media[] }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {media.map((m, i) => {
        const big = m.wide || i === 0 || (i === media.length - 1 && (media.length - 1) % 2 === 1 && !media.slice(1).some((x) => x.wide));
        const cls = `${big ? 'col-span-2 aspect-[16/10]' : 'aspect-[4/3]'} w-full object-cover rounded-[6px] bg-line`;
        return m.video ? (
          <video key={m.src} src={m.src} poster={m.poster} controls playsInline preload="metadata" aria-label={m.alt} className={`${cls} bg-ink`} />
        ) : (
          <a key={m.src} href={m.src} target="_blank" rel="noreferrer" className={`${big ? 'col-span-2' : ''} block rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}>
            <img src={m.src} alt={m.alt} title={m.alt} loading="lazy" className={cls} />
          </a>
        );
      })}
    </div>
  );
}

function CaseStudy({ p, flip }: { p: Project; flip?: boolean }) {
  return (
    <article className="grid gap-8 lg:gap-14 lg:grid-cols-12 py-14 md:py-20 border-t border-line first:border-t-0">
      <div className={`lg:col-span-5 ${flip ? 'lg:order-2 lg:col-start-8' : ''}`}>
        <p className="text-sm text-muted">{p.kind}{p.when ? `, ${p.when}` : ''}</p>
        <h3 className="mt-2 text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] font-semibold tracking-[-0.02em] leading-[1.1] text-ink text-balance">{p.title}</h3>
        <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink/85 max-w-[60ch]">{p.problem}</p>
        <ul className="mt-5 space-y-2.5 text-[0.98rem] leading-relaxed max-w-[60ch]">
          {p.did.map((d) => (
            <li key={d} className="pl-5 relative before:absolute before:left-0 before:top-[0.7em] before:w-2 before:h-px before:bg-accent">{d}</li>
          ))}
        </ul>
        {p.outcome && <p className="mt-5 text-[0.98rem] leading-relaxed max-w-[60ch] text-ink"><span className="font-semibold">Result.</span> {p.outcome}</p>}
        <div className="mt-6"><Tags items={p.tags} /></div>
        {p.link && (
          <a href={p.link.href} target="_blank" rel="noreferrer" className="link mt-5 inline-flex items-center gap-1 text-[0.98rem] font-medium">
            {p.link.label}<ArrowUpRight aria-hidden className="w-4 h-4" />
          </a>
        )}
      </div>
      {p.media && <div className={`lg:col-span-7 ${flip ? 'lg:order-1 lg:col-start-1 lg:row-start-1' : ''}`}><MediaGrid media={p.media} /></div>}
    </article>
  );
}

function SmallProject({ p }: { p: Project }) {
  return (
    <li className="grid gap-2 md:grid-cols-12 md:gap-8 py-7 border-t border-line">
      <div className="md:col-span-4">
        <h3 className="text-lg font-semibold tracking-[-0.01em] text-ink leading-snug">{p.title}</h3>
        <p className="text-sm text-muted">{p.kind}{p.when ? `, ${p.when}` : ''}</p>
      </div>
      <div className="md:col-span-8">
        <p className="text-[0.98rem] leading-relaxed max-w-[64ch]">{p.problem} {p.did.join(' ')}</p>
        <div className="mt-3"><Tags items={p.tags} /></div>
      </div>
    </li>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  return (
    <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur-md border-b border-line">
      <nav className="wrap h-16 flex items-center justify-between gap-6" aria-label="Main">
        <a href="#top" className="font-semibold tracking-[-0.01em] text-ink">Anthony Otoide</a>
        <div className="hidden md:flex items-center gap-7 text-[0.95rem]">
          {NAV.map(([label, id]) => <a key={id} href={`#${id}`} className="navlink">{label}</a>)}
          <a href={LINKS.photography} className="navlink">Photography</a>
          <a href={LINKS.resume} target="_blank" rel="noreferrer" className="btn btn-dark">Résumé</a>
        </div>
        <button ref={btn} type="button" className="md:hidden -mr-2 p-2.5 rounded-md text-ink press" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
          {open ? <X className="w-6 h-6" aria-hidden /> : <Menu className="w-6 h-6" aria-hidden />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </nav>
      <div id="mobile-nav" data-open={open} className="mobile-nav md:hidden">
        <div className="wrap pb-5 flex flex-col text-lg">
          {NAV.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="py-3 border-t border-line">{label}</a>)}
          <a href={LINKS.photography} className="py-3 border-t border-line">Photography</a>
          <a href={LINKS.resume} target="_blank" rel="noreferrer" className="py-3 border-t border-line">Résumé (PDF)</a>
        </div>
      </div>
    </header>
  );
}

export default function App() {
  const featured = PROJECTS.filter((p) => p.media);
  const others = PROJECTS.filter((p) => !p.media);
  return (
    <div className="min-h-screen bg-paper text-ink/90 antialiased">
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] btn btn-dark">Skip to work</a>
      <Nav />

      <main id="top">
        {/* Opening: the radar tile is the subject; the name sits beside it */}
        <section className="wrap pt-12 md:pt-20 pb-16 md:pb-24 grid gap-10 lg:grid-cols-12 lg:gap-14 items-end">
          <div className="lg:col-span-7 reveal">
            <div className="flex items-center gap-4">
              <img src={`${BASE}images/profile.jpg`} alt="Anthony Otoide" width={600} height={600} className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover" />
              <p className="text-[0.98rem] leading-snug text-muted">Computer Engineering (Co-op)<br />University of Manitoba, Winnipeg</p>
            </div>
            <h1 className="mt-8 text-[clamp(2.5rem,1.2rem+4.6vw,5.25rem)] font-semibold tracking-[-0.035em] leading-[0.95] text-ink text-balance">
              Embedded systems and machine learning for remote sensing.
            </h1>
            <p className="mt-7 text-[1.125rem] md:text-[1.25rem] leading-relaxed max-w-[54ch] text-ink/80">
              I’m Anthony. I train U-Net models to find ice ridges in satellite radar, build low-cost sensor stations on the ESP32, and work on data acquisition for an electric race car.
            </p>
            <p className="mt-6 text-[1rem] text-ink">
              <span className="font-semibold">Looking for a Summer 2027 co-op</span> in software, embedded or ML. Expected graduation May 2029.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <a href={LINKS.email} className="btn btn-accent"><Mail aria-hidden className="w-4 h-4" />Email me</a>
              <a href={LINKS.resume} target="_blank" rel="noreferrer" className="btn btn-line"><FileText aria-hidden className="w-4 h-4" />Résumé</a>
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn"><Linkedin aria-hidden className="w-5 h-5" /></a>
              <a href={LINKS.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub"><Github aria-hidden className="w-5 h-5" /></a>
            </div>
          </div>
          <figure className="lg:col-span-5 reveal reveal-late">
            <img src={img('sar-snap-patch.png')} alt="A processed Sentinel-1 radar tile of lake ice: grainy grey ice with dark open patches" width={512} height={512}
                 className="w-full aspect-square object-cover rounded-[6px] [image-rendering:auto]" />
            <figcaption className="mt-3 text-sm text-muted max-w-[46ch]">
              A Sentinel-1 SAR tile after processing in ESA SNAP. Tiles like this, 1,900+ of them labelled by hand, are the training set for my ice-ridge model.
            </figcaption>
          </figure>
        </section>

        {/* Work */}
        <section aria-labelledby="work" className="scroll-mt-16 bg-white border-y border-line">
          <div className="wrap pt-20 md:pt-28">
            <Heading id="work" note="Two summers of research at the University of Manitoba, then the projects I built on my own and in class.">Selected work</Heading>
          </div>
          <div className="wrap">
            {featured.map((p, i) => <CaseStudy key={p.title} p={p} flip={i % 2 === 1} />)}
          </div>
          <div className="wrap pb-20 md:pb-28">
            <h3 className="text-xl font-semibold tracking-[-0.015em] text-ink mb-2">Also built</h3>
            <ul>{others.map((p) => <SmallProject key={p.title} p={p} />)}</ul>
          </div>
        </section>

        {/* Experience */}
        <section aria-labelledby="experience" className="scroll-mt-16 wrap py-20 md:py-28">
          <Heading id="experience">Experience</Heading>
          <ol className="mt-12">
            {EXPERIENCE.map((e) => (
              <li key={e.role} className="grid gap-1 md:grid-cols-12 md:gap-8 py-6 border-t border-line">
                <p className="md:col-span-3 text-sm text-muted md:pt-1">{e.when}</p>
                <div className="md:col-span-9">
                  <h3 className="text-lg font-semibold text-ink leading-snug">{e.role}</h3>
                  <p className="text-[0.98rem] text-muted">{e.org}</p>
                  <ul className="mt-2 text-[0.98rem] leading-relaxed max-w-[64ch]">{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Skills */}
        <section aria-labelledby="skills" className="scroll-mt-16 bg-white border-y border-line">
          <div className="wrap py-20 md:py-28">
            <Heading id="skills" note="Relevant coursework: Microprocessing Systems (ARM Assembly), Data Structures and Statistics.">Skills</Heading>
            <dl className="mt-12 grid gap-x-12 sm:grid-cols-2">
              {SKILLS.map((s) => (
                <div key={s.group} className="py-6 border-t border-line">
                  <dt className="text-lg font-semibold text-ink">{s.group}</dt>
                  <dd className="mt-2 text-[1rem] leading-relaxed text-ink/80">{s.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Leadership */}
        <section aria-labelledby="leadership" className="scroll-mt-16 wrap py-20 md:py-28">
          <Heading id="leadership">Leadership and community</Heading>
          <div className="mt-12 grid gap-x-12 md:grid-cols-2">
            {LEADERSHIP.map((l) => (
              <article key={l.role} className="py-6 border-t border-line">
                <h3 className="text-lg font-semibold text-ink leading-snug">{l.role}</h3>
                <p className="text-[0.98rem] text-muted">{l.org}, {l.when}</p>
                <p className="mt-3 text-[1rem] leading-relaxed max-w-[60ch]">{l.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-[1rem] leading-relaxed max-w-[64ch]">
            Outside engineering I play table tennis, chess and soccer, and I photograph portraits and events around Winnipeg. <a className="link" href={LINKS.photography}>See my photography</a>.
          </p>
        </section>

        {/* Contact */}
        <section aria-labelledby="contact" className="scroll-mt-16 bg-ink text-paper">
          <div className="wrap py-20 md:py-28">
            <h2 id="contact" className="text-[clamp(2.2rem,1.2rem+4vw,4.5rem)] font-semibold tracking-[-0.03em] leading-[1] max-w-[18ch] text-balance">
              Hiring for Summer 2027? Let’s talk.
            </h2>
            <p className="mt-6 text-[1.125rem] leading-relaxed text-paper/75 max-w-[54ch]">I’m looking for a co-op in software, embedded systems or ML. Email is the fastest way to reach me.</p>
            <a href={LINKS.email} className="mt-10 inline-block text-[clamp(1.25rem,0.9rem+1.6vw,2.25rem)] font-medium tracking-[-0.015em] underline decoration-paper/30 underline-offset-[0.2em] hover:decoration-paper transition-[text-decoration-color] duration-200 break-all">
              {LINKS.emailText}
            </a>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[1rem]">
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-paper/80 hover:text-paper"><Linkedin aria-hidden className="w-4 h-4" />LinkedIn</a>
              <a href={LINKS.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-paper/80 hover:text-paper"><Github aria-hidden className="w-4 h-4" />GitHub</a>
              <a href={LINKS.resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-paper/80 hover:text-paper"><FileText aria-hidden className="w-4 h-4" />Résumé (PDF)</a>
            </div>
          </div>
          <footer className="wrap"><div className="py-8 border-t border-paper/15 flex flex-wrap justify-between gap-4 text-sm text-paper/60">
            <p>© {new Date().getFullYear()} Anthony Otoide</p>
            <a href={LINKS.photography} className="hover:text-paper">Photography portfolio</a>
          </div></footer>
        </section>
      </main>
    </div>
  );
}
