import Pic from "@/components/sbj/Pic";
import { SITE } from "@/data/site";
import { CtaButtons, Promises, Reviews, VisitStore, Breadcrumbs, PageSchema } from "@/components/sbj/parts";
import { REVIEWS } from "@/data/reviews";

export const metadata = {
  title: "About Shree Banaras Jewels | Trusted Banaras Jeweller Since 1965",
  description:
    "Shree Banaras Jewels has been a trusted jeweller in Varanasi since 1965. Visit our showroom at Swastik City Centre, Rathyatra–Sigra Road.",
  alternates: { canonical: "/about-us" },
  openGraph: { url: "/about-us", images: ["/media/sbj/showroom-necklace-wall.webp"] },
};

export default function AboutPage() {
  return (
    <div className="sbj">
      <PageSchema
        type="AboutPage"
        path="/about-us"
        name={metadata.title}
        description={metadata.description}
        image="/media/sbj/showroom-necklace-wall.webp"
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about-us" },
        ]}
      />
      <section className="sbj-hero sbj-hero--split">
        <div className="sbj-wrap sbj-hero__grid">
          <div className="sbj-hero__text">
            <p className="sbj-kicker">Since {SITE.since}</p>
            <h1>About Shree Banaras Jewels</h1>
            <p>
              Shree Banaras Jewels is a Varanasi jeweller with roots going back to {SITE.since}. From our showroom at
              Swastik City Centre on Rathyatra–Sigra Road, we serve families in Banaras and beyond with
              gold, diamond, kundan, polki, gemstone, platinum and silver jewellery.
            </p>
            <p>
              Our promise is simple: fair pricing with only 5% making charges on 22K and 18K gold and diamond
              jewellery, HUID hallmarked gold, IGI certified diamonds, purity testing in front of you and 100% exchange
              on old gold.
            </p>
            <CtaButtons />
          </div>
          <div className="sbj-hero__img">
            <Pic
              src="/media/sbj/showroom-necklace-wall.webp"
              alt="The Shree Banaras Jewels logo wall with necklaces on display"
              width="1400"
              height="2267"
            sizes="(max-width: 900px) 100vw, 45vw" priority />
          </div>
        </div>
      </section>

      <Promises />

      <section className="sbj-section">
        <div className="sbj-wrap sbj-narrow sbj-prose">
          <h2>The showroom</h2>
          <p>
            Our showroom is designed so you can sit comfortably and take your time. Necklace walls, gold and diamond
            counters and a dedicated silver section make it easy to compare pieces side by side. Our team is happy to
            explain hallmarks, certificates and how your bill is calculated.
          </p>
          <Pic
            className="sbj-rounded"
            src="/media/sbj/showroom-interior-wide.webp"
            alt="Counters and seating inside the Shree Banaras Jewels showroom"
            loading="lazy"
            width="1920"
            height="1280"
          sizes="(max-width: 1240px) 100vw, 1200px" />
          <h2>Beyond the showroom</h2>
          <p>
            Shree Banaras Jewels has showcased its fine jewellery and bridal collections at luxury events in Varanasi,
            including The Luxo Show. Follow us on{" "}
            <a href={SITE.social.instagram} target="_blank" rel="noopener">
              Instagram
            </a>{" "}
            and{" "}
            <a href={SITE.social.youtube} target="_blank" rel="noopener">
              YouTube
            </a>{" "}
            for new designs.
          </p>
        </div>
      </section>

      <Reviews items={REVIEWS.slice(0, 3)} />
      <VisitStore />
    </div>
  );
}
