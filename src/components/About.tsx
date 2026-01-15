import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/utils/animations";
import { FiTarget, FiEye } from "react-icons/fi";
import Approach from "./Approach";

const leadership = [
    {
        name: "Kedarinadh Kanithi",
        role: "CEO",
        bio: "Visionary leader driving innovation and strategic growth.",
        image: "/images/ceo.jpg" // Placeholder
    },
    {
        name: "Aditya Kumar Lotti",
        role: "CTO",
        bio: "Tech enthusiast driving the technical strategy and architecture.",
        image: "/images/cto.jpg" // Placeholder
    },
    {
        name: "Akhil Rambha",
        role: "CMO",
        bio: "Marketing strategist building brand presence and customer engagement.",
        image: "/images/cmo.jpg" // Placeholder
    },
    {
        name: "Ram Satya Venkata Sai Sanaboina",
        role: "CFO",
        bio: "Financial expert ensuring sustainable growth and fiscal responsibility.",
        image: "/images/cfo.jpg" // Placeholder
    },
    {
        name: "Gangadhar Paluri",
        role: "COO",
        bio: "Operations leader optimizing processes and driving operational excellence.",
        image: "/images/coo.jpg" // Placeholder
    }
];

const About = () => {
    return (
        <section className="py-20 relative bg-dark overflow-hidden"> {/* Reduced padding */}
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[100px] animate-pulse" />
            </div>

            <div className="container mx-auto px-4 z-10 relative">

                {/* Intro Section */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="text-center mb-12" // Reduced margin
                >
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-4"> {/* Reduced font size */}
                        We are <span className="text-gradient">Innovators</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg"> {/* Adjusted text size */}
                        Driven by passion, defined by quality. See how we are reshaping the digital landscape.
                    </p>
                </motion.div>

                {/* Mission & Vision Grid */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20" // Changed layout for better readability
                >
                    <motion.div
                        variants={fadeInUp}
                        whileHover={{ scale: 1.02 }}
                        className="p-8 glass-card rounded-2xl border border-white/5 relative overflow-hidden group hover:border-primary/30 transition-colors duration-500"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white text-xl mb-4 group-hover:bg-primary group-hover:text-black transition-colors duration-300">
                            <FiTarget />
                        </div>
                        <h3 className="text-2xl font-bold font-display mb-2 relative z-10">Our Mission</h3>
                        <p className="text-gray-300 leading-relaxed relative z-10">
                            To empower businesses with cutting-edge digital solutions that drive efficiency and growth.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={fadeInUp}
                        whileHover={{ scale: 1.02 }}
                        className="p-8 glass-card rounded-2xl border border-white/5 relative overflow-hidden group hover:border-secondary/30 transition-colors duration-500"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white text-xl mb-4 group-hover:bg-secondary group-hover:text-black transition-colors duration-300">
                            <FiEye />
                        </div>
                        <h3 className="text-2xl font-bold font-display mb-2 relative z-10">Our Vision</h3>
                        <p className="text-gray-300 leading-relaxed relative z-10">
                            To be the global leader in delivering innovative, high-quality, and user-centric software products.
                        </p>
                    </motion.div>
                </motion.div>

                {/* Our Approach Section */}
                <Approach />

                {/* Leadership Team Section */}
                <div className="mb-10">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                        className="text-center mb-20"
                    >
                        <h3 className="text-3xl md:text-5xl font-display font-bold mb-4">
                            Leadership <span className="text-gradient">Team</span>
                        </h3>
                        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                            Meet the visionaries driving our success.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-12 md:gap-8 max-w-6xl mx-auto">
                        {leadership.map((leader, index) => (
                            <motion.div
                                key={index}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeInUp}
                                whileHover={{ y: -12 }}
                                className="flex flex-col items-center text-center group cursor-pointer"
                            >
                                {/* Avatar with gradient ring */}
                                <div className="relative mb-4">
                                    {/* Gradient ring */}
                                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm scale-110" />

                                    {/* Avatar */}
                                    <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center overflow-hidden transition-all duration-500 group-hover:scale-105">
                                        <span className="text-5xl md:text-6xl font-bold text-white/40 group-hover:text-white/70 transition-colors duration-300">
                                            {leader.name.charAt(0)}
                                        </span>
                                    </div>
                                </div>

                                {/* Name */}
                                <h4 className="text-base md:text-lg font-bold font-display mb-2 text-white group-hover:text-primary transition-colors duration-300">
                                    {leader.name}
                                </h4>

                                {/* Role badge */}
                                <div className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 mb-3 group-hover:bg-primary/20 group-hover:border-primary/50 transition-all duration-300">
                                    <p className="text-xs font-bold text-primary uppercase tracking-wider">
                                        {leader.role}
                                    </p>
                                </div>

                                {/* Bio - hidden on mobile, shown on hover on desktop */}
                                <p className="text-gray-400 text-xs leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-w-[200px] hidden md:block">
                                    {leader.bio}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};
export default About;
