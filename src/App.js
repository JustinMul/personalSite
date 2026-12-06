import { useEffect, useRef, useState } from 'react';
import './App.css';
import resumePdf from './imgs/ResumeJustin.pdf';

const data = {
  name: 'Justin Mulroney',
  title: 'Software Engineering Manager',
  email: 'justinmulroney@gmail.com',
  location: 'Kingston, ON',
  github: 'https://github.com/JustinMul',
  linkedin: 'https://www.linkedin.com/in/justinmulroney/',
  statement:
    "I started in banking and analytics, moved into code, and now lead a small team at Fiscal.ai, still building alongside them across a Next.js app and the AI data pipeline behind it.",
  stats: [
    { value: 4, suffix: ' yrs', label: 'Full-stack experience in fintech' },
    { value: 200, suffix: 'K+', label: 'Daily active users on the platform' },
    { value: 1000, suffix: '+', label: 'Pull requests merged at Fiscal.ai' },
    { value: 79, suffix: '%', label: 'Faster LCP, from 3.8s to 0.8s' },
  ],
  experience: [
    {
      company: 'Fiscal.ai',
      location: 'Toronto',
      period: '2023 — Present',
      website: 'https://fiscal.ai/',
      roles: [
        {
          title: 'Software Engineering Manager',
          period: 'Jul 2026 — Present',
          highlights: [
            'Manage two engineers through 1:1s and OKR reviews, lead roadmap projects across the web app and data pipeline teams, and run hiring, including the QA take-home.',
            'Designed and built Fund Letters in two months: AI agents find each manager’s letters, monitors check twice a day, and extraction links every company to its security (35,000+ letters, 1,000+ managers).',
            'Lead the adjusted (non-GAAP) quality program toward 99.5% accuracy, testing every prompt and pipeline change against 1,200+ blind-labelled values.',
            'Took the dividends dataset to launch: fixed agent-based consolidation, added automated QA gates on every publish, and shipped forward dividend and yield in the API.',
            'Rebuilt the internal editor the data team uses to publish segments and KPIs for 2,500+ companies, and ran the cutover.',
            'Led an infrastructure sprint that closed paywall and credential leaks, hardened webhooks and auth, and cut daily-ratio load time from 9.6s to 1.5s.',
          ],
        },
        {
          title: 'Full Stack Developer',
          period: 'Sep 2023 — Jul 2026',
          highlights: [
            'Built features end to end for a research platform with 200,000+ daily users, across Next.js and Cloudflare Workers. Merged 1,000+ pull requests.',
            'Redesigned data fetching with RPC workers, KV caching and Lambda-triggered static generation: Lighthouse 47 → 91, LCP down 79%, TBT down 64%.',
            'Moved financials, segments, KPIs, estimates and custom metrics from a vendor to the in-house pipeline.',
            'Led the upgrades to Next.js 15 and 16 and the move from Prisma to Drizzle while feature work continued.',
            'Built AI features: a streaming copilot with tool calls, earnings-call and filing summaries, and generated research reports.',
            'Built white-label widgets and partner portals for enterprise customers; onboarded four developers and wrote the team’s coding standards.',
          ],
        },
      ],
      tech: ['Next.js', 'TypeScript', 'Python', 'LLM agents', 'Cloudflare Workers', 'AWS', 'Drizzle', 'PostgreSQL'],
    },
    {
      company: 'Ryna',
      location: 'Toronto',
      period: '2022 — 2023',
      website: 'https://theryna.com',
      roles: [
        {
          title: 'Software Engineer',
          period: '2022 — 2023',
          highlights: [
            'Launched theryna.com ahead of schedule on Next.js and Go, with reusable components that sped up later feature work.',
            'Set up Datadog monitoring, resolving incidents about 30% faster, and raised Lighthouse and SEO scores by 20%.',
          ],
        },
      ],
      tech: ['Next.js', 'Go', 'Datadog'],
    },
    {
      company: 'StackAdapt',
      location: 'Toronto',
      period: '2021 — 2022',
      roles: [
        {
          title: 'Business Analyst',
          period: '2021 — 2022',
          highlights: ['Analyzed programmatic campaign performance with Redshift and Tableau, and managed client deal setup.'],
        },
      ],
      tech: ['SQL', 'Redshift', 'Tableau'],
    },
    {
      company: 'RBC',
      location: 'Toronto',
      period: '2019 — 2021',
      roles: [
        {
          title: 'Graduate Rotational Analyst',
          period: '2019 — 2021',
          highlights: ['Rotated through teams at Royal Bank of Canada, working with large datasets and automating routine operations.'],
        },
      ],
      tech: ['SQL', 'Tableau', 'Excel VBA'],
    },
  ],
  education: {
    school: 'University of Toronto',
    degree: 'Bachelor of Commerce, Finance',
    period: '2015 — 2019',
  },
  projects: [
    {
      name: 'OWOC',
      year: '2022',
      kind: 'Charity platform',
      url: 'https://owoc.ca/',
      description:
        'A donation platform for a Toronto nonprofit, designed responsive-first so giving works as well on a phone as on a desktop.',
      tech: ['React', 'CSS', 'GitHub Pages'],
      art: 'ripple',
    },
    {
      name: 'Krypto',
      year: '2022',
      kind: 'Crypto dashboard',
      url: 'https://github.com/JustinMul/Krypto',
      description:
        'A real-time crypto dashboard that pulls several market APIs into one view, with live charts over WebSockets.',
      tech: ['React', 'Node.js', 'PostgreSQL', 'Chart.js', 'Socket.io'],
      art: 'chart',
    },
  ],
  skills: [
    { title: 'Languages', items: ['TypeScript', 'Python', 'SQL', 'JavaScript'] },
    { title: 'Web', items: ['React', 'Next.js', 'Node.js', 'Tailwind CSS', 'Mantine', 'TanStack Table', 'Drizzle', 'Prisma', 'PostgreSQL'] },
    { title: 'Cloud', items: ['AWS (Lambda, S3, SQS, ECS)', 'Cloudflare (Workers, KV, R2)', 'Google Cloud', 'Vercel', 'Terraform', 'Firebase'] },
    { title: 'AI', items: ['LLM agents', 'Prompt evaluation', 'Claude, OpenAI, Gemini APIs', 'MCP servers', 'Playwright'] },
    { title: 'Leadership', items: ['People management', 'Roadmap planning', 'Hiring and interviewing', 'Code review', 'Onboarding'] },
  ],
};

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const pad = (n) => String(n).padStart(2, '0');

