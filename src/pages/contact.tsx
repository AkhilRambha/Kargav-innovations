import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";

export default function ContactPage() {
    return (
        <main className="bg-dark text-white selection:bg-primary selection:text-black">
            <Head>
                <title>Contact Us | Kargav Innovations</title>
                <meta name="description" content="Get in touch with Kargav Innovations for your next project." />
            </Head>
            <Navbar />
            <div className="pt-20">
                <Contact />
            </div>
            <Footer />
        </main>
    );
}
