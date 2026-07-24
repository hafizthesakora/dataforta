import Link from "next/link";
import { notFound } from "next/navigation";
import { solutions, getSolution, icons } from "@/lib/data";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  return {
    title: solution.title,
    description: solution.excerpt,
  };
}

export default async function SolutionDetail({ params }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const idx = solutions.findIndex((s) => s.slug === solution.slug);
  const others = [
    solutions[(idx + 1) % solutions.length],
    solutions[(idx + 2) % solutions.length],
    solutions[(idx + 3) % solutions.length],
  ];

  return (
    <>
      <section className="df-pagehero">
        <div className="df-hero__grid-overlay" />
        <div className="df-container df-pagehero__inner" style={{ maxWidth: "820px" }}>
          <div className="df-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/solutions">Solutions</Link>
            <span>/</span>
            <span>{solution.title}</span>
          </div>
          <span
            className="df-card__icon"
            style={{ width: 60, height: 60, marginBottom: "1.25rem" }}
          >
            <Icon path={icons[solution.icon]} size={30} />
          </span>
          <h1>{solution.title}</h1>
          <p>{solution.tagline}</p>
        </div>
      </section>

      <section className="df-section">
        <div className="df-container">
          <div className="df-split" style={{ alignItems: "start" }}>
            <Reveal className="df-prose">
              <span className="df-eyebrow">Overview</span>
              {solution.intro.map((para, i) => (
                <p key={i}>{para}</p>
              ))}

              <div style={{ marginTop: "2rem", display: "flex", gap: "0.9rem", flexWrap: "wrap" }}>
                <Link href="/contact" className="df-btn df-btn--primary">
                  Talk to a specialist <Icon name="arrow" size={18} />
                </Link>
                <Link href="/solutions" className="df-btn df-btn--ghost">
                  All solutions
                </Link>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="df-panel df-panel--accent">
                <span className="df-tag">{solution.featuresTitle}</span>
                <ul className="df-checklist" style={{ marginTop: "1.5rem" }}>
                  {solution.features.map((f) => (
                    <li key={f}>
                      <Icon name="check" size={22} /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Related solutions */}
      <section className="df-section df-section--tight">
        <div className="df-container">
          <div className="df-section-head" style={{ marginBottom: "2rem" }}>
            <span className="df-eyebrow">Continue exploring</span>
            <h2 style={{ fontSize: "1.9rem" }}>Related solutions</h2>
          </div>
          <div className="df-grid df-grid--3">
            {others.map((s) => (
              <Link key={s.slug} href={`/solutions/${s.slug}`} className="df-card">
                <span className="df-card__icon">
                  <Icon path={icons[s.icon]} size={26} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.excerpt}</p>
                <span className="df-card__more">
                  Learn more <Icon name="arrow" size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
