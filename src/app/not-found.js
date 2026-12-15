import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { CATEGORIES, categoryHref } from "@/data/catalog";
import { CtaButtons } from "@/components/sbj/parts";

export const metadata = { title: "Page not found | Shree Banaras Jewels", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="sbj">
        <section className="sbj-section">
          <div className="sbj-wrap sbj-narrow sbj-center">
            <p className="sbj-kicker">Error 404</p>
            <h1>This page has moved</h1>
            <p>Our website has been updated. Explore our collections below, or contact the showroom.</p>
            <ul className="sbj-chips sbj-chips--center">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <a href={categoryHref(c)}>{c.name}</a>
                </li>
              ))}
            </ul>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <CtaButtons />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
