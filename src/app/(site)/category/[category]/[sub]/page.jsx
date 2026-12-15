import Pic from "@/components/sbj/Pic";
import { notFound } from "next/navigation";
import { CATEGORIES, getSub, subHref, categoryHref } from "@/data/catalog";
import { reviewsFor } from "@/data/reviews";
import { CtaButtons, Promises, Reviews, Faq, VisitStore, Breadcrumbs, PageSchema } from "@/components/sbj/parts";

export const dynamicParams = false;

const TOPIC = {"gold": "Gold jewellery", "diamond": "Diamond jewellery", "gemstone": "Kundan, polki & gemstone", "platinum": "Platinum jewellery", "silver": "Silver, coins & bars"};

export function generateStaticParams() {
  return CATEGORIES.flatMap((c) => c.subs.map((s) => ({ category: c.slug, sub: s.slug })));
}

export async function generateMetadata({ params }) {
  const { category, sub } = await params;
  const found = getSub(category, sub);
  if (!found) return {};
  const { cat, sub: s } = found;
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: subHref(cat, s) },
    openGraph: { title: s.title, description: s.description, url: subHref(cat, s), images: [{ url: s.image, alt: s.imageAlt }] },
  };
}

export default async function SubCategoryPage({ params }) {
  const { category, sub } = await params;
  const found = getSub(category, sub);
  if (!found) notFound();
  const { cat, sub: s } = found;
  const label = s.h1.toLowerCase();
  const siblings = cat.subs.filter((x) => x.slug !== s.slug);
  // Category-level FAQs are added after the page's own questions.
  const faqs = [...s.faqs, ...cat.faqs.slice(0, 2)];

  return (
    <div className="sbj">
      <PageSchema
        type="CollectionPage"
        path={subHref(cat, s)}
        name={s.title}
        description={s.description}
        image={s.image}
        extra={{ isPartOf: [{ "@id": "https://www.shreebanarasjewels.com/#website" }, { "@id": `https://www.shreebanarasjewels.com${categoryHref(cat)}#webpage` }] }}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: cat.name, href: categoryHref(cat) },
          { label: s.name, href: subHref(cat, s) },
        ]}
      />

      <section className="sbj-hero sbj-hero--split">
        <div className="sbj-wrap sbj-hero__grid">
          <div className="sbj-hero__text">
            <p className="sbj-kicker">{cat.kicker}</p>
            <h1>{s.h1}</h1>
            {s.intro.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
            <CtaButtons message={`Hello, I would like to see ${label} at your showroom.`} />
          </div>
          <div className="sbj-hero__img">
            <Pic src={s.image} alt={s.imageAlt} width="1080" height="1350" sizes="(max-width: 900px) 100vw, 45vw" priority />
          </div>
        </div>
      </section>

      <section className="sbj-section">
        <div className="sbj-wrap sbj-two">
          <div className="sbj-card">
            <h2>Ask to see in the showroom</h2>
            <ul className="sbj-ticks">
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {s.weights && (
              <div className="sbj-weights" aria-label="Available weights">
                {s.weights.map((w) => (
                  <span key={w}>{w}</span>
                ))}
              </div>
            )}
            <p className="sbj-small">
              Designs change often. Call or WhatsApp {""}
              <a href="tel:+918808888870">088088 88870</a> to check before you visit.
            </p>
          </div>
          <div className="sbj-prose">
            <h2>{s.guide.h}</h2>
            {s.guide.p.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
            {s.related && (
              <>
                <h3>Shop by metal</h3>
                <ul className="sbj-chips">
                  {s.related.map((r) => (
                    <li key={r.href}>
                      <a href={r.href}>{r.label}</a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>

      <Promises />
      <Reviews items={reviewsFor(cat.reviewTags, 3)} title="What our customers say" />
      <Faq items={faqs} />

      {siblings.length > 0 && (
        <section className="sbj-section sbj-section--tint">
          <div className="sbj-wrap">
            <h2 className="sbj-center">More {cat.name.toLowerCase()} jewellery</h2>
            <ul className="sbj-chips sbj-chips--center">
              <li>
                <a href={categoryHref(cat)}>All {cat.name.toLowerCase()}</a>
              </li>
              {siblings.map((x) => (
                <li key={x.slug}>
                  <a href={subHref(cat, x)}>{x.h1}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <VisitStore topic={TOPIC[cat.slug] || ""} message={`Hello, I would like to visit to see ${label}.`} />
    </div>
  );
}
