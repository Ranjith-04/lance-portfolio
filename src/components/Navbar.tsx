import { motion } from 'motion/react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { Button } from './ui/button';

export const Navbar = () => {
    const links = [
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
    ];

    return (
        <motion.nav
            className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className="bg-slate-900/40 backdrop-blur-md border border-white/10 rounded-full px-6 py-3 flex items-center justify-between gap-8 shadow-lg shadow-black/20">
                <a href="#" className="text-xl font-bold font-heading bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
                    RG
                </a>

                <ul className="hidden md:flex items-center gap-6">
                    {links.map((link) => (
                        <li key={link.name}>
                            <a
                                href={link.href}
                                className="text-sm font-medium text-blue-100/80 hover:text-cyan-300 transition-colors duration-200"
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-2 border-l border-white/10 pl-6 h-6">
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
            </div>
        </motion.nav>
    );
};
