import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { services } from "@/data/content";
import Link from "next/link";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { FiMonitor, FiSmartphone, FiCpu, FiLayout, FiCloud } from "react-icons/fi";
import { Service } from "@/types";

const iconMap: Record<string, React.ElementType> = { FiMonitor, FiSmartphone, FiCpu, FiLayout, FiCloud };
const Card = ({
    service,
    index,
    progress,
    range,
    targetScale,
}: {
    service: Service;
    index: number;
    progress: MotionValue<number>;
    range: [number, number];
    targetScale: number;
}) => {
    const container = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start end", "start start"],
    });

    const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
    const scale = useTransform(progress, range, [1, targetScale]);

    const Icon = iconMap[service.icon];

    return (
        <div ref={container} className="h-screen flex items-center justify-center sticky top-0">
            <motion.div
                style={{
                    scale,
                    top: `calc(-5vh + ${index * 25}px)`,
                } as unknown as import("framer-motion").MotionStyle}
                className="relative -top-[10%] h-auto w-full max-w-4xl rounded-3xl p-8 md:p-12 origin-top shadow-2xl border border-white/10 overflow-hidden bg-dark-lighter"
            >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-linear-to-br ${service.color} opacity-10`} />

                <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12 h-full relative z-10">
                    {/* Icon Side */}
                    <div className="flex-shrink-0">
                        <div className={`w-20 h-20 md:w-28 md:h-32 rounded-3xl bg-linear-to-br ${service.color} flex items-center justify-center text-4xl md:text-6xl text-white shadow-2xl`}>
                            {Icon && <Icon />}
                        </div>
                    </div>

                    {/* Content Side */}
                    <div className="flex-grow flex flex-col justify-start h-full">
                        <div>
                            <h2 className="text-3xl md:text-3xl font-display font-bold mb-4 md:mb-6">{service.title}</h2>
                            <p className="text-base md:text-lg text-gray-400 leading-relaxed mb-6 md:mb-8">{service.longDesc}</p>

                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                                {service.features.slice(0, 4).map((f: string, i: number) => (
                                    <li key={i} className="flex items-center text-gray-300 text-sm md:text-base">
                                        <FiCheckCircle className="text-primary mr-3 flex-shrink-0" />
                                        {f}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-2">
                            <Link href={`/services/${service.id}`} className="group inline-flex items-center justify-center gap-2 px-10 py-4 w-full sm:w-auto bg-white/5 border border-white/10 rounded-full text-base font-bold text-white hover:bg-white/10 hover:border-primary/50 transition-all duration-300">
                                View Details <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Decorative Background Elements */}
                <div className={`absolute -bottom-20 -right-20 w-64 h-64 bg-linear-to-br ${service.color} opacity-10 blur-3xl rounded-full`} />
            </motion.div>
        </div>
    );
};

const Services = () => {
    const container = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start start", "end end"],
    });

    return (
        <section id="services" ref={container} className="relative pt-20">
            {/* Title Section */}
            <div className="py-20 md:py-32 flex items-center justify-center bg-dark px-4">
                <div className="text-center">
                    <h2 className="text-4xl md:text-6xl font-display font-black mb-6">
                        Our <span className="text-gradient">Expertise</span>
                    </h2>
                    <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-medium">
                        Engineering digital excellence for forward-thinking startups. Scroll to explore what we do best.
                    </p>
                </div>
            </div>

            {/* Stacking Cards */}
            <div className="relative pb-20">
                {services.map((service, i) => {
                    const targetScale = 1 - (services.length - i) * 0.05;
                    return (
                        <Card
                            key={i}
                            index={i}
                            service={service}
                            progress={scrollYProgress}
                            range={[i * 0.25, 1]}
                            targetScale={targetScale}
                        />
                    );
                })}
            </div>
        </section>
    );
};

export default Services;
