import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "@/data/content";
import { FiArrowUpRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Project } from "@/types";

const ProjectCard = ({ project, index, isActive }: { project: Project; index: number; isActive: boolean }) => {
    return (
        <motion.div
            initial={false}
            animate={{
                opacity: isActive ? 1 : 0.45,
                scale: isActive ? 1.05 : 0.95,
                zIndex: isActive ? 10 : 0,
            }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className={`relative h-[40vh] md:h-[45vh] w-[70vw] md:w-[30vw] lg:w-[25vw] shrink-0 overflow-hidden rounded-3xl border border-white/10 glass-card group cursor-pointer transition-shadow duration-500 ${isActive ? "shadow-[0_20px_50px_rgba(0,229,255,0.15)] border-primary/20" : "shadow-none"}`}
        >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <div
                    className={`absolute inset-0 transition-transform duration-1000 ${isActive ? 'scale-105' : 'scale-100'} opacity-30`}
                    style={{
                        backgroundImage: `url(${project.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            </div>

            {/* Project Info */}
            <div className="absolute inset-x-0 bottom-0 p-6 z-10">
                <div className="flex flex-wrap gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-primary/10 text-primary rounded-full text-[9px] font-bold tracking-widest uppercase border border-primary/20">
                        {project.category}
                    </span>
                </div>

                <h3 className={`text-xl md:text-2xl font-display font-bold mb-1 transition-colors ${isActive ? 'text-white' : 'text-white/70'}`}>
                    {project.title}
                </h3>

                <p className={`text-[11px] md:text-xs line-clamp-2 font-medium transition-colors mb-4 ${isActive ? 'text-gray-300' : 'text-gray-500'}`}>
                    {project.desc}
                </p>

                {isActive && (
                    <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <Link
                            href={`/projects/${project.id}`}
                            className="inline-flex items-center gap-2 text-[10px] md:text-xs font-bold bg-white text-black px-4 py-2 rounded-full hover:bg-primary hover:text-white transition-all duration-300"
                        >
                            View Project
                            <FiArrowUpRight />
                        </Link>
                    </motion.div>
                )}
            </div>

            {/* Accent Highlight for Active Card */}
            <div className={`absolute inset-0 border-2 rounded-3xl transition-all duration-500 pointer-events-none ${isActive ? 'border-primary/20' : 'border-transparent'}`} />
        </motion.div>
    );
};

const Projects = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [translateX, setTranslateX] = useState(0);

    const nextProject = () => {
        if (activeIndex < projects.length - 1) {
            setActiveIndex(prev => prev + 1);
        }
    };

    const prevProject = () => {
        if (activeIndex > 0) {
            setActiveIndex(prev => prev - 1);
        }
    };

    useEffect(() => {
        const updatePosition = () => {
            if (typeof window === 'undefined') return;

            const isMobile = window.innerWidth < 768;
            const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;

            let cardWidth;
            if (isMobile) {
                cardWidth = window.innerWidth * 0.70;
            } else if (isTablet) {
                cardWidth = window.innerWidth * 0.30;
            } else {
                cardWidth = window.innerWidth * 0.25;
            }

            const gap = 32; // gap-8 = 32px
            const centerOffset = (window.innerWidth - cardWidth) / 2;
            const newTranslateX = centerOffset - (activeIndex * (cardWidth + gap));

            setTranslateX(newTranslateX);
        };

        updatePosition();
        window.addEventListener('resize', updatePosition);
        return () => window.removeEventListener('resize', updatePosition);
    }, [activeIndex]);

    return (
        <section id="work" className="relative py-24 overflow-hidden bg-transparent">
            {/* Header Content */}
            <div className="relative z-10 w-full px-4 md:px-24 mb-16 text-center md:text-left">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-display font-black mb-4"
                >
                    Selected <span className="text-gradient">Work</span>
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-gray-400 text-base md:text-lg max-w-xl font-medium mx-auto md:mx-0"
                >
                    A showcase of our latest digital products and experiences.
                </motion.p>
            </div>

            {/* Carousel Area */}
            <div className="relative group/carousel">
                {/* Lateral Arrows - Visible on Hover or Always on Mobile */}
                <div className="absolute inset-x-4 md:inset-x-12 top-1/2 -translate-y-1/2 z-20 flex justify-between pointer-events-none">
                    <button
                        onClick={prevProject}
                        disabled={activeIndex === 0}
                        className={`p-4 rounded-full glass-card border-white/10 backdrop-blur-xl pointer-events-auto transition-all duration-300 shadow-xl ${activeIndex === 0 ? 'opacity-0 scale-75' : 'opacity-100 hover:bg-primary group/arrow'}`}
                        aria-label="Previous Project"
                    >
                        <FiChevronLeft className={`text-xl transition-colors ${activeIndex === 0 ? 'text-gray-600' : 'text-white'}`} />
                    </button>
                    <button
                        onClick={nextProject}
                        disabled={activeIndex === projects.length - 1}
                        className={`p-4 rounded-full glass-card border-white/10 backdrop-blur-xl pointer-events-auto transition-all duration-300 shadow-xl ${activeIndex === projects.length - 1 ? 'opacity-0 scale-75' : 'opacity-100 hover:bg-primary group/arrow'}`}
                        aria-label="Next Project"
                    >
                        <FiChevronRight className={`text-xl transition-colors ${activeIndex === projects.length - 1 ? 'text-gray-600' : 'text-white'}`} />
                    </button>
                </div>

                {/* Cards Row */}
                <motion.div
                    animate={{ x: translateX }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="flex gap-8 items-center"
                >
                    {projects.map((project, i) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            index={i}
                            isActive={activeIndex === i}
                        />
                    ))}
                </motion.div>
            </div>

            {/* Progress Indicator */}
            <div className="flex justify-center items-center gap-3 mt-16">
                {projects.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setActiveIndex(i)}
                        className={`transition-all duration-500 rounded-full ${activeIndex === i ? 'w-10 h-1.5 bg-primary' : 'w-1.5 h-1.5 bg-white/20 hover:bg-white/40'}`}
                        aria-label={`Jump to project ${i + 1}`}
                    />
                ))}
            </div>

            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-primary/5 rounded-full blur-[150px] pointer-events-none -z-10" />
        </section>
    );
};

export default Projects;
