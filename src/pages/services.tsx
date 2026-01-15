import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Services from "@/components/Services";

export default function ServicesPage() {
    return (
        <main className="bg-dark text-white selection:bg-primary selection:text-black">
            <Head>
                <title>Services | Kargav Innovations</title>
                <meta name="description" content="Explore our premium web, mobile, and AI development services." />
            </Head>
            <Navbar />
            <div className="pt-20">
                <Services />
            </div>
            <Footer />
        </main>
    );
}
