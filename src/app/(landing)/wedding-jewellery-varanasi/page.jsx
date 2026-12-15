import Pic from "@/components/sbj/Pic";
import { SITE, whatsappLink } from "@/data/site";
import { reviewsFor } from "@/data/reviews";
import { Reviews, Faq, VisitStore, PageSchema } from "@/components/sbj/parts";
import VisitForm from "@/components/sbj/VisitForm";

const PATH = "/wedding-jewellery-varanasi";
const TITLE = "Wedding Jewellery in Varanasi | Only 5% Making | Shree Banaras Jewels";
const DESCRIPTION =
  "Wedding season at Shree Banaras Jewels, Sigra, Varanasi: bridal gold, kundan, polki and diamond sets with only 5% making charges, HUID gold, IGI diamonds and 100% old gold exchange. Book your visit.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Ready for your special day? | Shree Banaras Jewels",
    description: DESCRIPTION,
    url: PATH,
    images: [{ url: "/media/sbj/banner-wedding-hero.webp", alt: "Gold temple necklace, jhumkas and bangles from the wedding collection" }],
  },
};

const BADGES = [
  { big: "18K & 22K", small: "HUID hallmarked gold" },
  { big: "IGI", small: "Certified diamonds" },
  { big: "5%", small: "Making charges only" },
  { big: "100%", small: "Exchange on old gold" },
];

const REASONS = [
  {
    h: "Try the whole look",
    p: "Put on the necklace, earrings, tikka and bangles together, next to your lehenga or saree photo, before you decide.",
  },
  {
    h: "Purity tested in front of you",
    p: "Our gold testing machine checks purity on the spot, for new pieces and for the old gold you bring in.",
  },
  {
    h: "Exchange old gold the same day",
    p: "Bring family jewellery you no longer wear. It is tested, valued at 100% and adjusted against your new purchase.",
  },
  {
    h: "Time and attention, no rush",
    p: "Customers often tell us they valued that our team showed many options patiently and explained every detail.",
  },
  {
    h: "Custom orders",
    p: "Have a design in mind? Discuss it with our team and we will tell you what is possible and how long it takes.",
  },
  {
    h: "Clear, itemised bills",
    p: "Ask for gold weight, rate, stone value, 5% making and GST to be shown separately so you can compare with confidence.",
  },
];

const CHECKLIST = [
  { label: "Bridal necklace & haar", href: "/category/gold/necklaces" },
  { label: "Necklace sets", href: "/category/jewellery/necklace-set" },
  { label: "Jhumkas & earrings", href: "/category/gold/earrings" },
  { label: "Kundan & polki", href: "/category/gemstone/necklaces" },
  { label: "Bangles & kangan", href: "/category/gold/bangles" },
  { label: "Nath & nose pins", href: "/category/gold/nose-pins" },
  { label: "Mangalsutra", href: "/category/jewellery/mangalsutra" },
  { label: "Engagement rings", href: "/category/diamond/rings" },
  { label: "Payal (anklets)", href: "/category/gemstone/anklet" },
  { label: "Silver gifts & coins", href: "/category/silver" },
];

const GALLERY = [
  { src: "/media/sbj/model-green-kundan-necklace.webp", alt: "Model in a maroon silk saree wearing a green kundan necklace" },
  { src: "/media/sbj/model-gold-coin-necklace.webp", alt: "Model wearing a two-layer gold coin necklace and jhumkas" },
  { src: "/media/sbj/model-maroon-pearl-pendant.webp", alt: "Model wearing a large gold pendant on pearl strands" },
  { src: "/media/sbj/model-ivory-polki-pendant.webp", alt: "Model in ivory saree with a pink polki pendant on pearls" },
];

const FAQS = [
  {
    q: "Which jewellery gets the 5% making charge?",
    a: "All 22K and 18K gold jewellery and diamond jewellery at Shree Banaras Jewels carry only 5% making charges. GST is added as per government rules (currently 3% on gold jewellery).",
  },
  {
    q: "Do I need an appointment?",
    a: `No, walk in any day between 11 AM and 8 PM. Booking a time on WhatsApp helps us keep a team member free for you, which is useful for bridal shopping.`,
  },
  {
    q: "Can I exchange my old gold for wedding jewellery?",
    a: "Yes. Your old gold is tested in front of you on our gold testing machine and taken at 100% exchange value against new jewellery.",
  },
  {
    q: "How do I verify the hallmark?",
    a: "Each gold piece carries a six-character HUID code. Enter it in the BIS CARE app to see the details recorded for that piece.",
  },
  {
    q: "Are your diamonds certified?",
    a: "Yes, our diamond jewellery is IGI certified.",
  },
  {
    q: "What should I bring to my visit?",
    a: "A photo of your outfit (or a fabric swatch), any old gold you want to exchange, and an idea of your budget.",
  },
  {
    q: "Where exactly is the showroom?",
    a: `${SITE.address.full}. Tap "Get directions" to open Google Maps.`,
  },
];

