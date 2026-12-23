import { PageIntro, Eyebrow } from "@/components/SiteChrome";
import { reviews } from "@/components/SiteData";

export const metadata = { title: "Client Reviews" };

export default function Reviews() {
  return (
    <>
      <PageIntro eyebrow="CLIENT EXPERIENCES" title={<>Kind words.<br/><em>Real experiences.</em></>} text="A selection of customer feedback and owner responses transcribed from screenshots supplied for this website." />
      <section className="wrap reviews-page">
        <div className="review-topline"><Eyebrow>SHARED BY CLIENTS</Eyebrow><span>6 REVIEW EXCERPTS</span></div>
        <div className="reviews-grid">{reviews.map((r,i) => <article className="review-card" key={i}><div className="review-stars" aria-label="Five stars shown in supplied review screenshots">★★★★★</div><blockquote>“{r.quote}”</blockquote><div className="review-author">{r.name}</div>{r.response && <div className="owner-response"><span>OWNER RESPONSE</span><p>{r.response}</p></div>}<small>{r.note}</small></article>)}</div>
        <div className="notice"><strong>Review transparency:</strong> Some supplied screenshots show only an excerpt followed by “More.” Those entries are intentionally shown as excerpts, not complete reviews. The short unattributed comments are labelled “Client feedback” because the screenshots do not identify their authors. Please obtain approval to republish these testimonials and confirm the original review platform and attribution before launch.</div>
      </section>
    </>
  );
}
