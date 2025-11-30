import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code, Layout, Database, Terminal, Smartphone, Globe } from 'lucide-react';

const SkillCard = ({ icon: Icon, title, skills, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="p-8 rounded-2xl bg-white dark:bg-gray-900 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-purple-500/30 dark:hover:border-purple-500/30 group hover:-translate-y-1"
    >
        <div className="w-14 h-14 bg-purple-50 dark:bg-purple-900/20 rounded-xl flex items-center justify-center mb-6 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform duration-300">
            <Icon size={28} />
        </div>
        <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
            {title}
        </h3>
        <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
                <span
                    key={skill}
                    className="px-3 py-1.5 text-sm font-medium rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-100 dark:border-gray-700 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-300 transition-colors cursor-default"
                >
                    {skill}
                </span>
            ))}
        </div>
    </motion.div>
);

const Skills = () => {
    const skillCategories = [
        {
            icon: Layout,
            title: "Frontend Development",
            skills: ["React", "Vue", "Next.js", "Tailwind CSS", "Framer Motion"],
            delay: 0.1
        },
        {
            icon: Database,
            title: "Backend Development",
            skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "GraphQL"],
            delay: 0.2
        },
        {
            icon: Smartphone,
            title: "Mobile Development",
            skills: ["React Native", "Flutter", "iOS", "Android"],
            delay: 0.3
        },
        {
            icon: Terminal,
            title: "DevOps & Tools",
            skills: ["Git", "Docker", "AWS", "CI/CD", "Linux"],
            delay: 0.4
        }
    ];

    return (
        <section id="skills" className="py-24 bg-gray-50 dark:bg-gray-900 transition-colors duration-300 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -right-20 w-96 h-96 bg-purple-200/20 dark:bg-purple-900/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-blue-200/20 dark:bg-blue-900/10 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
                        Technical Skills
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        A comprehensive overview of my technical expertise and the technologies I work with.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skillCategories.map((category, index) => (
                        <SkillCard key={index} {...category} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
