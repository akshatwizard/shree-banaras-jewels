import Pic from "@/components/sbj/Pic";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategory, subHref, categoryHref } from "@/data/catalog";
import { reviewsFor } from "@/data/reviews";
import { CtaButtons, Promises, Reviews, Faq, VisitStore, Breadcrumbs, PageSchema } from "@/components/sbj/parts";
import { SITE } from "@/data/site";

export const dynamicParams = false;

const TOPIC = {"gold": "Gold jewellery", "diamond": "Diamond jewellery", "gemstone": "Kundan, polki & gemstone", "platinum": "Platinum jewellery", "silver": "Silver, coins & bars"};

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return {};
  return {
    title: cat.title,
    description: cat.description,
    alternates: { canonical: categoryHref(cat) },
    openGraph: { title: cat.title, description: cat.description, url: categoryHref(cat), images: [{ url: cat.image, alt: cat.imageAlt }] },
  };
}

export default async function CategoryPage({ params }) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();

  return (
    <div className="sbj">
      <PageSchema
        type="CollectionPage"
        path={categoryHref(cat)}
        name={cat.title}
        description={cat.description}
        image={cat.image}
        extra={{
          mainEntity: {
            "@type": "ItemList",
            name: `${cat.name} jewellery by type`,
            numberOfItems: cat.subs.length,
            itemListElement: cat.subs.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: s.h1,
              url: `${SITE.url}${subHref(cat, s)}`,
            })),
          },
        }}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: cat.name, href: categoryHref(cat) },
        ]}
      />

      <section className="sbj-hero sbj-hero--split">
        <div className="sbj-wrap sbj-hero__grid">
          <div className="sbj-hero__text">
            <p className="sbj-kicker">{cat.kicker}</p>
            <h1>{cat.h1}</h1>
            {cat.intro.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
            <CtaButtons message={`Hello, I would like to see your ${cat.name.toLowerCase()} collection.`} />
          </div>
          <div className="sbj-hero__img">
            <Pic src={cat.image} alt={cat.imageAlt} width="1080" height="1350" sizes="(max-width: 900px) 100vw, 45vw" priority />
          </div>
        </div>
      </section>

      <section className="sbj-section">
        <div className="sbj-wrap">
          <div className="sbj-head">
            <p className="sbj-kicker">Explore</p>
            <h2>{cat.name} by type</h2>
          </div>
          <div className="sbj-tiles">
            {cat.subs.map((s) => (
              <a className="sbj-tile" href={subHref(cat, s)} key={s.slug}>
                <span className="sbj-tile__img">
                  <Pic src={s.image} alt="" loading="lazy" width="400" height="500" sizes="(max-width: 600px) 50vw, 240px" />
                </span>
                <span className="sbj-tile__name">{s.h1}</span>
                <span className="sbj-tile__more">View →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Promises />

      <section className="sbj-section">
        <div className="sbj-wrap sbj-narrow sbj-prose">
          {cat.sections.map((s) => (
            <div key={s.h}>
              <h2>{s.h}</h2>
              {s.p.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <Reviews items={reviewsFor(cat.reviewTags, 3)} title={`Customers on our ${cat.name.toLowerCase()} jewellery`} />
      <Faq items={cat.faqs} />
      <VisitStore topic={TOPIC[cat.slug] || ""} message={`Hello, I would like to visit to see ${cat.name.toLowerCase()} jewellery.`} />
    </div>
  );
}
