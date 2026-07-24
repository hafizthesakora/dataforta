"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/lib/data";
import Icon from "./Icon";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // The home page opens on a dark full-bleed video hero, so the bar starts
  // transparent (light text) and turns solid cream once you scroll.
  const isHome = pathname === "/";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    // Transparent only at the very top of the hero; turn opaque as soon as
    // the user starts scrolling.
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  // Transparent only at the top of the home page and when the menu is closed.
  const transparent = isHome && !scrolled && !open;

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`df-nav ${transparent ? "df-nav--transparent" : "df-nav--solid"}`}
    >
      <div className="df-container df-nav__inner">
        <Link href="/" className="df-brand" aria-label={`${site.name} home`}>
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

        <nav
          className={`df-nav__menu ${open ? "is-open" : ""}`}
          aria-label="Primary"
        >
          <ul className="df-nav__links">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={isActive(item.href) ? "is-active" : ""}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="df-btn df-btn--primary df-nav__cta">
            Get in touch
            <Icon name="arrow" size={18} />
          </Link>
        </nav>

        <button
          className="df-nav__toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={22} />
        </button>
      </div>
    </header>
  );
}
