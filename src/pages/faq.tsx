import Head from "next/head";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/utils/animations";

export default function FAQPage() {
    return (
        <main className="bg-dark text-white selection:bg-primary selection:text-black min-h-screen">
            <Head>
                <title>FAQ | Kargav Innovations</title>
                <meta name="description" content="Frequently asked questions about our services and process." />
            </Head>
            <Navbar />

            <div className="pt-32 pb-20">
                <FAQ />

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="container mx-auto px-4 md:px-24"
                >
                    <motion.div variants={fadeInUp} className="text-center">
                        <p className="text-gray-400 mb-6">Still have questions?</p>
                        <Link href="/contact" className="px-8 py-4 bg-primary text-black font-bold rounded-full hover:bg-white transition-colors">
                            Contact Support
                        </Link>
                    </motion.div>
                </motion.div>
            </div>

            <Footer />
        </main>
    );
}

