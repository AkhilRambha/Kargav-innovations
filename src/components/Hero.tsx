import { motion } from "framer-motion";
import { textReveal, fadeInUp, staggerContainer, floatCurrent } from "@/utils/animations";
import { FaReact, FaAws, FaMobileAlt, FaBrain } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 py-20">
            {/* Background Gradient Orbs */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-secondary/15 rounded-full blur-[120px] mix-blend-screen animate-pulse delay-1000" />
            </div>

            <div className="container mx-auto z-10 grid lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="text-center lg:text-left space-y-8"
                >
                    <div className="space-y-2">
                        <div className="overflow-hidden">
                            <motion.h1 variants={textReveal} className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] tracking-tight">
                                Build <span className="text-gradient">Smart.</span>
                            </motion.h1>
                        </div>
                        <div className="overflow-hidden">
                            <motion.h1 variants={textReveal} className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] tracking-tight">
                                Build <span className="text-transparent bg-clip-text bg-linear-to-r from-white to-gray-400">Fast.</span>
                            </motion.h1>
                        </div>
                    </div>

                    <motion.p variants={fadeInUp} className="text-base md:text-lg text-gray-400 max-w-xl mx-auto lg:mx-0 font-light">
                        We transform ideas into digital reality with high-performance Web, Mobile, and AI solutions.
                        Experience the future of digital innovation.
                    </motion.p>

                    <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 justify-center lg:justify-start pt-4">
                        <Link href="contact" className="px-6 py-3 bg-white text-dark font-bold text-base rounded-full hover:scale-105 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300">
                            Get Quote
                        </Link>
                        <Link href="services" className="px-6 py-3 border border-white/10 bg-white/5 hover:bg-white/10 rounded-full backdrop-blur-sm transition-all duration-300 text-base">
                            View Services
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Floating Icons / Visuals */}
                <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative hidden lg:flex items-center justify-center h-[600px] perspective-1000"
                >
                    {/* Central 3D Element Placeholder - Glass Stack */}
                    <div className="relative w-96 h-96">
                        <div className="absolute inset-0 bg-linear-to-br from-white/10 to-transparent rounded-[3rem] border border-white/10 backdrop-blur-xl rotate-6 transform transition-transform hover:rotate-0 duration-700 shadow-2xl"></div>
                        <div className="absolute inset-0 bg-dark/80 rounded-[3rem] m-2 border border-white/5 flex flex-col items-center justify-center p-8 text-center -rotate-3 transform hover:rotate-0 transition-transform duration-700">
                            <div className="relative w-24 h-24 mb-6">
                                <Image src="/logo-ki.png" alt="KI" fill className="object-contain drop-shadow-[0_0_15px_rgba(0,229,255,0.5)]" />
                            </div>
                            <h3 className="text-2xl font-bold font-display">Kargav Innovations</h3>
                            <p className="text-sm text-gray-400 mt-2">Engineering the Future</p>
                        </div>
                    </div>

                    {/* Orbiting Icons */}
                    <motion.div variants={floatCurrent} animate="animate" custom={0} className="absolute top-10 right-20 p-5 glass-card rounded-2xl text-primary text-5xl shadow-primary/20 shadow-lg">
                        <FaReact />
                    </motion.div>
                    <motion.div variants={floatCurrent} animate="animate" custom={1} className="absolute bottom-20 left-10 p-5 glass-card rounded-2xl text-[#FF9900] text-5xl shadow-orange-500/20 shadow-lg">
                        <FaAws />
                    </motion.div>
                    <motion.div variants={floatCurrent} animate="animate" custom={2} className="absolute top-24 left-0 p-5 glass-card rounded-2xl text-accent text-5xl shadow-green-500/20 shadow-lg">
                        <FaBrain />
                    </motion.div>
                    <motion.div variants={floatCurrent} animate="animate" custom={3} className="absolute bottom-40 right-0 p-5 glass-card rounded-2xl text-blue-400 text-5xl shadow-blue-500/20 shadow-lg">
                        <FaMobileAlt />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};
export default Hero;
