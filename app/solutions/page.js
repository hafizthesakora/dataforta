import Link from "next/link";
import { solutions } from "@/lib/data";
import Reveal from "@/components/Reveal";
import SolutionCard from "@/components/SolutionCard";
import CTA from "@/components/CTA";

export const metadata = {
  title: "Solutions",
  description:
    "Explore DataForta's full portfolio: network and infrastructure security, data and application security, SOC, penetration testing, cloud, IAM, satellite and BPO.",
};

export default function SolutionsPage() {
  return (
    <>
      <section className="df-pagehero">
        <div className="df-hero__grid-overlay" />
        <div className="df-container df-pagehero__inner">
          <div className="df-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Solutions</span>
          </div>
          <span className="df-eyebrow">Our portfolio</span>
          <h1>
            Complete <span className="df-gradient-text">security &amp; technology</span>{" "}
            solutions
          </h1>
          <p>
            Eleven specialised services covering the full spectrum of your
            infrastructure, data, applications, people and connectivity — each
            delivered by experts and backed by leading platforms.
          </p>
        </div>
      </section>

      <section className="df-section">
        <div className="df-container">
          <div className="df-grid df-grid--3">
            {solutions.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 70}>
                <SolutionCard solution={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Not sure where to start?"
        text="Tell us about your environment and priorities — we'll recommend the right mix of services for your risk profile and budget."
        primary={{ href: "/contact", label: "Request an assessment" }}
        secondary={{ href: "/partners", label: "See our partners" }}
      />
    </>
  );
}
