import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const integralCF = localFont({
  src: [
    {
      path: "./fonts/Fontspring-DEMO-integralcf-regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/integral-cf-extra-bold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "./fonts/Fontspring-DEMO-integralcf-bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-integral",
});

export const metadata: Metadata = {
  icons: {
    icon: "/Logo.png",
  },
  title: "Alif Rizm — Web3 Front End Developer",
  description:
    "Portfolio of Alif Rizm, a Web3 Front End Developer specializing in bold interfaces and decentralized user experiences.",
  openGraph: {
    title: "Alif Rizm — Web3 Front End Developer",
    description:
      "Building bold, memorable, and decentralized projects. View my work in Web3, UI/UX, and Smart Contract integration.",
    type: "website",
    images: [{ url: "/PorofolioALIF.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alif Rizm — Web3 Front End Developer",
    description: "Building bold, memorable, and decentralized projects.",
    images: ["/PorofolioALIF.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          type="text/css"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>
      <body
        className={`${montserrat.variable} ${integralCF.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
