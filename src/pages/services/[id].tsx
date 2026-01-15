import Head from "next/head";
import { services, projects } from "@/data/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/utils/animations";
import { FiCheckCircle } from "react-icons/fi";
import Link from "next/link";
import { FiMonitor, FiSmartphone, FiCpu, FiLayout, FiCloud } from "react-icons/fi";
import { Service, Project } from "@/types";

const iconMap: Record<string, React.ElementType> = { FiMonitor, FiSmartphone, FiCpu, FiLayout, FiCloud };

export async function getStaticPaths() {
    const paths = services.map((service) => ({
        params: { id: service.id },
    }));
    return { paths, fallback: false };
}

export async function getStaticProps({ params }: { params: { id: string } }) {
    const service = services.find((s) => s.id === params.id);
    // Filter related projects
    const relatedProjects = projects.filter(p => p.serviceId === params.id);
    return { props: { service, relatedProjects } };
}

export default function ServiceDetail({ service, relatedProjects }: { service: Service, relatedProjects: Project[] }) {
    const Icon = iconMap[service.icon];

    return (
        <>
            <Head>
                <title>{service.title} | Kargav Innovations</title>
                <meta name="description" content={service.desc} />
            </Head>

            <main className="bg-dark text-white min-h-screen font-sans">
                <Navbar />

                {/* Header - Reduced Font Sizes */}
                <section className="relative pt-24 pb-16 md:pt-32 md:pb-20 overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <div className={`absolute top-[-20%] right-[-10%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] ${service.bgClass} opacity-20 rounded-full blur-[100px]`} />
                    </div>

                    <div className="container mx-auto px-4 relative z-10">
                        <Link href="/#services" className="inline-block mb-6 text-sm text-gray-400 hover:text-white transition-colors">
                            &larr; Back to Services
                        </Link>

                        <motion.div
                            initial="hidden" animate="visible" variants={staggerContainer}
                            className="max-w-4xl"
                        >
                            <motion.div variants={fadeInUp} className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center text-3xl mb-6 shadow-xl`}>
                                {Icon && <Icon />}
                            </motion.div>
                            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-display font-bold mb-4 tracking-tight">
                                {service.title}
                            </motion.h1>
                            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
                                {service.longDesc}
                            </motion.p>
                        </motion.div>
                    </div>
                </section>

                {/* Details & Features */}
                <section className="py-16 bg-dark-lighter">
                    <div className="container mx-auto px-4">
                        <div className="grid md:grid-cols-2 gap-12">
                            <div>
                                <h3 className="text-2xl font-display font-bold mb-6">Capabilities</h3>
                                <div className="space-y-3">
                                    {service.features.map((feature: string, idx: number) => (
                                        <motion.div
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: idx * 0.1 }}
                                            key={idx}
                                            className="flex items-center gap-3 p-3 glass-card rounded-lg border border-white/5 hover:border-white/20 transition-colors"
                                        >
                                            <FiCheckCircle className="text-primary text-lg" />
                                            <span className="text-base">{feature}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Related Projects Section */}
                            <div>
                                <h3 className="text-2xl font-display font-bold mb-6">Case Studies</h3>
                                {relatedProjects.length > 0 ? (
                                    <div className="space-y-4">
                                        {relatedProjects.map((p: Project, i: number) => (
                                            <Link href="#" key={i} className="block group">
                                                <div className="glass-card p-4 rounded-xl border border-white/10 hover:bg-white/5 transition-colors flex gap-4 items-center">
                                                    {/* Small line or indicator */}
                                                    <div className={`w-1 self-stretch rounded-full ${p.color}`} />
                                                    <div>
                                                        <h4 className="font-bold text-lg group-hover:text-primary transition-colors">{p.title}</h4>
                                                        <p className="text-sm text-gray-400 line-clamp-2">{p.desc}</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="glass-card p-6 rounded-xl border border-white/5 mb-8">
                                        <p className="text-gray-400">View our complete portfolio in the main projects section.</p>
                                        <Link href="/#work" className="text-primary text-sm font-bold mt-2 inline-block">Go to Portfolio &rarr;</Link>
                                    </div>
                                )}

                                <div className="mt-8">
                                    <div className="glass-card p-6 rounded-2xl border border-white/10 relative overflow-hidden">
                                        <div className={`absolute -right-20 -top-20 w-48 h-48 bg-gradient-to-br ${service.color} opacity-20 blur-[60px] rounded-full`} />
                                        <h3 className="text-xl font-bold mb-2 font-display">Ready to start?</h3>
                                        <p className="text-gray-400 mb-6 text-sm">Let&apos;s discuss how we can implement {service.title} for your business.</p>
                                        <Link href="#contact" className="block w-full text-center py-3 bg-white text-black font-bold rounded-lg hover:scale-105 transition-transform text-sm">
                                            Get a Quote
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <Contact />
                <Footer />
            </main>
        </>
    );
}
