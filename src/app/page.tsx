'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';

const experience = [
  { company: 'Zethic Technologies LLP', role: 'Full-Stack Developer', period: 'May 2023 — Feb 2025 · Jun 2025 — Present', description: 'Building guest-engagement products for Saba Hospitality across React, Laravel, PostgreSQL, and Kubernetes.', wins: ['50% faster PWA loads', '80% fewer unauthorized attempts', '100% push delivery in China'] },
  { company: 'Qyrus', role: 'Frontend Developer', period: 'Mar 2025 — Apr 2025', description: 'Delivered data-intensive workflows in Next.js and TypeScript, from virtualized tables to visual source-target mapping.', wins: ['40% faster table rendering', '30% fewer mapping errors', '50% less manual setup'] },
  { company: 'Hola9 Classifieds', role: 'Frontend Developer', period: 'Sep 2022 — Apr 2023', description: 'Created responsive, mobile-first product experiences with React, Redux Toolkit, and Ant Design.', wins: ['30% higher engagement', '10+ responsive layouts', '40% usability improvement'] },
];

const skills = [
  ['Frontend', 'React.js', 'Next.js', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'Ant Design'],
  ['Backend', 'Node.js', 'Express.js', 'Laravel', 'PHP', 'PostgreSQL', 'MongoDB'],
  ['Tools', 'Docker', 'Kubernetes', 'Nginx', 'Git', 'Jest', 'Postman'],
];

