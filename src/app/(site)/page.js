import { getImageProps } from "next/image";
import Pic from "@/components/sbj/Pic";
import Icon from "@/components/sbj/Icon";
import { SITE, whatsappLink } from "@/data/site";
import { CATEGORIES, categoryHref, subHref } from "@/data/catalog";
import { REVIEWS } from "@/data/reviews";
import { CtaButtons, Promises, Reviews, Faq, VisitStore, PageSchema } from "@/components/sbj/parts";

export const metadata = {
  title: { absolute: "Shree Banaras Jewels, Varanasi | Gold & Diamond Jewellery Since 1965" },
  description:
    "Trusted Banaras jeweller since 1965 at Swastik City Centre, Sigra, Varanasi. Only 5% making charges on 22K & 18K gold and diamond jewellery. HUID gold, IGI diamonds, 100% old gold exchange.",
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: "Shree Banaras Jewels, Sigra, Varanasi | Since 1965" },
};

const CATEGORY_CARDS = [
  { slug: "gold", line: "22K & 18K, HUID hallmarked", img: "/media/sbj/model-gold-coin-necklace.webp" },
  { slug: "diamond", line: "IGI certified, 18K settings", img: "/media/sbj/sapphire-diamond-necklace.webp" },
  { slug: "gemstone", line: "Kundan, polki, pearl & colour stones", img: "/media/sbj/model-green-kundan-necklace.webp" },
  { slug: "silver", line: "Jewellery, utensils, coins & bars", img: "/media/sbj/showroom-silver-cabinet.webp" },
  { slug: "platinum", line: "Couple bands, chains & men's", img: "/media/sbj/showroom-interior-wide.webp" },
  { slug: "jewellery", line: "Browse every type of jewellery", img: "/media/sbj/showroom-bridal-wall.webp" },
];

const POPULAR = [
  ["gold", "necklaces"],
  ["jewellery", "necklace-set"],
  ["gold", "bangles"],
  ["diamond", "rings"],
  ["gold", "earrings"],
  ["gold", "chains"],
  ["gold", "mangalsutras"],
  ["silver", "coins-bars"],
];

const GALLERY = [
  { src: "/media/sbj/model-maroon-pearl-pendant.webp", alt: "Model wearing a gold pendant on seed pearl strands with jhumkas" },
  { src: "/media/sbj/pearl-pink-polki-pendant-set.webp", alt: "Pearl necklace with pink meenakari polki pendant and earrings" },
  { src: "/media/sbj/model-ivory-polki-pendant.webp", alt: "Model in an ivory saree wearing a pearl and polki pendant set" },
  { src: "/media/sbj/green-kundan-necklace-set.webp", alt: "Green kundan necklace with matching drop earrings" },
  { src: "/media/sbj/gold-coin-necklace-jhumka-set.webp", alt: "Two-layer gold coin necklace with gold jhumkas" },
  { src: "/media/sbj/pearl-strand-gold-pendant.webp", alt: "Large gold pendant on seed pearl strands with green beads" },
];

const HOME_FAQS = [
  {
    q: "What are your making charges?",
    a: "Only 5% making charges on 22K and 18K gold jewellery and on diamond jewellery. GST is added as per government rules.",
  },
  {
    q: "Where is your showroom?",
    a: `${SITE.address.full}. ${SITE.hours}.`,
  },
  {
    q: "How can I check today's gold rate?",
    a: `Gold rates change every day. Call or WhatsApp us on ${SITE.phoneDisplay} for today's 22K and 18K rate.`,
  },
  {
    q: "Do you exchange old gold?",
    a: "Yes. We test your old gold on a gold testing machine in front of you and give 100% exchange value against new jewellery.",
  },
  {
    q: "Is your gold hallmarked and are your diamonds certified?",
    a: "Our 18K and 22K gold jewellery is HUID hallmarked and our diamond jewellery is IGI certified.",
  },
  {
    q: "Do you deliver outside Varanasi?",
    a: `Yes, we offer PAN India shipping. Call or WhatsApp ${SITE.phoneDisplay} to choose a piece.`,
  },
];

