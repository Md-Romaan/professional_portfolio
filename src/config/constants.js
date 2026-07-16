export const PERSONAL_INFO = {
    name: "Md Romaan",
    github: "https://github.com/Md-Romaan",
    linkedin: "https://www.linkedin.com/in/md-romaan-6958bb245/",
    email: "mohammadromaan2806@gmail.com",
    phone: "+917975001560",
    location: "Kalaburagi, Karnataka, India",
    degree: "B.E (Computer Science & Engineering)"
};

export const EDUCATION = {
    university: "Visvesvaraya Technological University (VTU)",
    location: "Belagavi, Karnataka, India",
    degree: "Bachelor of Engineering (B.E.)",
    major: "Computer Science & Engineering",
    duration: "2018 - 2022",
    logo: "https://vtu.ac.in/wp-content/uploads/2019/03/logo.png"
};

export const SKILLS = [
    {
        category: "Front-End",
        items: ["HTML", "CSS", "JavaScript", "Bootstrap", "Tailwind CSS", "React JS", "Redux Toolkit", "Redux Persist", "Next.js", "React Native Expo", "EAS (Expo Application Services)"]
    },
    {
        category: "Back-End",
        items: ["Node.js", "TypeScript", "Express.js", "REST APIs", "Java", "Spring Boot", "Hibernate", "Spring Data JPA", "Python", "Socket programming", "Generative AI Integration", "Cloudflare R2 (S3)", "Payment Gateways"]
    },
    {
        category: "Database",
        items: ["MongoDB", "Mongoose (ORM)", "SQL", "Database Modeling", "Schema Design"]
    },
    {
        category: "Version Control & Tools",
        items: ["Git", "GitHub", "Postman", "VS Code", "Eclipse IDE", "Cursor", "Antigravity", "Claude"]
    },
    {
        category: "Deployment",
        items: ["VPS (Virtual Private Server)", "NGINX", "PM2", "Load Balancing", "Docker", "Linux", "Android App Publishing (Play Store)", "CI/CD (GitHub Actions)"]
    }
];

