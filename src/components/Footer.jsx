import React from 'react'
import { Link } from 'react-router'
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaCode } from 'react-icons/fa'
import { PERSONAL_INFO } from '../config/constants'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 transition-colors duration-300">
            {/* Top section: Brand, info, navigation, newsletter */}
            <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand column */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <FaCode className="text-sky-500 dark:text-sky-400 text-2xl" />
                            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-sky-500 to-indigo-500 dark:from-sky-400 dark:to-indigo-400 bg-clip-text text-transparent">
                                {PERSONAL_INFO.name}
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed">
                            Crafting high-performance, accessible, and visually stunning web applications with modern technologies. Let's build something amazing together.
                        </p>
                    </div>

                    {/* Quick links column */}
                    <div>
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-4">
                            Quick Links
                        </h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/" className="text-sm hover:text-sky-500 dark:hover:text-sky-400 transition-colors duration-200">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <a href="/#contact" className="text-sm hover:text-sky-500 dark:hover:text-sky-400 transition-colors duration-200">
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact details column */}
                    <div>
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-4">
                            Contact
                        </h3>
                        <ul className="space-y-2">
                            <li className="flex items-center gap-2 text-sm">
                                <FaEnvelope className="text-sky-500 dark:text-sky-400" />
                                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors duration-200">
                                    {PERSONAL_INFO.email}
                                </a>
                            </li>
                            <li className="flex items-center gap-2 text-sm">
                                <FaMapMarkerAlt className="text-sky-500 dark:text-sky-400" />
                                <span>{PERSONAL_INFO.location}</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter/Action column */}
                    <div>
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-4">
                            Stay Updated
                        </h3>
                        <p className="text-sm mb-4">
                            Subscribe to my newsletter for the latest tech articles and project updates.
                        </p>
                        <form className="flex flex-col sm:flex-row gap-2" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-slate-150 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-2 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-sky-500 w-full"
                                required
                            />
                            <button
                                type="submit"
                                className="bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm px-4 py-2 rounded-lg transition-colors duration-200 whitespace-nowrap"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom section: Copyright and Social links */}
                <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-slate-400 dark:text-slate-500">
                        &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
                    </p>
                    <div className="flex space-x-6">
                        <a
                            href={PERSONAL_INFO.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 dark:text-slate-500 hover:text-sky-500 dark:hover:text-sky-400 transition-colors duration-200"
                            aria-label="GitHub"
                        >
                            <FaGithub className="text-xl" />
                        </a>
                        <a
                            href={PERSONAL_INFO.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 dark:text-slate-500 hover:text-sky-500 dark:hover:text-sky-400 transition-colors duration-200"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedin className="text-xl" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
