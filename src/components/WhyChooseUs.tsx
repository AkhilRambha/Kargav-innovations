import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/utils/animations";
import { FiZap, FiShield, FiCpu, FiClock, FiUsers, FiTrendingUp } from "react-icons/fi";

const Feature = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
    <motion.div
        variants={fadeInUp}
        whileHover={{ y: -8 }}
        className="p-10 rounded-[2.5rem] bg-white/5 border border-white/5 hover:border-primary/20 transition-all duration-500 glass-card"
    >
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 border border-primary/20 text-primary">
            <Icon className="text-3xl" />
        </div>
        <h3 className="text-2xl font-display font-bold mb-4 text-white">{title}</h3>
        <p className="text-gray-400 text-lg leading-relaxed">{desc}</p>
    </motion.div>
);

const Stat = ({ label, value }: { label: string, value: string }) => (
    <div className="text-center">
        <h4 className="text-4xl md:text-5xl font-display font-black text-white mb-2">{value}</h4>
        <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">{label}</p>
    </div>
);

const WhyChooseUs = () => {
    return (
        <section className="py-32 relative overflow-hidden bg-dark">
            {/* Subtle Minimalist Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-24 relative z-10">
                <div className="text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-6xl font-display font-black mb-6 tracking-tight">
                            Build with <span className="text-gradient">Confidence.</span>
                        </h2>
                        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-medium">
                            We combine engineering precision with startup agility to deliver products that dominate their markets.
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24"
                >
                    <Feature
                        icon={FiZap}
                        title="High Velocity"
                        desc="Accelerated development without compromising quality. We ship features in days, not months."
                    />
                    <Feature
                        icon={FiShield}
                        title="Enterprise Security"
                        desc="Bank-grade protection and privacy-first architecture built into every line of code."
                    />
                    <Feature
                        icon={FiCpu}
                        title="Modern Tech"
                        desc="Utilizing the latest AI-ready stacks to ensure your infrastructure is future-proof."
                    />
                </motion.div>

                {/* Stats Row */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-12 pt-24 border-t border-white/5"
                >
                    <Stat value="70+" label="Projects" />
                    <Stat value="30+" label="Partners" />
                    <Stat value="20+" label="Experts" />
                    <Stat value="2+" label="Years" />
                </motion.div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
