import Link from "next/link";
import { ScrollVar } from "./scroll-var";
import { InView } from "./in-view";
import { Arrow } from "./icons";
import { Barcode } from "./barcode";
import { CopyEmail } from "./copy-email";
import { education, measures, roles, site, skills } from "@/data/site";
import { projects } from "@/data/projects";
import type { CSSProperties } from "react";

const statement =
  "I’m a software engineer who likes owning the whole thing, from the schema to the last pixel. At IDT I build agentic AI tooling for defense software. On my own time I founded, designed and shipped two products that people use.";

export function Statement() {
  const words = statement.split(" ");
  return (
    <ScrollVar as="section" className="statement on-paper wrap" aria-label="Introduction">
      <p className="mono statement-note">
        {site.location}
        <br />
        B.S. Computer Science, {education.school}
      </p>
      <p className="statement-text" style={{ "--n": words.length } as CSSProperties}>
        {words.map((word, i) => (
          <span key={i} style={{ "--i": i } as CSSProperties}>
            {word}{" "}
          </span>
        ))}
      </p>
    </ScrollVar>
  );
}

export function Measures() {
  return (
    <section className="measures on-paper wrap" aria-labelledby="measures-h">
      <header className="measures-head">
        <h2 id="measures-h">Results I can put a number on.</h2>
        <p className="mono">
          Each pair is drawn to scale.
          <br />
          Outline is before, solid is after.
        </p>
      </header>
      <ol className="measure-list">
        {measures.map((m) => (
          <InView as="li" className="measure" key={m.what}>
            <div className="measure-meta">
              <h3>{m.what}</h3>
              <p className="mono">{m.where}</p>
            </div>
            <div className="measure-bars" style={{ "--r": m.ratio } as CSSProperties}>
              <span className="measure-before" />
              <span className="measure-after" />
              <span className="mono measure-a">{m.after}</span>
              <span className="mono measure-b">{m.before}</span>
            </div>
            <p className="measure-delta">{m.delta}</p>
          </InView>
        ))}
      </ol>
    </section>
  );
}

export function WorkIntro() {
  return (
    <section id="work" className="work-intro on-paper wrap" aria-labelledby="work-h">
      <h2 id="work-h">
        Two products I founded, <br className="wide" />
        designed and built.
      </h2>
      <p className="mono">
        Tended, 2026
        <br />
        Push / Pull, 2025
      </p>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="experience on-paper wrap" aria-labelledby="exp-h">
      <header className="section-head">
        <h2 id="exp-h">Experience</h2>
        <p className="mono">2022 – now</p>
      </header>
      <div className="roles">
        {roles.map((role) => (
          <InView as="article" className="role" key={role.org}>
            <p className="mono role-period">
              {role.period}
              {role.current && <span className="role-live">Current</span>}
            </p>
            <div className="role-title">
              <h3>{role.org}</h3>
              <p>{role.title}</p>
            </div>
            <ul className="role-points">
              {role.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </InView>
        ))}
      </div>
    </section>
  );
}

export function Archive() {
  const rest = projects.filter((project) => !project.featured);
  return (
    <section className="archive on-paper wrap" aria-labelledby="archive-h">
      <header className="section-head">
        <h2 id="archive-h">Earlier work</h2>
        <p className="mono">2023 – 2025</p>
      </header>
      <ul className="archive-list">
        {rest.map((project) => (
          <li key={project.slug}>
            <Link className="archive-row" href={`/projects/${project.slug}`}>
              <span className="archive-title">{project.title}</span>
              <span className="archive-sum">{project.summary}</span>
              <span className="mono archive-meta">{project.timeline}</span>
              <Arrow dir="up-right" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="about on-ink wrap" aria-labelledby="about-h">
      <div className="about-lead">
        <h2 id="about-h">About</h2>
        <div className="about-text">
          <p>
            I studied computer science at the University of Delaware and
            graduated in 2026. Along the way I interned on missile-defense
            simulation at SciTec, built agents with IBM for farmers in East
            Africa, and shipped tools used in 900+ facilities at EmberQA.
          </p>
          <p>
            Now I work on AI systems at Innovative Defense Technologies in
            Arlington, Virginia. Outside of work I run Tended and Push/Pull,
            which is where I get to make every decision, from pricing to
            padding.
          </p>
        </div>
      </div>
      <dl className="skills">
        {skills.map((group) => (
          <div key={group.label}>
            <dt className="mono">{group.label}</dt>
            <dd>{group.items.join(", ")}</dd>
          </div>
        ))}
        <div>
          <dt className="mono">Education</dt>
          <dd>
            {education.degree}, {education.school}, {education.period}. {education.cert}.
          </dd>
        </div>
      </dl>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="contact on-ink" aria-labelledby="contact-h">
      <div className="wrap contact-inner">
        <h2 id="contact-h" className="vh">
          Contact
        </h2>
        <a className="contact-mail" href={`mailto:${site.email}`}>
          btzlatin<wbr />@gmail.com
        </a>
        <div className="contact-actions">
          <CopyEmail />
          <a className="link" href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub <Arrow dir="up-right" />
          </a>
          <a className="link" href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <Arrow dir="up-right" />
          </a>
          <a className="link" href={`mailto:${site.email}?subject=Resume%20request`}>
            Request my résumé <Arrow dir="up-right" />
          </a>
        </div>
      </div>
      <Footer />
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <Barcode className="footer-bars" text={site.email} />
      <div className="wrap footer-meta mono">
        <span>The bars above spell {site.email}, eight bits per character.</span>
        <span>© {new Date().getFullYear()} Ben Zlatin</span>
      </div>
    </footer>
  );
}
