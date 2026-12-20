import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  tcs,
  intelligence,
  sun,
  snowbotix,
  payment,
  intelligence2,
  rental
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Software Architect",
    icon: web,
  },
  {
    title: "Full Stack Developer",
    icon: mobile,
  },
  {
    title: "Cloud & DevOps Engineer",
    icon: backend,
  },
  {
    title: "Edge & Robotics Software",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Software Architect & Sole Developer",
    company_name: "Snowbotix",
    icon: snowbotix,
    iconBg: "#E6DEDD",
    date: "July 2025 - Present",
    points: [
      "Sole architect, developer and operator of FleetX, an enterprise multi-tenant SaaS for autonomous robot fleets, covering UI/UX, backend, edge robotics, cloud infrastructure and security.",
      "Built a TypeScript monorepo (React + Vite, Express + Prisma, PostgreSQL + TimescaleDB) with 46+ API routers and 270+ domain services for missions, tasks, assets, contracts and Proof-of-Service.",
      "Designed permission-based RBAC with company-scoped tenancy and a privilege-escalation ceiling; an automated tenant-isolation audit ran 934 cross-tenant requests with 0 leaks.",
      "Built a no-code automation rule builder for notifications and a GIS mission-mapping editor that generates zone layouts and coverage plans for snow-clearing robots.",
      "Designed the MQTT/EMQX edge messaging layer and on-robot software on Raspberry Pi (telemetry) and NVIDIA Jetson (WebRTC video via GStreamer + Janus).",
      "Run dev, UAT and production on Oracle Cloud with Docker, NGINX/TLS, Cloudflare Pages and GitHub Actions CI/CD, plus self-hosted error tracking (GlitchTip) and an auto-recovery watchdog.",
      "Led security compliance (NIST CSF 2.0 program, security policies, SOC 2 readiness) and vendor security reviews while onboarding enterprise customers such as Denver International Airport and Sodexo.",
    ],
  },
  {
    title: "Full Stack Developer",
    company_name: "Tata Consultancy Services",
    icon: tcs,
    iconBg: "#383E56",
    date: "September 2022 - July 2025",
    points: [
      "Built and maintained a scalable microfrontend based component library to improve UI consistency and reduce development time by 30%, integrating React.js, Next.js, and Angular.",
      "Optimized frontend & backend performance with code splitting, lazy loading, caching strategies and database indexing, improving CLS from 1.2 to 0.04 and LCP from 2.9s to 2s.",
      "Developed RESTful APIs and GraphQL endpoints using Node.js, Express.js, Java Springboot, Hono, and Apollo GraphQL, and designed MongoDB and PostgreSQL schemas with Mongoose and Prisma ORM.",
      "Set up monitoring with New Relic and AWS CloudWatch, managed CI/CD pipelines, and deployed Docker & Kubernetes workloads on AWS.",
    ],
},
  {
    title: "Founder and CEO",
    company_name: "IntElligence Tech Solutions",
    icon: intelligence,
    iconBg: "#000000",
    date: "July 2022 - Present",
    points: [
      "As founder and CEO, I lead IntElligence Tech Solutions in creating cutting-edge web applications, staying ahead of industry trends.",
      "I oversee the entire development process, ensuring top-quality code and seamless, responsive applications using the latest technologies.",
      "I translate client needs into robust, user-friendly applications, delivering custom solutions that drive growth and engagement.",
      "Under my leadership, we've launched numerous high-impact web applications, improving efficiency and generating significant ROI for clients.",
    ],
  },
  {
    title: "Software Developer Intern",
    company_name: "Sun Mobility",
    icon: sun,
    iconBg: "#E6DEDD",
    date: "March 2022 - August 2022",
    points: [
      "Implemented JWT based authentication, OAuth, and role-based access control (RBAC) for secure user management.",
      "Improved API response times by optimizing GraphQL queries, caching strategies, and database indexing, reducing latency and improving scalability.",
      "Wrote and executed unit and integration tests using JUnit, Jest, React Testing Library, and Postman, ensuring 90%+ test coverage.",
    ],
  },
  // {
  //   title: "Full stack Developer",
  //   company_name: "Meta",
  //   icon: meta,
  //   iconBg: "#E6DEDD",
  //   date: "Jan 2023 - Present",
  //   points: [
  //     "Developing and maintaining web applications using React.js and other related technologies.",
  //     "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
  //     "Implementing responsive design and ensuring cross-browser compatibility.",
  //     "Participating in code reviews and providing constructive feedback to other developers.",
  //   ],
  // },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Jaser proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Jaser does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Jaser optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "FleetX - Robot Fleet SaaS",
    description:
      "Enterprise multi-tenant platform for Snowbotix autonomous robots: real-time telemetry over MQTT, mission planning on maps, task automation, Proof-of-Service reports and permission-based RBAC, running in production on Oracle Cloud for enterprise customers.",
    tags: [
      {
        name: "typescript",
        color: "blue-text-gradient",
      },
      {
        name: "postgresql",
        color: "green-text-gradient",
      },
      {
        name: "mqtt",
        color: "pink-text-gradient",
      },
      {
        name: "oci",
        color: "green-text-gradient",
      },
    ],
    image: snowbotix,
    source_code_link: "https://github.com/syedahmedullah14",
  },
  {
    name: "Payment App",
    description:
      // "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
      "A full-featured web application developed using the MERN stack, designed to simulate the functionality of PayTM. This app supports user registration, authentication, and secure banking transactions. Built with modern tools and technologies such as React with Vite, Tailwind CSS for styling.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "express.js",
        color: "pink-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: payment,
    source_code_link: "https://github.com/syedahmedullah14/PayTM-Project",
  },
  {
    name: "Company Portfolio",
    description:
      "Built a responsive portfolio using ReactJS, leveraging components and state management for a seamless user experience across devices. Developed a feature for dynamic theme changes, enhancing user engagement by allowing personalization of background and foreground colors through efficient state management.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "bootsrap5",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: intelligence2,
    source_code_link: "https://int-elligence.co.uk/",
  },
  {
    name: "Rental Management System",
    description:
      "Developed a robust system for a construction equipment company to manage customer records, including transaction history, products, suppliers, and rental records, ensuring secure and efficient data storage and retrieval. Integrated a billing and invoicing system, allowing for accurate and streamlined financial transactions.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "express.js",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
      {
        name: "aws",
        color: "green-text-gradient",
      },
    ],
    image: rental,
    source_code_link: "https://github.com/syedahmedullah14",
  },
];

export { services, technologies, experiences, testimonials, projects };