export default function Home() {
  const byslug = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c]));
  return (
    <div className="sbj">
      <PageSchema
        path="/"
        crumbs={false}
        name="Shree Banaras Jewels, Varanasi | Gold & Diamond Jewellery Since 1965"
        description={metadata.description}
        image="/media/sbj/showroom-bridal-wall.webp"
      />
      {/* Hero */}
      <Hero />

      <Promises dark />

      {/* Categories */}
      <section className="sbj-section">
        <div className="sbj-wrap">
          <div className="sbj-head">
            <p className="sbj-kicker">Our collections</p>
            <h2>Shop by category</h2>
          </div>
          <div className="sbj-cats">
            {CATEGORY_CARDS.map((c) => {
              const cat = byslug[c.slug];
              return (
                <a className="sbj-cat" href={categoryHref(cat)} key={c.slug}>
                  <Pic src={c.img} alt="" loading="lazy" width="600" height="750" sizes="(max-width: 520px) 100vw, (max-width: 900px) 50vw, 400px" />
                  <span className="sbj-cat__label">
                    <strong>{cat.name}</strong>
                    <span>{c.line}</span>
                  </span>
                </a>
              );
            })}
          </div>
          <ul className="sbj-chips sbj-chips--center">
            {POPULAR.map(([c, s]) => {
              const cat = byslug[c];
              const sub = cat.subs.find((x) => x.slug === s);
              return (
                <li key={`${c}-${s}`}>
                  <a href={subHref(cat, sub)}>{sub.h1}</a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Wedding feature */}
      <section className="sbj-section sbj-feature">
        <div className="sbj-wrap sbj-feature__grid">
          <a href="/wedding-jewellery-varanasi" className="sbj-feature__img">
            <Pic
              src="/media/sbj/poster-wedding-season.webp"
              alt="Wedding season poster: Ready for your special day? Temple necklace, jhumkas and bangles"
              loading="lazy"
              width="1122"
              height="1184"
            sizes="(max-width: 900px) 100vw, 500px" />
          </a>
          <div className="sbj-feature__text">
            <p className="sbj-kicker sbj-kicker--light">Wedding season is here</p>
            <h2>Ready for your special day?</h2>
            <p>
              Bridal necklaces, jhumkas, bangles and complete sets in 22K gold, kundan, polki and diamonds, all with
              only 5% making charges. Bring your outfit photo and let our team help you put the look together.
            </p>
            <ul className="sbj-ticks sbj-ticks--light">
              <li>18K &amp; 22K HUID hallmarked gold</li>
              <li>IGI certified diamond jewellery</li>
              <li>100% exchange on old gold</li>
            </ul>
            <div className="sbj-ctas">
              <a className="sbj-btn sbj-btn--gold" href="/wedding-jewellery-varanasi">
                See the wedding offer
              </a>
              <a
                className="sbj-btn sbj-btn--light"
                href={whatsappLink("Hello, I would like to book a visit for wedding jewellery shopping.")}
                target="_blank"
                rel="noopener"
              >
                Book a visit on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="sbj-section">
        <div className="sbj-wrap sbj-two sbj-two--center">
          <div className="sbj-prose">
            <p className="sbj-kicker">Our story</p>
            <h2>A Banaras jeweller since {SITE.since}</h2>
            <p>
              Since {SITE.since}, families in Varanasi have come to Shree Banaras Jewels for wedding sets, festival gold
              and gifts that last. Today our showroom at Swastik City Centre on Rathyatra–Sigra Road
              brings gold, diamond, kundan, polki, gemstone and silver jewellery together under one roof.
            </p>
            <p>
              We keep things simple and honest: one low making charge of 5% on gold and diamond jewellery, hallmarked
              gold, certified diamonds and purity testing in front of you. Our customers often say the team takes time
              to show many options and never rushes them.
            </p>
            <a className="sbj-link" href="/about-us">
              More about us →
            </a>
          </div>
          <div className="sbj-duo">
            <Pic src="/media/sbj/showroom-necklace-wall.webp" alt="Shree Banaras Jewels logo wall with necklaces" loading="lazy" width="700" height="1133" sizes="(max-width: 900px) 50vw, 300px" />
            <Pic src="/media/sbj/showroom-cabinet-mixed.webp" alt="Glass cabinet of gold, silver and gemstone necklaces" loading="lazy" width="700" height="1038" sizes="(max-width: 900px) 50vw, 300px" />
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="sbj-section sbj-section--tint">
        <div className="sbj-wrap">
          <div className="sbj-head">
            <p className="sbj-kicker">From our showroom</p>
            <h2>Designs our customers love</h2>
            <p>Every piece shown here can be seen in person. Ask for it by photo on WhatsApp.</p>
          </div>
          <div className="sbj-gallery">
            {GALLERY.map((g) => (
              <Pic key={g.src} src={g.src} alt={g.alt} loading="lazy" width="540" height="675" sizes="(max-width: 900px) 50vw, 300px" />
            ))}
          </div>
          <p className="sbj-center">
            <a className="sbj-link" href={SITE.social.instagram} target="_blank" rel="noopener">
              See more on Instagram →
            </a>
          </p>
        </div>
      </section>

      {/* Gold rate */}
      <section className="sbj-band">
        <div className="sbj-wrap sbj-band__inner">
          <div>
            <h2>Today&apos;s gold rate</h2>
            <p>Gold and silver prices change every day. Message us for today&apos;s 22K, 18K and silver rates.</p>
          </div>
          <a
            className="sbj-btn sbj-btn--gold"
            href={whatsappLink("Hello, please share today's gold and silver rates.")}
            target="_blank"
            rel="noopener"
          >
            Ask on WhatsApp
          </a>
        </div>
      </section>

      <Reviews items={REVIEWS.slice(0, 6)} />
      <Faq items={HOME_FAQS} />
      <VisitStore />
    </div>
  );
}

// Home banner. Phones and tablets get a portrait photo on top with the text on a
// maroon panel below it; desktops get the text on the left and a photo collage on
// the right. <picture> sources keep each device from downloading the other's images.
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const COLLAGE = [
  { src: "/media/sbj/model-maroon-pearl-pendant.webp", w: 1080, h: 1350, cls: "a", alt: "Model in a maroon saree wearing a gold pendant on pearl strands" },
  { src: "/media/sbj/sapphire-diamond-necklace.webp", w: 1400, h: 2100, cls: "b", alt: "Diamond and blue sapphire necklace on display", pos: "center 60%" },
  { src: "/media/sbj/showroom-bridal-wall.webp", w: 1920, h: 1280, cls: "c", alt: "Necklace wall under the Shree Banaras Jewels sign in the Sigra showroom" },
  { src: "/media/sbj/model-green-kundan-necklace.webp", w: 1080, h: 1350, cls: "d", alt: "Model wearing a green kundan necklace with gold bangles" },
];

function DesktopPic({ src, w, h, alt, sizes, className, pos, priority }) {
  const {
    props: { srcSet },
  } = getImageProps({ src, width: w, height: h, alt, sizes, quality: 70 });
  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={srcSet} sizes={sizes} />
      <img
        src={BLANK}
        alt={alt}
        width={w}
        height={h}
        className={className}
        style={pos ? { objectPosition: pos } : undefined}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}

function Hero() {
  const {
    props: { srcSet: mobileSet },
  } = getImageProps({ src: "/media/sbj/model-maroon-pearl-pendant.webp", width: 1080, height: 1350, sizes: "100vw", alt: "", quality: 70 });

  return (
    <section className="sbj-hero2" aria-labelledby="hero-title">
      <div className="sbj-hero2__media">
        <picture>
          <source media="(max-width: 1023px)" srcSet={mobileSet} sizes="100vw" />
          <img
            src={BLANK}
            alt="Model in a maroon saree wearing a gold pendant on pearl strands"
            width="1080"
            height="1350"
            className="sbj-hero2__img"
            fetchPriority="high"
          />
        </picture>
        <div className="sbj-hero2__shade" />
      </div>

      <div className="sbj-wrap sbj-hero2__grid">
        <div className="sbj-hero2__body">
          <p className="sbj-hero2__kicker">Since {SITE.since} · Sigra, Varanasi</p>
          <h1 id="hero-title">
            Gold, Diamond &amp; Silver Jewellery <span>in Varanasi</span>
          </h1>

          <div className="sbj-hero2__offer">
            <span className="sbj-hero2__pct">5%</span>
            <span>
              <strong>making charges only</strong>
              on 22K &amp; 18K gold and diamond jewellery
            </span>
          </div>

          <div className="sbj-hero2__ctas">
            <a className="sbj-btn sbj-btn--gold sbj-hero2__main" href={SITE.directionsUrl} target="_blank" rel="noopener">
              <Icon name="pin" /> Visit the showroom
            </a>
            <a className="sbj-btn sbj-btn--light" href={SITE.telLink} aria-label={`Call ${SITE.phoneDisplay}`}>
              <Icon name="phone" /> <span className="sbj-hero2__short">Call</span>
              <span className="sbj-hero2__long">{SITE.phoneDisplay}</span>
            </a>
            <a className="sbj-btn sbj-btn--light" href={whatsappLink()} target="_blank" rel="noopener">
              <Icon name="whatsapp" /> WhatsApp
            </a>
          </div>

          <ul className="sbj-hero2__trust">
            <li>
              <a href={SITE.gmbUrl} target="_blank" rel="noopener">
                <span className="sbj-hero2__stars" aria-hidden="true">★★★★★</span> {SITE.googleRating} · {SITE.googleReviewCount}+ Google reviews
              </a>
            </li>
            <li>HUID hallmarked gold</li>
            <li>IGI certified diamonds</li>
          </ul>
        </div>

        <div className="sbj-hero2__collage">
          {COLLAGE.map((c, i) => (
            <figure className={`sbj-hero2__tile sbj-hero2__tile--${c.cls}`} key={c.cls}>
              <DesktopPic {...c} sizes="(min-width: 1240px) 320px, 26vw" priority={i === 0} />
            </figure>
          ))}
          <div className="sbj-hero2__seal">
            <span>Since</span>
            <strong>{SITE.since}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
