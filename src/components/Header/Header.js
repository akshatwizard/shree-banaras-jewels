import React from "react";
import { CATEGORIES, categoryHref, subHref } from "@/data/catalog";
import { SITE, whatsappLink } from "@/data/site";

export default function Header() {
  return (
    <header id="site-header" className="site-header header-v3 small-padding">
      <div className="sbj-topbar">
        <div className="sbj-wrap sbj-topbar__inner">
          <span>
            Only <strong>5% making</strong> on 22K &amp; 18K gold &amp; diamond jewellery
          </span>
          <span className="sbj-topbar__links">
            <a href={SITE.telLink}>📞 {SITE.phoneDisplay}</a>
            <a href={SITE.directionsUrl} target="_blank" rel="noopener">
              📍 Sigra, Varanasi
            </a>
          </span>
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
        <div className="header-top">
          <div className="section-padding">
            <div className="section-container large p-l-r">
              <div className="row">
                <div className="col-xl-9 col-lg-4 col-md-12 col-sm-12 col-12 header-center">
                  <div className="site-logo">
                    <a href="/">
                      <img width="400" height="140" src="/media/logo.png" alt="Shree Banaras Jewels" />
                    </a>
                  </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-12 col-sm-12 col-12 header-right">
                  <ul className="h-social">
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
            </div>
          </div>
        </div>

        <div className="header-middle text-center no-padding">
          <div className="site-navigation">
            <nav id="main-navigation">
              <ul id="menu-main-menu" className="menu">
                {CATEGORIES.map((cat) => (
                  <li className="level-0 menu-item menu-item-has-children" key={cat.slug}>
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
                  </li>
                ))}
                <li className="level-0 menu-item">
                  <a href="/wedding-jewellery-varanasi">
                    <span className="menu-item-text">Wedding Offer</span>
                  </a>
                </li>
                <li className="level-0 menu-item">
                  <a href={whatsappLink("Hello, please share today's gold and silver rates.")} target="_blank" rel="noopener">
                    <span className="menu-item-text">Gold Rate</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
