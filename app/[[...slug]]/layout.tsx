import { ArabicHeader, ArabicFooter, ArabicMenu } from "@/app/components/ArabicNavigation";
import Link from "next/link";
import { Header, MobileMenu } from "@/app/components/Header";
import { Footer } from "@/app/components/Footer";
import { Playfair_Display, Poppins, Roboto, Tajawal } from "next/font/google";
import { getRoute, routes } from "@/app/content/routes";
import Interactions from "@/app/components/Interactions";
import "./site.css";

const tajawal = Tajawal({ variable: "--font-tajawal", subsets: ["arabic"], weight: ["400", "500", "700"] });

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: "400",
});

export const instant = false;

export function generateStaticParams() {
  return Object.keys(routes).map((route) => ({
    slug: route ? route.split("/") : [],
  }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[[...slug]]">) {
  const { slug = [] } = await params;
  const { className } = getRoute(slug);

  const arabic = slug[0] === "ar" && slug.length > 1;
  const prefix = arabic ? "rtl-" : "";
  return (
    <html
      lang={arabic ? "ar" : "en-US"}
      dir={arabic ? "rtl" : undefined}
      className={`${poppins.variable} ${playfair.variable} ${roboto.variable} ${tajawal.variable}`}
    >
      <head>
        <link rel="stylesheet" href={`/styles/${prefix}base.css`} />
        <link rel="stylesheet" href={`/styles/${prefix}site.css`} />
        <link rel="stylesheet" href={`/styles/${prefix}pages.css`} />
        <link rel="stylesheet" href={`/styles/${prefix}sections.css`} />
      </head>
      <body className={className}>
        <div className="page-wrapper">
          {arabic ? <ArabicHeader /> : <Header />}
          {children}
          {arabic ? <ArabicFooter /> : <Footer />}
        </div>
        {arabic ? <ArabicMenu /> : <MobileMenu />}
        <Interactions />
        <div className="cfbxd-whatsapp-button cfbxd-free-version cfbxd-position-left">
          <Link
            className="cfbxd-wa-link"
            href="https://wa.me/+966551750906"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact HNI on WhatsApp"
          >
            <i className="fab fa-whatsapp" aria-hidden="true" />
          </Link>
        </div>
      </body>
    </html>
  );
}
