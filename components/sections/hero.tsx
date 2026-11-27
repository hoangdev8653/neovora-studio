"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight, BarChart3, Bot, CalendarDays, FileText, Globe2,
  LayoutDashboard, MessageSquareText, Play,
} from "lucide-react";

const sources = [[LayoutDashboard, "Website"], [FileText, "Form"], [MessageSquareText, "Facebook"]] as const;
const outcomes = [[Globe2, "CRM"], [MessageSquareText, "Social Post"], [CalendarDays, "Booking"], [BarChart3, "Report"]] as const;

export function Hero() {
  const reducedMotion = useReducedMotion();
  const reveal = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };
  return <>
    <section id="top" className="hero section-shell">
      <div className="hero-grid" aria-hidden="true" />
      <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.1 }} className="hero-copy">
        <motion.p variants={reveal} className="eyebrow"><span /> DIGITAL PRODUCT STUDIO</motion.p>
        <motion.h1 variants={reveal}>Xây hệ thống số giúp<br />doanh nghiệp vận hành<br /><em>nhanh hơn.</em></motion.h1>
        <motion.p variants={reveal} className="hero-lead">Chúng tôi thiết kế và triển khai các giải pháp Website, Automation và AI để giúp doanh nghiệp thu hút khách hàng, tự động hóa vận hành và tăng trưởng bền vững.</motion.p>
        <motion.div variants={reveal} className="hero-actions"><a className="button button-primary" href="#lien-he">Nhận tư vấn miễn phí <ArrowRight size={18} /></a><a className="button button-ghost" href="#du-an"><Play size={15} fill="currentColor" /> Xem các dự án</a></motion.div>
      </motion.div>
      <motion.div className="hero-flow" initial={reducedMotion ? false : { opacity: 0, scale: 0.97, x: 20 }} animate={reducedMotion ? undefined : { opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} aria-label="Luồng xử lý khách hàng từ nguồn dữ liệu đến các hệ thống vận hành">
        <div className="flow-sources">{sources.map(([Icon, label]) => <div className="flow-node flow-source" key={label}><Icon size={20} /><span>{label}</span></div>)}</div>
        <div className="flow-core"><Bot size={37} strokeWidth={1.5} /><strong>Lead Hub<br />+ AI</strong><i /></div>
        <div className="flow-outcomes">{outcomes.map(([Icon, label]) => <div className="flow-node flow-outcome" key={label}><Icon size={20} /><span>{label}</span></div>)}</div>
        <svg className="flow-lines" viewBox="0 0 610 360" fill="none" aria-hidden="true"><path d="M152 67H224c27 0 22 75 57 75M152 150h129M152 233h72c27 0 22-75 57-75M350 150h43c28 0 21-83 60-83h23M350 150h43M350 150h43c28 0 21 83 60 83h23M350 150h43c28 0 21 150 60 150h23" /></svg>
      </motion.div>
    </section>
    <section className="trust-bar"><div className="section-shell trust-content"><p>Hệ thống số dành cho<br />doanh nghiệp muốn tăng tốc</p><div className="trust-logos"><b>Website</b><b>Publishing Ops</b><b>Automation</b><b>AI Systems</b></div><div className="trust-metrics"><span><strong>01</strong>Thu hút nhu cầu</span><span><strong>02</strong>Kết nối vận hành</span><span><strong>03</strong>Đo lường, tối ưu</span></div></div></section>
  </>;
}
