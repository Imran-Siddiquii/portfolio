import type { Metadata } from 'next';
import Link from 'next/link';
import { bugs, features } from './content';

export const metadata: Metadata = {
  title: 'Saba Hospitality Case Studies | Mohd Imran',
  description:
    'End-to-end feature delivery and debugging across hotel checkout, payments, guest messaging, and staff operations.',
  alternates: { canonical: '/case-studies' },
  openGraph: {
    title: 'Saba Hospitality Case Studies | Mohd Imran',
    description:
      'Feature requirements, engineering decisions, and bugs investigated at Saba Hospitality.',
    url: '/case-studies',
  },
};

export default function CaseStudies() {
  return (
    <main className="case-studies" id="top">
      <header className="case-intro">
        <Link className="case-back" href="/#experience">
          ← Back to portfolio
        </Link>
        <p className="eyebrow">Client work at Zethic Technologies</p>
        <h1>Saba Hospitality case studies</h1>
        <p>
          My work across the guest app, hotel dashboard, Laravel API, and React Native staff app,
          from clarifying requirements through implementation and verification.
        </p>
        <nav className="case-jump-links" aria-label="Case study sections">
          <a href="#requirements">Requirements process</a>
          <a href="#features">End-to-end features</a>
          <a href="#bugs">Bugs and investigations</a>
        </nav>
      </header>
      <section className="case-section" id="requirements">
        <h2>How I clarified requirements</h2>
        <ol className="case-process">
          <li>
            <strong>Start with the task and the existing workflow.</strong> For checkout, I used the
            requirements workbook and existing guest flows to establish which labels, options, and
            visibility rules needed to carry over.
          </li>
          <li>
            <strong>Write down the edge cases.</strong> I used task discussions and workflow notes
            to clarify what should happen when the guest changes type, a translation is missing, an
            open request refreshes, or a hotel switches voucher providers after a purchase.
          </li>
          <li>
            <strong>Verify the behavior across the interfaces it affects.</strong> I paired focused
            regression checks with before-and-after comparisons, including checkout snapshot audits,
            browser reproductions, and staging checks for first-load behavior.
          </li>
        </ol>
      </section>
      <section className="case-section" id="features">
        <h2>End-to-end features</h2>
        <ul className="case-jump-links case-feature-links" aria-label="Jump to a feature">
          {features.map(({ id, title }) => (
            <li key={id}>
              <a href={'#' + id}>{title}</a>
            </li>
          ))}
        </ul>
        {features.map(({ id, title, scope, requirement, delivery, decision }) => (
          <article className="case-feature" id={id} key={id}>
            <header>
              <h3>{title}</h3>
              <p>{scope}</p>
            </header>
            <dl>
              <div>
                <dt>Requirement</dt>
                <dd>{requirement}</dd>
              </div>
              <div>
                <dt>What I built</dt>
                <dd>{delivery}</dd>
              </div>
              <div>
                <dt>Engineering decision</dt>
                <dd>{decision}</dd>
              </div>
            </dl>
          </article>
        ))}
      </section>
      <section className="case-section" id="bugs">
        <h2>Bugs and investigations</h2>
        <ul className="case-bugs">
          {bugs.map(({ title, detail, status }) => (
            <li key={title}>
              <h3>{title}</h3>
              {status && <span className="case-status">{status}</span>}
              <p>{detail}</p>
            </li>
          ))}
        </ul>
      </section>
      <footer className="case-footer">
        <Link href="/#experience">← Back to experience</Link>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
