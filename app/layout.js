import { Manrope, Cormorant_Garamond } from "next/font/google";
import Layout from "./components/Layout";
import "./globals.css";

const inter = Manrope({ subsets: ["latin", "latin-ext"], weight: ["300", "400", "500", "600"] });
const display = Cormorant_Garamond({ subsets: ["latin", "latin-ext"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-serif" });

export const metadata = {
  title: "TechHub — Texnologiya mağazası",
  description: "Telefon, noutbuk, qulaqlıq və daha çox — sərfəli qiymətlərlə.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="az">
      <body className={`${inter.className} ${display.variable}`}>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
