import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ScrollVar } from "./scroll-var";
import { InView } from "./in-view";
import { Arrow } from "./icons";
import { getProject } from "@/data/projects";

const tendedSteps = [
  {
    title: "A design of its own for every practice.",
    body: "Tended rebuilds a practice’s site on the same addresses, with its own photos, colours and words. The designs on the homepage are samples for fictional practices.",
    src: "/work/tended/site-home.webp",
    alt: "The Tended homepage with the headline “Your website, beautifully redesigned.” above three sample practice designs.",
    url: "hellotended.com",
    w: 1440,
    h: 900,
  },
  {
    title: "Then the practice runs it from one dashboard.",
    body: "Calls, bookings and directions for the last 30 days, and one-tap changes for hours, closures and announcements.",
    src: "/work/tended/dashboard-overview.webp",
    alt: "Tended dashboard overview with visitor actions, quick change shortcuts and recent activity.",
    url: "hellotended.com/app",
    w: 1600,
    h: 1424,
  },
  {
    title: "Every change is a request with a preview.",
    body: "A state machine moves each request from submitted to live. Custom work is built by a sandboxed Claude agent that opens a pull request and can never merge.",
    src: "/work/tended/request-review.webp",
    alt: "A change request at the preview-ready step with an approve button.",
    url: "hellotended.com/app/requests/5",
    w: 1600,
    h: 1619,
  },
  {
    title: "Only the practice approves. Only a person publishes.",
    body: "The same request, live. Quick edits are stored as patches to one section and re-applied at publish, so two editors never overwrite each other.",
    src: "/work/tended/request-live.webp",
    alt: "The same change request with every step complete and marked live.",
    url: "hellotended.com/app/requests/5",
    w: 1600,
    h: 1459,
  },
];

const surfaces = [
  ["Marketing site", "Demo, pricing, examples, SEO guides"],
  ["Studio", "The practice dashboard at /app"],
  ["Team admin", "Review queue, publishing, leads"],
  ["Previews", "Signed links that expire in 7 days"],
];
const services = ["D1 + Drizzle", "R2", "Stripe", "Passkeys", "Admin MCP server", "Agent PR pipeline", "Scheduled checks", "WCAG 2.1 AA with Playwright + axe"];

