import dynamic from "next/dynamic";
import Loader from "@/components/Loader/Loader";
import Providers from "@/components/Nprogress";

const Header = dynamic(() => import("@/components/Header/Header"), { loading: () => <Loader /> });
const Footer = dynamic(() => import("@/components/Footer/Footer"), { loading: () => <Loader /> });

// Main website: menu, footer and the theme's page wrappers.
export default function SiteLayout({ children }) {
  return (
    <>
      <Header />
      <div id="site-main" className="site-main">
        <div id="main-content" className="main-content">
          <div id="primary" className="content-area">
            <div id="content" className="site-content" role="main">
              <Providers>{children}</Providers>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <div className="back-top button-show">
        <i className="arrow_carrot-up"></i>
      </div>
      <div className="page-preloader">
        <div className="loader">
          <div></div>
          <div></div>
        </div>
      </div>
    </>
  );
}
