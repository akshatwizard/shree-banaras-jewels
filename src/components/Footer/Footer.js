import { CATEGORIES, categoryHref } from "@/data/catalog";
import { SITE, whatsappLink } from "@/data/site";
import Icon from "@/components/sbj/Icon";

export default function Footer() {
  return (
    <footer className="sbj-footer">
      <div className="sbj-wrap sbj-footer__grid">
        <div>
          <a href="/" aria-label="Shree Banaras Jewels home">
            <img className="sbj-footer__logo" src="/media/sbj/logo.webp" alt="Shree Banaras Jewels" width="220" height="44" loading="lazy" />
          </a>
          <p className="sbj-footer__title">Visit our showroom</p>
          <address>
            {SITE.legalName}
            <br />
            {SITE.address.full}
          </address>
          <p>{SITE.hours}</p>
          <p>
            Phone &amp; WhatsApp: <a href={SITE.telLink}>{SITE.phoneDisplay}</a>
            <br />
            Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
          <p>
            <a href={SITE.directionsUrl} target="_blank" rel="noopener">
              Get directions
            </a>{" "}
            ·{" "}
            <a href={SITE.gmbUrl} target="_blank" rel="noopener">
              Google reviews ({SITE.googleRating}★)
            </a>
          </p>
          <ul className="sbj-social">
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
        </div>
        <div>
          <p className="sbj-footer__title">Collections</p>
          <ul>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <a href={categoryHref(c)}>{c.name === "Jewellery" ? "All Jewellery" : `${c.name} Jewellery`}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="sbj-footer__title">Shree Banaras</p>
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
        <div>
          <p className="sbj-footer__title">Popular</p>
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
      <div className="sbj-footer__bottom">
        <div className="sbj-wrap">
          Copyright © {new Date().getFullYear()} {SITE.legalName}. | Developed by <a href="https://wizards.co.in/">WIZARDS</a>
        </div>
      </div>
    </footer>
  );
}
