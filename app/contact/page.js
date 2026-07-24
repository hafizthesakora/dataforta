import Link from "next/link";
import { site } from "@/lib/data";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with DataForta in Accra, Ghana. Call 0302753228 or email info@dataforta.com for sales and support@dataforta.com for support.",
};

const details = [
  {
    icon: "pin",
    label: "Visit us",
    lines: [site.address.line1, site.address.line2],
  },
  {
    icon: "phone",
    label: "Call us",
    lines: [site.phone],
    href: `tel:${site.phoneIntl}`,
  },
  {
    icon: "mail",
    label: "Sales enquiries",
    lines: [site.email.info],
    href: `mailto:${site.email.info}`,
  },
  {
    icon: "mail",
    label: "Support",
    lines: [site.email.support],
    href: `mailto:${site.email.support}`,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="df-pagehero">
        <div className="df-hero__grid-overlay" />
        <div className="df-container df-pagehero__inner">
          <div className="df-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Contact</span>
          </div>
          <span className="df-eyebrow">Get in touch</span>
          <h1>
            Let's <span className="df-gradient-text">fortify</span> your business
          </h1>
          <p>
            Whether you need a security assessment, a managed SOC or help
            securing your cloud — our team in Accra is ready to help.
          </p>
        </div>
      </section>

      <section className="df-section">
        <div className="df-container">
          <div className="df-split" style={{ alignItems: "start" }}>
            <Reveal>
              <span className="df-eyebrow">Contact details</span>
              <h2 style={{ fontSize: "clamp(1.7rem, 3.5vw, 2.2rem)", marginBottom: "1.5rem" }}>
                Talk to a specialist
              </h2>

              <div>
                {details.map((d) => (
                  <div className="df-contact-item" key={d.label}>
                    <span className="df-contact-item__icon">
                      <Icon name={d.icon} size={22} />
                    </span>
                    <div>
                      <h4>{d.label}</h4>
                      {d.lines.map((line) =>
                        d.href ? (
                          <p key={line}>
                            <a href={d.href}>{line}</a>
                          </p>
                        ) : (
                          <p key={line}>{line}</p>
                        )
                      )}
                    </div>
                  </div>
                ))}
                <div className="df-contact-item">
                  <span className="df-contact-item__icon">
                    <Icon name="clock" size={22} />
                  </span>
                  <div>
                    <h4>Security operations</h4>
                    <p>24 / 7 monitoring &amp; incident response</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