export const PROJECTS = [
    {
        title: "Logistics Management System",
        details: [
            "Developed the frontend using React.js and implemented RESTful APIs with Node.js and Express.js.",
            "Utilized MongoDB as the database and Mongoose as the ODM.",
            "Automated data management by processing file uploads in XLSX format from third-party vendors, performing calculations, and generating analytics for overall data insights.",
            "Deployed the application on a VPS using PM2 and NGINX."
        ],
        tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "VPS", "NGINX", "PM2", "XLSX"]
    },
    {
        title: "Rental Management for Construction Material",
        details: [
            "Designed and developed a full-stack web application using the MERN stack to manage construction material data, including product inventory, users, customers, branches, and rental records.",
            "Ensured efficient deployment on a VPS with PM2 and NGINX."
        ],
        tech: ["MERN Stack", "React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "VPS", "NGINX", "PM2"]
    },
    {
        title: "Inventory Management SaaS Platform",
        details: [
            "Multi-Branch POS & Inventory SaaS: Developed a full-stack (MERN) SaaS platform managing multi-branch inventory, real-time Point of Sale (POS) operations, billing, and expense tracking.",
            "Key Integrations & Utilities: Built features for QR/barcode scanning, automated invoice PDF generation, and Excel data import/export with global state management via Redux Toolkit.",
            "Role-Based Controls & Security: Implemented secure JWT authentication and role-based permissions to isolate data and controls across branches and tenant accounts."
        ],
        tech: ["MERN Stack", "Redux Toolkit", "JWT", "QR/Barcode", "PDF Generation", "Excel Import/Export"]
    },
    {
        title: "School Management System",
        details: [
            "Currently developing a centralized school management system using the MERN stack to streamline operations across multiple schools.",
            "Worked on React Native Expo for student interface to develop android application."
        ],
        tech: ["MERN Stack", "React Native", "Expo", "Android Development"]
    },
    {
        title: "Freezones Data Management in UAE",
        details: [
            "Developed a comprehensive full-stack web application using the MERN stack along with Redux Toolkit and Tailwind CSS for managing data related to UAE freezones, regions, facilities, and licenses.",
            "Designed and implemented a scalable backend using Node.js, Express.js, and MongoDB with Mongoose for efficient data modeling and retrieval."
        ],
        tech: ["MERN Stack", "Redux Toolkit", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Mongoose"]
    },
    {
        title: "Spa SaaS based Web Application",
        details: [
            "Multi-Tenant & Role-Based Access Control (RBAC): Designed and developed a multi-tenant platform with secure routing for multiple user roles (SUPER_ADMIN, ADMIN, and EMPLOYEE), enabling branch isolation, central dashboard analytics, and granular permissions management.",
            "Lead Conversion & Appointment Scheduling Pipeline: Built an end-to-end booking flow including a public lead acquisition page, real-time appointment scheduling, calendar allocation with staff assignment, and an internal lead tracking board to improve customer conversion.",
            "Service Catalog & Invoicing Engine: Implemented dynamic management of services and categories alongside an automated billing system that generates and displays detailed customer invoices (/view-invoice/:id) for services rendered."
        ],
        tech: ["Multi-Tenancy", "RBAC", "Appointment Scheduling", "Staff Allocation", "Invoicing Engine", "MERN Stack"]
    },
    {
        title: "Import Export Data Management",
        details: [
            "Developed customized full stack web application for Managing the import export invoicing, quotations, billing, packaging, notification alerts system."
        ],
        tech: ["MERN Stack", "Invoicing", "Quotations", "Billing", "Notifications"]
    },
    {
        title: "AI-Driven Multi-Vendor E-Commerce Platform",
        details: [
            "Full-Stack Mobile Ecosystem: Built a high-performance app using React Native (Expo), TypeScript, and Node.js/Express, featuring User, Vendor, Delivery Agent and Admin interfaces with role-based access.",
            "AI & Image Processing: Developed a server-side pipeline using Sharp and @imgly for AI Background Removal, WebP compression, automating media management for 1000+ products, AI Image Enhancer & Studio Lighting effects.",
            "Real-Time & Notifications: Implemented Socket.io for live synchronization and Expo Server SDK for push notifications, integrated with Node-cron for automated tasks.",
            "Advanced Features: Integrated Google Maps API for location tracking, Google OAuth, Speech Recognition, and XLSX for data exports/reports.",
            "State & Performance: Utilized Redux Toolkit (RTK), Redux Persist, and Axios for complex data flow, with Sentry for error monitoring and Native-Wind for responsive styling.",
            "Infrastructure: Managed MongoDB (Mongoose) database architecture and AWS S3/Local Storage for media, deploying via EAS (Expo Application Services)."
        ],
        tech: ["React Native", "Expo", "TypeScript", "Node.js", "AI Integration", "Sharp", "Socket.io", "Google Maps API", "AWS S3", "EAS"]
    }
];

export const SAAS_MODULES = [
    { name: "POS (Point of Sale)", desc: "Interface for processing direct, immediate sales.", icon: "FaCashRegister" },
    { name: "Customer Management", desc: "Register and track client information.", icon: "FaUsers" },
    { name: "Product & Inventory Management", desc: "Manage active inventory and organize items using Categories.", icon: "FaBoxes" },
    { name: "Sales & Billing", desc: "Generate estimates via Quotations and manage billing through Invoices.", icon: "FaFileInvoiceDollar" },
    { name: "Procurement & Financials", desc: "Track incoming stock via Purchases and monitor business costs via Expenses.", icon: "FaCoins" },
    { name: "Returns Processing", desc: "Handle customer Refunds and product Exchanges.", icon: "FaUndo" },
    { name: "Reporting", desc: "Access analytics and detailed system reports.", icon: "FaChartBar" },
    { name: "General Settings", desc: "Configure overarching system preferences.", icon: "FaSlidersH" }
];

export const AI_COMMERCE_MODULES = [
    { name: "Full-Stack Mobile Ecosystem", desc: "User, Vendor, Delivery Agent & Admin apps with role-based access control.", icon: "FaMobileAlt" },
    { name: "AI & Image Processing", desc: "AI Background Removal, WebP compression, Image Enhancer & Studio Lighting.", icon: "FaRobot" },
    { name: "Real-Time Sync", desc: "Socket.io live connection, Expo Push Notifications & automated Node-cron jobs.", icon: "FaSync" },
    { name: "Advanced Utilities", desc: "Google Maps API tracking, Google OAuth, Speech Recognition & XLSX reports.", icon: "FaCogs" },
    { name: "Global State & API Flow", desc: "Redux Toolkit, Redux Persist, Sentry error monitoring & Native-Wind styles.", icon: "FaRoute" },
    { name: "Payment Gateway Integration", desc: "Secure transaction processing supporting split settlements across multiple vendors, digital invoicing, and webhook notifications.", icon: "FaCreditCard" },
    { name: "Infrastructure & Media", desc: "MongoDB schema, AWS S3 / Local storage pipelines & EAS cloud builds.", icon: "FaServer" }
];

export const SPA_SAAS_MODULES = [
    { name: "Multi-Tenant Roles & Admin", desc: "Super Admin branch creator, multi-role branch permissions (Admin/Employee), and data isolation.", icon: "FaUsers" },
    { name: "Operation & Booking Pipeline", desc: "Quick appointment scheduler, Customer/Lead CRM database, staff schedules, and direct POS sales.", icon: "FaCalendarAlt" },
    { name: "Marketing & Loyalty Engine", desc: "Family membership cards, promotional coupon codes tracking, reviews portal, and retention reports.", icon: "FaGift" },
    { name: "Financials, Analytics & Utilities", desc: "Revenue dashboards, sales charts (month/week filters), quick sharing links, and employee assigned views.", icon: "FaChartBar" }
];

export const ASSOCIATIONS = [
    {
        company: "FiveSeven IT Solutions Pvt Ltd",
        website: "https://fivesevenit.com/",
        logo: "/fiveseven.webp",
        role: "Software Development Partner / Collaborator",
        desc: "Partnered to engineer, deploy, and scale high-performance enterprise SaaS architectures, point-of-sale solutions, and multi-tenant applications."
    },
    {
        company: "Softinfox Pvt Ltd",
        website: "https://softinfox.com/",
        logo: "/softinfox.webp",
        role: "Full Stack Engineer / Consultant",
        desc: "Collaborated on designing responsive cross-platform mobile ecosystems, AI-powered media pipelines, and real-time synchronization web applications."
    }
];



