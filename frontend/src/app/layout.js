import "./globals.css";
import NavGate from "../components/NavGate.js";
import PadGate from "../components/PadGate.js";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";

const ui = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-ui",
  display: "swap",
});

const heading = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Sistem Verifikasi Sertifikat",
  description: "Cek keaslian sertifikat dengan cepat dan mudah",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${ui.variable} ${heading.variable}`}>
      <body className="bg-gradient-to-b from-red-50 to-white dark:from-red-950 dark:to-gray-900 transition-colors duration-500">
        <NavGate />
        <PadGate>{children}</PadGate>
      </body>
    </html>
  );
}