export default function WeddingLandingPage() {
  return (
    <div className="sbj sbj-lp">
      <header className="sbj-lpbar">
        <div className="sbj-wrap sbj-lpbar__inner">
          <a href="/" className="sbj-lpbar__logo" aria-label="Shree Banaras Jewels main website">
            <img src="/media/sbj/logo.webp" alt="Shree Banaras Jewels" width="360" height="73" />
          </a>
          <nav className="sbj-lpbar__links" aria-label="Contact">
            <a href={SITE.telLink} className="sbj-lpbar__phone">
              📞 {SITE.phoneDisplay}
            </a>
            <a href="/" className="sbj-btn sbj-btn--light sbj-lpbar__site">
              Visit main website →
            </a>
          </nav>
        </div>
      </header>

      {/* Banner: headline + booking form over the wedding poster art */}
      <section className="sbj-lpb" id="book">
        <Pic
          className="sbj-lpb__bg"
          src="/media/sbj/banner-wedding-hero.webp"
          alt="Gold temple necklace, jhumkas and bangles on maroon velvet from the Shree Banaras Jewels wedding collection"
          width="2100"
          height="1184"
        sizes="100vw" quality={65} priority />
        <div className="sbj-lpb__shade" />
        <div className="sbj-wrap sbj-lpb__grid">
          <div className="sbj-lpb__text">
            <p className="sbj-kicker sbj-kicker--light">Wedding season is here</p>
            <h1>
              Ready for your <em>Special Day?</em>
            </h1>
            <p className="sbj-lp__sub">
              Book a visit to our Sigra showroom and see bridal gold, kundan, polki and diamond sets with only{" "}
              <strong>5% making charges</strong>.
            </p>
            <p className="sbj-lp__where">
              📍 {SITE.address.line1}, Rathyatra–Sigra Road ·{" "}
              <a href={SITE.gmbUrl} target="_blank" rel="noopener">
                ★ {SITE.googleRating} on Google ({SITE.googleReviewCount}+ reviews)
              </a>
            </p>
          </div>
          <div className="sbj-lpb__form">
            <VisitForm banner />
          </div>
        </div>
      </section>

      {/* Promise strip from the poster */}
      <section className="sbj-lpstrip" aria-label="Our promises">
        <ul className="sbj-wrap sbj-badges sbj-badges--strip">
          {BADGES.map((b) => (
            <li key={b.small}>
              <strong>{b.big}</strong>
              <span>{b.small}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Offer */}
      <section className="sbj-section sbj-lp__offer">
        <div className="sbj-wrap sbj-two sbj-two--center">
          <div>
            <Pic
              className="sbj-rounded"
              src="/media/sbj/banner-aap-humare-khaas-hai.webp"
              alt="Bride in a kundan necklace and bangles: Aap Humare Khaas Hai, exclusive 5% making charges"
              loading="lazy"
              width="1536"
              height="1024"
            sizes="(max-width: 900px) 100vw, 600px" />
          </div>
          <div className="sbj-prose">
            <p className="sbj-kicker">Aap humare khaas hai</p>
            <h2>Only 5% making charges on your wedding jewellery</h2>
            <p>
              Making charges are the labour cost added on top of the gold value, and on wedding jewellery they add up
              quickly. At Shree Banaras Jewels you pay only <strong>5% making</strong> on all 22K and 18K gold and
              diamond jewellery, so more of your budget goes into the jewellery itself.
            </p>
            <div className="sbj-example">
              <p>
                <strong>Example:</strong> on jewellery with ₹5,00,000 of gold value, a 5% making charge comes to
                ₹25,000 (GST extra). Every 1% of making charge on that necklace is ₹5,000, so always compare the
                making charge as a percentage when you shop.
              </p>
            </div>
            <div className="sbj-ctas">
              <a className="sbj-btn sbj-btn--gold" href="#book">
                Book your visit
              </a>
              <a
                className="sbj-btn sbj-btn--outline"
                href={whatsappLink("Hello, I would like to know more about the 5% making charge on wedding jewellery.")}
                target="_blank"
                rel="noopener"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why visit */}
      <section className="sbj-section sbj-section--tint">
        <div className="sbj-wrap">
          <div className="sbj-head">
            <p className="sbj-kicker">Why shop in person</p>
            <h2>Bridal shopping is better in the showroom</h2>
          </div>
          <div className="sbj-reasons">
            {REASONS.map((r, i) => (
              <div className="sbj-reason" key={r.h}>
                <span className="sbj-reason__n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{r.h}</h3>
                <p>{r.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="sbj-section">
        <div className="sbj-wrap">
          <div className="sbj-head">
            <p className="sbj-kicker">Bridal looks</p>
            <h2>Gold, kundan and polki for every ceremony</h2>
            <p>See these and many more designs on our showroom walls.</p>
          </div>
          <div className="sbj-gallery sbj-gallery--4">
            {GALLERY.map((g) => (
              <Pic key={g.src} src={g.src} alt={g.alt} loading="lazy" width="540" height="675" sizes="(max-width: 900px) 50vw, 300px" />
            ))}
          </div>
          <div className="sbj-store-strip">
            <Pic src="/media/sbj/showroom-interior-wide.webp" alt="Inside the Shree Banaras Jewels showroom with display counters and seating" loading="lazy" width="1920" height="1280" sizes="(max-width: 1240px) 100vw, 1200px" />
          </div>
        </div>
      </section>

      {/* Checklist */}
      <section className="sbj-section sbj-section--tint">
        <div className="sbj-wrap sbj-narrow sbj-center">
          <p className="sbj-kicker">Bridal checklist</p>
          <h2>Everything for the wedding, under one roof</h2>
          <p>Tap any item to read more, then see it all together in the showroom.</p>
          <ul className="sbj-chips sbj-chips--center">
            {CHECKLIST.map((c) => (
              <li key={c.href}>
                <a href={c.href}>{c.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How the visit works */}
      <section className="sbj-section sbj-lp__steps">
        <div className="sbj-wrap">
          <div className="sbj-head">
            <p className="sbj-kicker">Plan your visit</p>
            <h2>Three steps to your wedding jewellery</h2>
          </div>
          <ol className="sbj-stepcards">
            <li>
              <span>1</span>
              <h3>Book a time</h3>
              <p>Use the form at the top of this page, or simply walk in any day between 11 AM and 8 PM.</p>
            </li>
            <li>
              <span>2</span>
              <h3>Bring your outfit photo and old gold</h3>
              <p>We match designs to your lehenga or saree and test your old gold for exchange in front of you.</p>
            </li>
            <li>
              <span>3</span>
              <h3>Try, compare and decide</h3>
              <p>Take your time. Ask for an itemised quote to take home if you want to think it over.</p>
            </li>
          </ol>
          <p className="sbj-center">
            <a className="sbj-btn sbj-btn--gold" href="#book">
              Book your visit
            </a>
          </p>
        </div>
      </section>

      <Reviews items={reviewsFor(["wedding", "making", "gold"], 6)} title="Brides and families on Shree Banaras Jewels" />
      <VisitStore form={false} title="Find us at Swastik City Centre, Sigra" message="Hello, I would like to visit for wedding jewellery." />
      <Faq items={FAQS} title="Wedding shopping questions" />

      <footer className="sbj-lpfoot">
        <div className="sbj-wrap sbj-lpfoot__inner">
          <a href="/" aria-label="Shree Banaras Jewels main website">
            <img src="/media/sbj/logo.webp" alt="Shree Banaras Jewels" width="360" height="73" />
          </a>
          <p>
            {SITE.legalName} · {SITE.address.full} · {SITE.hours}
          </p>
          <p className="sbj-lpfoot__links">
            <a href="/">Main website</a>
            <a href="/category/jewellery">All collections</a>
            <a href="/category/gold">Gold</a>
            <a href="/category/diamond">Diamond</a>
            <a href={SITE.gmbUrl} target="_blank" rel="noopener">
              Google reviews
            </a>
          </p>
          <p className="sbj-small">© {new Date().getFullYear()} {SITE.legalName}</p>
        </div>
      </footer>

      <nav className="sbj-sticky" aria-label="Quick contact">
        <a href={SITE.telLink}>📞 Call</a>
        <a href={whatsappLink("Hello, I would like to visit for wedding jewellery.")} target="_blank" rel="noopener">
          💬 WhatsApp
        </a>
        <a href="#book">📅 Book visit</a>
      </nav>
      <PageSchema path={PATH} crumbs={false} name={TITLE} description={DESCRIPTION} image="/media/sbj/banner-wedding-hero.webp" />
    </div>
  );
}
