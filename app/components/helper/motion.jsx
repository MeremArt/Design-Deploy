"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Site-wide scroll motion, modelled on restrained studio portfolios:
// staggered fade-up reveals, masked image reveals, and count-up stats.
// Everything is skipped under prefers-reduced-motion.
const REVEAL = [
  ".section-heading", ".process__step", ".service-card", ".project-card", ".photo-tile", ".photo-slot",
  ".timeline__item", ".skill-group", ".journal-card", ".credential", ".track-record > div",
  ".about__copy p", ".case-study__visual", ".case-study__grid section", ".case-study__next", ".contact__grid > *",
].join(",");

function countUp(el) {
  const match = el.textContent.match(/^(\d+)(.*)$/);
  if (!match) return;
  const [, target, suffix] = match;
  const end = Number(target);
  const start = performance.now();
  const step = (now) => {
    const t = Math.min((now - start) / 1200, 1);
    el.textContent = `${Math.round(end * (1 - Math.pow(1 - t, 3)))}${suffix}`;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = [...document.querySelectorAll(REVEAL)];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add("is-visible");
        if (el.matches(".track-record > div")) countUp(el.querySelector("strong"));
        observer.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < innerHeight * 0.92) return; // already on screen: leave it alone
      const siblings = [...el.parentElement.children].filter((child) => child.matches(REVEAL));
      el.style.setProperty("--reveal-delay", `${Math.min(siblings.indexOf(el), 5) * 80}ms`);
      el.classList.add("reveal");
      observer.observe(el);
    });
    // Fallback for fast scrolling or throttled tabs: reveal anything already scrolled into or past view.
    let frame = 0;
    const sweep = () => {
      frame = 0;
      document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => {
        if (el.getBoundingClientRect().top < innerHeight * 0.95) {
          el.classList.add("is-visible");
          if (el.matches(".track-record > div")) countUp(el.querySelector("strong"));
          observer.unobserve(el);
        }
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(sweep); };
    addEventListener("scroll", onScroll, { passive: true });
    return () => { observer.disconnect(); removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, [pathname]);

  return null;
}

export default Motion;
