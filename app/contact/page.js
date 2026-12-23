import Link from "next/link";
import { PageIntro, Eyebrow } from "@/components/SiteChrome";
import { business } from "@/components/SiteData";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageIntro eyebrow="START A CONVERSATION" title={<>Let's talk about<br/><em>what comes next.</em></>} text="Whether you're buying, selling, exploring a move or simply have a question about the area, reach out to Susanna." />
      <section className="wrap contact-page">
        <div className="contact-details">
          <Eyebrow>CONTACT DETAILS</Eyebrow><h2>We'd be glad<br/><em>to hear from you.</em></h2>
          <div className="contact-item"><span>PHONE</span><a href={`tel:${business.phoneHref}`}>{business.phoneDisplay}</a></div>
          <div className="contact-item"><span>EMAIL</span><a href={`mailto:${business.email}`}>{business.email}</a></div>
          <div className="contact-item"><span>OFFICE</span><p>{business.address}</p></div>
          <div className="contact-item"><span>BUSINESS</span><p>{business.legalName}</p></div>
          <a className="button button-dark" href={business.mapUrl} target="_blank" rel="noreferrer">Get directions <span>↗</span></a>
          <p className="small-note">Directory-listed opening hours vary. Please call ahead to confirm office availability before visiting.</p>
        </div>
        <div className="contact-form-panel">
          <Eyebrow>WRITE A NOTE</Eyebrow><h2>What can we help<br/><em>you with?</em></h2>
          <form action={`mailto:${business.email}`} method="post" encType="text/plain">
            <label>Your name<input name="name" placeholder="Full name" required /></label>
            <label>Your email<input name="email" type="email" placeholder="you@example.com" required /></label>
            <label>I'm interested in<select name="interest" defaultValue="Buying a home"><option>Buying a home</option><option>Selling a property</option><option>Relocation</option><option>Rentals</option><option>Learning about the area</option><option>Other</option></select></label>
            <label>Your message<textarea name="message" rows="5" placeholder="Tell us a little about what you're looking for..." required /></label>
            <button className="button button-dark" type="submit">Prepare email <span>↗</span></button>
            <p className="small-note">This form opens your device's email application. It does not submit to or store information on this website.</p>
          </form>
        </div>
      </section>
      <section className="map-panel"><div className="map-copy"><Eyebrow>VISIT THE OFFICE</Eyebrow><h2>Jupiter <em>Cove Plaza.</em></h2><p>{business.address}</p><Link href={business.mapUrl} target="_blank" className="under-link">Open in Google Maps ↗</Link></div><div className="map-art"><div className="map-pin">⌖</div><span>JUPITER, FLORIDA</span><small>1340 N US-1 · SUITE 129</small></div></section>
    </>
  );
}
