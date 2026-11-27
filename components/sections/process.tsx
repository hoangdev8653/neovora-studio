import { processSteps } from "@/content/landing";
import { Reveal } from "@/components/ui/reveal";

export function Process() {
  return <section id="quy-trinh" className="process section-shell"><Reveal><div className="section-heading process-heading"><p className="eyebrow"><span /> CÁCH CHÚNG TÔI LÀM VIỆC</p><h2>Rõ từ bài toán.<br /><em>Chắc ở từng bước.</em></h2></div></Reveal><div className="process-steps">{processSteps.map(([number, title, description], index) => <Reveal key={number} delay={index * 0.07}><article><span>{number}</span><h3>{title}</h3><p>{description}</p></article></Reveal>)}</div></section>;
}
