import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Projects from "@/components/Projects";

export default function ProjectsPage() {
    return (
        <main className="bg-dark text-white selection:bg-primary selection:text-black">
            <Head>
                <title>Projects | Kargav Innovations</title>
                <meta name="description" content="A showcase of our latest digital products, web apps, and mobile experiences." />
            </Head>
            <Navbar />
            <div className="pt-20">
                <Projects />
            </div>
            <Footer />
        </main>
    );
}
