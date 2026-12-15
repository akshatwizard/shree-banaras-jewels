import Script from "next/script";
import "./globals.css";
import { serif, sans } from "./fonts";
import { JsonLd, siteGraph } from "@/components/sbj/parts";
import { SITE } from "@/data/site";

const GTM_ID = "GTM-MXH9MJVS";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Shree Banaras Jewels, Sigra, Varanasi | Gold & Diamond Jewellery",
    template: "%s",
  },
  description:
    "Trusted Banaras jeweller since 1965. Only 5% making charges on 22K & 18K gold and diamond jewellery at Swastik City Centre, Sigra, Varanasi.",
  applicationName: SITE.name,
  authors: [{ name: SITE.legalName }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  formatDetection: { telephone: true, address: true, email: true },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_IN",
    images: [{ url: "/media/sbj/og-shree-banaras-jewels.jpg", width: 1200, height: 630, alt: "Shree Banaras Jewels showroom, Sigra, Varanasi" }],
  },
  twitter: { card: "summary_large_image" },
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Varanasi",
    "geo.position": `${SITE.geo.lat};${SITE.geo.lng}`,
    ICBM: `${SITE.geo.lat}, ${SITE.geo.lng}`,
  },
};

export const viewport = {
  themeColor: "#3d0b0f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
        <JsonLd data={siteGraph()} />
        {/* Google Tag Manager: loads after the page is interactive so it never delays rendering */}
        <Script id="gtm" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      </body>
    </html>
  );
}