const reveal = { initial: { opacity: 0, y: 26 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-80px' }, transition: { duration: 0.65, ease: 'easeOut' as const } };

function ArrowIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5" /></svg>;
}

function VocabularyPreview() {
  return (
    <div className="project-visual" aria-label="Vocabulary mobile app preview">
      <motion.div className="orbit orbit-one" animate={{ rotate: 360 }} transition={{ duration: 16, repeat: Infinity, ease: 'linear' }} />
      <motion.div className="orbit orbit-two" animate={{ rotate: -360 }} transition={{ duration: 22, repeat: Infinity, ease: 'linear' }} />
      <motion.div className="phone" initial={{ rotate: 4, y: 12 }} whileInView={{ rotate: -2, y: 0 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 90, damping: 14 }}>
        <div className="phone-top"><span /><b>Vocabulary</b><span>•••</span></div>
        <div className="lesson-progress"><span>Daily practice</span><b>3 / 5</b></div>
        <div className="word-card">
          <span className="word-label">WORD OF THE DAY</span><strong>Resilient</strong><p>able to recover quickly from difficulty</p>
          <motion.button className="sound-button" aria-label="Play pronunciation" animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 2, repeat: Infinity }}><span>◖</span> Listen</motion.button>
        </div>
        <div className="practice-row"><i>1</i><span><b>Listen</b><small>Hear it clearly</small></span><em>✓</em></div>
        <div className="practice-row active"><i>2</i><span><b>Repeat</b><small>Say it out loud</small></span><em>●</em></div>
        <div className="practice-row"><i>3</i><span><b>Verify</b><small>Check pronunciation</small></span><em>→</em></div>
      </motion.div>
      <motion.div className="floating-stat stat-one" animate={{ y: [0, -9, 0] }} transition={{ duration: 3.4, repeat: Infinity }}><b>200</b><span>curated words</span></motion.div>
      <motion.div className="floating-stat stat-two" animate={{ y: [0, 8, 0] }} transition={{ duration: 4.1, repeat: Infinity }}><b>96%</b><span>pronunciation</span></motion.div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <Navbar />
      <section className="hero" id="home">
        <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="availability"><span /> Available for remote opportunities</div>
          <h1>I turn complex ideas into <em>fast, human</em> digital products.</h1>
          <p>I&apos;m Mohd Imran, a frontend-focused full-stack engineer with nearly four years of experience building scalable web and mobile experiences with React, Next.js, TypeScript, and Laravel.</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowIcon /></a><a className="button button-secondary" href="/Mohd-Imran-Resume.pdf" target="_blank">View résumé</a></div>
          <div className="hero-meta"><span>Bangalore, India</span><i /><span>Open to worldwide remote</span><i /><span>UTC +5:30</span></div>
        </motion.div>
        <motion.div className="hero-mark" initial={{ opacity: 0, scale: 0.8, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.25, duration: 0.9, type: 'spring' }}>
          <div className="code-window"><div className="window-bar"><span /><span /><span /></div><code><small>01</small><b>const</b> developer = {'{'}</code><code><small>02</small>&nbsp;&nbsp;name: <i>&apos;Mohd Imran&apos;</i>,</code><code><small>03</small>&nbsp;&nbsp;focus: <i>&apos;Useful products&apos;</i>,</code><code><small>04</small>&nbsp;&nbsp;craft: [<i>&apos;UI&apos;</i>, <i>&apos;performance&apos;</i>],</code><code><small>05</small>&nbsp;&nbsp;status: <i>&apos;building&apos;</i></code><code><small>06</small>{'}'};</code></div>
          <motion.div className="spark spark-a" animate={{ rotate: [0, 16, 0], scale: [1, 1.15, 1] }} transition={{ duration: 4, repeat: Infinity }}>✦</motion.div><motion.div className="spark spark-b" animate={{ rotate: [0, -20, 0], y: [0, -7, 0] }} transition={{ duration: 3.2, repeat: Infinity }}>✳</motion.div>
        </motion.div>
      </section>
      <section className="ticker" aria-label="Key technologies"><div>React.js <span>✦</span> Next.js <span>✦</span> TypeScript <span>✦</span> React Native <span>✦</span> Laravel <span>✦</span> Product Engineering <span>✦</span></div></section>

      <section className="section project-section" id="work">
        <motion.div className="section-heading" {...reveal}><p className="eyebrow">SELECTED WORK · 01</p><h2>Products built to solve <span>real problems.</span></h2></motion.div>
        <motion.article className="featured-project" {...reveal}>
          <div className="project-copy"><div className="project-index">01 / FEATURED PROJECT</div><h3>Vocabulary</h3><p className="project-lead">A pronunciation coach that helps learners master English through a simple listen, repeat, and verify loop.</p><p>I built the mobile experience end-to-end with speech recognition, text-to-speech, real-time learning progress, and a premium content model—backed by Firebase and Google Play Billing.</p><div className="project-metrics"><div><strong>200</strong><span>Curated words</span></div><div><strong>3-step</strong><span>Learning loop</span></div><div><strong>Real-time</strong><span>Progress & updates</span></div></div><div className="tags"><span>React Native</span><span>TypeScript</span><span>Firebase</span><span>Speech API</span><span>Google Play IAP</span></div><a className="text-link" href="https://github.com/Imran-Siddiquii/vocabulary" target="_blank" rel="noreferrer">View source on GitHub <ArrowIcon /></a></div>
          <VocabularyPreview />
        </motion.article>
        <div className="project-grid">
          <motion.article className="mini-project dark-card" {...reveal}><span className="card-number">02</span><p>SABA HOSPITALITY</p><h3>Guest engagement at global scale.</h3><p>Improved PWA performance, secure authentication, payments, and reliable push delivery across restricted networks.</p><div className="metric-pill">↓ 50% load time</div></motion.article>
          <motion.article className="mini-project light-card" {...reveal}><span className="card-number">03</span><p>QYRUS</p><h3>Making complex data feel effortless.</h3><p>Built virtualized data tables and visual mapping workflows for faster, more accurate job configuration.</p><div className="metric-pill">↑ 40% rendering speed</div></motion.article>
          <motion.article className="construction-project" {...reveal}>
            <div className="construction-copy">
              <span className="card-number">04 / WEBSITE</span>
              <p>SAS CONSTRUCTION</p>
              <h3>A strong digital foundation for a construction brand.</h3>
              <p>A focused company website that presents SAS Construction&apos;s services and work through a clear, professional customer journey.</p>
              <a className="text-link" href="https://github.com/Imran-Siddiquii/sasconstruction" target="_blank" rel="noreferrer">View source on GitHub <ArrowIcon /></a>
            </div>
            <div className="construction-visual" aria-hidden="true">
              <div className="blueprint-grid" />
              <motion.div className="building-shape building-one" initial={{ height: 0 }} whileInView={{ height: '58%' }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.15 }} />
              <motion.div className="building-shape building-two" initial={{ height: 0 }} whileInView={{ height: '82%' }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }} />
              <motion.div className="building-shape building-three" initial={{ height: 0 }} whileInView={{ height: '43%' }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.45 }} />
              <div className="crane"><i /><b /><span /></div>
              <div className="site-label"><small>PROJECT TYPE</small><strong>Commercial & Residential</strong></div>
            </div>
          </motion.article>
        </div>
      </section>

      <section className="section about-section" id="about">
        <motion.div className="about-intro" {...reveal}><p className="eyebrow">ABOUT ME · 02</p><h2>Engineering with empathy, clarity, and a sharp eye for detail.</h2></motion.div>
        <motion.div className="about-copy" {...reveal}><p>I work across the stack, but the frontend is where I&apos;m most at home—translating complex requirements into responsive interfaces that feel straightforward to use.</p><p>From optimizing production PWAs and securing login flows to rendering large datasets and shipping subscription-based mobile products, I care about measurable outcomes and maintainable code in equal measure.</p><a className="text-link" href="mailto:siddiquiimran132@gmail.com">Let&apos;s work together <ArrowIcon /></a></motion.div>
        <div className="principles">{['Performance first', 'Accessible by default', 'Built for real users', 'Clear collaboration'].map((item, index) => <motion.div key={item} {...reveal}><span>0{index + 1}</span><b>{item}</b></motion.div>)}</div>
      </section>

      <section className="section experience-section" id="experience">
        <motion.div className="section-heading" {...reveal}><p className="eyebrow">EXPERIENCE · 03</p><h2>A track record of shipping <span>measurable improvements.</span></h2></motion.div>
        <div className="timeline">{experience.map((job, index) => <motion.article key={job.company} className="timeline-item" {...reveal}><div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div><div className="job-title"><h3>{job.company}</h3><p>{job.role}</p><small>{job.period}</small></div><div className="job-detail"><p>{job.description}</p><div>{job.wins.map((win) => <span key={win}>{win}</span>)}</div></div></motion.article>)}</div>
      </section>

      <section className="section skills-section" id="skills">
        <motion.div className="skills-title" {...reveal}><p className="eyebrow">TOOLKIT · 04</p><h2>Tools I use to move from idea to impact.</h2><p>Strong fundamentals, modern frameworks, and pragmatic choices for the product at hand.</p></motion.div>
        <div className="skill-groups">{skills.map(([title, ...items], groupIndex) => <motion.div className="skill-group" key={title} {...reveal}><span>0{groupIndex + 1}</span><h3>{title}</h3><div>{items.map((item) => <b key={item}>{item}</b>)}</div></motion.div>)}</div>
      </section>

      <section className="contact-section" id="contact"><motion.div {...reveal}><p className="eyebrow">LET&apos;S BUILD SOMETHING</p><h2>Have a complex problem?<br /><em>I&apos;d love to simplify it.</em></h2><a className="contact-email" href="mailto:siddiquiimran132@gmail.com">siddiquiimran132@gmail.com <ArrowIcon /></a><div className="contact-details"><a href="tel:+918310948934">+91 83109 48934</a><a href="https://github.com/Imran-Siddiquii" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/imran-siddiqui-45aa50174/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></motion.div></section>
      <footer><span>© 2026 Mohd Imran</span><span>Designed & built with care in Bangalore.</span><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}
