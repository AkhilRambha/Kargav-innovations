import { Project } from "@/types";

export const services = [
    {
        id: "web-development",
        title: "Web Development",
        desc: "Robust, scalable, and high-performance websites built with Next.js, React, and modern tech stacks.",
        longDesc: "We build enterprise-grade web applications that are fast, secure, and easier to manage. Our stack includes Next.js, React, Node.js, and modern CSS frameworks like Tailwind. Whether it's a simple corporate site or a complex SaaS platform, we deliver code that scales.",
        features: ["Custom Web Applications", "SaaS Development", "E-commerce Solutions", "PWA (Progressive Web Apps)", "API Integration"],
        icon: "FiMonitor",
        color: "from-blue-400 to-cyan-300",
        bgClass: "bg-blue-500"
    },
    {
        id: "mobile-app-development",
        title: "Mobile App Development",
        desc: "Native and cross-platform mobile applications for iOS and Android that offer seamless user experiences.",
        longDesc: "Reach customers on their favorite devices. We specialize in React Native and Flutter development to provide native-like performance with a single codebase, reducing time to market and maintenance costs.",
        features: ["iOS & Android Apps", "React Native & Flutter", "App Store Optimization", "Mobile UI/UX", "Maintenance & Support"],
        icon: "FiSmartphone",
        color: "from-purple-400 to-pink-300",
        bgClass: "bg-purple-500"
    },
    {
        id: "ai-machine-learning",
        title: "AI & Machine Learning",
        desc: "Intelligent solutions that automate processes, analyze data, and provide predictive insights.",
        longDesc: "Leverage the power of AI to transform your business. From chatbots (LLMs) to predictive analytics and computer vision, we help you integrate state-of-the-art AI models into your workflows.",
        features: ["LLM Integration", "Predictive Analytics", "Computer Vision", "Chatbots & Automation", "Data Science"],
        icon: "FiCpu",
        color: "from-green-400 to-emerald-300",
        bgClass: "bg-green-500"
    },
    {
        id: "ui-ux-design",
        title: "UI/UX Design",
        desc: "User-centric designs that are visually stunning and intuitive, ensuring maximum engagement.",
        longDesc: "Design is not just how it looks, but how it works. Our design process involves deep user research, wireframing, prototyping, and high-fidelity UI design to ensure your product delights users.",
        features: ["User Research", "Wireframing & Prototyping", "Design Systems", "Mobile & Web UI", "Interaction Design"],
        icon: "FiLayout",
        color: "from-orange-400 to-yellow-300",
        bgClass: "bg-orange-500"
    },
    {
        id: "cloud-integration",
        title: "Cloud Integration",
        desc: "Secure and scalable cloud infrastructure setup and management on AWS, Azure, and Google Cloud.",
        longDesc: "Migrate or build on the cloud with confidence. We architect secure, scalable, and cost-effective cloud environments on AWS, Azure, and GCP.",
        features: ["Cloud Migration", "DevOps & CI/CD", "AWS/Azure/GCP", "Serverless Architecture", "Security Audits"],
        icon: "FiCloud",
        color: "from-indigo-400 to-blue-300",
        bgClass: "bg-indigo-500"
    }
];

