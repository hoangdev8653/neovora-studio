import { ArrowUpRight } from "lucide-react";
import { solutions } from "@/content/landing";
import { Reveal } from "@/components/ui/reveal";

export function Solutions() {
  return (
    <section id="giai-phap" className="solutions section-shell">
      <Reveal><div className="section-heading"><p className="eyebrow"><span /> NĂNG LỰC CỐT LÕI</p><h2>Mỗi điểm chạm.<br /><em>Một hệ thống</em> vận hành.</h2></div></Reveal>
      <div className="solutions-grid">
        {solutions.map((solution, index) => {
          const Icon = solution.icon;
          return <Reveal key={solution.index} delay={index * 0.06}><article className="solution-card"><div className="card-top"><span className="solution-index">{solution.index}</span><Icon size={23} /></div><h3>{solution.title}</h3><p>{solution.description}</p><a href="#lien-he" aria-label={`Tìm hiểu ${solution.title}`}><ArrowUpRight size={20} /></a></article></Reveal>;
        })}
      </div>
    </section>
  );
}
