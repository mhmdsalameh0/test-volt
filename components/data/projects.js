export const defaultProjectDetails = {
    detailsImage: "/assets/img/project/details.jpg",
    summary:
        "A large-scale low voltage installation project featuring a 4000A Main Bus Bar system. We utilized Eaton xEnergy technology to create a robust and safe power infrastructure for the facility. Et consequat enim laoreet et. Nulla sit amet nisi dapibus, gravida turpis sit amet, accumsan nisl. Fusce vel semper risus. Morbi congue eros sagittis, sodales turpis venenatis, iaculis dui. Proin ac purus sed nibh dapibus neque.",
    info: {
        client: "PETCO",
        category: "Installation & Commissioning",
        location: "Kab Elias, Lebanon",
    },
    challengeTitle: "Our Challenge",
    challenge:
        "The challenge was to engineer a complex 22-cubicle switchboard (Form 3b) that seamlessly integrates multiple power sources. The system required precise synchronization for generators and transformers, along with solar totalizing capabilities.",
    highlights: [
        "4000A Main Bus Bar Capacity",
        "22 xEnergy Cubicles Installed",
        "Generator & Transformer Synchronization",
        "Solar Power Totalizing & ATS",
        "Branding and design Identity",
        "Web site Marketing Solutions",
    ],
    resultTitle: "The Result of Project",
    result:
        "Voltware successfully delivered a fully operational power management system. The installation provides seamless switching between grid, generator, and solar power, ensuring continuous uptime and compliance with international safety standards.",
    gallery: ["/assets/img/project/details-2.jpg", "/assets/img/project/details-3.jpg"],
};

export const projects = [
    {
        slug: "installation",
        title: "Installation",
        category: "Services",
        image: "/assets/img/project/01.jpg",
        featured: true,
    },
    {
        slug: "maintenance",
        title: "Maintenance",
        category: "Services",
        image: "/assets/img/project/02.jpg",
        featured: true,
    },
    {
        slug: "lv-solutions",
        title: "LV Solutions",
        category: "Solution",
        image: "/assets/img/project/03.jpg",
        featured: true,
    },
    {
        slug: "mv-solutions",
        title: "MV Solutions",
        category: "Solutions",
        image: "/assets/img/project/04.jpg",
        featured: true,
    },
    {
        slug: "design",
        title: "Design",
        category: "Process",
        image: "/assets/img/project/10.jpg",
        featured: true,
    },
    {
        slug: "microgrid",
        title: "Microgrid",
        category: "Innovation",
        image: "/assets/img/project/11.jpg",
        featured: true,
    },
    {
        slug: "banque-du-liban",
        title: "Banque Du Liban",
        category: "Technology",
        image: "/assets/img/project/01.jpg",
    },
    {
        slug: "lebanese-red-cross",
        title: "Lebanese Red Cross",
        category: "Healthcare",
        image: "/assets/img/project/02.jpg",
    },
    {
        slug: "petco-facilities",
        title: "PETCO Facilities",
        category: "Industrial",
        image: "/assets/img/project/03.jpg",
    },
    {
        slug: "srm-refinery-cameroon",
        title: "SRM Refinery Cameroon",
        category: "International",
        image: "/assets/img/project/04.jpg",
    },
    {
        slug: "software-development",
        title: "Software Development",
        category: "Technology",
        image: "/assets/img/project/05.jpg",
    },
    {
        slug: "analytic-solutions",
        title: "Analytic Solutions",
        category: "Technology",
        image: "/assets/img/project/06.jpg",
    },
    {
        slug: "design-solutions",
        title: "Design Solutions",
        category: "Solutions",
        image: "/assets/img/project/07.jpg",
    },
];

export function getProjectBySlug(slug) {
    return projects.find((project) => project.slug === slug);
}
