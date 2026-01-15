import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Inter, Outfit } from "next/font/google"; // Import standard fonts
import Head from "next/head";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${inter.variable} ${outfit.variable} font-sans min-h-screen bg-dark`}>
      <Head>
        <title>Kargav Innovations | Build Smart. Build Fast.</title>
        <meta name="description" content="Premium Web, Mobile, and AI Development Services. We build modern, high-performance web and mobile applications." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/logo-ki.png" />
      </Head>
      <Component {...pageProps} />
    </div>
  );
}
