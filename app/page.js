import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/SiteChrome";
import { business, galleryImages, reviews } from "@/components/SiteData";

export default function Home() {
  return (
    <>
      <section className="hero">
        <Image src="/images/florida-sunset-plaza.webp" alt="Palm trees and a clock tower at sunset in Florida" fill priority className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content wrap">
          <Eyebrow>JUPITER · SOUTH FLORIDA</Eyebrow>
          <h1>Find your place<br/><em>in the Florida sun.</em></h1>
          <p>Personal real estate guidance rooted in local knowledge, thoughtful listening and dedicated service.</p>
          <div className="hero-actions"><Link href="/contact" className="button button-light">Start a conversation <span>↗</span></Link><Link href="/about" className="text-link light-link">Meet Susanna <span>→</span></Link></div>
        </div>
        <div className="hero-caption">A PLACE TO CALL YOUR OWN <span>—</span> JUPITER, FLORIDA</div>
      </section>

      <section className="intro-band wrap">
        <div><Eyebrow>A PERSONAL APPROACH</Eyebrow><h2>Real estate is about<br/><em>more than an address.</em></h2></div>
        <div className="intro-copy"><p>It is about the way you want to live, the places that feel right, and the confidence to make an important move. Susanna Grubb brings a hands-on, detail-minded approach to helping clients navigate the Jupiter area and beyond.</p><Link href="/about" className="under-link">Discover the approach <span>↗</span></Link></div>
      </section>

      <section className="feature-section">
        <div className="wrap feature-grid">
          <div className="feature-photo"><Image src="/images/susanna-grubb-portrait.webp" alt="Susanna Grubb, real estate broker" fill sizes="(max-width: 800px) 100vw, 42vw"/></div>
          <div className="feature-copy"><Eyebrow>MEET YOUR REAL ESTATE PARTNER</Eyebrow><h2>Local insight.<br/><em>Personal commitment.</em></h2><p>Susanna Grubb is associated with Ultimate Florida Real Estate, Inc. in Jupiter, Florida. Her public professional profile highlights buyer and seller representation, relocation, and a background in technical communication.</p><p>Her approach is centered on listening carefully, understanding the details and helping clients make informed decisions.</p><Link href="/about" className="button button-dark">More about Susanna <span>↗</span></Link></div>
        </div>
      </section>

      <section className="wrap gallery-preview">
        <div className="section-heading"><div><Eyebrow>THE FLORIDA LIFESTYLE</Eyebrow><h2>Places to imagine.<br/><em>Room to belong.</em></h2></div><Link href="/gallery" className="under-link">Explore the gallery <span>↗</span></Link></div>
        <div className="preview-grid">
          {galleryImages.slice(1,4).map((item) => <Link href="/gallery" className="preview-card" key={item.src}><div className="preview-image"><Image src={item.src} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 33vw"/></div><span>{item.type}</span><h3>{item.title} <b>↗</b></h3></Link>)}
        </div>
        <p className="image-disclaimer">Lifestyle and illustrative imagery only. Images do not represent current listings or guarantee property availability.</p>
      </section>

      <section className="areas-strip">
        <div className="wrap areas-inner"><div><Eyebrow>ROOTED IN THE REGION</Eyebrow><h2>Explore the communities<br/><em>of northern Palm Beach County.</em></h2></div><Link href="/communities" className="button button-light">Discover the area <span>↗</span></Link></div>
      </section>

      <section className="wrap quote-section">
        <Eyebrow>WORDS FROM CLIENTS</Eyebrow><div className="quote-mark">“</div><blockquote>{reviews[3].quote}</blockquote><p className="quote-source">CLIENT FEEDBACK · PROVIDED REVIEW EXCERPT</p><Link href="/reviews" className="under-link">Read more client feedback <span>↗</span></Link>
      </section>

      <section className="contact-cta"><div className="wrap contact-cta-inner"><div><Eyebrow>YOUR NEXT CHAPTER</Eyebrow><h2>Let's find the right<br/><em>place for you.</em></h2></div><div><p>Tell Susanna what matters to you. Start with a conversation—there is no substitute for understanding what you are looking for.</p><Link href="/contact" className="button button-light">Get in touch <span>↗</span></Link></div></div></section>
    </>
  );
}
