import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, Linkedin, Mail } from 'lucide-react';

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
    ];

    const navVariants = {
        top: {
            top: 0,
            left: 0,
            right: 0,
            bottom: "auto",
            width: "100%",
            height: "auto",
            flexDirection: "row" as const,
            justifyContent: "center",
            paddingTop: "1.5rem",
            paddingLeft: "1rem",
            paddingRight: "1rem",
        },
        side: {
            top: 0,
            left: 0,
            right: "auto",
            bottom: 0,
            width: "auto",
            height: "100vh",
            flexDirection: "column" as const,
            justifyContent: "center",
            paddingTop: "0",
            paddingLeft: "1.5rem",
            paddingRight: "0",
        }
    };

    const containerVariants = {
        top: {
            flexDirection: "row" as const,
            padding: "0.75rem 1.5rem",
            gap: "2rem",
            borderRadius: "9999px",
            height: "auto",
            width: "auto"
        },
        side: {
            flexDirection: "column" as const,
            padding: "1.5rem 0.75rem",
            gap: "2rem",
            borderRadius: "9999px",
            height: "auto",
            width: "auto"
        }
    };

    return (
        <motion.nav
            className="fixed z-50 flex items-center"
            initial="top"
            animate={isScrolled ? "side" : "top"}
            variants={navVariants}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
            <motion.div
                className="bg-slate-900/40 backdrop-blur-md border border-white/10 shadow-lg shadow-black/20 flex items-center justify-between"
                variants={containerVariants}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
                <a href="#" className="text-xl font-bold font-heading bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
                    RG
                </a>

                <ul className="hidden md:flex items-center gap-6" style={{ flexDirection: isScrolled ? 'column' : 'row' }}>
                    {links.map((link) => (
                        <li key={link.name}>
                            <a
                                href={link.href}
                                className="text-sm font-medium text-blue-100/80 hover:text-cyan-300 transition-colors duration-200"
                                style={{ writingMode: isScrolled ? 'vertical-rl' : 'horizontal-tb', transform: isScrolled ? 'rotate(180deg)' : 'none' }}
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className={`flex items-center gap-2 ${isScrolled ? 'border-t pt-6 w-6 flex-col' : 'border-l pl-6 h-6 flex-row'} border-white/10 transition-all duration-500`}>
                    <a href="https://github.com/Ranjith-04" target="_blank" rel="noreferrer" className="text-blue-200 hover:text-white transition-colors">
                        <Github className="w-4 h-4" />
                    </a>
                    <a href="https://www.linkedin.com/in/ranjith-kumar-g-a0766023b/" target="_blank" rel="noreferrer" className="text-blue-200 hover:text-white transition-colors">
                        <Linkedin className="w-4 h-4" />
                    </a>
                    <a href="mailto:granjithkumar2004@gmail.com" className="text-blue-200 hover:text-white transition-colors">
                        <Mail className="w-4 h-4" />
                    </a>
                </div>
            </motion.div>
        </motion.nav>
    );
};
