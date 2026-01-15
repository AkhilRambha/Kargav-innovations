import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/utils/animations";
import { FiPlus, FiMinus } from "react-icons/fi";
import Link from "next/link";

const faqs = [
    {
        question: "What industries does Kargav Innovations specialize in?",
        answer: "We specialize in building solutions for startups and enterprises across Fintech, E-commerce, Healthcare, and AI-driven sectors. Our expertise is in complex web and mobile ecosystems."
    },
    {
        question: "How long does a typical project take?",
        answer: "Project timelines vary based on complexity. A standard MVP (Minimum Viable Product) usually takes 6-10 weeks, while larger enterprise platforms may take 3-6 months. We prioritize agile delivery to get you to market faster."
    },
    {
        question: "What is your tech stack?",
        answer: "We primarily work with Next.js, React, TypeScript, and Tailwind CSS for web. For mobile, we use React Native and Flutter. Our backend expertise includes Node.js, Python, and various cloud infrastructures like AWS and Azure."
    },
    {
        question: "Do you provide post-launch support?",
        answer: "Yes, we offer various support and maintenance packages to ensure your product remains secure, updated, and high-performing as your business scales."
    },
    {
        question: "How do we get started?",
        answer: "Simply click 'Get Started' or contact us through our form. We'll schedule a discovery call to understand your vision, requirements, and timeline."
    }
];

const FAQItem = ({ faq, isOpen, toggle }: { faq: any, isOpen: boolean, toggle: () => void }) => {
    return (
        <div className="border-b border-white/5 last:border-0">
            <button
                onClick={toggle}
                className="w-full py-6 flex items-center justify-between text-left group"
            >
                <span className={`text-lg md:text-xl font-bold transition-colors ${isOpen ? 'text-primary' : 'text-white'}`}>
                    {faq.question}
                </span>
                <span className={`p-2 rounded-full border transition-all duration-300 ${isOpen ? 'border-primary/50 bg-primary/10 text-primary' : 'border-white/10 text-gray-500 group-hover:text-white'}`}>
                    {isOpen ? <FiMinus /> : <FiPlus />}
                </span>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <p className="pb-6 text-gray-400 leading-relaxed text-base md:text-lg">
                            {faq.answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default function FAQ({ showTitle = true, limit = 5 }: { showTitle?: boolean, limit?: number }) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const displayedFaqs = faqs.slice(0, limit);

    return (
        <section className="py-24 container mx-auto px-4 md:px-24">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="max-w-4xl mx-auto space-y-16"
            >
                {showTitle && (
                    <header className="text-center space-y-4">
                        <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-display font-black">
                            Common <span className="text-gradient">Questions.</span>
                        </motion.h2>
                        <motion.p variants={fadeInUp} className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
                            Everything you need to know about working with us to build your next digital masterpiece.
                        </motion.p>
                    </header>
                )}

                <motion.div variants={fadeInUp} className="glass-card rounded-[3rem] p-8 md:p-12 border border-white/5 shadow-2xl">
                    {displayedFaqs.map((faq, i) => (
                        <FAQItem
                            key={i}
                            faq={faq}
                            isOpen={openIndex === i}
                            toggle={() => setOpenIndex(openIndex === i ? null : i)}
                        />
                    ))}
                </motion.div>

                {!showTitle && (
                    <motion.div variants={fadeInUp} className="text-center pt-8">
                        <Link href="/faq" className="text-primary hover:text-white transition-colors font-bold flex items-center justify-center gap-2">
                            View All FAQs <span>→</span>
                        </Link>
                    </motion.div>
                )}
            </motion.div>
        </section>
    );
}
