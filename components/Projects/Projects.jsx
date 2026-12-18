"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { deepCaseStudies } from "@/data/projects";

const ISCC_PROJECTS = [
  {
    id: "iscc-website",
    name: "ISCC Website",
    role: "Public website",
    note: "The public-facing home for Interschool Coding programmes and information.",
    href: "https://interschoolscoding.com/",
    kind: "Website",
  },
  {
    id: "iscc-system",
    name: "ISCC System",
    role: "Learner dashboard",
    note: "The Interschool Coding dashboard for the learner experience and programme access.",
    href: "https://dashboard.interschoolscoding.com/",
    kind: "Dashboard",
  },
  {
    id: "iscc-paid-programmes-dashboard",
    name: "ISCC Paid Programmes Dashboard",
    role: "Paid programmes dashboard",
    note: "The Interschool Coding dashboard for paid programmes and learner access.",
    href: "https://programs.interschoolscoding.com/auth/login",
    kind: "Dashboard",
  },
];

const PROJECTS = [
  ...ISCC_PROJECTS,
  ...deepCaseStudies
    .filter(({ id }) => id !== "desn")
    .map(({ id, title, category, role, summary }) => ({
      id,
      name: title,
      role,
      note: summary,
      kind: category,
    })),
];

const VENTURES = [
  {
    name: "Product UI",
    role: "Interface design and frontend systems",
    href: null,
    kind: "Focus",
  },
  {
    name: "Delivery Leadership",
    role: "COO at Tak Kinship",
    href: "https://www.takkinship.com/",
    kind: "Current",
  },
  {
    name: "Design-to-Code",
    role: "Reference-led UI implementation",
    href: null,
    kind: "Active",
    note:
      "Turning visual direction into responsive, production-ready interfaces with strong interaction and usability.",
  },
];

const ArrowIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="100%"
    height="100%"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

const Row = ({ item, index }) => {
  const hasLink = Boolean(item.href);
  const Wrapper = hasLink ? "a" : "div";
  const wrapperProps = hasLink
    ? { href: item.href, target: "_blank", rel: "noreferrer" }
    : {};

  return (
    <li className="pj-row">
      <Wrapper
        className={`pj-link${hasLink ? "" : " pj-link--static"}`}
        {...wrapperProps}
      >
        <span className="pj-num">{String(index + 1).padStart(2, "0")}</span>
        <div className="pj-meta">
          <span className="pj-name">{item.name}</span>
          {item.role && <span className="pj-role">{item.role}</span>}
          {item.note && <span className="pj-note">{item.note}</span>}
        </div>
        <span className="pj-kind">{item.kind}</span>
        <span className="pj-arrow" aria-hidden="true">
          {hasLink ? <ArrowIcon /> : <span className="pj-dot">•</span>}
        </span>
      </Wrapper>
    </li>
  );
};

const Projects = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const rows = sectionRef.current.querySelectorAll(".pj-row");
      gsap.from(rows, {
        opacity: 0,
        y: 60,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      const titles = sectionRef.current.querySelectorAll(".pj-title");
      gsap.from(titles, {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects-section" ref={sectionRef}>
      <div className="pj-head">
        <span className="pj-label">PROJECTS</span>
        <h2 className="pj-title">selected work</h2>
      </div>

      <ul className="pj-list">
        {PROJECTS.map((p, i) => (
          <Row key={p.name} item={p} index={i} />
        ))}
      </ul>

      <div id="ventures" className="pj-head pj-head--secondary">
        <span className="pj-label">PRACTICE</span>
        <h2 className="pj-title">how I work</h2>
      </div>

      <ul className="pj-list">
        {VENTURES.map((v, i) => (
          <Row key={v.name} item={v} index={i} />
        ))}
      </ul>
    </section>
  );
};

export default Projects;
