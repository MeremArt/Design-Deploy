import { GoogleTagManager } from "@next/third-parties/google";
import { Inter } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import ScrollToTop from "./components/helper/scroll-to-top";
import Navbar from "./components/navbar";
import Motion from "./components/helper/motion";
import StructuredData from "./components/helper/structured-data";
import "./css/globals.scss";
const inter = Inter({ subsets: ["latin"] });

const description =
  "MeremLab is a photography, web and cloud studio. We shoot weddings, events and brands, build the website it lives on, and host it on AWS. Book a free call.";

export const metadata = {
  metadataBase: new URL("https://meremlab.dev"),
  title: { default: "MeremLab | Photography, Web Design & Cloud Hosting Studio", template: "%s | MeremLab" },
  description,
  applicationName: "MeremLab",
  authors: [{ name: "Ugo Franklin", url: "https://meremlab.dev" }],
  creator: "MeremLab",
  keywords: [
    "MeremLab", "wedding photographer", "wedding website", "event photography", "brand photography",
    "web design studio", "web development", "startup MVP development", "AWS hosting", "cloud infrastructure",
    "website care plan", "photography and web design",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", url: "/", siteName: "MeremLab", locale: "en_CA",
    title: "MeremLab | Make your brand impossible to scroll past", description,
  },
  twitter: { card: "summary_large_image", title: "MeremLab | Make your brand impossible to scroll past", description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => { try { const saved = localStorage.getItem('portfolio-theme'); const theme = saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); document.documentElement.dataset.theme = theme; } catch { document.documentElement.dataset.theme = 'dark'; } })();`,
          }}
        />
      </head>
      <body className={inter.className}>
        <StructuredData />
        <ToastContainer />
        <main className="site-main">
          <Navbar />
          {children}
          <ScrollToTop />
          <Motion />
        </main>
        <Footer />
      </body>
      <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM} />
    </html>
  );
}