export const projects: Project[] = [
    {
        id: "fintech-dashboard",
        title: "FinTech Dashboard",
        category: "Web App",
        serviceId: "web-development",
        color: "bg-blue-600",
        image: "/images/finTech/Main.jpg",
        desc: "A comprehensive financial analytics dashboard handling millions of transactions in real-time.",
        longDesc: "This project involved building a sophisticated financial dashboard for a leading fintech startup. The goal was to provide real-time insights into transaction data, user behavior, and market trends. We implemented complex data visualizations and ensured high performance under heavy load.",
        techStack: ["Next.js", "TypeScript", "D3.js", "Tailwind CSS", "Node.js"],
        relatedImages: ["/images/finTech/Img1.png", "/images/finTech/Img2.png", "/images/finTech/Img3.png", "/images/finTech/Img4.png"]
    },
    {
        id: "ecommerce-mobile-app",
        title: "E-Commerce App",
        category: "Mobile App",
        serviceId: "mobile-app-development",
        color: "bg-purple-600",
        image: "images/e_commerce/Main.jpg",
        desc: "A high-conversion mobile shopping experience with AR product preview features.",
        longDesc: "We developed a cutting-edge e-commerce mobile application that leverages Augmented Reality to allow users to preview products in their own space. The app focus was on smooth transitions, intuitive navigation, and a seamless checkout process.",
        techStack: ["React Native", "Three.js", "Redux", "Firebase", "Stripe API"],
        relatedImages: ["/images/e_commerce/Img1.png", "/images/e_commerce/Img2.png", "/images/e_commerce/Img3.png", "/images/e_commerce/Img4.png"]
    },
    {
        id: "ai-image-generator",
        title: "AI Image Gen",
        category: "AI Solution",
        serviceId: "ai-machine-learning",
        color: "bg-emerald-600",
        image: "/images/AiImageGenerator/Main.avif",
        desc: "Generative AI tool for creators to produce high-fidelity assets in seconds.",
        longDesc: "This AI-powered tool allows designers and creators to generate high-quality images from text prompts. We integrated state-of-the-art diffusion models and built a user-friendly interface for prompt engineering and iterative generation.",
        techStack: ["React", "Python", "FastAPI", "Stable Diffusion", "AWS Lambda"],
        relatedImages: ["/images/AiImageGenerator/Img1.png", "/images/AiImageGenerator/Img2.png"]
    },
    {
        id: "corporate-portfolio",
        title: "Corp. Portfolio",
        category: "Web Dev",
        serviceId: "web-development",
        color: "bg-orange-600",
        image: "/images/CorporatePortfolio/Main.png",
        desc: "Award-winning corporate identity website with immersive WebGL animations.",
        longDesc: "A premium corporate portfolio designed to stand out. It features immersive WebGL scroll-triggered animations and a minimalist design language that reflects the brand's forward-thinking approach.",
        techStack: ["Gatsby", "Three.js", "GSAP", "Prismic CMS", "Styled Components"],
        relatedImages: ["/images/CorporatePortfolio/Img1.png", "/images/CorporatePortfolio/Img2.png"]
    },

    {
        id: "ux-redesign",
        title: "Travel App UX",
        category: "UI/UX",
        serviceId: "ui-ux-design",
        color: "bg-yellow-600",
        image: "/images/TravelApp/Main.png",
        desc: "Complete redesign of a travel booking flow increasing conversion by 40%.",
        longDesc: "This project focused on optimizing the user journey for a travel booking platform. Through extensive user research and A/B testing, we identified friction points and implemented a streamlined checkout and discovery flow.",
        techStack: ["Figma", "React", "Mixpanel", "Hotjar", "Storybook"],
        relatedImages: ["/images/TravelApp/Img1.png", "/images/TravelApp/Img2.png", "/images/TravelApp/Img3.png"]
    },
];

export const workshops = [
    {
        id: "full-stack-mastery",
        title: "Full Stack Mastery 2026",
        date: "COMING SOON",
        type: "Live Bootcamp",
        image: "/images/workshop1.jpg",
        desc: "Master Next.js 15, React Server Components, and Advanced TypeScript in this intensive 2-day workshop.",
        tags: ["Next.js", "TypeScript", "Tailwind"]
    },
    {
        id: "ai-integration",
        title: "Building AI Apps",
        date: "Mar 01, 2025",
        type: "Webinar",
        image: "/images/workshop2.jpg",
        desc: "Learn how to integrate LLMs (OpenAI, Anthropic) into your React applications for real-world use cases.",
        tags: ["AI", "LLMs", "LangChain"]
    }
];
