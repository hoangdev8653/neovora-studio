import { Check, ChevronDown, Send } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

export function PublishingHub() {
  return (
    <section className="hub-section section-shell">
      <Reveal><div className="hub-copy"><p className="eyebrow"><span /> FEATURED SYSTEM</p><h2>Publish once.<br /><em>Stay in control.</em></h2><p>Social Publishing Hub biến các bản nháp, lịch duyệt và kênh đã kết nối thành một không gian vận hành thống nhất cho team marketing.</p><ul><li><Check size={17} /> Lên lịch và luồng phê duyệt rõ ràng</li><li><Check size={17} /> Nhìn tổng quan nội dung theo chiến dịch</li><li><Check size={17} /> Kết nối trong phạm vi nền tảng được hỗ trợ</li></ul></div></Reveal>
      <Reveal delay={0.12}><div className="hub-window"><div className="window-bar"><span /><span /><span /><b>CONTENT OPERATIONS</b><i>LIVE WORKSPACE</i></div><div className="hub-content"><aside><b>N</b><span className="active" /><span /><span /><span /></aside><div className="hub-board"><div className="hub-board-head"><strong>Campaign / July</strong><button>+ New draft</button></div><div className="hub-columns">{["Draft", "Review", "Scheduled"].map((column, index) => <div key={column} className="hub-column"><p>{column}<span>{index + 1}</span></p><div className="post-card"><small>{index === 2 ? "THU, 09:00" : "SOCIAL POST"}</small><b>{index === 0 ? "Summer campaign visual" : index === 1 ? "Product story / carousel" : "Brand update"}</b><div className="post-footer"><span>● ●</span><em>{index === 2 ? <Send size={13} /> : <ChevronDown size={13} />}</em></div></div></div>)}</div></div></div></div></Reveal>
    </section>
  );
}
