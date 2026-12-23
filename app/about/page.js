import Image from "next/image";
import Link from "next/link";
import { PageIntro, Eyebrow } from "@/components/SiteChrome";

export const metadata = { title: "About Susanna" };

export default function About() {
  return (
    <>
      <PageIntro eyebrow="THE PERSON BEHIND THE PROCESS" title={<>Meet <em>Susanna Grubb.</em></>} text="A personal, detail-minded approach to real estate in Jupiter and the surrounding South Florida communities." />
      <section className="wrap about-layout">
        <div className="about-portrait"><Image src="/images/susanna-grubb-portrait.webp" alt="Professional portrait of Susanna Grubb" fill priority sizes="(max-width: 800px) 100vw, 45vw"/></div>
        <div className="about-story"><Eyebrow>ABOUT SUSANNA</Eyebrow><h2>Listening closely.<br/><em>Following through.</em></h2>
          <p>Susanna Grubb is identified in public real estate profiles with Ultimate Florida Real Estate, Inc., based in Jupiter, Florida. Her professional profile describes her as a Jupiter-area real estate broker with more than two decades of experience.</p>
          <p>Her background includes a master's degree in Technical Communication. Public business listings describe work with buyers, sellers and relocation clients, supported by local knowledge and an international perspective.</p>
          <p>Client feedback shared for this website repeatedly emphasizes patience, careful attention to needs and budgets, persistence in the home search, and practical help when a purchase involves extra coordination.</p>
          <div className="fact-row"><div><strong>20+</strong><span>Years of experience described in public profiles</span></div><div><strong>4</strong><span>Languages listed in business directories</span></div></div>
          <p className="small-note">Public profiles differ on the precise experience figure. This website uses “more than two decades” to avoid overstating a specific number. Biography and credentials should be confirmed by Susanna before publication.</p>
          <Link href="/contact" className="button button-dark">Contact Susanna <span>↗</span></Link>
        </div>
      </section>
      <section className="soft-section"><div className="wrap values-grid"><div><Eyebrow>WHAT CLIENTS VALUE</Eyebrow><h2>A thoughtful process,<br/><em>from first search to next step.</em></h2></div><div className="value-list"><article><span>01</span><div><h3>Personal attention</h3><p>Understanding your priorities, budget and preferred way of living before narrowing the search.</p></div></article><article><span>02</span><div><h3>Careful follow-through</h3><p>Staying attentive to details and helping coordinate the moving parts of a real estate transaction.</p></div></article><article><span>03</span><div><h3>Local perspective</h3><p>Exploring Jupiter and neighboring communities with context about the area and its lifestyle.</p></div></article></div></div></section>
    </>
  );
}
