import React from "react";
import { CATEGORIES, categoryHref, subHref } from "@/data/catalog";
import { SITE, whatsappLink } from "@/data/site";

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

function MegaPanel({ cat }) {
  const f = FEATURE[cat.slug];
  const fsub = cat.subs.find((s) => s.slug === f.sub);
  return (
    <div className="sbj-mega" aria-label={`${cat.name} menu`}>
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
        <ul className={`sbj-mega__links${cat.subs.length + (f.extra?.length || 0) > 5 ? " sbj-mega__links--2" : ""}`}>
          {cat.subs.map((s) => (
            <li key={s.slug}>
              <a href={subHref(cat, s)}>
                <img src={s.image} alt="" loading="lazy" width="48" height="48" />
                <span>{s.h1}</span>
              </a>
            </li>
          ))}
          {(f.extra || []).map((x) => (
            <li key={x.href}>
              <a href={x.href}>
                <img src={x.img} alt="" loading="lazy" width="48" height="48" />
                <span>{x.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <a className="sbj-mega__card" href={categoryHref(cat)}>
          <img src={cat.image} alt="" loading="lazy" width="320" height="400" />
          <span>Explore {cat.name.toLowerCase()}</span>
        </a>
        <a className="sbj-mega__card" href={subHref(cat, fsub)}>
          <img src={f.img || fsub.image} alt="" loading="lazy" width="320" height="400" />
          <span>{f.label}</span>
        </a>
      </div>
    </div>
  );
}

export default function Header() {
  return (
    <header id="site-header" className="site-header header-v3 small-padding">
      <div className="sbj-topbar">
        <div className="sbj-wrap sbj-topbar__inner">
          <span className="sbj-topbar__hours">Open every day · 11 AM – 8 PM</span>
          <span className="sbj-topbar__promo">
            Only <strong>5% making</strong> on 22K &amp; 18K gold &amp; diamond jewellery
          </span>
          <a className="sbj-topbar__rate" href={whatsappLink(RATE_MSG)} target="_blank" rel="noopener">
            ✦ Today&apos;s Gold Rate
          </a>
        </div>
      </div>

      <div className="header-mobile">
        <div className="section-padding">
          <div className="section-container">
            <div className="row">
              <div className="col-xl-4 col-lg-4 col-md-4 col-sm-3 col-3 header-left">
                <div className="navbar-header">
                  <button type="button" id="show-megamenu" className="navbar-toggle" aria-label="Open menu"></button>
                </div>
              </div>
              <div className="col-xl-4 col-lg-4 col-md-4 col-sm-6 col-6 header-center">
                <div className="site-logo">
                  <a href="/">
                    <img width="400" height="79" src="/media/logo.png" alt="Shree Banaras Jewels" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Fixed bottom bar on phones: the quickest ways to reach the store */}
        <div className="header-mobile-fixed sbj-mobilebar">
          <div className="shop-page">
            <a href="/" aria-label="Home">
              <i className="wpb-icon-shop"></i>
              <span>Home</span>
            </a>
          </div>
          <div className="my-account">
            <a href={SITE.telLink} aria-label="Call">
              <i className="fa fa-phone"></i>
              <span>Call</span>
            </a>
          </div>
          <div className="search-box">
            <a href={whatsappLink()} target="_blank" rel="noopener" aria-label="WhatsApp">
              <i className="fa fa-whatsapp"></i>
              <span>WhatsApp</span>
            </a>
          </div>
          <div className="wishlist-box">
            <a href={SITE.directionsUrl} target="_blank" rel="noopener" aria-label="Directions">
              <i className="fa fa-map-marker"></i>
              <span>Directions</span>
            </a>
          </div>
        </div>
      </div>

      <div className="header-desktop">
        <div className="header-top sbj-hdr">
          <div className="sbj-wrap sbj-hdr__grid">
            <div className="sbj-hdr__left">
              <a href={SITE.directionsUrl} target="_blank" rel="noopener">
                <i className="fa fa-map-marker"></i> Swastik City Centre, Sigra
              </a>
              <a href={SITE.telLink}>
                <i className="fa fa-phone"></i> {SITE.phoneDisplay}
              </a>
            </div>
            <div className="site-logo sbj-hdr__logo">
              <a href="/">
                <img width="400" height="140" src="/media/logo.png" alt="Shree Banaras Jewels" />
              </a>
            </div>
            <ul className="h-social sbj-hdr__right">
              <li>
                <a href={SITE.social.facebook} aria-label="Facebook">
                  <i className="fa fa-facebook"></i>
                </a>
              </li>
              <li>
                <a href={SITE.social.instagram} aria-label="Instagram">
                  <i className="fa fa-instagram"></i>
                </a>
              </li>
              <li>
                <a href={SITE.social.pinterest} aria-label="Pinterest">
                  <i className="fa fa-pinterest"></i>
                </a>
              </li>
              <li>
                <a href={SITE.social.youtube} aria-label="YouTube">
                  <i className="fa fa-youtube"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="header-middle text-center no-padding sbj-nav">
          <div className="site-navigation">
            <nav id="main-navigation">
              <ul id="menu-main-menu" className="menu">
                {CATEGORIES.map((cat) => (
                  <li className="level-0 menu-item menu-item-has-children sbj-has-mega" key={cat.slug}>
                    <a href={categoryHref(cat)}>
                      <span className="menu-item-text">{cat.name}</span>
                    </a>
                    <ul className="sub-menu">
                      <li>
                        <a href={categoryHref(cat)}>
                          <span className="menu-item-text">All {cat.name}</span>
                        </a>
                      </li>
                      {cat.subs.map((s) => (
                        <li key={s.slug}>
                          <a href={subHref(cat, s)}>
                            <span className="menu-item-text">{s.name}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                    <MegaPanel cat={cat} />
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
