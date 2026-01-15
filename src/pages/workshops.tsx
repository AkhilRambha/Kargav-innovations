import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/utils/animations";
import { workshops } from "@/data/content";
import { FiCalendar } from "react-icons/fi";

export default function Workshops() {
    return (
        <>
            <Head>
                <title>Workshops | Kargav Innovations</title>
                <meta name="description" content="Join our expert-led technical workshops and master the latest technologies." />
            </Head>

            <main className="bg-dark text-white min-h-screen font-sans selection:bg-primary selection:text-black">
                <Navbar />

                {/* Header */}
                <section className="pt-32 pb-20 relative overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />

                    <div className="container mx-auto px-4 text-center relative z-10">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
                            className="text-5xl md:text-7xl font-display font-bold mb-6"
                        >
                            Skill Up <span className="text-gradient">Series</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                            className="text-xl text-gray-400 max-w-2xl mx-auto"
                        >
                            Live, interactive workshops designed to take your development skills to the absolute expert level.
                        </motion.p>
                    </div>
                </section>

                {/* Listing */}
                <section className="py-20 bg-dark-lighter min-h-[50vh]">
                    <div className="container mx-auto px-4">
                        <motion.div
                            variants={staggerContainer} initial="hidden" animate="visible"
                            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                        >
                            {workshops.map((workshop, idx) => (
                                <motion.div
                                    key={idx} variants={fadeInUp}
                                    className="group bg-dark border border-white/10 rounded-3xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:-translate-y-2"
                                >
                                    <div className="h-48 bg-white/5 relative overflow-hidden">
                                        {/* Image Placeholder */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 group-hover:scale-110 transition-transform duration-700" />
                                        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold border border-white/10 uppercase tracking-wider">
                                            {workshop.type}
                                        </div>
                                    </div>

                                    <div className="p-8">
                                        <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                                            <div className="flex items-center gap-2">
                                                <FiCalendar className="text-primary" />
                                                <span>{workshop.date}</span>
                                            </div>
                                        </div>

                                        <h3 className="text-2xl font-display font-bold mb-3 group-hover:text-primary transition-colors">{workshop.title}</h3>
                                        <p className="text-gray-400 text-sm mb-6 line-clamp-2">{workshop.desc}</p>

                                        <div className="flex flex-wrap gap-2 mb-8">
                                            {workshop.tags.map((tag, t) => (
                                                <span key={t} className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-300 border border-white/5">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <button className="w-full py-3 rounded-xl border border-white/10 font-bold hover:bg-white text-white hover:text-black transition-all">
                                            Register Details
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                <Contact />
                <Footer />
            </main>
        </>
    );
}
