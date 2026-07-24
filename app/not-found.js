import Link from "next/link";
import Icon from "@/components/Icon";

export default function NotFound() {
  return (
    <section className="df-pagehero" style={{ borderBottom: "none" }}>
      <div
        className="df-container"
        style={{
          position: "relative",
          minHeight: "78vh",
          display: "grid",
          placeItems: "center",
          textAlign: "center",
          paddingBlock: "8rem 4rem",
        }}
      >
        <div>
          <span className="df-eyebrow" style={{ justifyContent: "center" }}>
            Error 404
          </span>
          <h1
            style={{
              fontSize: "clamp(2.6rem, 8vw, 5rem)",
              margin: "0.5rem 0 1rem",
            }}
          >
            Page not <span className="df-gradient-text">found</span>
          </h1>
          <p
            className="df-lead"
            style={{ maxWidth: "42ch", margin: "0 auto 2rem" }}
          >
            The page you&apos;re looking for may have moved or no longer exists.
            Let&apos;s get you back to safety.
          </p>
          <Link href="/" className="df-btn df-btn--primary">
            Back to home <Icon name="arrow" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
