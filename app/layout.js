import { GoogleTagManager } from "@next/third-parties/google";
import { Inter } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import ScrollToTop from "./components/helper/scroll-to-top";
import Navbar from "./components/navbar";
import Motion from "./components/helper/motion";
import "./css/globals.scss";
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  metadataBase: new URL("https://meremlab.dev"),
  title: "MeremLab | Photography, Web & Cloud Studio",
  description:
    "MeremLab is a Canadian one-person studio by Ugo Franklin: wedding, event and brand photography delivered on custom websites, with AWS hosting and care plans.",
  keywords: ["Wedding photography", "Event photography", "Web design", "Cloud Engineer", "AWS", "Serverless", "DevOps", "Infrastructure", "AI", "MeremLab"],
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
