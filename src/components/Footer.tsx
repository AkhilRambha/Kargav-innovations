import { useState, useEffect } from "react";
import { FaLinkedin, FaInstagram, FaArrowUp, FaPaperPlane, FaWhatsapp, FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const Footer = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const footerLinks = [
        {
            title: "Company",
            links: [
                { name: "About Us", href: "/about" },
                { name: "Services", href: "/services" },
                { name: "Projects", href: "/projects" },
                { name: "Contact", href: "/contact" },
            ],
        },
        {
            title: "Resources",
            links: [
                { name: "Blog", href: "/blog" },
                { name: "FAQ", href: "/faq" },
                { name: "Support", href: "/support" },
                { name: "Privacy Policy", href: "/privacy" },
            ],
        },
    ];
    const socialLinks = [
        { Icon: FaWhatsapp, href: "https://wa.me/917995234369", label: "WhatsApp" },
        { Icon: FaLinkedin, href: "https://www.linkedin.com/company/kargav-innovations/", label: "LinkedIn" },
        { Icon: FaInstagram, href: "https://www.instagram.com/kargav_innovations?igsh=OTk3N2VoeWxvdWUz", label: "Instagram" },
    ];

    return (
        <footer className="pt-24 pb-12 relative border-t border-white/5 bg-dark overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

            <div className="container mx-auto px-4 md:px-24 relative z-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 mb-20">
                    {/* Brand Info */}
                    <div className="space-y-6 col-span-2 lg:col-span-1">
                        <Link href="/" className="flex items-center justify-center md:justify-start gap-3 text-3xl font-display font-black tracking-tighter hover:text-primary transition-colors">
                            <Image
                                src="/logo-ki.png"
                                alt="Kargav Innovations Logo"
                                width={32}
                                height={32}
                                className="w-8 h-8 object-contain"
                            />
                            <span className="text-primary">KARGAV</span>
                        </Link>


                        <div className="space-y-3 text-sm text-gray-400 flex flex-col items-center md:items-start text-center md:text-left">
                            <div className="flex items-start gap-3 justify-center md:justify-start">
                                <FaMapMarkerAlt className="mt-1 text-primary shrink-0" />
                                <span>Tadepalligudem, <br />Andhra Pradesh, 534102</span>
                            </div>
                            <div className="flex items-center gap-3 justify-center md:justify-start">
                                <FaEnvelope className="text-primary shrink-0" />
                                <span>kargav.innovations@gmail.com  </span>
                            </div>
                            <div className="flex items-center gap-3 justify-center md:justify-start">
                                <FaPhone className="text-primary shrink-0" />
                                <span>+91 79952 34369</span>
                            </div>
                        </div>

                        <div className="flex gap-4 justify-center md:justify-start">
                            {socialLinks.map((social, i) => (
                                <Link
                                    key={i}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/50 transition-all duration-300"
                                >
                                    <social.Icon />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    {footerLinks.map((section, idx) => (
                        <div key={idx} className="space-y-6 flex flex-col items-center md:items-start text-center md:text-left">
                            <h4 className="text-white font-bold uppercase tracking-widest text-xs">{section.title}</h4>
                            <ul className="space-y-4">
                                {section.links.map((link, i) => (
                                    <li key={i}>
                                        <Link href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm font-medium">
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Newsletter */}
                    <div className="space-y-6 flex flex-col items-center md:items-start text-center md:text-left col-span-2 lg:col-span-1">
                        <h4 className="text-white font-bold uppercase tracking-widest text-xs">Newsletter</h4>
                        <p className="text-gray-400 text-sm">Stay updated with our latest insights and digital innovation news.</p>
                        <div className="relative w-full max-w-sm">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-primary/50 transition-colors"
                            />
                            <button className="absolute right-2 top-1.5 w-8 h-8 rounded-lg bg-primary text-black flex items-center justify-center hover:bg-white transition-colors">
                                <FaPaperPlane className="text-xs" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-500 text-xs font-medium">
                        © {mounted ? new Date().getFullYear() : "2025"} Kargav Innovations. Crafted with precision in digital space.
                    </p>

                    <button
                        onClick={scrollToTop}
                        aria-label="Back to top"
                        className="p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-all duration-300 group hover:scale-110"
                    >
                        <FaArrowUp className="text-gray-400 group-hover:text-primary transition-colors" />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
