import React from 'react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-12 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-4 md:mb-0">
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                            © {new Date().getFullYear()} Portfolio. All rights reserved.
                        </p>
                    </div>

                    <div className="flex space-x-6">
                        <a href="#" className="text-gray-500 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                            <Github size={20} />
                        </a>
                        <a href="#" className="text-gray-500 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                            <Linkedin size={20} />
                        </a>
                        <a href="#" className="text-gray-500 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                            <Twitter size={20} />
                        </a>
                        <a href="mailto:hello@example.com" className="text-gray-500 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                            <Mail size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
