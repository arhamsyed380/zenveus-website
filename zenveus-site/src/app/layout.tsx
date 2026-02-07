import type { Metadata } from "next";
import Layout from "@/components/Layout";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./globals.scss";
import { urbanist } from "./fonts";

export const metadata: Metadata = {
  title: "Product Development Agency | Zenveus",
  description:
    "Zenveus bring your ideas through our process to develop clean, future-proof web products to take your business to the next level",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${urbanist.className} antialiased bg-background`}>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
