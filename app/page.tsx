import { SiteHeader } from "@/components/layout/site-header";
import { CaseStudy } from "@/components/sections/case-study";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { PublishingHub } from "@/components/sections/publishing-hub";
import { Solutions } from "@/components/sections/solutions";

export default function Home() {
  return <main><SiteHeader /><Hero /><Solutions /><PublishingHub /><CaseStudy /><Process /><Contact /></main>;
}
