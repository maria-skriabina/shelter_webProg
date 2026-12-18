import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Лапки! — найди своего питомца",
  description: "Сайт для поиска животных из приютов.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="ru">
      <body>
        <Header />

        <div className="site-content">
          {children}
        </div>

        <Footer />
      </body>
    </html>
  );
}