import React from "react";
import { CATEGORIES, categoryHref } from "@/data/catalog";
import { SITE, whatsappLink } from "@/data/site";

export default function Footer() {
  return (
    <footer id="site-footer" className="site-footer background four-columns">
      <div className="footer">
        <div className="section-padding">
          <div className="section-container">
            <div className="block-widget-wrap">
              <div className="row">
                <div className="col-lg-4 col-md-6 column-1">
                  <div className="block block-menu m-b-20">
                    <h2 className="block-title">Visit Our Showroom</h2>
                    <div className="block-content">
                      <ul>
                        <li>{SITE.legalName}</li>
                        <li>{SITE.address.full}</li>
                        <li>
                          <span>Hours:</span> {SITE.hours}
                        </li>
                        <li>
                          <span>Phone &amp; WhatsApp:</span> <a href={SITE.telLink}>{SITE.phoneDisplay}</a>
                        </li>
                        <li>
                          <span>Email:</span> <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                        </li>
                        <li>
                          <a href={SITE.directionsUrl} target="_blank" rel="noopener">
                            Get directions
                          </a>{" "}
                          ·{" "}
                          <a href={SITE.gmbUrl} target="_blank" rel="noopener">
                            Google reviews ({SITE.googleRating}★)
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="block block-social">
                    <ul className="social-link">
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
                <div className="col-lg-3 col-md-6 col-6">
                  <div className="block block-menu">
                    <h2 className="block-title">Collections</h2>
                    <div className="block-content">
                      <ul>
                        {CATEGORIES.map((c) => (
                          <li key={c.slug}>
                            <a href={categoryHref(c)}>{c.name === "Jewellery" ? "All Jewellery" : `${c.name} Jewellery`}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="col-lg-2 col-md-6 col-6">
                  <div className="block block-menu">
                    <h2 className="block-title">Shree Banaras</h2>
                    <div className="block-content">
                      <ul>
                        <li>
                          <a href="/">Home</a>
                        </li>
                        <li>
                          <a href="/about-us">About Us</a>
                        </li>
                        <li>
                          <a href="/wedding-jewellery-varanasi">Wedding Offer</a>
                        </li>
                        <li>
                          <a href="/#enquiry">Send an Enquiry</a>
                        </li>
                        <li>
                          <a href="/sitemap.xml">Sitemap</a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 col-12">
                  <div className="block block-menu">
                    <h2 className="block-title">Popular</h2>
                    <div className="block-content">
                      <ul>
                        <li>
                          <a href="/category/gold/necklaces">Gold Necklaces</a>
                        </li>
                        <li>
                          <a href="/category/jewellery/necklace-set">Bridal Necklace Sets</a>
                        </li>
                        <li>
                          <a href="/category/diamond/rings">Diamond Rings</a>
                        </li>
                        <li>
                          <a href="/category/gold/bangles">Gold Bangles</a>
                        </li>
                        <li>
                          <a href="/category/silver/coins-bars">Silver Coins &amp; Bars</a>
                        </li>
                        <li>
                          <a href={whatsappLink("Hello, please share today's gold and silver rates.")} target="_blank" rel="noopener">
                            Today&apos;s Gold Rate
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="section-padding">
          <div className="section-container">
            <div className="block-widget-wrap">
              <div className="row">
                <div className="col-md-12">
                  <div className="footer-left">
                    <p className="copyright">
                      Copyright © {new Date().getFullYear()} {SITE.legalName}. | Developed by{" "}
                      <a href="https://wizards.co.in/">WIZARDS</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
