import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { withBasePath } from "@/lib/basePath";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Youssef FATIMI | Cloud, DevOps & Software Engineering",
  description:
    "Portfolio of Youssef FATIMI — Final-year Data & Software Engineering student at INSEA Rabat, specializing in Cloud, DevOps, Linux Observability, and IaC.",
  icons: {
    icon: withBasePath("/icon.svg"),
    shortcut: withBasePath("/icon.svg"),
  },
};

const THEME_INIT_SCRIPT = `
(function(){
  try {
    var t = localStorage.getItem('portfolio-theme');
    if (t !== 'dark' && t !== 'light') {
      t = 'light';
    }
    document.documentElement.dataset.theme = t;
    var l = localStorage.getItem('portfolio-lang');
    if (l === 'fr' || l === 'en') {
      document.documentElement.lang = l;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" className={spaceGrotesk.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <div className="paper-grain-overlay" aria-hidden="true" />
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}
