import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/utils/animations";

export default function PrivacyPage() {
    return (
        <main className="bg-dark text-white selection:bg-primary selection:text-black min-h-screen">
            <Head>
                <title>Privacy Policy | Kargav Innovations</title>
                <meta name="description" content="Kargav Innovations Privacy Policy and Data Protection guidelines." />
            </Head>
            <Navbar />

            <div className="pt-32 pb-20 container mx-auto px-4 md:px-24">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer}
                    className="max-w-4xl mx-auto space-y-12"
                >
                    <header className="text-left space-y-4 border-b border-white/10 pb-12">
                        <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-display font-black">
                            Privacy <span className="text-gradient">Policy.</span>
                        </motion.h1>
                        <motion.p variants={fadeInUp} className="text-gray-400 text-lg">
                            Last updated: January 08, 2026
                        </motion.p>
                    </header>

                    <motion.div variants={fadeInUp} className="prose prose-invert max-w-none space-y-10 text-gray-300 leading-relaxed text-base md:text-lg">
                        <section className="space-y-4">
                            <h2 className="text-2xl font-display font-bold text-white uppercase tracking-wider">1. Information We Collect</h2>
                            <p>
                                We collect information that you provide directly to us, such as when you create an account, subscribe to our newsletter, or contact us for support. This may include your name, email address, company name, and any other information you choose to provide.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-display font-bold text-white uppercase tracking-wider">2. How We Use Your Information</h2>
                            <p>
                                We use the information we collect to provide, maintain, and improve our services, to respond to your inquiries, and to send you technical notices, updates, and support messages.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-display font-bold text-white uppercase tracking-wider">3. Data Security</h2>
                            <p>
                                We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-display font-bold text-white uppercase tracking-wider">4. Third-Party Services</h2>
                            <p>
                                We may use third-party services for analytics, payment processing, and communication. These third parties have their own privacy policies and we recommend you review them.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-display font-bold text-white uppercase tracking-wider">5. Contact Us</h2>
                            <p>
                                If you have any questions about this Privacy Policy, please contact us at <a href="mailto:kargav.innovations@gmail.com" className="text-primary hover:underline">kargav.innovations@gmail.com</a>.
                            </p>
                        </section>
                    </motion.div>
                </motion.div>
            </div>

            <Footer />
        </main>
    );
}
