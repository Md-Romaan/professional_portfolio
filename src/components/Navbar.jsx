import React, { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { FaGithub, FaLinkedin, FaBars, FaTimes, FaCode, FaSun, FaMoon } from 'react-icons/fa'
import { PERSONAL_INFO } from '../config/constants'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [isDark, setIsDark] = useState(true)
    const [activeLink, setActiveLink] = useState('/')

    useEffect(() => {
        const theme = localStorage.getItem('theme') || 'dark'
        setIsDark(theme === 'dark')

        const handleHashChange = () => {
            const hash = window.location.hash
            if (hash) {
                setActiveLink(`/${hash}`)
            } else {
                setActiveLink('/')
            }
        }
        window.addEventListener('hashchange', handleHashChange)
        // Check on initial load
        handleHashChange()
        
        return () => window.removeEventListener('hashchange', handleHashChange)
    }, [])

    const toggleTheme = () => {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark')
            localStorage.setItem('theme', 'light')
            setIsDark(false)
        } else {
            document.documentElement.classList.add('dark')
            localStorage.setItem('theme', 'dark')
            setIsDark(true)
        }
    }

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Associations', path: '/#associations' },
        { name: 'Education', path: '/#education' },
        { name: 'Skills', path: '/#skills' },
        { name: 'Projects', path: '/#projects' },
        { name: 'SaaS', path: '/#saas-modules' },
        { name: 'Contact', path: '/#contact' }
    ]

    return (
        <nav className="glass-navbar relative border-b border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 sticky top-0 z-50 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo/Brand */}
                    <div className="flex-shrink-0 flex items-center gap-2.5 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform duration-200">
                            <FaCode className="text-base" />
                        </div>
                        <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors duration-200">
                            Md Romaan
                        </span>
                    </div>

                    {/* Desktop Navigation Links */}
                    <div className="hidden md:flex items-center space-x-4">
                        {navLinks.map((link) => {
                            const isHash = link.path.includes('#')
                            const isActive = activeLink === link.path
                            const btnClasses = `px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 hover:scale-105 active:scale-95 border ${
                                isActive 
                                    ? 'bg-sky-500 text-white border-sky-500 dark:bg-sky-400 dark:text-slate-950 dark:border-sky-400' 
                                    : 'bg-transparent border-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100 hover:border-slate-200 dark:hover:bg-slate-900 dark:hover:border-slate-800 hover:text-sky-500 dark:hover:text-sky-400'
                            }`

                            return isHash ? (
                                <a
                                    key={link.name}
                                    href={link.path}
                                    className={btnClasses}
                                    onClick={() => setActiveLink(link.path)}
                                >
                                    {link.name}
                                </a>
                            ) : (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={btnClasses}
                                    onClick={(e) => {
                                        if (link.path === '/') {
                                            e.preventDefault()
                                            window.scrollTo({ top: 0, behavior: 'smooth' })
                                            window.history.pushState("", document.title, window.location.pathname + window.location.search)
                                        }
                                        setActiveLink(link.path)
                                    }}
                                >
                                    {link.name}
                                </Link>
                            )
                        })}
                    </div>

                    {/* Desktop Social Links & Theme Toggle */}
                    <div className="hidden md:flex items-center space-x-4">
                        <a
                            href={PERSONAL_INFO.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-600 dark:text-slate-355 hover:text-sky-500 dark:hover:text-sky-400 transition-colors duration-200"
                            aria-label="GitHub"
                        >
                            <FaGithub className="text-xl" />
                        </a>
                        <a
                            href={PERSONAL_INFO.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-600 dark:text-slate-355 hover:text-sky-500 dark:hover:text-sky-400 transition-colors duration-200"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedin className="text-xl" />
                        </a>

                        {/* Theme Toggle Button */}
                        <button
                            onClick={toggleTheme}
                            className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 hover:scale-105 active:scale-95 transition-all duration-200"
                            aria-label="Toggle theme"
                        >
                            {isDark ? <FaSun className="text-amber-400" /> : <FaMoon className="text-indigo-500" />}
                        </button>
                    </div>

                    {/* Mobile Controls (Menu Button & Theme Toggle) */}
                    <div className="md:hidden flex items-center space-x-2">
                        {/* Mobile Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 transition-all duration-200"
                            aria-label="Toggle theme"
                        >
                            {isDark ? <FaSun className="text-amber-400" /> : <FaMoon className="text-indigo-500" />}
                        </button>

                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            type="button"
                            className="inline-flex items-center justify-center p-2 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-900 focus:outline-none transition-colors duration-200"
                            aria-controls="mobile-menu"
                            aria-expanded={isOpen}
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <FaTimes className="block h-6 w-6" /> : <FaBars className="block h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden glass-navbar border-b border-slate-200 dark:border-slate-800 transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-96 opacity-100 py-2' : 'max-h-0 opacity-0 pointer-events-none'}`} id="mobile-menu">
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    {navLinks.map((link) => {
                        const isHash = link.path.includes('#')
                        const isActive = activeLink === link.path
                        const mobileBtnClasses = `block px-3 py-2 rounded-md text-base font-semibold transition-all duration-200 ${
                            isActive
                                ? 'bg-sky-500 text-white dark:bg-sky-400 dark:text-slate-950'
                                : 'text-slate-600 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-slate-900'
                        }`

                        return isHash ? (
                            <a
                                key={link.name}
                                href={link.path}
                                onClick={() => {
                                    setIsOpen(false)
                                    setActiveLink(link.path)
                                }}
                                className={mobileBtnClasses}
                            >
                                {link.name}
                            </a>
                        ) : (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={(e) => {
                                    if (link.path === '/') {
                                        e.preventDefault()
                                        window.scrollTo({ top: 0, behavior: 'smooth' })
                                        window.history.pushState("", document.title, window.location.pathname + window.location.search)
                                    }
                                    setIsOpen(false)
                                    setActiveLink(link.path)
                                }}
                                className={mobileBtnClasses}
                            >
                                {link.name}
                            </Link>
                        )
                    })}
                    <div className="border-t border-slate-200 dark:border-slate-800 my-4 pt-4 pb-2 px-3 flex items-center space-x-6">
                        <a
                            href={PERSONAL_INFO.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-600 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 transition-colors duration-200"
                            aria-label="GitHub"
                        >
                            <FaGithub className="text-2xl" />
                        </a>
                        <a
                            href={PERSONAL_INFO.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-600 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 transition-colors duration-200"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedin className="text-2xl" />
                        </a>
                    </div>
                </div>
            </div>
            {/* Magical Glowing bottom border */}
            <div className="navbar-magical-border" />
        </nav>
    )
}

export default Navbar
