import { motion } from "framer-motion";

const testimonials = [
    {
        name: "Ramakrishna Garu",
        role: "Owner, Sri Venkateswara Electronics",
        text: "Kargav Innovations completely transformed our business digitally. Their attention to detail and support were excellent."
    },
    {
        name: "Sudhakar Reddy",
        role: "Managing Director, Reddy Super Market",
        text: "The team delivered our mobile application ahead of schedule. Very professional and reliable service."
    },
    {
        name: "Lakshmi Devi",
        role: "Founder, Lakshmi Tailoring & Boutique",
        text: "The design quality is outstanding and very user-friendly. Our customers are really happy with the experience."
    },
    {
        name: "Srinivas Naidu",
        role: "Owner, Naidu Hardware Stores",
        text: "Smooth website performance and clean design. It helped us attract more customers and grow our business."
    },
    {
        name: "Amit Sharma",
        role: "Director, Sharma Traders & Distributors",
        text: "Excellent service and clear communication throughout the project. The final delivery exceeded our expectations."
    },
    {
        name: "Pooja Verma",
        role: "Co-Founder, Verma Fashion House",
        text: "Professional team with creative ideas. They helped us build a strong online presence for our brand."
    }
];


const Testimonials = () => {
    // Duplicate for marquee effect
    const marqueeTestimonials = [...testimonials, ...testimonials, ...testimonials];

    return (
        <section className="py-24 overflow-hidden relative">
            <div className="container mx-auto px-4 mb-12 text-center">
                <h2 className="text-4xl font-display font-bold">Client <span className="text-gradient">Stories</span></h2>
            </div>

            <div className="relative flex w-full">
                <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-linear-to-r from-dark to-transparent" />
                <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-linear-to-l from-dark to-transparent" />

                <motion.div
                    className="flex gap-8 whitespace-nowrap"
                    animate={{ x: [0, -2000] }}
                    transition={{ ease: "linear", duration: 40, repeat: Infinity }}
                >
                    {marqueeTestimonials.map((t, i) => (
                        <div key={i} className="glass-card p-8 rounded-2xl w-[400px] whitespace-normal flex-shrink-0 border border-white/5">
                            <p className="text-lg text-gray-300 italic mb-6">&quot;{t.text}&quot;</p>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary" />
                                <div>
                                    <h4 className="font-bold">{t.name}</h4>
                                    <p className="text-sm text-gray-500">{t.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};
export default Testimonials;
