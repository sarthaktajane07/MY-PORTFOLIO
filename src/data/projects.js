export const projects = [
  {
    id: 'dineflow',
    title: 'DineFlow — Restaurant Table Management System',
    description: 'Designed and developed a role-based restaurant management system with REST APIs using Node.js and Express.js, MongoDB for data storage, and a responsive React.js frontend.',
    longDescription: 'DineFlow is a role-based restaurant management system designed to streamline table reservations and order management. It features REST APIs built with Node.js and Express.js, MongoDB for efficient data storage, and a responsive frontend using React.js.',
    image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&h=600&fit=crop',
    screenshots: [
      'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=800&fit=crop',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    status: 'Completed',
    techDetails: [
      { name: 'React.js Frontend', description: 'Responsive user interface for real-time table updates and reservations.', icon: 'Layout' },
      { name: 'Node.js & Express API', description: 'Role-based RESTful APIs handling reservation logic and user management.', icon: 'Server' },
      { name: 'MongoDB', description: 'Efficient data storage for user roles, table statuses, and booking history.', icon: 'Database' },
    ],
    architecture: {
      client: 'React.js Client',
      backend: 'Node.js / Express API',
      database: 'MongoDB',
    },
    github: 'https://github.com/sarthaktajane07/DineFlow',
    live: 'https://dineflowapp.vercel.app/',
    featured: true,
    category: 'Full Stack (MERN)',
    duration: 'Academic Project',
    role: 'Full-Stack Developer',
    overview: 'DineFlow streamlines table reservations and staff coordination in modern dining environments.',
    problem: 'Manual table assignment and paper ordering cause delays during peak restaurant hours.',
    solution: 'Automated role-based reservation platform with REST APIs and real-time table status updates.',
    challenges: [
      'Implementing secure role-based access control (RBAC).',
      'Managing real-time status updates for restaurant tables.',
    ],
    solutions: [
      'Designed a middleware-based permission system in Express.',
      'Optimized database queries for faster retrieval of table status.',
    ],
    results: [
      { metric: 'Architecture', value: 'MERN Stack' },
      { metric: 'Access Control', value: 'RBAC Middleware' },
    ],
  },
  {
    id: 'taskflow',
    title: 'TaskFlow – Team Task & Project Management App',
    description: 'A full-stack team task and project management app (mini Jira/Trello) where users register, create projects, invite teammates, and move tasks across a Kanban board with comments and activity logs.',
    longDescription: 'TaskFlow is a full-stack team task and project management application built with React, Vite, Node.js, Express, PostgreSQL, and Prisma ORM. Users can register and authenticate with JWT + bcrypt, create projects with role-based access (ADMIN/members), invite teammates by email, manage tasks across a Kanban board, filter/search/paginate tasks, add comments, and track activity logs.',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop',
    screenshots: [
      'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=1200&h=800&fit=crop',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'Docker', 'JWT'],
    status: 'Completed',
    techDetails: [
      { name: 'React + Vite Frontend', description: 'Kanban board UI built with React, Vite, React Router, and Axios.', icon: 'Layout' },
      { name: 'Express REST API', description: 'JWT + bcrypt authentication, Zod validation, Helmet security headers, and rate limiting.', icon: 'Server' },
      { name: 'PostgreSQL & Prisma ORM', description: 'Relational schema for users, projects, memberships, tasks, comments, and activity logs.', icon: 'Database' },
    ],
    architecture: {
      client: 'React + Vite Client',
      backend: 'Node.js / Express API',
      database: 'PostgreSQL (Prisma)',
    },
    github: 'https://github.com/sarthaktajane07/TASKFLOW',
    live: 'https://taskflow-ten-umber.vercel.app/login',
    featured: true,
    category: 'Full Stack Web Platform',
    duration: 'Project',
    role: 'Full-Stack Developer',
    overview: 'TaskFlow enables teams to organize work in shared projects, assign tasks across a Kanban board, collaborate through comments, and maintain an audit trail of task updates.',
    problem: 'Small teams need a structured, role-aware way to coordinate projects, invite members, and track task changes without heavy enterprise tooling.',
    solution: 'Built a full-stack Kanban platform with Express REST APIs, Zod request validation, JWT + bcrypt auth, Helmet + rate limiting, and PostgreSQL managed via Prisma and Docker Compose.',
    challenges: [
      'Enforcing role-based permissions so only project admins can invite members or delete tasks.',
      'Tracking task change history and comments cleanly alongside search, filtering, and pagination.',
    ],
    technicalDecisions: [
      'Used Prisma ORM with PostgreSQL and Docker Compose for reproducible local database setup.',
      'Secured API endpoints with JWT + bcrypt authentication, Zod validation, Helmet, and rate limiting.',
    ],
    results: [
      { metric: 'Database', value: 'PostgreSQL + Prisma' },
      { metric: 'Security', value: 'JWT, Zod & Helmet' },
    ],
  },
  {
    id: 'careerforge-ai',
    title: 'CareerForge AI – Career Readiness Platform',
    description: 'A career readiness platform built with React, Node.js, Express.js, and SQLite featuring JWT auth, RBAC, resume/ATS analyzer, skill-gap analysis, Career Twin simulator, leaderboard, and voice mock interviews.',
    longDescription: 'CareerForge AI is a comprehensive career readiness platform built with React, Node.js, Express.js, and SQLite, secured with JWT authentication and role-based access control. It includes a resume/ATS analyzer, skill-gap analysis, Career Twin simulator, skill-test leaderboard, and voice mock interview powered by a weighted readiness score across student and admin dashboards on a normalized 20+ table schema.',
    image: '/images/careerforge.svg',
    screenshots: [
      '/images/careerforge.svg',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'SQLite', 'JWT'],
    status: 'Completed',
    techDetails: [
      { name: 'React.js Dashboards', description: 'Student and admin dashboards featuring readiness scores, leaderboards, and simulators.', icon: 'Layout' },
      { name: 'Node.js, Express & JWT', description: 'Secure REST APIs with JWT authentication and role-based access control.', icon: 'Server' },
      { name: 'Normalized SQLite Schema', description: '20+ table relational schema powering ATS analysis, skill gaps, and mock interviews.', icon: 'Database' },
    ],
    architecture: {
      client: 'React.js Dashboards',
      backend: 'Node.js / Express + JWT',
      database: 'SQLite (20+ Tables)',
    },
    github: '#',
    live: '#',
    featured: true,
    category: 'Full Stack Web Platform',
    duration: 'Project',
    role: 'Full-Stack Developer',
    overview: 'CareerForge AI unifies resume/ATS analysis, skill-gap tracking, career simulation, competitive skill-test leaderboards, and voice mock interviews into a single readiness platform.',
    problem: 'Students juggle separate tools to review resumes, identify missing skills, practice interviews, and measure overall placement readiness.',
    solution: 'Engineered a unified platform with JWT auth, RBAC, and a weighted readiness score backed by a normalized 20+ table SQLite database.',
    challenges: [
      'Designing a normalized relational schema spanning 20+ tables for assessments, resumes, interviews, and dashboards.',
      'Combining multiple readiness signals into a consistent weighted score for both student and admin views.',
    ],
    technicalDecisions: [
      'Used JWT authentication with role-based access control to separate student and admin capabilities.',
      'Modeled a normalized 20+ table SQLite schema to cleanly track skill gaps, test results, and interview sessions.',
    ],
    results: [
      { metric: 'Database Schema', value: '20+ Tables (SQLite)' },
      { metric: 'Auth', value: 'JWT + RBAC' },
    ],
  },
];

export const getProjectById = (id) => {
  return projects.find((project) => project.id === id);
};
