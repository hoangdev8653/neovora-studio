"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Play } from "lucide-react";

export function Hero() {
  const reducedMotion = useReducedMotion();
  const intro = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };

  return (
    <section id="top" className="hero section-shell">
      <div className="hero-grid" aria-hidden="true" />
      <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.11 }} className="hero-copy">
        <motion.p variants={intro} className="eyebrow"><span /> DIGITAL SYSTEMS / 2026</motion.p>
        <motion.h1 variants={intro}>Build the system<br /><em>behind</em> your growth.</motion.h1>
        <motion.p variants={intro} className="hero-lead">Nexora Studio thiết kế website, vận hành nội dung, tự động hóa quy trình và AI cho doanh nghiệp muốn đi nhanh hơn.</motion.p>
        <motion.div variants={intro} className="hero-actions">
          <a className="button button-primary" href="#lien-he">Trao đổi dự án <ArrowUpRight size={18} /></a>
          <a className="button button-ghost" href="#giai-phap"><Play size={15} fill="currentColor" /> Khám phá giải pháp</a>
        </motion.div>
      </motion.div>
      <motion.div
        className="hero-visual"
        initial={reducedMotion ? false : { opacity: 0, scale: 0.95, y: 28 }}
        animate={reducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Minh họa hệ thống Nexora"
      >
        <div className="orb orb-one" /><div className="orb orb-two" />
        <div className="system-card system-center"><span className="pulse" /> NEXORA CORE</div>
        <div className="system-card system-site">01 <strong>WEB EXPERIENCE</strong><i /></div>
        <div className="system-card system-social">02 <strong>PUBLISH FLOW</strong><i /></div>
        <div className="system-card system-auto">03 <strong>AUTOMATION</strong><i /></div>
        <div className="system-card system-ai">04 <strong>AI ASSIST</strong><i /></div>
        <svg className="connections" viewBox="0 0 520 490" fill="none" aria-hidden="true"><path d="M258 238L107 104M263 245l152-107M259 257L112 384m154-126 148 116" /></svg>
      </motion.div>
      <a className="scroll-hint" href="#giai-phap"><ArrowDown size={17} /> Cuộn để khám phá</a>
    </section>
  );
}
