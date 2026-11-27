import { ArrowUpRight, CalendarCheck2, MessageCircleMore, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

export function CaseStudy() {
  return <section id="du-an" className="case-study section-shell"><Reveal><div className="case-intro"><p className="eyebrow"><span /> SELECTED WORK</p><h2>Hệ thống nhỏ,<br /><em>tác động thật.</em></h2><p>NailBot là ví dụ về cách một luồng chăm sóc khách hàng có thể được cấu trúc lại để đội ngũ dễ theo dõi và phản hồi hơn.</p><a className="text-link" href="#lien-he">Xem cách chúng tôi triển khai <ArrowUpRight size={18} /></a></div></Reveal><Reveal delay={0.14}><div className="case-panel"><div className="case-panel-head"><span>CASE STUDY / 01</span><b>NAILBOT</b></div><div className="case-dashboard"><div><small>HỘI THOẠI HÔM NAY</small><strong>24</strong><span>+ 18% tuần này</span></div><div><small>LỊCH HẸN MỚI</small><strong>08</strong><span>Đang chờ xác nhận</span></div><div className="case-icons"><MessageCircleMore /><CalendarCheck2 /><ShieldCheck /></div></div><p className="case-caption">Minh họa giao diện vận hành — không phải dữ liệu khách hàng thực tế.</p></div></Reveal></section>;
}
