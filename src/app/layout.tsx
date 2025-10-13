import { Roboto, Work_Sans } from "next/font/google";
import "./globals.css";
import { Metadata } from "next";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";

const robotoFont = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
});

const workSansFont = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
});

export const metadata: Metadata = {
  title: "Explore Vibe Tours & Transfers Sri Lanka",
  description: "Book taxis and tour packages easily in Sri Lanka with Explore Vibe Tours & Transfers. Fast, reliable, and hassle-free transport for tourists.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${robotoFont.variable} ${workSansFont.variable} antialiased`}>
        <Navbar />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
