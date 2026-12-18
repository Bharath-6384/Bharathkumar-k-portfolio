import {
  AboutBlock,
  EducationItem,
  ExperienceItem,
  ProfileData,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

export const PROFILE_DATA: ProfileData = {
  name: 'Bharathkumar Dharshini',
  initials: 'BK',
  role: 'Full Stack Developer',
  location: 'Coimbatore, Tamil Nadu',
  phone: '+91-63845 18978',
  email: 'bharathkumar.kofficial@gmail.com',
  experienceYears: '1.5+ Years',
  motto: 'DESIGN • DEVELOP • DEBUG • DEPLOY',
  summary:
    'Full Stack Developer with 1.5+ years of hands-on experience building modern web applications using React.js, Node.js, Express.js, PostgreSQL, and MySQL. Skilled in REST API development, MVC architecture, SQL queries, and Stored Procedures. Experienced in Docker and Docker Compose, with strong knowledge of frontend, backend, and database integration. Passionate about developing scalable, efficient, and user-friendly applications.',
  lockIntro:
    'Building scalable full-stack web applications across React.js, TypeScript, Node.js, PostgreSQL, and containerized environments with 1.5+ years of hands-on engineering experience.',
  lockKeySkills: ['Node.js', 'Express.js', 'React.js', 'TypeScript', 'PostgreSQL'],
  social: {
    github: 'https://github.com/Bharath-6384',
    linkedin: 'https://www.linkedin.com/in/bharathkumar-k-54312a289',
  },
};

export const ABOUT_BLOCKS: AboutBlock[] = [
  {
    label: '01 // INTRODUCTION',
    title: 'End-to-End Full Stack Builder',
    description:
      'Full Stack Developer based in Coimbatore, Tamil Nadu with 1.5+ years of hands-on experience designing and shipping modern web applications from database schema to responsive UI.',
  },
  {
    label: '02 // BACKGROUND',
    title: 'Production API & Data Engineering',
    description:
      'Currently engineering production-grade RESTful APIs, JWT authentication, role-based access control, and database-backed workflows at ATDXT using Node.js, React.js, PostgreSQL, and Docker.',
  },
  {
    label: '03 // TECHNICAL FOCUS',
    title: 'Clean Architecture & Integration',
    description:
      'Focused on MVC architecture, modular Express.js services, optimized SQL queries and Stored Procedures, Redis data handling, and seamless frontend-to-backend integration.',
  },
  {
    label: '04 // DIRECTION',
    title: 'Scalable & User-Friendly Systems',
    description:
      'Committed to crafting reliable, containerized, and maintainable software systems that balance backend performance with crisp, intuitive user experiences.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interactive interfaces & responsive client architecture',
    skills: ['React.js', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Modular APIs, authentication & server-side logic',
    skills: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational modeling, queries & caching layers',
    skills: ['PostgreSQL', 'MySQL', 'Stored Procedures', 'Redis'],
  },
  {
    id: 'devops',
    title: 'DevOps',
    subtitle: 'Containerized environments & deployment',
    skills: ['Docker', 'Docker Compose'],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control & API workflows',
    skills: ['Git', 'GitHub', 'Postman'],
  },
  {
    id: 'development',
    title: 'Engineering Practices',
    subtitle: 'System design & end-to-end delivery',
    skills: [
      'Full Stack Web Development',
      'API Integration',
      'Database Management',
      'MVC Architecture',
    ],
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'atdxt',
    role: 'Full Stack Developer',
    company: 'ATDXT',
    location: 'Coimbatore, Tamil Nadu',
    duration: 'July 2025 – Present',
    highlights: [
      'Developed and integrated 60+ RESTful APIs using Node.js for production-grade applications.',
      'Implemented JWT-based authentication and role-based authorization to secure application access.',
      'Designed and managed database tables to ensure efficient data storage and retrieval.',
      'Developed responsive web pages using React.js and integrated frontend components with backend APIs.',
      'Containerized full-stack applications using Docker and Docker Compose.',
    ],
    stack: ['Node.js', 'React.js', 'RESTful APIs', 'JWT', 'Docker', 'Docker Compose'],
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'ors',
    code: 'PROJECT-01',
    name: 'Owner Registration System (ORS)',
    shortTitle: 'ORS',
    tagline: 'Vehicle Owner Registration',
    description:
      'A full-stack vehicle owner registration platform built to register users and vehicles, issue RFID cards containing vehicle and owner details, and enforce secure multi-role workflows.',
    architectureNote: 'Refactored into clean MVC architecture with backend pagination and token-validated flows.',
    techStack: ['Node.js', 'Express.js', 'React.js', 'TypeScript', 'PostgreSQL', 'Docker'],
    features: [
      'Vehicle owner registration system for users, vehicles, and RFID card issuance containing vehicle and owner details.',
      'JWT-based authentication, authorization, access token creation, role-based access control, and protected routes.',
      'RESTful APIs built using Node.js and Express.js across multiple application modules.',
      'Complete Forgot Password flow with OTP/token verification and password-reset functionality.',
      'Backend pagination implemented to improve data retrieval efficiency and API performance.',
      'Backend refactored into MVC architecture for stronger organization, maintainability, and scalability.',
      'Rebooking flow with token verification and appointment validation.',
    ],
    variant: 'ors',
    metrics: [
      { label: 'Architecture', value: 'MVC Pattern' },
      { label: 'Security', value: 'JWT + RBAC' },
      { label: 'Identity', value: 'RFID Issuance' },
    ],
  },
  {
    id: 'tms',
    code: 'PROJECT-02',
    name: 'Turf Management System (TMS)',
    shortTitle: 'TMS',
    tagline: 'Full-Stack Turf Registration, Dynamic Pricing & Booking Platform',
    description:
      'A complete turf booking platform handling user and turf registrations, 24-hour slot scheduling, dynamic day/night pricing, payments, rebooking, and automated notifications.',
    architectureNote: 'MVC-structured Express APIs backed by PostgreSQL with real-time slot validation.',
    techStack: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'Docker'],
    features: [
      'Full-stack turf booking platform covering users, turf registrations, bookings, payments, and notifications.',
      'JWT authentication, role-based authorization, protected routes, and access-token management.',
      'REST APIs for turf management, profiles, bookings, slot availability, rebooking, and notifications.',
      '24-hour slot management with day/night pricing, booking validation, and real-time slot availability.',
      'MVC architecture integrated with PostgreSQL for reliable application data management.',
      'OTP-based password reset and automated notification workflows.',
    ],
    variant: 'tms',
    metrics: [
      { label: 'Scheduling', value: '24h Slot Engine' },
      { label: 'Pricing', value: 'Day / Night' },
      { label: 'Database', value: 'PostgreSQL' },
    ],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'mca',
    degree: 'Master of Computer Application',
    institution: 'Nehru College of Management, Coimbatore',
    score: '81%',
  },
  {
    id: 'bca',
    degree: 'Bachelor of Computer Application',
    institution: 'VHNSN College, Virudhunagar',
    score: '80%',
  },
];

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
