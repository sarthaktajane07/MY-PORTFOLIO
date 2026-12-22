import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";

const Resume = () => {
    useEffect(() => {
        document.title = "Sarthak Tajane - Resume";
    }, []);

    return (
        <div className="min-h-screen bg-white text-gray-900 p-8 md:p-14 print:p-0">
            {/* Print Controls */}
            <div className="max-w-[210mm] mx-auto mb-8 flex justify-end gap-4 print:hidden">
                <Button onClick={() => window.print()}>
                    <Printer className="mr-2 h-4 w-4" />
                    Print / Save PDF
                </Button>
            </div>

            {/* Resume Content - A4 Width */}
            <div className="max-w-[210mm] mx-auto bg-white print:max-w-none leading-snug">

                {/* Header */}
                <header className="text-center pb-5 mb-6">
                    <h1 className="text-3xl font-bold uppercase tracking-wide text-[#2b6cb0] mb-1">
                        Sarthak Sunil Tajane
                    </h1>
                    <p className="text-sm font-bold text-gray-900 mb-1">
                        Full-Stack Development | MERN Stack
                    </p>
                    <p className="text-sm text-gray-600 mb-1">
                        Navi Mumbai, India | +91 9766156152 |{" "}
                        <a href="mailto:sarthaktajane07@gmail.com" className="hover:underline">
                            sarthaktajane07@gmail.com
                        </a>
                    </p>
                    <p className="text-sm text-gray-600">
                        <a href="/" className="underline hover:text-[#2b6cb0]">Portfolio</a>
                        {" | "}
                        <a
                            href="https://www.linkedin.com/in/sarthak-tajane-a3a05a312/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline hover:text-[#2b6cb0]"
                        >
                            LinkedIn
                        </a>
                        {" | "}
                        <a
                            href="https://github.com/sarthaktajane07"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline hover:text-[#2b6cb0]"
                        >
                            GitHub
                        </a>
                    </p>
                </header>

                {/* Summary */}
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-wide text-[#2b6cb0] border-b border-[#2b6cb0] pb-1 mb-2.5">
                        Summary
                    </h2>
                    <p className="text-sm leading-relaxed text-gray-800">
                        Motivated Information Technology student and aspiring Full-Stack Web Developer with hands-on experience building responsive user interfaces, REST APIs, and database-driven web applications using the MERN stack. Seeking internship and entry-level Full-Stack Developer opportunities to apply technical skills and grow as a professional developer.
                    </p>
                </section>

                {/* Projects */}
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-wide text-[#2b6cb0] border-b border-[#2b6cb0] pb-1 mb-3">
                        Projects
                    </h2>

                    <div className="mb-4">
                        <div className="flex flex-wrap justify-between items-baseline gap-2 mb-1">
                            <h3 className="text-sm font-bold text-[#2b6cb0]">
                                TaskFlow – Task &amp; Project Management App
                            </h3>
                            <div className="text-sm text-gray-600 flex-shrink-0">
                                <a
                                    href="https://github.com/sarthaktajane07/TASKFLOW"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline hover:text-[#2b6cb0]"
                                >
                                    GitHub
                                </a>
                                {" | "}
                                <a
                                    href="https://taskflow-ten-umber.vercel.app/login"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline hover:text-[#2b6cb0]"
                                >
                                    Live Demo
                                </a>
                            </div>
                        </div>
                        <ul className="list-disc list-outside ml-5 text-sm text-gray-800 space-y-1">
                            <li>Built a full-stack task management app using React, Node.js, Express, and PostgreSQL where users can sign up, log in, create projects, invite teammates, and move tasks across a drag-and-drop board with comments and activity history.</li>
                            <li>Added an <strong>Intelligence</strong> page with a daily task planner (suggests what to work on first using priority and due dates), overdue/deadline alerts, project health status (On Track, At Risk, Delayed), and simple progress charts.</li>
                            <li>Built a <strong>Focus Mode</strong> page with a Pomodoro timer, task checklist, and daily focus tracker; deployed live using Vercel (frontend), Render (backend), and Neon (database).</li>
                        </ul>
                    </div>

                    <div className="mb-4">
                        <div className="flex flex-wrap justify-between items-baseline gap-2 mb-1">
                            <h3 className="text-sm font-bold text-[#2b6cb0]">
                                DineFlow - Restaurant Table Management System
                            </h3>
                            <div className="text-sm text-gray-600 flex-shrink-0">
                                <a
                                    href="https://github.com/sarthaktajane07/DineFlow"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline hover:text-[#2b6cb0]"
                                >
                                    GitHub
                                </a>
                                {" | "}
                                <a
                                    href="https://dineflowapp.vercel.app/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline hover:text-[#2b6cb0]"
                                >
                                    Live Demo
                                </a>
                            </div>
                        </div>
                        <ul className="list-disc list-outside ml-5 text-sm text-gray-800 space-y-1">
                            <li>Designed and developed a role-based restaurant management system with REST APIs using Node.js and Express.js.</li>
                            <li>Used MongoDB for efficient data storage and built a responsive frontend using React.js.</li>
                        </ul>
                    </div>

                    <div className="mb-2">
                        <div className="flex flex-wrap justify-between items-baseline gap-2 mb-1">
                            <h3 className="text-sm font-bold text-[#2b6cb0]">
                                CareerForge AI – Career Readiness Platform
                            </h3>
                            <div className="text-sm text-gray-600 flex-shrink-0">
                                <a
                                    href="https://github.com/sarthaktajane07"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline hover:text-[#2b6cb0]"
                                >
                                    GitHub
                                </a>
                                {" | "}
                                <span className="underline text-gray-400">Live Demo</span>
                            </div>
                        </div>
                        <ul className="list-disc list-outside ml-5 text-sm text-gray-800 space-y-1">
                            <li>Built a frontend platform (React, Node.js, Express.js, SQLite) with JWT authentication and role-based access control.</li>
                            <li>Built resume/ATS analyzer, skill-gap analysis, Career Twin simulator, skill-test leaderboard, and voice mock interview.</li>
                            <li>Designed a weighted readiness score powering student and admin dashboards on a normalized 20+ table schema.</li>
                        </ul>
                    </div>
                </section>

                {/* Skills */}
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-wide text-[#2b6cb0] border-b border-[#2b6cb0] pb-1 mb-2.5">
                        Skills
                    </h2>
                    <div className="grid grid-cols-1 gap-1.5 text-sm text-gray-800">
                        <div className="flex gap-2">
                            <span className="font-bold text-gray-900 w-32 flex-shrink-0">Languages:</span>
                            <span>C++, Python, Java, JavaScript, TypeScript</span>
                        </div>
                        <div className="flex gap-2">
                            <span className="font-bold text-gray-900 w-32 flex-shrink-0">Technologies:</span>
                            <span>React.js, Next.js, Node.js, Express.js, FastAPI, MongoDB, MySQL, Firebase, PostgreSQL, Redis, Cypress, JMeter, Postman, Git, GitHub</span>
                        </div>
                        <div className="flex gap-2">
                            <span className="font-bold text-gray-900 w-32 flex-shrink-0">Core Subjects:</span>
                            <span>Data Structures &amp; Algorithms</span>
                        </div>
                    </div>
                </section>

                {/* Education */}
                <section>
                    <h2 className="text-sm font-bold uppercase tracking-wide text-[#2b6cb0] border-b border-[#2b6cb0] pb-1 mb-2.5">
                        Education
                    </h2>
                    <div className="flex justify-between items-baseline text-sm">
                        <p className="font-bold text-gray-900">
                            ITM Skills University - B.Tech (Information Technology)
                        </p>
                        <span className="text-gray-600 flex-shrink-0">2024 - 2028</span>
                    </div>
                </section>

            </div>
        </div>
    );
};

export default Resume;