export function TendedStory() {
  const project = getProject("tended");
  return (
    <ScrollVar as="section" mode="enter" className="stage tended" aria-labelledby="tended-h">
      <div className="stage-clip">
        <header className="story-head wrap">
          <div className="story-title">
            <svg className="tended-mark" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 21V11.5M3.5 21.25h17" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              <path d="M12 15.25C8.1 15.25 5.25 12.6 5.25 8.75 9.15 8.75 12 11.4 12 15.25Z" fill="#3fa68a" />
              <path d="M12 11.75C12 7.45 14.75 4.5 19 4.5 19 8.8 16.25 11.75 12 11.75Z" fill="#dba353" />
            </svg>
            <h2 id="tended-h">Tended</h2>
          </div>
          <p className="story-lead">
            Websites for independent eye care practices. I founded it, designed
            it, and built the whole platform.
          </p>
          <dl className="story-meta mono">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Since</dt>
              <dd>October 2026</dd>
            </div>
            <div>
              <dt>Live</dt>
              <dd>
                <a href="https://hellotended.com" target="_blank" rel="noopener noreferrer">
                  hellotended.com
                </a>
              </dd>
            </div>
          </dl>
        </header>

        <ScrollVar mode="pin" className="t-pin" aria-label="How Tended works">
          <div className="t-sticky wrap">
            <ol className="t-steps">
              {tendedSteps.map((step, i) => (
                <li key={step.title} style={{ "--k": i } as CSSProperties}>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
              <li className="t-count" aria-hidden="true">
                {tendedSteps.map((step, i) => (
                  <i key={step.src} style={{ "--k": i } as CSSProperties} />
                ))}
              </li>
            </ol>
            <div className="t-frames">
              {tendedSteps.map((step, i) => (
                <figure className="browser" key={step.src} style={{ "--k": i } as CSSProperties}>
                  <figcaption className="browser-bar mono">
                    <i />
                    <span>{step.url}</span>
                  </figcaption>
                  <Image src={step.src} alt={step.alt} width={step.w} height={step.h} sizes="(max-width: 899px) 92vw, 54vw" />
                </figure>
              ))}
            </div>
          </div>
        </ScrollVar>
        <p className="wrap story-note mono">{project.shotNote}</p>

        <div className="t-proof wrap">
          <InView className="race">
            <h3>The first live migration loaded about eight times faster.</h3>
            <div className="race-rows">
              <p className="mono">Before</p>
              <div className="race-track">
                <span className="race-bar slow" />
              </div>
              <p className="race-val">9.7 s</p>
              <p className="mono">After</p>
              <div className="race-track">
                <span className="race-bar fast" />
              </div>
              <p className="race-val">1.2 s</p>
            </div>
            <p className="mono race-cap">Median mobile LCP. The bars fill in real time.</p>
          </InView>
          <dl className="t-facts">
            <div>
              <dt>98–100</dt>
              <dd>Lighthouse scores after the move</dd>
            </div>
            <div>
              <dt>165 / 165</dt>
              <dd>existing URLs preserved</dd>
            </div>
          </dl>
        </div>

        <div className="t-arch wrap">
          <h3>One Cloudflare Worker, four surfaces.</h3>
          <ul className="arch-surfaces">
            {surfaces.map(([name, note]) => (
              <li key={name}>
                <strong>{name}</strong>
                <span>{note}</span>
              </li>
            ))}
          </ul>
          <ul className="arch-services mono" aria-label="Services behind the Worker">
            {services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
          <div className="story-cta">
            <Link className="btn solid" href="/projects/tended">
              Read the case study <Arrow />
            </Link>
            <a className="link" href="https://hellotended.com" target="_blank" rel="noopener noreferrer">
              Visit hellotended.com <Arrow dir="up-right" />
            </a>
          </div>
        </div>
      </div>
    </ScrollVar>
  );
}

const notes = [
  ["Progression that shows its work", "Deterministic double-progression rules read top weight, rep range and effort, and only suggest a change when the evidence is strong."],
  ["AI generation that never double-bills", "Workout generation runs behind idempotency keys, so a retried request reuses the first result."],
  ["Subscriptions without babysitting", "Apple In-App Purchase with StoreKit server notifications driving the whole lifecycle."],
];

export function PushPullStory() {
  const project = getProject("pushpull");
  const shots = project.shots ?? [];
  return (
    <ScrollVar as="section" mode="enter" className="stage pushpull" aria-labelledby="pp-h">
      <div className="stage-clip">
        <header className="story-head wrap">
          <div className="story-title">
            <Image className="pp-icon" src="/work/pushpull/icon.webp" alt="" width={256} height={256} sizes="72px" />
            <h2 id="pp-h">Push / Pull</h2>
          </div>
          <p className="story-lead">
            A strength-training tracker for iPhone. It knows what you should
            lift next and stays out of the way mid-set.
          </p>
          <dl className="story-meta mono">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Since</dt>
              <dd>November 2025</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>Live on the App Store</dd>
            </div>
            <div>
              <dt>Locales</dt>
              <dd>Six languages</dd>
            </div>
          </dl>
        </header>

        <ScrollVar mode="pin" className="pp-pin" aria-label="Push / Pull screens">
          <div className="pp-sticky">
            <dl className="pp-facts wrap">
              {project.facts?.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.value}</dt>
                  <dd>{fact.label}</dd>
                </div>
              ))}
            </dl>
            <ul className="pp-strip" tabIndex={0} aria-label="App screens, scroll sideways">
              {shots.map((shot, i) => (
                <li key={shot.src} style={{ "--k": i } as CSSProperties}>
                  <figure>
                    <div className="phone">
                      <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(max-width: 899px) 62vw, 300px" />
                    </div>
                    <figcaption>{shot.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </ScrollVar>
        <p className="wrap story-note mono">{project.shotNote}</p>

        <div className="pp-notes wrap">
          <h3>Built solo: the app, the API and the site.</h3>
          <ul>
            {notes.map(([title, body]) => (
              <li key={title}>
                <h4>{title}</h4>
                <p>{body}</p>
              </li>
            ))}
          </ul>
          <div className="story-cta">
            <Link className="btn solid" href="/projects/pushpull">
              Read the case study <Arrow />
            </Link>
            <a className="link" href={project.links[0].href} target="_blank" rel="noopener noreferrer">
              View on the App Store <Arrow dir="up-right" />
            </a>
          </div>
        </div>
      </div>
    </ScrollVar>
  );
}
