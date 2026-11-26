import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ukekis.com"),
  title: {
    default: "Ukekis — Book local services and shop from local businesses",
    template: "%s · Ukekis",
  },
  description:
    "Find trusted local businesses, book services, buy products and track every order in one app. Payments are held safely until your order is delivered.",
  icons: { icon: "/ukeki_logo.svg", apple: "/apple-touch-icon.png" },
  openGraph: {
    title: "Ukekis — Book local services and shop from local businesses",
    description:
      "Book services, buy products and track every order in one app.",
    url: "https://www.ukekis.com",
    siteName: "Ukekis",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-sans">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
