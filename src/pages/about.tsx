import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import About from "@/components/About";

export default function AboutPage() {
    return (
        <main className="bg-dark text-white selection:bg-primary selection:text-black">
            <Head>
                <title>About Us | Kargav Innovations</title>
                <meta name="description" content="Learn about Kargav Innovations, our mission, vision, and the team driving our success." />
            </Head>
            <Navbar />
            <div className="pt-20"> {/* Add padding for fixed navbar */}
                <About />
            </div>
            <Footer />
        </main>
    );
}
