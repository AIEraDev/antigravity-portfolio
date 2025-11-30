import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        title: "E-Commerce Platform",
        description: "A full-featured online store built with Next.js and Stripe integration.",
        tags: ["Next.js", "Stripe", "Tailwind CSS"],
        image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
        github: "#",
        demo: "#"
    },
    {
        title: "Task Management App",
        description: "Real-time collaborative task manager with drag-and-drop functionality.",
        tags: ["React", "Firebase", "DnD"],
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80",
        github: "#",
        demo: "#"
    },
    {
        title: "AI Image Generator",
        description: "Web application that uses AI to generate unique images from text descriptions.",
        tags: ["Python", "React", "OpenAI API"],
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
        github: "#",
        demo: "#"
    },
    {
        title: "Portfolio Website",
        description: "Modern portfolio website with smooth animations and dark mode.",
        tags: ["React", "Framer Motion", "Vite"],
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80",
        github: "#",
        demo: "#"
    }
];

const ProjectCard = ({ project, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="group relative rounded-2xl overflow-hidden bg-white dark:bg-gray-900 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-gray-800 hover:border-purple-500/50 dark:hover:border-purple-500/50"
    >
        <div className="aspect-video overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10 opacity-60 transition-opacity duration-300 group-hover:opacity-40" />
            <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 z-20 flex items-center justify-center gap-6 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/40 backdrop-blur-sm">
                <a
                    href={project.github}
                    className="p-3.5 bg-white/90 rounded-full text-gray-900 hover:bg-white hover:scale-110 transition-all duration-300 shadow-lg"
                    title="View Code"
                >
                    <Github size={22} />
                </a>
                <a
                    href={project.demo}
                    className="p-3.5 bg-white/90 rounded-full text-gray-900 hover:bg-white hover:scale-110 transition-all duration-300 shadow-lg"
                    title="View Demo"
                >
                    <ExternalLink size={22} />
                </a>
            </div>
        </div>

        <div className="p-8">
            <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                {project.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                    <span
                        key={tag}
                        className="px-3 py-1 text-xs font-semibold tracking-wide rounded-full bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-300 border border-purple-100 dark:border-purple-800"
                    >
                        {tag}
                    </span>
                ))}
            </div>
        </div>
    </motion.div>
);

const Projects = () => {
    return (
        <section id="projects" className="py-24 bg-white dark:bg-gray-950 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500">
                        Featured Projects
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        A selection of my recent work and personal projects, showcasing my journey in web development.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
