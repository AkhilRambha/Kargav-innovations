import Head from "next/head";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";

import Footer from "@/components/Footer";
import FeaturedWorkshop from "@/components/FeaturedWorkshop";
import Approach from "@/components/Approach";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <>
      <Head>
        <title>Kargav Innovations | Build Smart. Build Fast.</title>
        <meta name="description" content="Premium Web, Mobile, and AI Development Services by Kargav Innovations." />
      </Head>

      <main className="bg-dark text-white selection:bg-primary selection:text-black">
        <Navbar />
        <Hero />
        <Services />
        <Approach />
        <Projects />
        <WhyChooseUs />
        <FeaturedWorkshop />
        <FAQ />
        <Testimonials />
        <Footer />
      </main>
    </>
  );
}

