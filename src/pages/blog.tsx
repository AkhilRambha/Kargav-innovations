import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/utils/animations";
import Link from "next/link";
import { FiCalendar, FiClock, FiArrowRight } from "react-icons/fi";

const blogs = [
    {
        id: "future-of-ai-2025",
        title: "The Future of AI in Enterprise Solutions",
        excerpt: "How generative AI is reshaping the way businesses approach automation and decision-making.",
        date: "Jan 05, 2026",
        readTime: "5 min read",
        category: "Artificial Intelligence",
        image: "from-blue-500 to-cyan-400"
    },
    {
        id: "nextjs-15-performance",
        title: "Optimizing Next.js 15 for Maximum Speed",
        excerpt: "Deep dive into React Server Components and advanced caching strategies for modern web apps.",
        date: "Dec 20, 2025",
        readTime: "8 min read",
        category: "Web Development",
        image: "from-purple-500 to-pink-400"
    },
    {
        id: "ui-ux-design-trends",
        title: "2026 Design Trends: Beyond Glassmorphism",
        excerpt: "Exploring the next wave of interactive design and immersive user experiences.",
        date: "Dec 12, 2025",
        readTime: "6 min read",
        category: "UI/UX Design",
        image: "from-orange-500 to-yellow-400"
    }
];

export default function BlogPage() {
    return (
        <main className="bg-dark text-white selection:bg-primary selection:text-black min-h-screen">
            <Head>
                <title>Blog | Kargav Innovations</title>
                <meta name="description" content="Latest insights on AI, web development, and digital innovation." />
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
                            Our <span className="text-gradient">Insights.</span>
                        </motion.h1>
                        <motion.p variants={fadeInUp} className="text-gray-400 text-lg md:text-xl">
                            Exploring the frontiers of technology, design, and digital engineering.
                        </motion.p>
                    </header>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogs.map((post, i) => (
                            <motion.article
                                key={post.id}
                                variants={fadeInUp}
                                whileHover={{ y: -10 }}
                                className="glass-card rounded-[2.5rem] overflow-hidden border border-white/5 flex flex-col h-full"
                            >
                                <div className={`h-48 bg-gradient-to-br ${post.image} opacity-80 relative`}>
                                    <div className="absolute inset-0 flex items-center justify-center p-8 text-white font-display font-bold text-2xl text-center">
                                        {post.title}
                                    </div>
                                </div>
                                <div className="p-8 flex flex-col flex-grow space-y-4">
                                    <div className="flex items-center gap-4 text-xs font-bold text-primary uppercase tracking-widest">
                                        <span>{post.category}</span>
                                    </div>
                                    <h3 className="text-2xl font-display font-bold leading-tight hover:text-primary transition-colors cursor-pointer line-clamp-2">
                                        {post.title}
                                    </h3>
                                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                    <div className="pt-4 mt-auto flex items-center justify-between text-gray-500 text-xs font-medium border-t border-white/5">
                                        <div className="flex items-center gap-2">
                                            <FiCalendar />
                                            <span>{post.date}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <FiClock />
                                            <span>{post.readTime}</span>
                                        </div>
                                    </div>
                                    <Link href={`/blog/${post.id}`} className="group inline-flex items-center gap-2 text-primary font-bold text-sm pt-2">
                                        Read More <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </motion.div>
            </div>

            <Footer />
        </main>
    );
}
