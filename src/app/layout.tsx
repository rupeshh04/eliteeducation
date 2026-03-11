import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "ELITE Education – Your Gateway to Global Education",
  description:
    "ELITE Education is a premier study abroad consultancy helping students achieve their dreams of studying in Canada, Australia, UK, USA, and Germany. Get expert visa, admission, and IELTS coaching support.",
  keywords:
    "study abroad, education consultancy, visa assistance, university admission, IELTS coaching, Canada, Australia, UK, USA, Germany",
  openGraph: {
    title: "ELITE Education – Your Gateway to Global Education",
    description:
      "Premier study abroad consultancy for students seeking international education opportunities.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
