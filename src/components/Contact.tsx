import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/utils/animations";
import { FiMapPin, FiMail, FiPhone, FiLinkedin, FiInstagram, FiMessageSquare, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useState, FormEvent, useEffect } from "react";
import emailjs from "@emailjs/browser";

const contactInfo = [
    {
        icon: FiMapPin,
        title: "Visit Us",
        details: "Tadepalligudem, Andhra Pradesh, 534102",
        color: "text-blue-400"
    },
    {
        icon: FiMail,
        title: "Email Us",
        details: "kargav.innovations@gmail.com",
        color: "text-primary"
    },
    {
        icon: FiPhone,
        title: "Call Us",
        details: "+91 79952 34369",
        color: "text-secondary"
    }
];

// EmailJS Configuration
const EMAILJS_SERVICE_ID = "service_aapvybs";
const EMAILJS_PUBLIC_KEY = "_Qipy4Lsld81Lg6CI";
const EMAILJS_TEMPLATE_ID = "template_e3it1r9"; // Email to user

const Contact = () => {
    // Initialize EmailJS
    useEffect(() => {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }, []);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });
    const [isLoading, setIsLoading] = useState(false);
    const [notification, setNotification] = useState<{
        type: "success" | "error" | null;
        message: string;
    }>({ type: null, message: "" });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Validation
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            setNotification({
                type: "error",
                message: "Please fill in all fields"
            });
            setTimeout(() => setNotification({ type: null, message: "" }), 5000);
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setNotification({
                type: "error",
                message: "Please enter a valid email address"
            });
            setTimeout(() => setNotification({ type: null, message: "" }), 5000);
            return;
        }

        setIsLoading(true);

        try {
            // Send confirmation email to user
            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                {
                    user_name: formData.name,
                    user_email: formData.email,
                    user_subject: formData.subject,
                    user_message: formData.message,
                    company_name: "Kargav Innovations"
                },
                EMAILJS_PUBLIC_KEY
            );

            setNotification({
                type: "success",
                message: "Message sent successfully! Check your email for confirmation."
            });

            // Clear form
            setFormData({
                name: "",
                email: "",
                subject: "",
                message: ""
            });

            setTimeout(() => setNotification({ type: null, message: "" }), 5000);
        } catch (error: unknown) {
            console.error("EmailJS Error:", error);

            // Extract error message
            let errorMessage = "Failed to send message. Please try again or contact us directly.";

            if (error && typeof error === 'object') {
                if ('text' in error && typeof error.text === 'string') {
                    errorMessage = `Error: ${error.text}`;
                } else if ('message' in error && typeof error.message === 'string') {
                    errorMessage = `Error: ${error.message}`;
                }
            }

            setNotification({
                type: "error",
                message: errorMessage
            });
            setTimeout(() => setNotification({ type: null, message: "" }), 5000);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

            {/* Notification Toast */}
            {notification.type && (
                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -50 }}
                    className={`fixed top-8 right-8 z-50 px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 ${notification.type === "success"
                        ? "bg-green-500/90 text-white"
                        : "bg-red-500/90 text-white"
                        }`}
                >
                    {notification.type === "success" ? (
                        <FiCheckCircle className="text-2xl" />
                    ) : (
                        <FiAlertCircle className="text-2xl" />
                    )}
                    <p className="font-bold">{notification.message}</p>
                </motion.div>
            )}

            <div className="container mx-auto px-4 md:px-24 relative z-10">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid lg:grid-cols-2 gap-16 items-start"
                >
                    {/* Left Side: Contact Info */}
                    <div className="space-y-12">
                        <motion.div variants={fadeInUp} className="space-y-6">
                            <h2 className="text-4xl md:text-6xl font-display font-black leading-tight">
                                Let&apos;s build <br />
                                <span className="text-gradient">something great.</span>
                            </h2>
                            <p className="text-gray-400 text-lg md:text-xl max-w-md">
                                Have a project in mind? Looking for a long-term tech partner? We&apos;re just a message away.
                            </p>
                        </motion.div>

                        <div className="space-y-8">
                            {contactInfo.map((item, i) => (
                                <motion.div
                                    key={i}
                                    variants={fadeInUp}
                                    className="flex gap-6 group"
                                >
                                    <div className={`w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl transition-all duration-300 group-hover:scale-110 group-hover:border-primary/50 ${item.color}`}>
                                        <item.icon />
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="text-white font-bold text-lg">{item.title}</h3>
                                        <p className="text-gray-400 leading-relaxed font-medium">{item.details}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Social Links */}
                        <motion.div variants={fadeInUp} className="pt-8">
                            <p className="text-white font-bold mb-4 uppercase tracking-widest text-xs">Follow Us</p>
                            <div className="flex gap-4">
                                {[
                                    { icon: FaWhatsapp, href: "https://wa.me/917995234369" },
                                    { icon: FiLinkedin, href: "https://www.linkedin.com/company/kargav-innovations/" },
                                    { icon: FiInstagram, href: "https://www.instagram.com/kargav_innovations" }
                                ].map((social, i) => (
                                    <a
                                        key={i}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/50 transition-all duration-300"
                                    >
                                        <social.icon className="text-xl" />
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Side: Contact Form */}
                    <motion.div
                        variants={fadeInUp}
                        className="glass-card p-8 md:p-12 rounded-[2.5rem] border border-white/5 shadow-2xl relative"
                    >
                        <div className="absolute -top-6 -right-6 w-20 h-20 bg-primary/20 rounded-full blur-2xl animate-pulse" />

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all text-white placeholder-gray-600 focus:bg-white/10"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all text-white placeholder-gray-600 focus:bg-white/10"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Subject</label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="Project Inquiry"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all text-white placeholder-gray-600 focus:bg-white/10"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Message</label>
                                <textarea
                                    rows={4}
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell us about your project..."
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all text-white placeholder-gray-600 resize-none focus:bg-white/10"
                                />
                            </div>
                            <motion.button
                                type="submit"
                                disabled={isLoading}
                                whileHover={{ scale: isLoading ? 1 : 1.02 }}
                                whileTap={{ scale: isLoading ? 1 : 0.98 }}
                                className={`w-full py-5 bg-primary text-black rounded-2xl font-black text-lg shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-2 group ${isLoading ? "opacity-70 cursor-not-allowed" : "hover:bg-white"
                                    }`}
                            >
                                {isLoading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        Send Message
                                        <FiMessageSquare className="group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </motion.button>
                        </form>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};
export default Contact;


