import { motion } from "framer-motion";
import { fadeInUp } from "@/utils/animations";
import Link from "next/link";
import { FiCalendar, FiArrowRight } from "react-icons/fi";
import { workshops } from "@/data/content";

const FeaturedWorkshop = () => {
    // Just grab the first one for now
    const featured = workshops[0];

    return (
        <section className="py-20 relative overflow-hidden">
            {/* Background noise/gradient */}
            <div className="absolute inset-0 bg-primary/5" />

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="glass-card p-10 md:p-16 rounded-[3rem] border border-white/10 relative overflow-hidden flex flex-col md:flex-row items-center gap-12"
                >
                    {/* Glow Effect */}
                    <div className="absolute -left-20 -top-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />

                    <div className="md:w-2/3 relative z-10">
                        <span className="inline-block px-4 py-2 rounded-full bg-primary/20 text-primary font-bold text-sm mb-6 border border-primary/20">
                            Upcoming Workshop
                        </span>
                        <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                            {featured.title}
                        </h2>
                        <p className="text-xl text-gray-300 mb-8 max-w-xl">
                            {featured.desc}
                        </p>

                        <div className="flex flex-wrap gap-6 text-gray-400 mb-8">
                            <div className="flex items-center gap-2">
                                <FiCalendar className="text-primary" />
                                <span>{featured.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-500" />
                                <span>{featured.type}</span>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <Link href="/workshops" className="btn-primary flex items-center gap-2 px-8 py-4 bg-white text-dark font-bold rounded-full hover:scale-105 transition-transform">
                                Register Now <FiArrowRight />
                            </Link>
                            <Link href="/workshops" className="px-8 py-4 border border-white/20 rounded-full font-bold hover:bg-white/5 transition-colors">
                                View All Workshops
                            </Link>
                        </div>
                    </div>

                    <div className="md:w-1/3 relative z-10">
                        <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-80" />
                            <div className="absolute inset-0 flex items-center justify-center p-8 text-center bg-black/40 backdrop-blur-sm">
                                <div>
                                    <h3 className="text-3xl font-bold mb-2">Live Coding</h3>
                                    <p className="text-sm">with Industry Experts</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default FeaturedWorkshop;
