import { Clock3, Mail } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

export function Contact() {
  return <><section id="ve-chung-toi" className="about-strip section-shell"><p>Chúng tôi không bán “AI cho có”. Nexora thiết kế công cụ số để một quy trình thật sự chạy tốt hơn.</p><span>BASED IN VIETNAM · WORKING REMOTELY</span></section><section id="lien-he" className="contact section-shell"><Reveal><p className="eyebrow"><span /> LET&apos;S BUILD</p><h2>Có bài toán?<br /><em>Hãy nói với chúng tôi.</em></h2><p>Form liên hệ sẽ được kích hoạt khi bạn cung cấp email/Zalo nhận lead và nội dung đồng ý thu thập thông tin.</p><button className="button button-primary button-disabled" type="button" disabled><Clock3 size={18} /> Kênh liên hệ đang cập nhật</button></Reveal></section><footer className="site-footer section-shell"><a className="brand" href="#top"><span className="brand-mark">N</span><span>NEXORA<span>STUDIO</span></span></a><p><Mail size={15} /> Contact channel pending</p><small>© 2026 Nexora Studio. All systems considered.</small></footer></>;
}
