import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    return (
        <section id="about" className="py-20 bg-white dark:bg-gray-950 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
                >
                    <div className="relative">
                        <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-purple-100 to-blue-100 dark:from-gray-800 dark:to-gray-700">
                            {/* Placeholder for profile image */}
                            <div className="w-full h-full flex items-center justify-center text-gray-400">
                                <span className="text-6xl">👋</span>
                            </div>
                        </div>
                        <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-purple-600/10 rounded-full blur-3xl -z-10" />
                        <div className="absolute -top-6 -left-6 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl -z-10" />
                    </div>

                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
                            About Me
                        </h2>
                        <div className="space-y-4 text-lg text-gray-600 dark:text-gray-300">
                            <p>
                                I'm a passionate developer with a keen eye for design and a love for creating seamless digital experiences. With a background in both design and engineering, I bridge the gap between aesthetics and functionality.
                            </p>
                            <p>
                                My journey started with a curiosity for how things work on the web, which led me to master modern technologies like React, Node.js, and creative coding libraries.
                            </p>
                            <p>
                                When I'm not coding, you can find me exploring new design trends, contributing to open source, or experimenting with 3D graphics.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
