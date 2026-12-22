export const projects = [
  {
    id: 'taskflow',
    title: 'TaskFlow – Task & Project Management App',
    description: 'A full-stack task management app using React, Node.js, Express, and PostgreSQL with a drag-and-drop board, comments, activity history, an Intelligence planner page, and Focus Mode with a Pomodoro timer.',
    longDescription: 'TaskFlow is a full-stack task management application built with React, Node.js, Express, and PostgreSQL where users can sign up, log in, create projects, invite teammates, and move tasks across a drag-and-drop board with comments and activity history. It also includes an Intelligence page with a daily task planner, overdue/deadline alerts, project health status (On Track, At Risk, Delayed), and progress charts, plus a Focus Mode page with a Pomodoro timer, task checklist, and daily focus tracker. Deployed live using Vercel (frontend), Render (backend), and Neon (database).',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop',
    screenshots: [
      'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=1200&h=800&fit=crop',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Vercel', 'Render', 'Neon'],
    status: 'In Production',
    techDetails: [
      { name: 'Drag-and-Drop Board', description: 'Create projects, invite teammates, move tasks across a drag-and-drop board with comments and activity history.', icon: 'Layout' },
      { name: 'Intelligence Page', description: 'Daily task planner suggesting priorities by due date, overdue/deadline alerts, project health status (On Track, At Risk, Delayed), and progress charts.', icon: 'Activity' },
      { name: 'Focus Mode & Deployment', description: 'Pomodoro timer, task checklist, and daily focus tracker; deployed live on Vercel (frontend), Render (backend), and Neon (PostgreSQL).', icon: 'Server' },
    ],
    architecture: {
      client: 'React Frontend (Vercel)',
      backend: 'Node.js / Express (Render)',
      database: 'PostgreSQL (Neon)',
    },
    github: 'https://github.com/sarthaktajane07/TASKFLOW',
    live: 'https://taskflow-ten-umber.vercel.app/login',
    featured: true,
    category: 'Full Stack Web Platform',
    duration: 'Project',
    role: 'Full-Stack Developer',
    overview: 'TaskFlow brings collaborative project boards, smart daily planning (Intelligence), and distraction-free execution (Focus Mode) into a single live full-stack platform.',
    problem: 'Teams and individuals often juggle separate apps for Kanban task tracking, deciding what to prioritize next, and staying focused with timers.',
    solution: 'Built a unified app with drag-and-drop boards, an Intelligence planner (priority/due-date suggestions, alerts, project health, progress charts), and a Focus Mode Pomodoro tracker deployed on Vercel, Render, and Neon.',
    challenges: [
      'Synchronizing drag-and-drop board state cleanly with PostgreSQL while recording activity history and comments.',
      'Calculating accurate project health statuses (On Track, At Risk, Delayed) and daily planner priorities from due dates.',
    ],
    technicalDecisions: [
      'Separated deployment across Vercel (frontend), Render (backend API), and Neon (managed PostgreSQL) for smooth full-stack hosting.',
      'Designed Intelligence and Focus Mode views alongside the core board so planning and execution stay connected.',
    ],
    results: [
      { metric: 'Deployment', value: 'Vercel + Render + Neon' },
      { metric: 'Key Views', value: 'Board, Intelligence, Focus Mode' },
    ],
  },
  {
    id: 'dineflow',
    title: 'DineFlow - Restaurant Table Management System',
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
