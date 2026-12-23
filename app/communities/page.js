import Link from "next/link";
import { PageIntro, Eyebrow } from "@/components/SiteChrome";
import { communities } from "@/components/SiteData";

export const metadata = { title: "Communities" };

export default function Communities() {
  return (
    <>
      <PageIntro eyebrow="GET TO KNOW THE AREA" title={<>Find your corner<br/>of <em>South Florida.</em></>} text="Explore communities around Jupiter and northern Palm Beach County. The right location is personal—let's talk about the lifestyle, setting and practical details that matter to you." />
      <section className="wrap communities-page">
        <div className="community-lead"><Eyebrow>LOCAL KNOWLEDGE, PERSONAL GUIDANCE</Eyebrow><h2>One region.<br/><em>Many ways to feel at home.</em></h2><p>Public professional profiles and business listings associate Susanna with Jupiter and nearby coastal communities. The areas below are a starting point for a conversation, not a claim that every property type or service is available in every location.</p></div>
        <div className="community-grid">{communities.map((c,i) => <article className="community-card" key={c.name}><span>0{i+1}</span><h3>{c.name}</h3><p>{c.detail}</p><Link href="/contact">Ask about this area ↗</Link></article>)}</div>
      </section>
      <section className="areas-strip"><div className="wrap areas-inner"><div><Eyebrow>START WITH WHAT MATTERS</Eyebrow><h2>Tell us what home<br/><em>looks like to you.</em></h2></div><Link href="/contact" className="button button-light">Talk with Susanna <span>↗</span></Link></div></section>
    </>
  );
}
