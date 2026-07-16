import React, { useState, useEffect } from 'react'
import { FaGraduationCap, FaCode, FaRobot, FaGlobe, FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedin, FaPaperPlane, FaLaptopCode, FaDatabase, FaTools, FaCloudUploadAlt, FaFolderOpen, FaCheckCircle, FaCashRegister, FaUsers, FaBoxes, FaFileInvoiceDollar, FaCoins, FaUndo, FaChartBar, FaSlidersH, FaMobileAlt, FaSync, FaCogs, FaRoute, FaServer, FaCreditCard, FaCalendarAlt, FaFileInvoice, FaGift } from 'react-icons/fa'
import { PERSONAL_INFO, SKILLS, PROJECTS, SAAS_MODULES, AI_COMMERCE_MODULES, SPA_SAAS_MODULES, ASSOCIATIONS, EDUCATION } from '../config/constants'
import emailjs from '@emailjs/browser'

const Home = () => {
    const [formStatus, setFormStatus] = useState('')
    const [typedName, setTypedName] = useState('')
    const [typedText, setTypedText] = useState('')
    const [showTitleCursor, setShowTitleCursor] = useState(false)
    const [typingCompleted, setTypingCompleted] = useState(false)
    const nameStr = PERSONAL_INFO.name
    const titleStr = 'Full Stack Developer'

    useEffect(() => {
        let nameIndex = 0
        let titleInterval

        const nameInterval = setInterval(() => {
            setTypedName(nameStr.slice(0, nameIndex + 1))
            nameIndex++
            if (nameIndex >= nameStr.length) {
                clearInterval(nameInterval)

                setTimeout(() => {
                    setShowTitleCursor(true)
                    let titleIndex = 0
                    titleInterval = setInterval(() => {
                        setTypedText(titleStr.slice(0, titleIndex + 1))
                        titleIndex++
                        if (titleIndex >= titleStr.length) {
                            clearInterval(titleInterval)
                            setTypingCompleted(true)
                        }
                    }, 100)
                }, 400)
            }
        }, 100)

        return () => {
            clearInterval(nameInterval)
            if (titleInterval) clearInterval(titleInterval)
        }
    }, [])

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active')
                    }
                })
            },
            { threshold: 0.05 }
        )

        const revealElements = document.querySelectorAll('.reveal')
        revealElements.forEach((el) => observer.observe(el))

        return () => {
            revealElements.forEach((el) => observer.unobserve(el))
        }
    }, [])

    // Magical Canvas Mouse Trail effect
    useEffect(() => {
        const canvas = document.getElementById('mouse-trail-canvas')
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        let animationFrameId
        let particles = []

        const resizeCanvas = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }

        resizeCanvas()
        window.addEventListener('resize', resizeCanvas)

        class Particle {
            constructor(x, y) {
                this.x = x
                this.y = y
                this.size = Math.random() * 2.5 + 1
                this.speedX = Math.random() * 1.6 - 0.8
                this.speedY = Math.random() * 1.6 - 0.8
                // Premium color palette: sky blue, indigo, purple, cyan
                const colors = ['#38bdf8', '#6366f1', '#a855f7', '#06b6d4']
                this.color = colors[Math.floor(Math.random() * colors.length)]
                this.alpha = 1
                this.decay = Math.random() * 0.01 + 0.01
            }

            update() {
                this.x += this.speedX
                this.y += this.speedY
                if (this.size > 0.1) this.size -= 0.03
                this.alpha -= this.decay
            }

            draw() {
                ctx.save()
                ctx.globalAlpha = this.alpha
                ctx.beginPath()
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
                ctx.fillStyle = this.color
                ctx.shadowBlur = 12
                ctx.shadowColor = this.color
                ctx.fill()
                ctx.restore()
            }
        }

        const handleMouseMove = (e) => {
            for (let i = 0; i < 3; i++) {
                particles.push(new Particle(e.clientX, e.clientY))
            }
        }

        window.addEventListener('mousemove', handleMouseMove)

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            for (let i = 0; i < particles.length; i++) {
                particles[i].update()
                particles[i].draw()
                if (particles[i].alpha <= 0 || particles[i].size <= 0.1) {
                    particles.splice(i, 1)
                    i--
                }
            }
            animationFrameId = requestAnimationFrame(animate)
        }

        animate()

        return () => {
            window.removeEventListener('resize', resizeCanvas)
            window.removeEventListener('mousemove', handleMouseMove)
            cancelAnimationFrame(animationFrameId)
        }
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault()
        setFormStatus('Sending...')

        // Replace with your EmailJS service_id, template_id, and public_key
        emailjs.sendForm(
            'service_7fpr7re', 
            'template_nebs3nh', 
            e.target,
            'XlW6pPqzntIuv3vyi'
        ).then(
            () => {
                setFormStatus('Message sent successfully! 🚀')
                e.target.reset()
                setTimeout(() => setFormStatus(''), 4000)
            },
            (error) => {
                setFormStatus('Failed to send message. Please try again. ❌')
                console.error('EmailJS Error:', error)
                setTimeout(() => setFormStatus(''), 4000)
            }
        )
    }

    // Map skill categories to specific icons
    const getSkillIcon = (category) => {
        switch (category) {
            case 'Front-End':
                return <FaLaptopCode className="text-xl text-sky-500 dark:text-sky-400" />
            case 'Back-End':
                return <FaCode className="text-xl text-indigo-500 dark:text-indigo-400" />
            case 'Database':
                return <FaDatabase className="text-xl text-emerald-500 dark:text-emerald-400" />
            case 'Version Control & Tools':
                return <FaTools className="text-xl text-amber-500 dark:text-amber-400" />
            case 'Deployment':
                return <FaCloudUploadAlt className="text-xl text-purple-500 dark:text-purple-400" />
            default:
                return <FaCode className="text-xl text-sky-500 dark:text-sky-400" />
        }
    }

    // Map SaaS module icons
    const getSaasIcon = (iconName) => {
        switch (iconName) {
            case 'FaCashRegister': return <FaCashRegister className="text-lg" />
            case 'FaUsers': return <FaUsers className="text-lg" />
            case 'FaBoxes': return <FaBoxes className="text-lg" />
            case 'FaFileInvoiceDollar': return <FaFileInvoiceDollar className="text-lg" />
            case 'FaCoins': return <FaCoins className="text-lg" />
            case 'FaUndo': return <FaUndo className="text-lg" />
            case 'FaChartBar': return <FaChartBar className="text-lg" />
            case 'FaSlidersH': return <FaSlidersH className="text-lg" />
            case 'FaMobileAlt': return <FaMobileAlt className="text-lg" />
            case 'FaSync': return <FaSync className="text-lg" />
            case 'FaCogs': return <FaCogs className="text-lg" />
            case 'FaRoute': return <FaRoute className="text-lg" />
            case 'FaServer': return <FaServer className="text-lg" />
            case 'FaCreditCard': return <FaCreditCard className="text-lg" />
            case 'FaCalendarAlt': return <FaCalendarAlt className="text-lg" />
            case 'FaFileInvoice': return <FaFileInvoice className="text-lg" />
            case 'FaGift': return <FaGift className="text-lg" />
            default: return <FaCode className="text-lg" />
        }
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-32 transition-colors duration-300 relative">
            {/* Interactive Canvas overlay for mouse trail */}
            <canvas id="mouse-trail-canvas" className="fixed inset-0 pointer-events-none z-50 w-full h-full" />

            {/* Hero Section */}
            <section className="flex items-center justify-center min-h-[calc(100vh-16rem)]">
                {/* Premium Hero Card */}
                <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-300 hover:-translate-y-1 hover:border-sky-500 dark:hover:border-sky-400 animate-fade-in-up">
                    {/* Left Side: Profile & Details */}
                    <div className="space-y-6">
                        <div>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-sky-600 dark:text-sky-400 border border-slate-200 dark:border-slate-700 hover:scale-105 transition-transform duration-200">
                                <FaGraduationCap /> {PERSONAL_INFO.degree}
                            </span>
                        </div>

                        <div className="space-y-2">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white min-h-[40px] sm:min-h-[48px] md:min-h-[60px] flex items-center flex-wrap">
                                Hi, I'm&nbsp;
                                <span className="bg-gradient-to-r from-sky-500 to-indigo-500 dark:from-sky-400 dark:to-indigo-400 bg-clip-text text-transparent inline-flex items-center">
                                    {typedName}
                                    {!showTitleCursor && <span className="inline-block w-[3px] h-[1.1em] bg-sky-500 dark:bg-sky-400 ml-1.5 typewriter-cursor"></span>}
                                </span>
                                {typingCompleted && (
                                    <span className="animate-wave ml-3 inline-block">👋</span>
                                )}
                            </h1>
                            <p className="text-lg sm:text-xl md:text-2xl font-bold text-slate-700 dark:text-slate-300 flex items-center min-h-[28px] sm:min-h-[32px] md:min-h-[40px]">
                                {typedText}
                                {showTitleCursor && <span className="inline-block w-[3px] h-[1.1em] bg-sky-500 dark:bg-sky-400 ml-1.5 typewriter-cursor"></span>}
                            </p>
                        </div>

                        <div className="space-y-4 pt-2">
                            <div className="flex items-start gap-3 hover:translate-x-1 transition-transform duration-205">
                                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sky-500 dark:text-sky-400 mt-1">
                                    <FaCode className="text-sm" />
                                </span>
                                <div>
                                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Building custom software, web & mobile apps 🚀</h4>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 hover:translate-x-1 transition-transform duration-205">
                                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sky-500 dark:text-sky-400 mt-1">
                                    <FaRobot className="text-sm" />
                                </span>
                                <div>
                                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">AI Integration • Automation • Scalable Solutions 🤖</h4>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 hover:translate-x-1 transition-transform duration-205">
                                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sky-500 dark:text-sky-400 mt-1">
                                    <FaGlobe className="text-sm" />
                                </span>
                                <div>
                                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Helping businesses build, automate & scale with technology 🌍</h4>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 hover:translate-x-1 transition-transform duration-205">
                                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-emerald-500 dark:text-emerald-400">
                                    <FaEnvelope className="text-sm" />
                                </span>
                                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">📩 Available for projects & collaborations.</p>
                            </div>
                        </div>

                        <div className="pt-6 flex flex-col sm:flex-row gap-4">
                            <a
                                href="#projects"
                                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-600 hover:to-indigo-600 text-white px-6 py-3.5 rounded-xl font-bold hover:scale-105 active:scale-95 transition-all duration-200 w-full sm:w-auto text-center"
                            >
                                <FaFolderOpen /> View My Work
                            </a>
                            <a
                                href={`mailto:${PERSONAL_INFO.email}`}
                                className="inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-800 dark:text-white px-6 py-3.5 rounded-xl font-bold border border-slate-200 dark:border-slate-700 hover:scale-105 active:scale-95 transition-all duration-200 w-full sm:w-auto text-center"
                            >
                                <FaEnvelope /> Contact Me
                            </a>
                        </div>
                    </div>

                    {/* Right Side: Visual Graphic representation */}
                    <div className="hidden lg:flex flex-col items-center justify-center">
                        <div className="relative w-72 h-72 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center p-8 transition-all duration-300 hover:scale-105 hover:border-sky-500 dark:hover:border-sky-400">
                            <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/5 to-indigo-500/5 dark:from-sky-500/10 dark:to-indigo-500/10 rounded-2xl pointer-events-none" />
                            <div className="space-y-4 text-center">
                                <div className="inline-flex p-4 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sky-500 dark:text-sky-400 mb-2 transition-transform duration-500 hover:rotate-12">
                                    <FaCode className="text-5xl" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Clean Code & Architecture</h3>
                                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-[200px] mx-auto">
                                    Designing and executing scalable, robust and production-ready applications.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Professional Associations */}
            <section id="associations" className="scroll-mt-20 py-8 reveal">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                        Startup Associations & Collaborations
                    </h2>
                    <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                        Proudly collaborated with growing startups to build premium software systems and digital solutions.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {ASSOCIATIONS.map((assoc) => (
                        <a
                            key={assoc.company}
                            href={assoc.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-sky-500 dark:hover:border-sky-400 hover:-translate-y-1"
                        >
                            <div className="space-y-4">
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                                        {assoc.logo && (
                                            <div className="flex-shrink-0 w-32 h-20 sm:w-48 sm:h-32 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-2 flex items-center justify-center overflow-hidden transition-transform duration-200 group-hover:scale-105">
                                                <img
                                                    src={assoc.logo}
                                                    alt={`${assoc.company} Logo`}
                                                    className="w-full h-full object-contain rounded-lg"
                                                />
                                            </div>
                                        )}
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors duration-200">
                                                {assoc.company}
                                            </h3>
                                            <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                                                {assoc.role}
                                            </p>
                                        </div>
                                    </div>
                                    <span className="text-xs text-sky-500 dark:text-sky-400 font-bold border border-sky-500/20 dark:border-sky-400/20 px-2 py-0.5 rounded whitespace-nowrap hidden sm:inline-block">
                                        Visit Website →
                                    </span>
                                </div>
                                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-2">
                                    {assoc.desc}
                                </p>
                            </div>
                        </a>
                    ))}
                </div>
            </section>

            {/* Education Section */}
            <section id="education" className="scroll-mt-20 py-8 reveal">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                        Education
                    </h2>
                    <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                        Academic background and software engineering foundation.
                    </p>
                </div>

                <div className="max-w-3xl mx-auto">
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6 transition-all duration-300 hover:border-sky-500 dark:hover:border-sky-400 hover:-translate-y-1">
                        <div className="flex-shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-white p-2 flex items-center justify-center overflow-hidden border border-slate-150 dark:border-slate-850">
                            <img
                                src={EDUCATION.logo}
                                alt="VTU Logo"
                                className="w-full h-full object-contain"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.parentNode.innerHTML = '<span class="text-4xl">🎓</span>';
                                }}
                            />
                        </div>
                        <div className="space-y-2 flex-grow">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                    {EDUCATION.university}
                                </h3>
                                <span className="text-xs font-bold text-sky-500 dark:text-sky-400 border border-sky-500/20 dark:border-sky-400/20 px-2.5 py-1 rounded-md w-fit">
                                    {EDUCATION.duration}
                                </span>
                            </div>
                            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                                {EDUCATION.degree} — {EDUCATION.major}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                                <FaMapMarkerAlt className="text-sky-500 dark:text-sky-400" /> {EDUCATION.location}
                            </p>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-850 mt-2">
                                Completed Bachelor of Engineering in Computer Science & Engineering under Visvesvaraya Technological University (VTU).
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Technical Skills Section */}
            <section id="skills" className="scroll-mt-20 py-8 reveal">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                        Developer Tech Stack & Core Skills
                    </h2>
                    <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                        A comprehensive set of modern technologies, libraries, and frameworks I use to build robust software systems.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {SKILLS.map((skillGroup) => (
                        <div
                            key={skillGroup.category}
                            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500 dark:hover:border-sky-400"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                                    {getSkillIcon(skillGroup.category)}
                                </span>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                    {skillGroup.category}
                                </h3>
                            </div>

                            <div className="flex flex-wrap gap-2.5">
                                {skillGroup.items.map((skill) => (
                                    <span
                                        key={skill}
                                        className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border border-slate-150 dark:border-slate-850 hover:border-sky-500 dark:hover:border-sky-450 hover:text-sky-500 dark:hover:text-sky-400 transition-all duration-200 hover:scale-105"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="scroll-mt-20 py-8 reveal">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                        Featured Full Stack & Mobile Projects
                    </h2>
                    <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                        Explore some of my recent production deployments, SaaS solutions, and client applications.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {PROJECTS.map((project, idx) => (
                        <div
                            key={project.title}
                            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-500 dark:hover:border-sky-400"
                        >
                            <div className="space-y-6">
                                <div className="flex items-center gap-3">
                                    <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sky-550 dark:text-sky-400 font-bold">
                                        {idx + 1}
                                    </span>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
                                        {project.title}
                                    </h3>
                                </div>

                                <ul className="space-y-3.5 pl-1">
                                    {project.details.map((detail, index) => (
                                        <li key={index} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                            <FaCheckCircle className="text-sky-500 dark:text-sky-400 mt-1 flex-shrink-0 text-xs" />
                                            <span>{detail}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="pt-8 mt-6 border-t border-slate-100 dark:border-slate-850 flex flex-wrap gap-2">
                                {project.tech.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-450 border border-slate-150 dark:border-slate-850"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* SaaS Product Modules Section */}
            <section id="saas-modules" className="scroll-mt-20 py-8 reveal">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                        Enterprise SaaS Architecture & Core Modules
                    </h2>
                    <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                        A detailed breakdown of components integrated into enterprise cloud systems.
                    </p>
                </div>

                {/* Single Packed Card */}
                <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 md:p-12 transition-all duration-300 hover:border-sky-500 dark:hover:border-sky-400 hover:-translate-y-1">
                    {/* Card Header details */}
                    <div className="border-b border-slate-100 dark:border-slate-850 pb-8 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="space-y-2">
                            <span className="text-xs font-bold tracking-widest uppercase text-sky-500 dark:text-sky-400">
                                SaaS Product Showcase
                            </span>
                            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
                                Inventory Management & Billing System SaaS
                            </h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                                A production-ready, multi-tenant enterprise system designed for transaction security, real-time inventory synchronization, role-based branch isolation, and invoicing workflows.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2 h-fit">
                            <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-450 border border-slate-150 dark:border-slate-850">
                                MERN Stack
                            </span>
                            <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-450 border border-slate-150 dark:border-slate-850">
                                Redux Toolkit
                            </span>
                            <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-450 border border-slate-150 dark:border-slate-850">
                                Multi-Tenant
                            </span>
                        </div>
                    </div>

                    {/* Inner Sub-grid of modules */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {SAAS_MODULES.map((module) => (
                            <div
                                key={module.name}
                                className="group p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 hover:border-sky-500 dark:hover:border-sky-400 hover:bg-white dark:hover:bg-slate-900 transition-all duration-200"
                            >
                                <div className="space-y-3">
                                    <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sky-500 dark:text-sky-400 group-hover:scale-110 transition-transform duration-200">
                                        {getSaasIcon(module.icon)}
                                    </span>
                                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                                        {module.name}
                                    </h4>
                                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                                        {module.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* AI Multi-Vendor Card */}
                <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 md:p-12 transition-all duration-300 hover:border-sky-500 dark:hover:border-sky-400 hover:-translate-y-1 mt-12">
                    {/* Card Header details */}
                    <div className="border-b border-slate-100 dark:border-slate-850 pb-8 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="space-y-2">
                            <span className="text-xs font-bold tracking-widest uppercase text-sky-500 dark:text-sky-400">
                                SaaS Product Showcase
                            </span>
                            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
                                AI-Driven Multi-Vendor E-Commerce Platform
                            </h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                                A high-performance cross-platform ecosystem featuring AI-powered background removal, image enhancement, real-time sync with Socket.io, and role-based app controls.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2 h-fit">
                            <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-450 border border-slate-150 dark:border-slate-850">
                                React Native
                            </span>
                            <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-450 border border-slate-150 dark:border-slate-850">
                                Node.js & Express
                            </span>
                            <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-450 border border-slate-150 dark:border-slate-850">
                                AI Studio
                            </span>
                        </div>
                    </div>

                    {/* Inner Sub-grid of modules */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {AI_COMMERCE_MODULES.map((module) => (
                            <div
                                key={module.name}
                                className="group p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 hover:border-sky-500 dark:hover:border-sky-400 hover:bg-white dark:hover:bg-slate-900 transition-all duration-200"
                            >
                                <div className="space-y-3">
                                    <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sky-500 dark:text-sky-400 group-hover:scale-110 transition-transform duration-200">
                                        {getSaasIcon(module.icon)}
                                    </span>
                                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                                        {module.name}
                                    </h4>
                                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                                        {module.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Spa SaaS Card */}
                <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 md:p-12 transition-all duration-300 hover:border-sky-500 dark:hover:border-sky-400 hover:-translate-y-1 mt-12">
                    {/* Card Header details */}
                    <div className="border-b border-slate-100 dark:border-slate-850 pb-8 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="space-y-2">
                            <span className="text-xs font-bold tracking-widest uppercase text-sky-500 dark:text-sky-400">
                                SaaS Product Showcase
                            </span>
                            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
                                Spa SaaS based Web Application
                            </h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                                A modern multi-tenant service platform featuring secure role-based access control (RBAC), end-to-end appointment scheduling pipelines, calendar allocations, and a billing engine.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2 h-fit">
                            <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-450 border border-slate-150 dark:border-slate-850">
                                MERN Stack
                            </span>
                            <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-450 border border-slate-150 dark:border-slate-850">
                                Multi-Tenant
                            </span>
                            <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-450 border border-slate-150 dark:border-slate-850">
                                RBAC
                            </span>
                        </div>
                    </div>

                    {/* Inner Sub-grid of modules */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {SPA_SAAS_MODULES.map((module) => (
                            <div
                                key={module.name}
                                className="group p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 hover:border-sky-500 dark:hover:border-sky-400 hover:bg-white dark:hover:bg-slate-900 transition-all duration-200"
                            >
                                <div className="space-y-3">
                                    <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sky-500 dark:text-sky-400 group-hover:scale-110 transition-transform duration-200">
                                        {getSaasIcon(module.icon)}
                                    </span>
                                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                                        {module.name}
                                    </h4>
                                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                                        {module.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="scroll-mt-20 py-8 reveal">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                        Let's Work Together
                    </h2>
                    <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                        Have an idea or a project in mind? Reach out and let's turn it into reality.
                    </p>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-12 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500 dark:hover:border-sky-400">
                    {/* Contact details */}
                    <div className="space-y-8 flex flex-col justify-between">
                        <div className="space-y-6">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                Contact Information
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                Feel free to drop a message, send an email, or connect with me via social media. I am always open to discussing new opportunities, projects, or creative ideas.
                            </p>

                            <div className="space-y-4 pt-4">
                                <div className="flex items-center gap-4 hover:translate-x-1.5 transition-transform duration-200">
                                    <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sky-500 dark:text-sky-400">
                                        <FaEnvelope className="text-lg" />
                                    </span>
                                    <div>
                                        <p className="text-xs text-slate-405 dark:text-slate-500 font-semibold uppercase tracking-wider">Email</p>
                                        <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-sky-500 dark:hover:text-sky-400 transition-colors">
                                            {PERSONAL_INFO.email}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 hover:translate-x-1.5 transition-transform duration-200">
                                    <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sky-500 dark:text-sky-400">
                                        <FaMapMarkerAlt className="text-lg" />
                                    </span>
                                    <div>
                                        <p className="text-xs text-slate-405 dark:text-slate-500 font-semibold uppercase tracking-wider">Location</p>
                                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                                            {PERSONAL_INFO.location}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Social Links inside Contact Card */}
                        <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-405 dark:text-slate-500 mb-3">Connect On Socials</p>
                            <div className="flex gap-4">
                                <a
                                    href={PERSONAL_INFO.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-sky-500 hover:text-white dark:hover:bg-sky-400 dark:hover:text-slate-900 hover:scale-110 active:scale-95 transition-all duration-200"
                                    aria-label="GitHub"
                                >
                                    <FaGithub className="text-lg" />
                                </a>
                                <a
                                    href={PERSONAL_INFO.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-sky-500 hover:text-white dark:hover:bg-sky-400 dark:hover:text-slate-900 hover:scale-110 active:scale-95 transition-all duration-200"
                                    aria-label="LinkedIn"
                                >
                                    <FaLinkedin className="text-lg" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Interactive Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-700 dark:text-slate-355 uppercase tracking-wider">Your Name</label>
                                <input
                                    type="text"
                                    name="user_name"
                                    required
                                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500 transition-colors duration-200"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-700 dark:text-slate-355 uppercase tracking-wider">Email Address</label>
                                <input
                                    type="email"
                                    name="user_email"
                                    required
                                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500 transition-colors duration-200"
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-355 uppercase tracking-wider">Subject</label>
                            <input
                                type="text"
                                name="subject"
                                required
                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500 transition-colors duration-200"
                                placeholder="Project Discussion"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-355 uppercase tracking-wider">Message</label>
                            <textarea
                                rows="4"
                                name="message"
                                required
                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500 transition-colors duration-200 resize-none"
                                placeholder="Hi Romaan, I would love to collaborate on..."
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-600 hover:to-indigo-600 text-white font-bold py-3 px-6 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                        >
                            <FaPaperPlane className="text-xs" /> Send Message
                        </button>

                        {formStatus && (
                            <p className="text-sm font-semibold text-center text-emerald-500 mt-2 transition-opacity duration-300">
                                {formStatus}
                            </p>
                        )}
                    </form>
                </div>
            </section>
        </div>
    )
}

export default Home