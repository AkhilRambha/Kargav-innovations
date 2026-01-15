export interface Service {
    id: string;
    title: string;
    desc: string;
    longDesc: string;
    features: string[];
    icon: string;
    color: string;
    bgClass: string;
}

export interface Project {
    id: string;
    title: string;
    category: string;
    serviceId: string;
    color: string;
    image: string;
    desc: string;
    longDesc: string;
    techStack: string[];
    relatedImages: string[];
}

export interface Workshop {
    id: string;
    title: string;
    date: string;
    type: string;
    image: string;
    desc: string;
    tags: string[];
}