/* ---------- Small pieces ---------- */

function Arrow({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3.5 10.5l7-7M5 3.5h5.5V9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Preloader({ onDone }) {
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      onDone();
      return;
    }
    const start = performance.now();
    const duration = 1100;
    let raf;
    const tick = (t) => {
      const p = Math.min((t - start) / duration, 1);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setLeaving(true);
        setTimeout(onDone, 700);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <div className={`preloader ${leaving ? 'is-leaving' : ''}`} aria-hidden="true">
      <span className="preloader-mark">JM</span>
      <span className="preloader-count">{pad(count)}</span>
    </div>
  );
}

function Lens() {
  return (
    <div className="lens" aria-hidden="true">
      <svg className="lens-type" viewBox="0 0 200 200">
        <defs>
          <path id="lens-circle" d="M100,100 m-86,0 a86,86 0 1,1 172,0 a86,86 0 1,1 -172,0" />
        </defs>
        <text>
          <textPath href="#lens-circle">
            full stack · next.js · typescript · cloud · ai · full stack · next.js · typescript · cloud · ai ·
          </textPath>
        </text>
      </svg>
      <div className="lens-ring" />
      <div className="lens-barrel" />
      <div className="lens-glass">
        <span className="lens-flare lens-flare--a" />
        <span className="lens-flare lens-flare--b" />
        <span className="lens-iris" />
      </div>
    </div>
  );
}

/* Words fill in from faint to solid as the block scrolls past. */
function ScrollFill({ text }) {
  const ref = useRef(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll('span'));
    if (prefersReducedMotion()) {
      spans.forEach((s) => (s.style.opacity = 1));
      return;
    }
    let raf = null;
    const update = () => {
      raf = null;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.25), 0), 1);
      const n = spans.length;
      spans.forEach((s, i) => {
        const w = Math.min(Math.max(p * n * 1.15 - i, 0), 1);
        s.style.opacity = 0.14 + 0.86 * w;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [text]);

  return (
    <p className="statement-text" ref={ref}>
      {words.map((w, i) => (
        <span key={i}>{w} </span>
      ))}
    </p>
  );
}

function CountUp({ value, suffix }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setN(value);
      return;
    }
    let raf;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (t) => {
          const p = Math.min((t - start) / 1400, 1);
          setN(Math.round((1 - Math.pow(1 - p, 4)) * value));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className="stat-value">
      {n.toLocaleString('en-US')}
      <span className="stat-suffix">{suffix}</span>
    </span>
  );
}

