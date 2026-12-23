"use client";
// RadarSeq — Next.js + React + TypeScript + Tailwind CSS
// Design/structure/content: EXACT same as approved HTML version (no visual changes).
// Framer Motion: page fade (same as original .view animation).
// GSAP: hero stat count-up to the same final values (95% / 40%).
// Three.js / React Three Fiber: radar sweep animation on the existing logo.
import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import { initRadarSeqSite } from "../lib/site";
// Three.js is heavy and purely decorative over the same logo: load it after first paint.
const RadarSweep = dynamic(() => import("../components/RadarSweep"), { ssr: false });

function LogoMark() {
  return (
    <span style={{ position: "relative", width: 38, height: 38, display: "inline-block", flex: "none" }}>
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" style={{ width: 38, height: 38 }}>
        <path d="M6 36a20 20 0 0 1 36 0" stroke="#19d3e6" strokeWidth="4" strokeLinecap="round" />
        <path d="M13 36a13 13 0 0 1 22 0" stroke="#00a9b7" strokeWidth="4" strokeLinecap="round" />
        <circle cx="24" cy="36" r="4.5" fill="#fff" />
        <path d="M24 36 36 16" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
      <RadarSweep />
    </span>
  );
}

export default function Page() {
  const reduceMotion = useReducedMotion();
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    initRadarSeqSite();
    const animateStats = async () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const { default: gsap } = await import("gsap");
      document.querySelectorAll<HTMLElement>(".stat b").forEach((el) => {
        const m = el.textContent?.match(/^(\d+)%$/);
        if (!m) return;
        const end = Number(m[1]);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end, duration: 1.1, ease: "power2.out",
          onUpdate: () => { el.textContent = `${Math.round(obj.v)}%`; },
          onComplete: () => { el.textContent = `${end}%`; },
        });
      });
    };
    animateStats();
    const onHash = () => setTimeout(animateStats, 30);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <div className="min-h-screen font-body">
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <div className="wrap nav">
          <a className="logo" href="#/" aria-label="RadarSeq home">
            <LogoMark />
            Radar<span>Seq</span>
          </a>
          <nav className="main" id="mainNav" aria-label="Main navigation">
            <a href="#/" data-nav="home">Home</a><a href="#/solutions" data-nav="solutions">Solutions</a>
            <a href="#/research" data-nav="research">Research</a><a href="#/technology" data-nav="technology">Technology</a>
            <a href="#/team" data-nav="team">Team</a><a href="#/events" data-nav="events">Events</a>
            <a href="#/pricing" data-nav="pricing">Pricing</a>
          </nav>
          <button className="iconbtn" id="searchBtn" aria-label="Search the site" aria-haspopup="dialog" aria-controls="searchOverlay" aria-expanded="false"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></svg></button>
          <a className="btn btn-cyan" href="#/contact" style={{ padding: "11px 20px" }}>Contact Us →</a>
          <button className="iconbtn burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mainNav"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg></button>
        </div>
      </header>
      <div className="search-overlay" id="searchOverlay" role="dialog" aria-modal="true" aria-label="Site search">
        <div className="search-box">
          <label htmlFor="searchInput">Search RadarSeq</label>
          <input id="searchInput" type="search" placeholder="Try churn, loan, pricing, team…" autoComplete="off" />
          <div id="searchResults" aria-live="polite"></div>
          <button className="btn btn-outline" id="searchClose" style={{ marginTop: 16 }}>Close search</button>
        </div>
      </div>
      <motion.main id="main" tabIndex={-1} initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }} />
      <button id="toTop" aria-label="Back to top">↑</button>
      <footer>
        <div className="wrap">
          <div className="foot">
            <div>
              <a className="logo" href="#/" style={{ marginBottom: 14 }}>
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M6 36a20 20 0 0 1 36 0" stroke="#19d3e6" strokeWidth="4" strokeLinecap="round" /><path d="M13 36a13 13 0 0 1 22 0" stroke="#00a9b7" strokeWidth="4" strokeLinecap="round" /><circle cx="24" cy="36" r="4.5" fill="#fff" /><path d="M24 36 36 16" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" /></svg>
                Radar<span>Seq</span>
              </a>
              <p>Temporal intelligence for a changing business. Connect the evidence. Understand the change. Put it to work.</p>
              <p><a href="mailto:info@radarseq.ai" style={{ display: "inline", color: "var(--cyan)", fontWeight: 800 }}>info@radarseq.ai</a></p>
            </div>
            <div><h4>Solutions</h4><div id="footSolutions"></div></div>
            <div><h4>Explore</h4>
              <a href="#/research">Research</a><a href="#/technology">Technology</a><a href="#/team">Team</a>
              <a href="#/events">Events</a><a href="#/pricing">Pricing</a><a href="#/contact">Contact Us</a><a href="#/accessibility">Accessibility</a><a href="#/privacy">Privacy</a>
            </div>
            <div><h4>Colour scheme</h4>
              <p style={{ margin: 0 }}>Three professional schemes for team review. Pick one to preview it across the whole site, charts included.</p>
              <div className="scheme" role="group" aria-label="Colour scheme">
                <button className="sw1" data-scheme-btn="navy" aria-pressed="true" aria-label="Navy and teal scheme"></button>
                <button className="sw2" data-scheme-btn="teal" aria-pressed="false" aria-label="Deep teal scheme"></button>
                <button className="sw3" data-scheme-btn="slate" aria-pressed="false" aria-label="Slate blue scheme"></button>
              </div>
              <p id="schemeName" style={{ fontWeight: 700, color: "#fff" }}>Navy &amp; Teal</p>
            </div>
          </div>
          <div className="foot-bottom"><span>© <span id="year"></span> RadarSeq. All rights reserved.</span><span>Predict early. Prevent losses. Retain customers.</span></div>
        </div>
      </footer>
    </div>
  );
}
