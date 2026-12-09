import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { Arrow } from "@/components/icons";
import { Footer } from "@/components/home-sections";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} · Ben Zlatin`,
      description: project.summary,
      url: `/projects/${project.slug}`,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const external = (href: string) =>
    href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1} className={`case ${project.theme ?? "plain"}`}>
        <header className="case-head wrap">
          <Link className="link case-back" href="/#work">
            <span className="back">
              <Arrow />
            </span>
            All work
          </Link>
          <h1>{project.title}</h1>
          <p className="case-lead">{project.summary}</p>
          <dl className="case-meta">
            <div>
              <dt className="mono">Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt className="mono">Timeline</dt>
              <dd>{project.timeline}</dd>
            </div>
            <div>
              <dt className="mono">Status</dt>
              <dd>{project.status}</dd>
            </div>
            <div>
              <dt className="mono">Built with</dt>
              <dd>{project.stack.join(", ")}</dd>
            </div>
          </dl>
          {project.links.length > 0 && (
            <div className="case-links">
              {project.links.map((link, i) => (
                <a
                  key={link.href}
                  className={i === 0 ? "btn solid" : "link"}
                  href={link.href}
                  {...external(link.href)}
                >
                  {link.label} <Arrow dir="up-right" />
                </a>
              ))}
            </div>
          )}
        </header>

        {project.facts && (
          <dl className="case-facts wrap">
            {project.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.value}</dt>
                <dd>{fact.label}</dd>
              </div>
            ))}
          </dl>
        )}

        {project.shots && project.shotKind === "browser" && (
          <div className="case-shots wrap">
            {project.shots.map((shot) => (
              <figure key={shot.src}>
                <div className="browser">
                  <div className="browser-bar mono" aria-hidden="true">
                    <i />
                    <span>hellotended.com/app</span>
                  </div>
                  <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(max-width: 899px) 92vw, 70vw" />
                </div>
                <figcaption>{shot.caption}</figcaption>
              </figure>
            ))}
            <p className="mono story-note">{project.shotNote}</p>
          </div>
        )}

        {project.shots && project.shotKind === "phone" && (
          <div className="case-phones">
            <ul className="pp-strip static" tabIndex={0} aria-label="App screens, scroll sideways">
              {project.shots.map((shot) => (
                <li key={shot.src}>
                  <figure>
                    <div className="phone">
                      <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(max-width: 899px) 62vw, 272px" />
                    </div>
                    <figcaption>{shot.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
            <p className="mono story-note wrap">{project.shotNote}</p>
          </div>
        )}

        <div className="case-body wrap">
          {project.sections.map((section) => (
            <section key={section.heading} className="case-section">
              <h2>{section.heading}</h2>
              <ul>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <Link className="case-next on-ink" href={`/projects/${next.slug}`}>
          <span className="wrap">
            <span className="mono">Next</span>
            <strong>{next.title}</strong>
            <Arrow />
          </span>
        </Link>
        <div className="on-ink case-foot">
          <div className="wrap case-foot-row">
            <a className="link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <Link className="link" href="/">
              Back to home
            </Link>
          </div>
          <Footer />
        </div>
      </main>
    </>
  );
}