function ProjectArt({ type }) {
  if (type === 'chart') {
    return (
      <svg className="project-art" viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff8a3d" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ff8a3d" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[80, 160, 240, 320].map((y) => (
          <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="rgba(245,241,236,0.08)" />
        ))}
        <path
          className="chart-area"
          d="M0,300 L40,280 L80,290 L120,250 L160,262 L200,214 L240,230 L280,180 L320,196 L360,140 L400,158 L440,110 L480,128 L520,84 L560,96 L600,60 L600,400 L0,400 Z"
          fill="url(#chartFill)"
        />
        <path
          className="chart-line"
          d="M0,300 L40,280 L80,290 L120,250 L160,262 L200,214 L240,230 L280,180 L320,196 L360,140 L400,158 L440,110 L480,128 L520,84 L560,96 L600,60"
          fill="none"
          stroke="#ffb27a"
          strokeWidth="2.5"
        />
        <circle cx="600" cy="60" r="6" fill="#ffb27a" className="chart-dot" />
      </svg>
    );
  }
  return (
    <svg className="project-art" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="rippleCore" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#ffb27a" stopOpacity="0.9" />
          <stop offset="35%" stopColor="#d8452b" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#d8452b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="300" cy="220" r="220" fill="url(#rippleCore)" />
      {[40, 80, 120, 160, 200, 240].map((r, i) => (
        <circle
          key={r}
          className="ripple"
          style={{ animationDelay: `${i * 0.5}s` }}
          cx="300"
          cy="220"
          r={r}
          fill="none"
          stroke="rgba(245,241,236,0.22)"
        />
      ))}
    </svg>
  );
}

