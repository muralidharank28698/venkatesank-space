import type { Metadata } from "next";
import { Inter, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/context/ThemeContext";
import NavBar from "@/components/organisms/NavBar";
import Footer from "@/components/organisms/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Venkatesan Kesavan | PhD Biomedical Engineering & Medical Implants and Additive Manufacturing",
    template: "%s | Venkatesan Kesavan",
  },
  description:
    "Portfolio of Dr. Venkatesan Kesavan — PhD Biomedical Materials Engineer specializing in additive manufacturing, titanium implants, and 3D printed scaffolds. 14+ publications, h-index 9+, 210+ citations.",
  keywords: [
    "Venkatesan Kesavan",
    "Biomedical Engineering",
    "Additive Manufacturing",
    "Titanium Implants",
    "3D Printing",
    "PhD",
    "Deakin University",
    "CSIR",
  ],
  authors: [{ name: "Venkatesan Kesavan" }],
  openGraph: {
    title: "Venkatesan Kesavan | PhD Biomedical Engineer",
    description:
      "PhD-qualified Biomedical Materials Engineer with 4+ years R&D experience in titanium implants and additive manufacturing.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${dmSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* JSON-LD Person Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Venkatesan Kesavan",
              jobTitle: "PhD Biomedical Engineering & Medical Implants and Additive Manufacturing",
              affiliation: {
                "@type": "Organization",
                name: "Deakin University",
              },
              url: "https://venkatesankesavan.com",
              email: "venkat301195@gmail.com",
              sameAs: [
                "https://www.linkedin.com/in/venkatesan-kesavan-3b0228106",
                "https://scholar.google.com/citations?user=H1GZ5LoAAAAJ&hl=en",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg-light dark:bg-black text-dark-text dark:text-slate-200 transition-colors duration-300">
        <ThemeProvider>
          <NavBar />
          <main className="flex-1 pt-16">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
