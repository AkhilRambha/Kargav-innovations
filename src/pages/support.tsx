import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/utils/animations";
import Link from "next/link";
import { FiMail, FiMessageSquare, FiFileText, FiPhone, FiCpu, FiArrowRight } from "react-icons/fi";

const supportOptions = [
    {
        title: "Technical Support",
        desc: "Need help with a technical issue or bug? Our engineering team is here to assist.",
        icon: FiCpu,
        link: "/contact",
        action: "Open Ticket"
    },
    {
        title: "General Inquiries",
        desc: "Have a question about our services or partnership opportunities?",
        icon: FiMail,
        link: "mailto:kargav.innovations@gmail.com",
        action: "Email Us"
    },
    {
        title: "Documentation",
        desc: "Browse our guides and documentation for quick answers and deep dives.",
        icon: FiFileText,
        link: "/blog",
        action: "Read Docs"
    },
    {
        title: "Quick Chat",
        desc: "Instant help for urgent matters. Available during business hours.",
        icon: FiMessageSquare,
        link: "/contact",
        action: "Start Chat"
    }
];

export default function SupportPage() {
    return (
        <main className="bg-dark text-white selection:bg-primary selection:text-black min-h-screen">
            <Head>
                <title>Support | Kargav Innovations</title>
                <meta name="description" content="Get the help you need from the Kargav Innovations support team." />
            </Head>
            <Navbar />

            <div className="pt-32 pb-20 container mx-auto px-4 md:px-24">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer}
                    className="space-y-16"
                >
                    <header className="text-center max-w-3xl mx-auto space-y-4">
                        <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-display font-black">
                            Support <span className="text-gradient">Hub.</span>
                        </motion.h1>
                        <motion.p variants={fadeInUp} className="text-gray-400 text-lg md:text-xl">
                            We're here to ensure your digital products run smoothly and reliably. Choose a support channel below.
                        </motion.p>
                    </header>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {supportOptions.map((opt, i) => (
                            <motion.div
                                key={i}
                                variants={fadeInUp}
                                whileHover={{ scale: 1.02 }}
                                className="glass-card p-10 rounded-[2.5rem] border border-white/5 flex flex-col md:flex-row gap-8 items-start"
                            >
                                <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 text-primary text-3xl shrink-0">
                                    <opt.icon />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-2xl font-display font-bold">{opt.title}</h3>
                                    <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                                        {opt.desc}
                                    </p>
                                    <Link href={opt.link} className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                                        {opt.action} <FiArrowRight />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div variants={fadeInUp} className="glass-card p-12 rounded-[3rem] border border-white/5 bg-linear-to-br from-primary/5 to-transparent text-center space-y-6">
                        <h2 className="text-3xl font-display font-bold">Emergency Assistance?</h2>
                        <p className="text-gray-400 max-w-xl mx-auto">
                            For critical system failures or high-priority security concerns, please call our 24/7 emergency hotline.
                        </p>
                        <div className="flex items-center justify-center gap-3 text-2xl font-display font-bold text-white">
                            <FiPhone className="text-primary" />
                            <span>+91 7995234369</span>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            <Footer />
        </main>
    );
}
