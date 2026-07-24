import Link from "next/link";
import Icon from "./Icon";

export default function CTA({
  title = "Ready to fortify your business?",
  text = "Talk to our security specialists about a tailored strategy for your infrastructure, data and people.",
  primary = { href: "/contact", label: "Get in touch" },
  secondary = { href: "/solutions", label: "Explore solutions" },
}) {
  return (
    <section className="df-section">
      <div className="df-container">
        <div className="df-cta">
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="df-cta__actions">
            <Link href={primary.href} className="df-btn df-btn--primary">
              {primary.label}
              <Icon name="arrow" size={18} />
            </Link>
            {secondary && (
              <Link href={secondary.href} className="df-btn df-btn--ghost">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
