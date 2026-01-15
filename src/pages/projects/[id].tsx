import { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowLeft, FiExternalLink, FiGithub } from "react-icons/fi";
import { projects } from "@/data/content";
import { Project } from "@/types";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCarousel from "@/components/ProjectCarousel";

interface ProjectPageProps {
    project: Project;
}

const ProjectPage = ({ project }: ProjectPageProps) => {
    if (!project) return null;

    return (
        <div className="min-h-screen bg-dark text-white">
            <Head>
                <title>{`${project.title} | Kargav Innovations`}</title>
                <meta name="description" content={project.desc} />
            </Head>

            <Navbar />

            <main className="pt-24 pb-20">
                {/* Hero Section */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-12"
                    >
                        <Link
                            href="/#work"
                            className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all mb-8 font-bold"
                        >
                            <FiArrowLeft /> Back to Projects
                        </Link>

                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                            <div className="max-w-3xl">
                                <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">
                                    {project.category}
                                </span>
                                <h1 className="text-4xl md:text-7xl font-display font-bold mb-6">
                                    {project.title}
                                </h1>
                                <p className="text-xl text-gray-400 leading-relaxed">
                                    {project.desc}
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Related Images Gallery */}
                    <section className="bg-dark-lighter py-20 mt-20">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="text-center mb-16">
                                <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
                                    Visual <span className="text-gradient">Exploration</span>
                                </h2>
                                <p className="text-gray-400 text-lg">The following screens represent demo design explorations created to showcase layout structure, interaction patterns, and visual direction.</p>
                            </div>

                            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                                {project.relatedImages.map((img, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        whileHover={{ y: -10 }}
                                        className="relative group rounded-2xl overflow-hidden border border-white/10 mb-8 break-inside-avoid"
                                    >
                                        <img
                                            src={img}
                                            alt={`${project.title} - Image ${index + 1}`}
                                            className="w-full h-auto object-cover"
                                            onError={(e) => {
                                                const target = e.target as HTMLImageElement;
                                                target.style.display = 'none';
                                                const fallback = target.nextElementSibling as HTMLElement;
                                                if (fallback) fallback.style.display = 'flex';
                                            }}
                                        />
                                        <div
                                            className={`hidden w-full aspect-video flex-col items-center justify-center ${project.color} bg-opacity-20 backdrop-blur-sm`}
                                            style={{ display: 'none' }}
                                        >
                                            <span className="text-6xl mb-4 opacity-20">0{index + 1}</span>
                                            <p className="text-sm text-white/60">Design Detail {index + 1}</p>
                                        </div>
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                            <div className="absolute bottom-4 left-4 right-4">
                                                <p className="text-white font-bold text-sm">Design Detail {index + 1}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
                        {/* Details */}
                        <div className="lg:col-span-2">
                            <h2 className="text-3xl font-display font-bold mb-8">Project Overview</h2>
                            <p className="text-gray-300 text-lg leading-relaxed mb-12">
                                {project.longDesc}
                            </p>

                            <h2 className="text-3xl font-display font-bold mb-8">Role & Impact</h2>
                            <p className="text-gray-300 text-lg leading-relaxed">
                                Our team worked closely with the client to deliver a solution that not only met the technical requirements but also provided a superior user experience. This project resulted in a 30% increase in user retention and significantly improved brand perception.
                            </p>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-12">
                            <div>
                                <h3 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">Tech Stack</h3>
                                <div className="flex flex-wrap gap-3">
                                    {project.techStack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-medium hover:bg-primary/10 transition-colors"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">Client</h3>
                                <p className="text-gray-400">Confidential - Enterprise Client</p>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">Year</h3>
                                <p className="text-gray-400">2024 - 2025</p>
                            </div>
                        </div>
                    </div>
                </section>



                {/* CTA */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">
                        Have a similar <span className="text-gradient">Project?</span>
                    </h2>
                    <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
                        Let's collaborate to build something exceptional. Our team is ready to turn your vision into reality.
                    </p>
                    <Link href="/contact" className="px-8 py-4 bg-white text-dark font-bold text-lg rounded-full hover:scale-105 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300">
                        Start a Conversation
                    </Link>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export const getStaticPaths: GetStaticPaths = async () => {
    const paths = projects.map((project) => ({
        params: { id: project.id },
    }));

    return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
    const project = projects.find((p) => p.id === params?.id);

    return {
        props: {
            project,
        },
    };
};

export default ProjectPage;
