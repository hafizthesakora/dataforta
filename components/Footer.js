import Link from "next/link";
import { site, solutions, nav } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="df-footer">
      <div className="df-container">
        <div className="df-footer__grid">
          <div className="df-footer__about">
            <Link href="/" className="df-brand">
              <span className="df-brand__mark">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="df-brand__img df-brand__img--dark"
                  src="/logo-mark.png"
                  alt=""
                  width={57}
                  height={40}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="df-brand__img df-brand__img--light"
                  src="/logo-mark-light.png"
                  alt=""
                  width={57}
                  height={40}
                />
              </span>
              <span className="df-brand__word">DATAFORTA</span>
            </Link>
            <span className="df-motto">{site.motto}</span>
            <p>{site.description}</p>
          </div>

          <div>
            <h5>Company</h5>
            <ul>
              {nav
                .filter((n) => n.href !== "/")
                .map((n) => (
                  <li key={n.href}>
                    <Link href={n.href}>{n.label}</Link>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <h5>Solutions</h5>
            <ul>
              {solutions.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={`/solutions/${s.slug}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5>Contact</h5>
            <ul>
              <li style={{ color: "var(--text-muted)" }}>
                {site.address.line1}
                <br />
                {site.address.line2}
              </li>
              <li>
                <a href={`tel:${site.phoneIntl}`}>{site.phone}</a>
              </li>
              <li>
                <a href={`mailto:${site.email.info}`}>{site.email.info}</a>
              </li>
              <li>
                <a href={`mailto:${site.email.support}`}>{site.email.support}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="df-footer__bottom">
          <span>
            © {year} {site.name}. All rights reserved.
          </span>
          <span>Fortifying your digital frontier — Accra, Ghana.</span>
        </div>
      </div>
    </footer>
  );
}
