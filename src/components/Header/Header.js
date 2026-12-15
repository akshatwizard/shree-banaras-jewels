import { CATEGORIES, categoryHref, subHref } from "@/data/catalog";
import { SITE, whatsappLink } from "@/data/site";
import Icon from "@/components/sbj/Icon";
import MobileMenu from "./MobileMenu";

const RATE_MSG = "Hello, please share today's gold and silver rates.";

// Second picture card in each dropdown (the first is the category itself).
const FEATURE = {
  jewellery: { sub: "necklace-set", label: "Bridal necklace sets" },
  diamond: { sub: "necklaces", label: "Diamond necklaces", img: "/media/sbj/showroom-bridal-wall.webp" },
  gold: { sub: "earrings", label: "Gold jhumkas & earrings" },
  gemstone: { sub: "pendants", label: "Polki & pearl pendants" },
  platinum: { sub: "chains", label: "Platinum chains" },
  silver: {
    sub: "coins-bars",
    label: "Silver coins & bars",
    img: "/media/sbj/showroom-cabinet-mixed.webp",
    // Silver has one page of its own; point to the silver pieces on other pages too.
    extra: [
      { label: "Silver jewellery & utensils", href: "/category/silver", img: "/media/sbj/showroom-silver-cabinet.webp" },
      { label: "Silver bangles & kadas", href: "/category/jewellery/bangles", img: "/media/sbj/showroom-silver-cabinet.webp" },
      { label: "Payal (anklets)", href: "/category/gemstone/anklet", img: "/media/sbj/showroom-silver-cabinet.webp" },
      { label: "Silver bracelets", href: "/category/jewellery/bracelets", img: "/media/sbj/showroom-silver-cabinet.webp" },
    ],
  },
};

// Small thumbnails for the dropdowns come from Next's image optimiser.
const thumb = (src, w) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=70`;

function MegaPanel({ cat }) {
  const f = FEATURE[cat.slug];
  const fsub = cat.subs.find((s) => s.slug === f.sub);
  const links = [
    ...cat.subs.map((s) => ({ href: subHref(cat, s), label: s.h1, img: s.image })),
    ...(f.extra || []).map((x) => ({ href: x.href, label: x.label, img: x.img })),
  ];
  return (
    <div className="sbj-mega">
      <div className="sbj-mega__inner">
        <div className="sbj-mega__intro">
          <p className="sbj-mega__kicker">{cat.kicker}</p>
          <p className="sbj-mega__title">{cat.h1}</p>
          <a className="sbj-mega__all" href={categoryHref(cat)}>
            View all {cat.name.toLowerCase()} →
          </a>
          <a className="sbj-mega__rate" href={whatsappLink(RATE_MSG)} target="_blank" rel="noopener">
            Today&apos;s gold &amp; silver rate
          </a>
        </div>
        <ul className={`sbj-mega__links${links.length > 5 ? " sbj-mega__links--2" : ""}`}>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>
                <img src={thumb(l.img, 96)} alt="" loading="lazy" decoding="async" width="40" height="40" />
                <span>{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <a className="sbj-mega__card" href={categoryHref(cat)}>
          <img src={thumb(cat.image, 384)} alt="" loading="lazy" decoding="async" width="180" height="225" />
          <span>Explore {cat.name.toLowerCase()}</span>
        </a>
        <a className="sbj-mega__card" href={subHref(cat, fsub)}>
          <img src={thumb(f.img || fsub.image, 384)} alt="" loading="lazy" decoding="async" width="180" height="225" />
          <span>{f.label}</span>
        </a>
      </div>
    </div>
  );
}

export default function Header() {
  const rateHref = whatsappLink(RATE_MSG);
  const mobileMenu = CATEGORIES.map((c) => ({
    name: c.name,
    href: categoryHref(c),
    subs: [{ name: `All ${c.name}`, href: categoryHref(c) }, ...c.subs.map((s) => ({ name: s.name, href: subHref(c, s) }))],
  }));

  return (
    <header className="sbj-header">
      <div className="sbj-topbar">
        <div className="sbj-wrap sbj-topbar__inner">
          <span className="sbj-topbar__hours">Open every day · 11 AM – 8 PM</span>
          <span className="sbj-topbar__promo">
            Only <strong>5% making</strong> on 22K &amp; 18K gold &amp; diamond jewellery
          </span>
          <a className="sbj-topbar__rate" href={rateHref} target="_blank" rel="noopener">
            ✦ Today&apos;s Gold Rate
          </a>
        </div>
      </div>

      <div className="sbj-hdr">
        <div className="sbj-wrap sbj-hdr__grid">
          <div className="sbj-hdr__left">
            <MobileMenu menu={mobileMenu} rateHref={rateHref} />
            <a className="sbj-hdr__contact" href={SITE.directionsUrl} target="_blank" rel="noopener">
              <Icon name="pin" size={15} /> Swastik City Centre, Sigra
            </a>
            <a className="sbj-hdr__contact" href={SITE.telLink}>
              <Icon name="phone" size={15} /> {SITE.phoneDisplay}
            </a>
          </div>
          <a className="sbj-hdr__logo" href="/" aria-label="Shree Banaras Jewels home">
            <img src="/media/sbj/logo.webp" alt="Shree Banaras Jewels" width="360" height="73" fetchPriority="high" />
          </a>
          <ul className="sbj-social sbj-hdr__right">
            <li>
              <a href={SITE.social.facebook} aria-label="Facebook" rel="noopener" target="_blank">
                <Icon name="facebook" />
              </a>
            </li>
            <li>
              <a href={SITE.social.instagram} aria-label="Instagram" rel="noopener" target="_blank">
                <Icon name="instagram" />
              </a>
            </li>
            <li>
              <a href={SITE.social.pinterest} aria-label="Pinterest" rel="noopener" target="_blank">
                <Icon name="pinterest" />
              </a>
            </li>
            <li>
              <a href={SITE.social.youtube} aria-label="YouTube" rel="noopener" target="_blank">
                <Icon name="youtube" />
              </a>
            </li>
          </ul>
          <a className="sbj-hdr__call" href={SITE.telLink} aria-label={`Call ${SITE.phoneDisplay}`}>
            <Icon name="phone" size={22} />
          </a>
        </div>
      </div>

      <nav className="sbj-nav" aria-label="Main menu">
        <ul className="sbj-nav__list">
          {CATEGORIES.map((cat) => (
            <li className="sbj-nav__item" key={cat.slug}>
              <a className="sbj-nav__link" href={categoryHref(cat)}>
                {cat.name}
              </a>
              <MegaPanel cat={cat} />
            </li>
          ))}
        </ul>
      </nav>

      {/* Fixed bottom bar on phones */}
      <nav className="sbj-mobilebar" aria-label="Quick contact">
        <a href="/">
          <Icon name="home" size={20} />
          <span>Home</span>
        </a>
        <a href={SITE.telLink}>
          <Icon name="phone" size={20} />
          <span>Call</span>
        </a>
        <a href={whatsappLink()} target="_blank" rel="noopener">
          <Icon name="whatsapp" size={20} />
          <span>WhatsApp</span>
        </a>
        <a href={SITE.directionsUrl} target="_blank" rel="noopener">
          <Icon name="pin" size={20} />
          <span>Directions</span>
        </a>
      </nav>
    </header>
  );
}
