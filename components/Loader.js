"use client";

import { useEffect, useState } from "react";

// Full-screen intro loader shown on the first page load, then faded out
// once the window has finished loading (with a small minimum + hard cap).
export default function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const MIN = 800; // keep it visible at least this long
    const MAX = 3000; // never hang longer than this

    let minTimer;
    const finish = () => {
      const wait = Math.max(0, MIN - (Date.now() - start));
      minTimer = setTimeout(() => setDone(true), wait);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    const cap = setTimeout(() => setDone(true), MAX);
    return () => {
      clearTimeout(minTimer);
      clearTimeout(cap);
      window.removeEventListener("load", finish);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = done ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [done]);

  return (
    <div className={`df-loader ${done ? "is-done" : ""}`} aria-hidden={done}>
      <div className="df-loader__inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="df-loader__mark"
          src="/logo-mark.png"
          alt=""
          width={86}
          height={60}
        />
        <span className="df-loader__word">DATAFORTA</span>
        <span className="df-loader__motto">Build. Secure. Scale.</span>
        <span className="df-loader__bar">
          <span />
        </span>
      </div>
    </div>
  );
}
