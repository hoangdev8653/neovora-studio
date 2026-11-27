import { ArrowUpRight, Sparkles } from "lucide-react";
import { navigation } from "@/content/landing";

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Nexora Studio về đầu trang">
        <span className="brand-mark"><Sparkles size={17} /></span>
        <span>NEXORA<span>STUDIO</span></span>
      </a>
      <nav className="desktop-nav" aria-label="Điều hướng chính">
        {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
      </nav>
      <a className="header-cta" href="#lien-he">Bắt đầu dự án <ArrowUpRight size={16} /></a>
    </header>
  );
}
