import { SITE, PROMISES, whatsappLink } from "@/data/site";
import { REVIEWS } from "@/data/reviews";
import EnquiryForm from "./EnquiryForm";

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function CtaButtons({ message, light = false, compact = false }) {
  return (
    <div className={`sbj-ctas${compact ? " sbj-ctas--compact" : ""}`}>
      <a className="sbj-btn sbj-btn--gold" href={SITE.directionsUrl} target="_blank" rel="noopener">
        Get directions
      </a>
      <a className={`sbj-btn ${light ? "sbj-btn--light" : "sbj-btn--outline"}`} href={SITE.telLink}>
        Call {SITE.phoneDisplay}
      </a>
      <a
        className={`sbj-btn ${light ? "sbj-btn--light" : "sbj-btn--outline"}`}
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener"
      >
        WhatsApp us
      </a>
    </div>
  );
}

export function Promises({ dark = false }) {
  return (
    <section className={`sbj-promises${dark ? " sbj-promises--dark" : ""}`} aria-label="Our promises">
      <div className="sbj-wrap sbj-promises__grid">
        {PROMISES.map((p) => (
          <div className="sbj-promise" key={p.title}>
            <span className="sbj-promise__icon" aria-hidden="true">{p.icon}</span>
            <div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Stars({ n }) {
  return (
    <span className="sbj-stars" aria-label={`${n} out of 5 stars`}>
      {"★".repeat(n)}
      <span className="sbj-stars__off">{"★".repeat(5 - n)}</span>
    </span>
  );
}

export function Reviews({ items = REVIEWS.slice(0, 6), title = "What our customers say" }) {
  return (
    <section className="sbj-section sbj-reviews" id="reviews">
      <div className="sbj-wrap">
        <div className="sbj-head">
          <p className="sbj-kicker">Google reviews</p>
          <h2>{title}</h2>
          <p className="sbj-rating">
            <strong>{SITE.googleRating}</strong> <Stars n={5} /> from {SITE.googleReviewCount}+ reviews on Google
          </p>
        </div>
        <div className="sbj-reviews__grid">
          {items.map((r) => (
            <figure className="sbj-review" key={r.name}>
              <Stars n={r.rating} />
              <blockquote>“{r.text}”</blockquote>
              <figcaption>
                {r.name} <span>· Google review</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="sbj-center">
          <a className="sbj-link" href={SITE.gmbUrl} target="_blank" rel="noopener">
            Read all reviews on Google →
          </a>
        </p>
      </div>
    </section>
  );
}

export function Faq({ items, title = "Frequently asked questions" }) {
  if (!items?.length) return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section className="sbj-section sbj-faq">
      <div className="sbj-wrap sbj-narrow">
        <h2>{title}</h2>
        {items.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
      <JsonLd data={schema} />
    </section>
  );
}

export function VisitStore({ title = "Visit our showroom in Sigra", message, form = true, topic = "" }) {
  const info = (
    <div className="sbj-visit__info">
      <p className="sbj-kicker">Come and see it in person</p>
      <h2>{title}</h2>
      <dl>
        <dt>Address</dt>
        <dd>
          {SITE.legalName}
          <br />
          {SITE.address.full}
        </dd>
        <dt>Opening hours</dt>
        <dd>{SITE.hours}</dd>
        <dt>Phone &amp; WhatsApp</dt>
        <dd>
          <a href={SITE.telLink}>{SITE.phoneDisplay}</a>
        </dd>
        <dt>Email</dt>
        <dd>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </dd>
      </dl>
      <CtaButtons message={message} />
      <p className="sbj-small">
        <a className="sbj-link" href={SITE.gmbUrl} target="_blank" rel="noopener">
          See us on Google Maps · {SITE.googleRating}★ ({SITE.googleReviewCount}+ reviews)
        </a>
      </p>
    </div>
  );
  const map = (
    <div className="sbj-visit__map">
      <iframe
        title="Map to Shree Banaras Jewels, Swastik City Centre, Sigra, Varanasi"
        src={SITE.mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
  return (
    <section className="sbj-section sbj-visit" id="visit">
      {form ? (
        <div className="sbj-wrap sbj-visit__grid sbj-visit__grid--form">
          <div>
            {info}
            {map}
          </div>
          <div id="enquiry">
            <EnquiryForm defaultTopic={topic} />
          </div>
        </div>
      ) : (
        <div className="sbj-wrap sbj-visit__grid">
          {info}
          {map}
        </div>
      )}
    </section>
  );
}

export function Breadcrumbs({ items }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      item: `${SITE.url}${it.href}`,
    })),
  };
  return (
    <nav className="sbj-crumbs sbj-wrap" aria-label="Breadcrumb">
      {items.map((it, i) => (
        <span key={it.href}>
          {i > 0 && <span className="sbj-crumbs__sep">/</span>}
          {i === items.length - 1 ? <span aria-current="page">{it.label}</span> : <a href={it.href}>{it.label}</a>}
        </span>
      ))}
      <JsonLd data={schema} />
    </nav>
  );
}

export function storeSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    "@id": `${SITE.url}/#store`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    image: `${SITE.url}/media/sbj/og-shree-banaras-jewels.jpg`,
    logo: `${SITE.url}/media/logo.png`,
    telephone: SITE.phoneE164,
    email: SITE.email,
    foundingDate: String(SITE.since),
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SITE.address.line1}, ${SITE.address.line2}`,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    openingHours: SITE.hoursSchema,
    hasMap: SITE.gmbUrl,
    sameAs: [SITE.gmbUrl, SITE.social.facebook, SITE.social.instagram, SITE.social.youtube],
  };
}
