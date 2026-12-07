import localFont from "next/font/local";
import "./globals.css";

const poppins = localFont({
  src: [
    { path: "../assets/fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "../assets/fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "../assets/fonts/poppins-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: "Karim Ezz — Graphic Designer & Art Director",
  description:
    "Preview build: identity systems, packaging, social design and print for brands in Egypt and the Gulf. Placeholder content for review.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
