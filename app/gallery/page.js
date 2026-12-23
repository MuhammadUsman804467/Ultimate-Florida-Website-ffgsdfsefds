import Image from "next/image";
import { PageIntro } from "@/components/SiteChrome";
import { galleryImages } from "@/components/SiteData";

export const metadata = { title: "Florida Gallery" };

export default function Gallery() {
  return (
    <>
      <PageIntro eyebrow="A GLIMPSE OF THE REGION" title={<>The Florida <em>feeling.</em></>} text="Coastal views, neighborhood character and outdoor spaces that help tell the story of life in South Florida." />
      <section className="wrap gallery-page">
        <div className="gallery-grid">{galleryImages.map((item, i) => <article className={`gallery-item gallery-item-${i+1}`} key={item.src}><div className="gallery-image"><Image src={item.src} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 50vw"/></div><div className="gallery-meta"><span>{item.type}</span><h2>{item.title}</h2></div></article>)}</div>
        <div className="notice"><strong>Please note:</strong> These photographs are illustrative lifestyle and area imagery supplied for this website. They are not represented as active properties for sale, brokerage listings, or verified photographs of a specific property. Ask Susanna for current listing information.</div>
      </section>
    </>
  );
}
