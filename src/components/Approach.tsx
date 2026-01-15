import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/utils/animations";
import { FiTarget, FiLayers, FiZap, FiCheckCircle } from "react-icons/fi";

const approachSteps = [
    {
        title: "Discovery",
        description: "We start by understanding your business goals and user needs.",
        icon: <FiTarget />
    },
    {
        title: "Strategy",
        description: "We craft a tailored roadmap to achieve your objectives.",
        icon: <FiLayers />
    },
    {
        title: "Development",
        description: "Our experts build robust, scalable solutions.",
        icon: <FiZap />
    },
    {
        title: "Delivery",
        description: "We ensure seamless deployment and ongoing support.",
        icon: <FiCheckCircle />
    }
];

const Approach = () => {
    const [activeStep, setActiveStep] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveStep((prev) => (prev + 1) % approachSteps.length);
        }, 2000); // Change step every 2 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="py-20 relative bg-dark">
            <div className="container mx-auto px-4 z-10 relative">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="text-center mb-12"
                >
                    <h3 className="text-3xl md:text-4xl font-display font-bold mb-4">Our Approach</h3>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        A systematic process to deliver excellence.
                    </p>
                </motion.div>

                <div className="flex flex-col md:flex-row justify-between items-start gap-8 relative mt-20">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-[2.5rem] left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent -z-0" />

                    {approachSteps.map((step, index) => {
                        const isActive = index === activeStep;
                        return (
                            <div key={index} className="relative w-full md:w-1/4 flex flex-col items-center">

                                {/* Icon Container */}
                                <motion.div
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    variants={fadeInUp}
                                    transition={{ delay: index * 0.15 }}
                                    className={`w-20 h-20 bg-dark border-4 relative z-10 flex items-center justify-center rounded-full mb-6 group cursor-pointer transition-all duration-500 ${isActive ? 'border-primary scale-110 shadow-[0_0_30px_rgba(0,229,255,0.3)]' : 'border-dark'}`}
                                >
                                    <div className={`absolute inset-0 bg-white/5 rounded-full z-0 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                                    <div className={`absolute inset-0 border rounded-full z-10 transition-colors duration-300 ${isActive ? 'border-primary/50' : 'border-white/10 group-hover:border-primary/50'}`} />
                                    <div className={`text-3xl relative z-20 transition-all duration-300 ${isActive ? 'text-primary scale-110' : 'text-primary group-hover:scale-110'}`}>
                                        {step.icon}
                                    </div>

                                    {/* Pulse Effect */}
                                    <div className={`absolute inset-0 rounded-full bg-primary/20 blur-xl transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                                </motion.div>

                                {/* Text Content */}
                                <motion.div
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    variants={fadeInUp}
                                    transition={{ delay: index * 0.15 + 0.1 }}
                                    className="text-center px-4"
                                >
                                    <h4 className={`text-xl font-bold font-display mb-3 transition-colors duration-300 ${isActive ? 'text-white' : 'text-white/70'}`}>{step.title}</h4>
                                    <p className={`text-sm max-w-[200px] mx-auto leading-relaxed transition-colors duration-300 ${isActive ? 'text-gray-200' : 'text-gray-500'}`}>{step.description}</p>
                                </motion.div>

                                {/* Mobile connector line (vertical) */}
                                {index < approachSteps.length - 1 && (
                                    <div className="md:hidden w-0.5 h-12 bg-white/10 my-4" />
                                )}

                                {/* Desktop Arrow Animation - Only visible when this step or previous is recently active implies flow, but keep simple loop for now */}
                                {index < approachSteps.length - 1 && (
                                    <motion.div
                                        className="hidden md:block absolute top-[2.5rem] -right-[calc(50%-2.5rem)] text-primary/50 text-3xl z-0"
                                        animate={{
                                            opacity: isActive ? 1 : 0.3,
                                            x: isActive ? [0, 20, 0] : 0
                                        }}
                                        transition={{
                                            duration: 1.5,
                                            repeat: Infinity,
                                            ease: "easeInOut"
                                        }}
                                    >
                                        →
                                    </motion.div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
export default Approach;
