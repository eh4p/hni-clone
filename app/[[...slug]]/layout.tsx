import Link from "next/link";
import { Header, MobileMenu } from "@/app/components/Header";
import { Footer } from "@/app/components/Footer";
import { Playfair_Display, Poppins, Roboto } from "next/font/google";
import { getRoute, routes } from "@/app/content/routes";
import Interactions from "@/app/components/Interactions";
import "./site.css";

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
  const { styles, className } = getRoute(slug);

  return (
    <html lang="en-US" className={`${poppins.variable} ${playfair.variable} ${roboto.variable}`}>
      <head>
        <link rel="stylesheet" href="/styles/base.css" />
        <link rel="stylesheet" href="/styles/site.css" />
        <link rel="stylesheet" href="/styles/pages.css" />
        <link rel="stylesheet" href="/styles/sections.css" />
      </head>
      <body data-style={styles} className={className}>
        <div className="page-wrapper">
          <Header />
          {children}
          <Footer />
        </div>
        <MobileMenu />
        <Interactions />
        <Link
          className="tw:fixed! tw:bottom-[5%] tw:left-[2%] tw:z-[9999] tw:grid! tw:place-items-center tw:size-[56px] tw:rounded-[100px_100px_0]! tw:bg-[#25d366]! tw:text-white! tw:text-[20px]! tw:shadow-[0_2px_6px_1px_rgb(0_0_0_/_20%)] tw:transition-transform! tw:duration-200! tw:hover:no-underline! tw:hover:scale-105"
          href="https://wa.me/971504472373"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact HNI on WhatsApp"
        >
          <i className="fab fa-whatsapp" aria-hidden="true" />
        </Link>
      </body>
    </html>
  );
}
