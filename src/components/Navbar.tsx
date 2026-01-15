import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
    { title: "About", href: "/about" },
    { title: "Services", href: "/services" },
    { title: "Workshops", href: "/workshops" },
    { title: "Work", href: "/projects" },
    { title: "Contact", href: "/contact" },
];

const mobileMenuVariants: Variants = {
    closed: { y: "-100%", transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } },
    open: { y: 0, transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } }
};

const linkVariants: Variants = {
    closed: { y: 30, opacity: 0 },
    open: (i: number) => ({
        y: 0,
        opacity: 1,
        transition: { delay: 0.2 + (i * 0.1), duration: 0.5, ease: [0.76, 0, 0.24, 1] }
    })
};

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-60 transition-all duration-300 ${isScrolled || isOpen ? "glass-nav py-4" : "bg-transparent py-6"}`}>
                <div className="container mx-auto px-4 flex justify-between items-center">
                    {/* Logo */}
                    <Link href="/" className="relative z-70 flex items-center gap-2" onClick={() => setIsOpen(false)}>
                        <Image
                            src="/logo-ki.png"
                            alt="Kargav Innovations Logo"
                            width={40}
                            height={40}
                            className="w-10 h-10 object-contain"
                        />
                        <span className="text-xl font-display font-bold tracking-tighter text-white">
                            KARGAV<span className="text-primary">  INNOVATIONS</span>
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((item) => (
                            <Link key={item.title} href={item.href} className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                                {item.title}
                            </Link>
                        ))}
                        <Link href="contact" className="px-5 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full text-sm font-bold transition-all hover:scale-105">
                            Get Started
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden relative z-70 w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white transition-colors hover:bg-white/10"
                    >
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </nav>

            {/* Full Screen Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        variants={mobileMenuVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        className="fixed inset-0 bg-dark/95 backdrop-blur-2xl z-50 flex flex-col items-center justify-start pt-32 md:hidden"
                    >
                        <div className="flex flex-col items-center gap-8">
                            {/* Logo in Mobile Menu */}
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mb-8"
                            >
                                <Image
                                    src="/logo-ki.png"
                                    alt="Kargav Innovations Logo"
                                    width={100}
                                    height={100}
                                    className="w-24 h-24 object-contain"
                                />
                            </motion.div>

                            {navLinks.map((item, i) => (
                                <motion.div custom={i} variants={linkVariants} key={item.title} className="overflow-hidden">
                                    <Link
                                        href={item.href}
                                        onClick={() => setIsOpen(false)}
                                        className="text-4xl font-display font-bold text-white hover:text-primary transition-colors block p-2"
                                    >
                                        {item.title}
                                    </Link>
                                </motion.div>
                            ))}

                            <motion.div variants={linkVariants} custom={5} className="mt-8">
                                <Link
                                    href="#contact"
                                    onClick={() => setIsOpen(false)}
                                    className="px-8 py-4 bg-white text-dark font-bold rounded-full text-lg shadow-xl shadow-white/10"
                                >
                                    Let&apos;s Talk
                                </Link>
                            </motion.div>
                        </div>

                        {/* Decorative Background Elements */}
                        <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
                        <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] pointer-events-none" />
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