/* ---------- App ---------- */

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeJob, setActiveJob] = useState(0);
  const heroRef = useRef(null);
  const jobRefs = useRef([]);

  // Reveal-on-scroll for anything tagged with data-reveal
  useEffect(() => {
    if (!loaded) return;
    const els = document.querySelectorAll('[data-reveal]');
    if (prefersReducedMotion()) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [loaded]);

  // Highlight the experience entry nearest the middle of the screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveJob(Number(e.target.dataset.index));
        }),
      { rootMargin: '-45% 0px -45% 0px' }
    );
    jobRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  // Subtle parallax on the hero
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || prefersReducedMotion()) return;
    let raf = null;
    const onMove = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        const r = hero.getBoundingClientRect();
        hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        hero.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
    };
    const onScroll = () => hero.style.setProperty('--sy', Math.min(window.scrollY / window.innerHeight, 1).toFixed(3));
    hero.addEventListener('mousemove', onMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      hero.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || !loaded ? 'hidden' : '';
  }, [menuOpen, loaded]);

  const go = (id) => (e) => {
    e.preventDefault();
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  const scrollToJob = (i) => {
    jobRefs.current[i]?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
  };

  const nav = [
    ['about', 'About'],
    ['work', 'Work'],
    ['projects', 'Projects'],
    ['contact', 'Contact'],
  ];

  return (
    <div className={`app ${loaded ? 'is-loaded' : ''}`}>
      {!loaded && <Preloader onDone={() => setLoaded(true)} />}

      {/* Nav */}
      <header className="nav">
        <a href="#top" className="nav-mark" onClick={go('top')} aria-label="Back to top">
          JM
        </a>
        <nav className="nav-links" aria-label="Primary">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={go(id)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="pill pill--light" href={resumePdf} target="_blank" rel="noopener noreferrer">
            Résumé
          </a>
          <button
            className={`nav-burger ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`menu ${menuOpen ? 'is-open' : ''}`}>
        {nav.map(([id, label], i) => (
          <a key={id} href={`#${id}`} onClick={go(id)} style={{ transitionDelay: `${0.05 * i + 0.1}s` }}>
            <span className="menu-num">{pad(i + 1)}.</span> {label}
          </a>
        ))}
      </div>

      {/* Hero */}
      <section className="hero" id="top" ref={heroRef}>
        <div className="hero-beam" aria-hidden="true" />
        <div className="hero-beam hero-beam--soft" aria-hidden="true" />
        <div className="hero-dust" aria-hidden="true" />
        <div className="hero-lens">
          <Lens />
        </div>
        <div className="grain" aria-hidden="true" />

        <div className="hero-content">
          <h1 className="hero-name">
            <span className="line">
              <span>Justin</span>
            </span>
            <span className="line">
              <span>Mulroney</span>
            </span>
          </h1>
          <p className="hero-sub">
            A hands-on engineering manager building fast, AI-powered fintech products, and still writing a lot of the code.
          </p>
          <div className="hero-foot">
            <p>
              {data.title}
              <br />
              at Fiscal.ai
            </p>
            <p>
              Based in
              <br />
              {data.location}
            </p>
            <p className="hero-scroll">
              Scroll
              <br />
              to explore <span className="hero-scroll-line" />
            </p>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="statement light" id="about">
        <div className="wrap">
          <p className="label">About</p>
          <ScrollFill text={data.statement} />
        </div>
        <div className="wrap stats">
          {data.stats.map((s) => (
            <div className="stat" key={s.label} data-reveal>
              <CountUp value={s.value} suffix={s.suffix} />
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="work light" id="work">
        <div className="wrap work-grid">
          <div className="work-index">
            <div className="work-sticky">
              <p className="label">Experience</p>
              <ol className="work-list">
                {data.experience.map((job, i) => (
                  <li key={job.company}>
                    <button className={activeJob === i ? 'is-active' : ''} onClick={() => scrollToJob(i)}>
                      <span className="work-num">{pad(i + 1)}.</span>
                      {job.company}
                    </button>
                  </li>
                ))}
              </ol>
              <div className="edu">
                <p className="label">Education</p>
                <p className="edu-school">{data.education.school}</p>
                <p className="edu-meta">
                  {data.education.degree} · {data.education.period}
                </p>
              </div>
            </div>
          </div>

          <div className="work-details">
            {data.experience.map((job, i) => (
              <article
                key={job.company}
                className={`job ${activeJob === i ? 'is-active' : ''}`}
                data-index={i}
                ref={(el) => (jobRefs.current[i] = el)}
              >
                <div className="job-top">
                  <span className="job-num">{pad(i + 1)}</span>
                  <span className="job-period">{job.period}</span>
                </div>
                <h3 className="job-company">
                  {job.website ? (
                    <a href={job.website} target="_blank" rel="noopener noreferrer">
                      {job.company} <Arrow size={22} />
                    </a>
                  ) : (
                    job.company
                  )}
                </h3>
                <p className="job-role">{job.location}</p>
                {job.roles.map((r) => (
                  <div className="job-block" key={r.title}>
                    <div className="job-block-head">
                      <span>{r.title}</span>
                      {job.roles.length > 1 && <span>{r.period}</span>}
                    </div>
                    <ul className="job-points">
                      {r.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="tags">
                  {job.tech.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="skills light">
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <span key={k}>
                Next.js · TypeScript · Python · LLM agents · Cloudflare Workers · AWS · Drizzle · PostgreSQL · Terraform · MCP ·&nbsp;
              </span>
            ))}
          </div>
        </div>
        <div className="wrap">
          <p className="label">Toolkit</p>
          <div className="skills-grid">
            {data.skills.map((g, i) => (
              <div className="skill-col" key={g.title} data-reveal style={{ transitionDelay: `${i * 0.08}s` }}>
                <h4>
                  <span>{pad(i + 1)}</span>
                  {g.title}
                </h4>
                <ul>
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="projects dark" id="projects">
        <div className="grain" aria-hidden="true" />
        <div className="wrap">
          <div className="projects-head">
            <p className="label">Selected projects</p>
            <h2 className="big-title" data-reveal>
              Things I’ve built
              <br />
              on the side.
            </h2>
          </div>
          <div className="project-list">
            {data.projects.map((p, i) => (
              <a
                key={p.name}
                className="project"
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                data-reveal
              >
                <div className="project-media">
                  <ProjectArt type={p.art} />
                  <span className="project-name">{p.name}</span>
                  <span className="pill pill--glass project-cta">
                    View project <Arrow />
                  </span>
                </div>
                <div className="project-info">
                  <div className="project-meta">
                    <span>{pad(i + 1)}.</span>
                    <span>{p.kind}</span>
                    <span>{p.year}</span>
                  </div>
                  <p className="project-desc">{p.description}</p>
                  <div className="tags tags--dark">
                    {p.tech.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="contact dark" id="contact">
        <div className="hero-beam hero-beam--contact" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />
        <div className="wrap contact-inner">
          <p className="label">Contact</p>
          <h2 className="contact-title" data-reveal>
            Let’s build
            <br />
            something fast.
          </h2>
          <a className="contact-email" href={`mailto:${data.email}`} data-reveal>
            {data.email}
          </a>
          <div className="contact-actions" data-reveal>
            <a className="pill pill--light" href={`mailto:${data.email}`}>
              Send an email
            </a>
            <a className="pill pill--outline" href={data.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <Arrow />
            </a>
            <a className="pill pill--outline" href={data.github} target="_blank" rel="noopener noreferrer">
              GitHub <Arrow />
            </a>
            <a className="pill pill--outline" href={resumePdf} target="_blank" rel="noopener noreferrer">
              Résumé <Arrow />
            </a>
          </div>
        </div>

        <footer className="footer wrap">
          <div>
            <p className="footer-head">Design &amp; development</p>
            <p>Justin Mulroney</p>
          </div>
          <div>
            <p className="footer-head">Built with</p>
            <p>React, by hand</p>
          </div>
          <div>
            <p className="footer-head">Menu</p>
            {nav.map(([id, label]) => (
              <p key={id}>
                <a href={`#${id}`} onClick={go(id)}>
                  {label}
                </a>
              </p>
            ))}
          </div>
          <div className="footer-end">
            <a href="#top" onClick={go('top')} className="pill pill--outline">
              Back to top ↑
            </a>
            <p className="footer-copy">© {new Date().getFullYear()} Justin Mulroney</p>
          </div>
        </footer>
      </section>
    </div>
  );
}
