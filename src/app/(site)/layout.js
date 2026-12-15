import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

// Main website: header with menu, page, footer.
export default function SiteLayout({ children }) {
  return (
    <>
      <a className="sbj-skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
