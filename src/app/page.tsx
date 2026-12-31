'use client';

import { MotionConfig, motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

const resumeUrl = '/Mohd-Imran-Resume.pdf';
const email = 'siddiquiimran132@gmail.com';
const github = 'https://github.com/Imran-Siddiquii';

const experience = [
  {
    company: 'Zethic Technologies LLP',
    role: 'Frontend Web Developer',
    period: 'May 2023 – Present',
    description:
      'I build frontend features for hospitality, data comparison, and operations platforms.',
    projects: [
      {
        name: 'Saba Hospitality',
        period: 'May 2023 – Feb 2025 and Jun 2025 – Present',
        product: 'Guest app and hotel dashboard',
        contributions: [
          'Reduced guest app load time by 50% by switching to direct imports, removing unused dependencies, and tuning vendor chunks. Migrated the progressive web app from Material UI v5 to v7.',
          'Built a responsive WebP delivery pipeline across the Laravel API, React dashboard, and guest app. The app serves the original image while smaller variants are generated.',
          'Built hotel-level controls for six checkout field groups, including scheduling, guest type, and delivery destination. Hotels can configure visibility, with access scoped by staff role.',
          'Integrated PayOne payment status checks, redirects, and receipts across checkout and the staff dashboard. Prevented duplicate order confirmations and restored order state after page reloads.',
          'Added voucher redemption, refunds, and loyalty-point payments to guest checkout.',
          'Used RTK Query for typed API requests, caching, and consistent loading and error feedback across dashboard screens.',
          'Built conversation search, staff-only notes, and a paginated guest directory with filters and bulk tagging. Added push notifications and image uploads to the React Native staff app.',
        ],
      },
      {
        name: 'Qyrus',
        period: 'Mar – Apr 2025',
        product: 'Data comparison and job management',
        contributions: [
          'Built virtualized tables with Next.js and TypeScript, combining infinite scrolling and API pagination so users could inspect large datasets without rendering every row.',
          'Built an XFlow mapping view where users can review automatically matched fields across two datasets before running a comparison.',
          'Built a workflow for configuring prerequisite API calls before a job runs and tested frontend behavior with Jest.',
        ],
      },
      {
        name: 'Mission Guide',
        period: 'May 2025',
        product: 'ESG assessment platform',
        contributions: [
          'Built assessment dashboards for admins, assessors, and managers with Laravel, Filament, and Alpine.js.',
          'Added validation that adapts to the questionnaire and enabled CSV exports of assessment data.',
        ],
      },
      {
        name: 'Credvent Docs',
        period: 'Feb 2025',
        product: 'Bank directory and procedure tracking',
        contributions: [
          'Built bank search and procedure tracking with React, Laravel, and Inertia.js.',
          'Enabled bulk Excel and CSV imports and exports, with validation and error feedback for invalid records.',
        ],
      },
    ],
  },
  {
    company: 'Hola9 Classifieds India Pvt Ltd',
    role: 'Frontend Developer',
    period: 'Sep 2022 – Apr 2023',
    description: 'I built the listing and search experience for a classifieds platform.',
    contributions: [
      'Delivered 10+ responsive React layouts for desktop and mobile and checked them across browsers.',
      'Built listing pages and search filters with Ant Design and used Redux Toolkit to manage shared UI state.',
    ],
  },
];

const skills = [
  [
    'Frontend',
    'JavaScript (ES6+)',
    'React.js',
    'Next.js',
    'TypeScript',
    'HTML5',
    'CSS3',
    'SCSS',
    'Tailwind CSS',
    'Material UI',
    'Ant Design',
    'Framer Motion',
  ],
  [
    'State & testing',
    'Redux Toolkit',
    'RTK Query',
    'Redux-Saga',
    'REST APIs',
    'Jest',
    'React Testing Library',
  ],
  [
    'Backend & mobile',
    'Node.js',
    'Express.js',
    'Laravel',
    'PHP',
    'PostgreSQL',
    'MongoDB',
    'React Native',
    'Firebase',
    'Socket.IO',
  ],
  ['Tools', 'Vite', 'Docker', 'Kubernetes', 'Nginx', 'Ubuntu Linux', 'Git', 'GitHub', 'Postman'],
];

const reveal = {
  initial: { y: 12 },
  whileInView: { y: 0 },
  viewport: { once: true },
  transition: { duration: 0.45, ease: 'easeOut' as const },
};

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

function VocabularyPreview() {
  const [status, setStatus] = useState('');

  function playPronunciation() {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      setStatus('Audio is unavailable in this browser.');
      return;
    }

    window.speechSynthesis.cancel();
    const pronunciation = new SpeechSynthesisUtterance('Resilient');
    pronunciation.lang = 'en-US';
    pronunciation.rate = 0.85;
    pronunciation.onstart = () => setStatus('Playing “resilient”.');
    pronunciation.onend = () => setStatus('');
    pronunciation.onerror = (event) => {
      if (event.error !== 'canceled' && event.error !== 'interrupted') {
        setStatus('Audio is unavailable in this browser.');
      }
    };
    window.speechSynthesis.speak(pronunciation);
  }

  return (
    <div className="project-visual" role="group" aria-label="Vocabulary mobile app preview">
      <div className="orbit orbit-one" aria-hidden="true" />
      <div className="orbit orbit-two" aria-hidden="true" />
      <motion.div
        className="phone"
        initial={{ rotate: 0, y: 12 }}
        whileInView={{ rotate: -2, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 90, damping: 14 }}
      >
        <div className="phone-top">
          <span />
          <b>Vocabulary</b>
          <span>•••</span>
        </div>
        <div className="lesson-progress">
          <span>Daily practice</span>
          <b>3 / 5</b>
        </div>
        <div className="word-card">
          <span className="word-label">WORD OF THE DAY</span>
          <strong>Resilient</strong>
          <p>able to recover quickly from difficulty</p>
          <button className="sound-button" type="button" onClick={playPronunciation}>
            Listen <span className="sr-only">to “resilient”</span>
          </button>
          <p className="preview-status" role="status">
            {status}
          </p>
        </div>
        <div className="practice-row">
          <i>1</i>
          <span>
            <b>Listen</b>
            <small>Hear it clearly</small>
          </span>
          <em>✓</em>
        </div>
        <div className="practice-row active">
          <i>2</i>
          <span>
            <b>Repeat</b>
            <small>Say it out loud</small>
          </span>
          <em>●</em>
        </div>
        <div className="practice-row">
          <i>3</i>
          <span>
            <b>Verify</b>
            <small>Check pronunciation</small>
          </span>
          <em>→</em>
        </div>
      </motion.div>
      <div className="floating-stat stat-one" aria-hidden="true">
        <b>200</b>
        <span>seed words</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <section className="hero" id="home" tabIndex={-1}>
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />
          <motion.div
            className="hero-copy"
            initial={{ y: 16 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="availability">
              <span /> Frontend Engineer
            </div>
            <h1>
              I build <em>fast, thoughtful</em> interfaces for complex products.
            </h1>
            <p>
              I&apos;m Mohd Imran, a frontend engineer with 4+ years of experience building React,
              Next.js, and TypeScript applications. My work includes making hotel checkout
              configurable, speeding up guest apps, and helping teams compare large datasets.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <ArrowIcon />
              </a>
              <a className="button button-secondary" href={resumeUrl}>
                View résumé
              </a>
            </div>
            <div className="hero-meta">
              <span>Bengaluru, India</span>
              <i />
              <span>Open to relocation across India</span>
              <i />
              <span>UTC +5:30</span>
            </div>
          </motion.div>
          <motion.div
            className="hero-mark"
            aria-hidden="true"
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.25, duration: 0.9, type: 'spring' }}
          >
            <div className="code-window">
              <div className="window-bar">
                <span />
                <span />
                <span />
              </div>
              <code>
                <small>01</small>
                <b>const</b> developer = {'{'}
              </code>
              <code>
                <small>02</small>&nbsp;&nbsp;name: <i>&apos;Mohd Imran&apos;</i>,
              </code>
              <code>
                <small>03</small>&nbsp;&nbsp;focus: <i>&apos;Useful products&apos;</i>,
              </code>
              <code>
                <small>04</small>&nbsp;&nbsp;craft: [<i>&apos;UI&apos;</i>,{' '}
                <i>&apos;performance&apos;</i>],
              </code>
              <code>
                <small>05</small>&nbsp;&nbsp;status: <i>&apos;building&apos;</i>
              </code>
              <code>
                <small>06</small>
                {'}'};
              </code>
            </div>
            <div className="spark spark-a">✦</div>
            <div className="spark spark-b">✳</div>
          </motion.div>
        </section>
        <ul className="ticker" aria-label="Key technologies">
          {['React.js', 'Next.js', 'TypeScript', 'React Native', 'Laravel'].map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>

        <section className="section project-section" id="work" tabIndex={-1}>
          <motion.div className="section-heading" {...reveal}>
            <p className="eyebrow">PORTFOLIO</p>
            <h2>Selected work</h2>
          </motion.div>
          <motion.article className="featured-project" {...reveal}>
            <div className="project-copy">
              <div className="project-index">PERSONAL PROJECT</div>
              <h3>Vocabulary</h3>
              <p className="project-lead">
                A pronunciation coach that helps learners master English through a simple listen,
                repeat, and verify loop.
              </p>
              <p>
                I built the mobile experience end-to-end with speech recognition, text-to-speech,
                locally cached audio, and progress synced through Firestore. I also implemented
                Google Play subscription purchases and restores.
              </p>
              <div className="project-metrics">
                <div>
                  <strong>200</strong>
                  <span>Words in the seed catalog</span>
                </div>
                <div>
                  <strong>3-step</strong>
                  <span>Learning loop</span>
                </div>
                <div>
                  <strong>Synced</strong>
                  <span>Lesson progress</span>
                </div>
              </div>
              <div className="tags">
                <span>React Native</span>
                <span>TypeScript</span>
                <span>Firebase</span>
                <span>Speech API</span>
                <span>Google Play IAP</span>
              </div>
              <a
                className="text-link"
                href={github + '/vocabulary'}
                target="_blank"
                rel="noreferrer"
              >
                View source on GitHub <ArrowIcon />
              </a>
            </div>
            <VocabularyPreview />
          </motion.article>
          <div className="project-grid">
            <motion.article className="mini-project dark-card" {...reveal}>
              <p>SABA HOSPITALITY · CLIENT PROJECT</p>
              <h3>Faster guest app and configurable checkout</h3>
              <p>
                I reduced guest PWA load time by 50% through direct imports, dependency cleanup, and
                vendor chunk configuration. I also built hotel-level visibility controls for six
                checkout field groups.
              </p>
              <div className="metric-pill">50% lower load time</div>
              <Link className="text-link" href="/case-studies">
                Read the Saba case studies <ArrowIcon />
              </Link>
            </motion.article>
            <motion.article className="mini-project light-card" {...reveal}>
              <p>QYRUS · CLIENT PROJECT</p>
              <h3>Comparing large datasets in the browser</h3>
              <p>
                I combined virtualized rows, infinite scrolling, and API pagination in Next.js. An
                XFlow mapping view lets users check automatic matches before comparing two datasets.
              </p>
            </motion.article>
            <motion.article className="mini-project light-card" {...reveal}>
              <p>MESSENGER · PERSONAL PROJECT</p>
              <h3>Real-time group chat</h3>
              <p>
                I built group messaging with React, Node.js, Express, MongoDB, and Socket.IO. I
                added debounced user search, protected routes, and persistent chat state.
              </p>
            </motion.article>
            <motion.article className="mini-project dark-card" {...reveal}>
              <p>DEVELOPER PORTFOLIO · PERSONAL PROJECT</p>
              <h3>This portfolio</h3>
              <p>
                I built this responsive site with Next.js, TypeScript, and Framer Motion, with
                social previews and reduced-motion support.
              </p>
              <a
                className="text-link"
                href={github + '/portfolio'}
                target="_blank"
                rel="noreferrer"
              >
                View portfolio source <ArrowIcon />
              </a>
            </motion.article>
            <motion.article className="construction-project" {...reveal}>
              <div className="construction-copy">
                <p>SAS CONSTRUCTION</p>
                <h3>Company and services website</h3>
                <p>
                  A company website that presents SAS Construction&apos;s services and project work.
                </p>
                <a
                  className="text-link"
                  href={github + '/sasconstruction'}
                  target="_blank"
                  rel="noreferrer"
                >
                  View source on GitHub <ArrowIcon />
                </a>
              </div>
              <div className="construction-visual" aria-hidden="true">
                <div className="blueprint-grid" />
                <div className="building-shape building-one" style={{ height: '58%' }} />
                <div className="building-shape building-two" style={{ height: '82%' }} />
                <div className="building-shape building-three" style={{ height: '43%' }} />
                <div className="crane">
                  <i />
                  <b />
                  <span />
                </div>
                <div className="site-label">
                  <small>PROJECT TYPE</small>
                  <strong>Commercial & Residential</strong>
                </div>
              </div>
            </motion.article>
          </div>
        </section>

        <section className="section about-section" id="about" tabIndex={-1}>
          <motion.div className="about-intro" {...reveal}>
            <p className="eyebrow">ABOUT ME</p>
            <h2>Frontend engineering for data and operations</h2>
          </motion.div>
          <motion.div className="about-copy" {...reveal}>
            <p>
              I work on interfaces people use to make decisions and complete tasks, from configuring
              hotel checkout to comparing large datasets. I focus on performance, predictable UI
              state, and clear feedback when a request fails.
            </p>
            <h3>Education</h3>
            <p>Bachelor of Computer Applications, Vijaya Degree College · 2019</p>
          </motion.div>
        </section>

        <section className="section experience-section" id="experience" tabIndex={-1}>
          <motion.div className="section-heading" {...reveal}>
            <h2>Experience</h2>
          </motion.div>
          <div className="timeline">
            {experience.map((job) => (
              <motion.article key={job.company} className="timeline-item" {...reveal}>
                <div className="job-title">
                  <h3>{job.company}</h3>
                  <p className="job-role">{job.role}</p>
                  <p className="job-period">{job.period}</p>
                </div>
                <div className="job-detail">
                  <p>{job.description}</p>
                  {job.projects && (
                    <div className="client-projects">
                      {job.projects.map(({ name, period, product, contributions }) => (
                        <section className="client-project" key={name}>
                          <header className="client-project-header">
                            <h4>{name}</h4>
                            <p className="job-period">{period}</p>
                          </header>
                          <p className="client-project-product">{product}</p>
                          {name === 'Saba Hospitality' && (
                            <Link className="case-experience-link" href="/case-studies">
                              Read the Saba case studies <ArrowIcon />
                            </Link>
                          )}
                          <ul className="job-contributions">
                            {contributions.map((contribution) => (
                              <li key={contribution}>{contribution}</li>
                            ))}
                          </ul>
                        </section>
                      ))}
                    </div>
                  )}
                  {job.contributions && (
                    <ul className="job-contributions">
                      {job.contributions.map((contribution) => (
                        <li key={contribution}>{contribution}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section skills-section" id="skills" tabIndex={-1}>
          <motion.div className="skills-title" {...reveal}>
            <h2>Technical skills</h2>
          </motion.div>
          <div className="skill-groups">
            {skills.map(([title, ...items]) => (
              <motion.div className="skill-group" key={title} {...reveal}>
                <h3>{title}</h3>
                <div>
                  {items.map((item) => (
                    <b key={item}>{item}</b>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact" tabIndex={-1}>
          <motion.div {...reveal}>
            <h2>
              Get in <em>touch.</em>
            </h2>
            <a className="contact-email" href={`mailto:${email}`}>
              {email} <ArrowIcon />
            </a>
            <div className="contact-details">
              <a href="tel:+918310948934">+91 83109 48934</a>
              <a href={resumeUrl} download>
                Download résumé ↓
              </a>
              <a href={github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/imran-siddiqui-45aa50174/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </motion.div>
        </section>
      </main>
      <footer>
        <span>© Mohd Imran</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </MotionConfig>
  );
}
