import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Award, Calendar, Code, Cloud, Database, Cpu } from 'lucide-react';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Navbar } from './components/Navbar';

export default function App() {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const roles = ["DevOps Engineer", "Open Source Enthusiast", "Automation Dev"];

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      setText(isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1));

      setTypingSpeed(isDeleting ? 30 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };



  const skillCategories = [
    {
      title: "DevOps & Infrastructure",
      icon: <Cloud className="w-5 h-5" />,
      skills: ["Docker", "CI/CD Pipelines", "Git", "Linux", "Proxmox", "Ansible", "Kubernetes", "Jenkins"]
    },
    {
      title: "Cloud & Observability",
      icon: <Database className="w-5 h-5" />,
      skills: ["AWS", "Cloud Integration", "ELK Stack", "Prometheus", "Grafana"]
    },
    {
      title: "Programming & Tools",
      icon: <Code className="w-5 h-5" />,
      skills: ["Python", "Bash", "MySQL", "FastAPI", "Streamlit"]
    }
  ];

  const projects = [
    {
      title: "AirCloud: IoT-based Air Monitoring System",
      period: "Dec 2023 – May 2025",
      description: "Designed a cloud-integrated monitoring system using MQTT and containerized deployments. Implemented automation scripts for system testing and secured a $400 AUD innovation grant from La Trobe University.",
      tech: ["IoT", "MQTT", "Docker", "Cloud Integration"],
      highlight: "$400 AUD Grant Recipient"
    },
    {
      title: "Bus Allocation System",
      period: "Mar 2023 – Mar 2025",
      description: "Developed logic to optimize bus usage based on RFID signals and student traffic. Implemented machine learning to predict bus timings with 85% accuracy.",
      tech: ["RFID", "Machine Learning", "Python", "Optimization"],
      highlight: "85% Accuracy Achieved"
    }
  ];

  const experience = [
    {
      title: "Junior DevOps Engineer",
      company: "ShootUp",
      period: "Sep 2025 – Present",
      description: [
        "Implementing modern DevOps practices and automation workflows",
        "Managing cloud infrastructure and deployment pipelines",
        "Collaborating with development teams to optimize release cycles"
      ],
      color: "from-green-500/10 to-emerald-500/10"
    },
    {
      title: "SDE Intern",
      company: "Klenty Inc., Chennai",
      period: "Feb 2025 – Mar 2025",
      description: [
        "Developed FastAPI-based services and version-controlled modules using Git",
        "Created a RAG-based platform to simulate intelligent retrieval systems",
        "Documented logic flow and configuration"
      ],
      color: "from-blue-500/10 to-cyan-500/10"
    },
    {
      title: "AI Intern",
      company: "Edufic Digital, Chennai",
      period: "Jul 2024 – Aug 2024",
      description: [
        "Participated in the development of AI-assisted automation systems for education platforms",
        "Contributed documentation, interface testing, and functional logic mapping tasks"
      ],
      color: "from-purple-500/10 to-pink-500/10"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900 relative overflow-hidden font-sans">
      <Navbar />
      {/* Neon gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-blue-500/5 to-teal-500/10 pointer-events-none" />

      {/* Hero Section */}
      <motion.section
        id="about"
        className="relative py-32 px-6 max-w-5xl mx-auto pt-40"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="text-center space-y-8" variants={itemVariants}>
          <motion.div
            className="relative inline-block"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10 blur-3xl" />
            <motion.h1
              className="relative text-5xl md:text-7xl tracking-tight bg-gradient-to-r from-cyan-300 via-blue-300 to-teal-300 bg-clip-text text-transparent font-heading font-bold"
              variants={itemVariants}
            >
              Ranjith Kumar G
            </motion.h1>
          </motion.div>

          <motion.div
            className="space-y-4"
            variants={itemVariants}
          >
            <p className="text-2xl md:text-3xl text-cyan-100 h-8">
              ECE Graduate — <span className="text-cyan-400 font-semibold">{text}</span>
              <span className="animate-pulse">|</span>
            </p>
            <p className="text-lg text-blue-200 max-w-2xl mx-auto leading-relaxed">
              Building scalable infrastructure and automation solutions with a passion for cloud technologies
            </p>
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-4 pt-8"
            variants={itemVariants}
          >
            <Button
              size="lg"
              className="group bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-lg hover:shadow-cyan-500/25 hover:shadow-xl transition-all duration-300"
              asChild
            >
              <a href="https://www.linkedin.com/in/ranjith-kumar-g-a0766023b/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-200" />
                Connect on LinkedIn
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="group border-2 border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-slate-900 transition-all duration-300 shadow-lg hover:shadow-cyan-400/25 hover:shadow-xl"
              asChild
            >
              <a href="https://github.com/Ranjith-04" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-200" />
                View GitHub
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Contact Info */}
      <motion.section
        className="py-8 px-6 max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div
          className="flex flex-wrap justify-center gap-8 text-blue-200"
          variants={itemVariants}
        >
          <motion.div
            className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/70 backdrop-blur-sm border border-cyan-500/30 hover:bg-slate-700/80 hover:border-cyan-400/50 transition-colors duration-200"
            whileHover={{ scale: 1.05 }}
          >
            <Mail className="w-5 h-5 text-cyan-400" />
            <span className="text-cyan-100">granjithkumar2004@gmail.com</span>
          </motion.div>
          <motion.div
            className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/70 backdrop-blur-sm border border-cyan-500/30 hover:bg-slate-700/80 hover:border-cyan-400/50 transition-colors duration-200"
            whileHover={{ scale: 1.05 }}
          >
            <Phone className="w-5 h-5 text-cyan-400" />
            <span className="text-cyan-100">+91 93420 27381</span>
          </motion.div>
          <motion.div
            className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/70 backdrop-blur-sm border border-cyan-500/30 hover:bg-slate-700/80 hover:border-cyan-400/50 transition-colors duration-200"
            whileHover={{ scale: 1.05 }}
          >
            <MapPin className="w-5 h-5 text-cyan-400" />
            <span className="text-cyan-100">Chennai, Tamil Nadu</span>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Professional Summary */}
      <motion.section
        className="py-20 px-6 max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div variants={itemVariants}>
          <h2 className="text-4xl mb-12 text-center bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent font-heading font-bold">About Me</h2>
          <motion.div
            className="relative"
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-teal-500/10 rounded-2xl blur-xl" />
            <Card className="relative p-10 bg-slate-800/70 backdrop-blur-sm border-2 border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-500 shadow-2xl shadow-cyan-500/10">
              <p className="text-xl leading-relaxed text-blue-100 text-center max-w-4xl mx-auto">
                Electronics and Communication Engineering (ECE) graduate with a growing expertise in <span className="text-cyan-300 font-medium">DevOps practices</span>,
                cloud infrastructure, and automation workflows, backed by a solid programming foundation in <span className="text-cyan-300 font-medium">Python and Linux systems</span>.
                Hands-on experience with containerization, CI/CD pipelines, and cloud services through academic projects and internships.
                Skilled in version control, scripting, and collaborative development environments. Enthusiastic about building, deploying,
                and maintaining <span className="text-cyan-300 font-medium">scalable platforms</span> that integrate seamlessly with production environments.
              </p>
            </Card>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Skills */}
      <motion.section
        id="skills"
        className="py-20 px-6 max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div variants={itemVariants}>
          <h2 className="text-4xl mb-12 text-center bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent font-heading font-bold">Technical Skills</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="p-6 h-full bg-slate-800/70 backdrop-blur-sm border-2 border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-cyan-500/10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400">
                      {category.icon}
                    </div>
                    <h3 className="text-lg text-cyan-100">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <motion.div
                        key={skill}
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <Badge
                          variant="secondary"
                          className="px-3 py-1.5 bg-gradient-to-r from-slate-700 to-slate-600 text-cyan-200 hover:from-cyan-600 hover:to-blue-600 hover:text-white transition-all duration-200"
                        >
                          {skill}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* Experience */}
      <motion.section
        id="experience"
        className="py-20 px-6 max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div variants={itemVariants}>
          <h2 className="text-4xl mb-12 text-center bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent font-heading font-bold">Experience</h2>
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="p-8 bg-slate-800/70 backdrop-blur-sm border-2 border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-cyan-500/10">
                  <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-6">
                    <div className="space-y-2">
                      <h3 className="text-2xl text-cyan-100">{exp.title}</h3>
                      <p className="text-xl text-blue-200">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-2 text-blue-300 mt-4 lg:mt-0 bg-slate-700/50 px-4 py-2 rounded-full">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {exp.description.map((item, i) => (
                      <motion.li
                        key={i}
                        className="text-blue-200 flex items-start gap-3 text-lg"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <span className="w-2 h-2 bg-cyan-400 rounded-full mt-3 flex-shrink-0"></span>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* Projects */}
      <motion.section
        id="projects"
        className="py-20 px-6 max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div variants={itemVariants}>
          <h2 className="text-4xl mb-12 text-center bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent font-heading font-bold">Featured Projects</h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="p-8 h-full bg-slate-800/70 backdrop-blur-sm border-2 border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-cyan-500/10 group">
                  <div className="flex justify-between items-start mb-6">
                    <div className="space-y-2">
                      <Badge variant="outline" className="text-xs bg-cyan-500/20 text-cyan-300 border-cyan-400/30">
                        {project.highlight}
                      </Badge>
                      <h3 className="text-xl text-cyan-100 group-hover:text-cyan-300 transition-colors duration-200">{project.title}</h3>
                    </div>
                    <ExternalLink className="w-6 h-6 text-blue-300 group-hover:text-cyan-300 group-hover:scale-110 transition-all duration-200" />
                  </div>
                  <div className="flex items-center gap-2 text-blue-300 mb-6 bg-slate-700/50 px-3 py-1.5 rounded-full w-fit">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{project.period}</span>
                  </div>
                  <p className="text-blue-200 mb-6 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <Badge variant="outline" className="bg-gradient-to-r from-slate-700/50 to-slate-600/50 text-cyan-200 border-cyan-500/30 hover:from-cyan-600/20 hover:to-blue-600/20 hover:border-cyan-400/50 transition-all duration-200">
                          {tech}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* Education & Awards */}
      <motion.section
        className="py-20 px-6 max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div variants={itemVariants}>
          <h2 className="text-4xl mb-12 text-center bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent font-heading font-bold">Education & Achievements</h2>
          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="p-8 h-full bg-slate-800/70 backdrop-blur-sm border-2 border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-cyan-500/10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-cyan-500/20 rounded-lg">
                    <Cpu className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h3 className="text-2xl text-cyan-100">Education</h3>
                </div>
                <div className="space-y-6">
                  <div className="p-4 bg-slate-700/50 rounded-lg">
                    <p className="font-medium text-lg mb-2 text-cyan-200">Bachelor of Engineering (B.E.)</p>
                    <p className="text-blue-200 mb-1">Electronics and Communication Engineering</p>
                    <p className="text-sm text-blue-300 mb-2">KCG College of Technology, Chennai</p>
                    <div className="flex items-center gap-4 text-sm">
                      <Badge variant="outline" className="bg-teal-500/20 text-teal-300 border-teal-400/30">
                        CGPA: 7.4
                      </Badge>
                      <span className="text-blue-300">Expected: 2025</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="p-8 h-full bg-slate-800/70 backdrop-blur-sm border-2 border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-cyan-500/10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-yellow-500/20 rounded-lg">
                    <Award className="w-6 h-6 text-yellow-400" />
                  </div>
                  <h3 className="text-2xl text-cyan-100">Awards & Certifications</h3>
                </div>
                <div className="space-y-4">
                  <motion.div
                    className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-lg"
                    whileHover={{ x: 5 }}
                  >
                    <Award className="w-5 h-5 text-yellow-400" />
                    <span className="text-cyan-200">3rd Place – IEEE SETC 2024</span>
                  </motion.div>
                  <motion.div
                    className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-lg"
                    whileHover={{ x: 5 }}
                  >
                    <Award className="w-5 h-5 text-yellow-400" />
                    <span className="text-cyan-200">2nd Place – VELS VISAI Project Expo</span>
                  </motion.div>
                  <div className="pt-2">
                    <p className="text-blue-200 mb-3">Certifications:</p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-blue-200">
                        <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></span>
                        Learn Ethical Hacking from Scratch – Udemy
                      </li>
                      <li className="flex items-start gap-2 text-blue-200">
                        <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></span>
                        Cisco CyberSecurity Essentials
                      </li>
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </motion.section>

      {/* Footer */}
      <motion.footer
        className="py-16 px-6 max-w-5xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div
          className="bg-slate-800/70 backdrop-blur-sm border-2 border-cyan-500/30 rounded-2xl p-8"
          variants={itemVariants}
        >
          <motion.div
            className="flex justify-center gap-4 mb-6"
            variants={itemVariants}
          >
            <Button
              variant="ghost"
              size="lg"
              className="text-cyan-300 hover:scale-110 hover:bg-cyan-500/20 hover:text-cyan-200 transition-all duration-200"
              asChild
            >
              <a href="https://www.linkedin.com/in/ranjith-kumar-g-a0766023b/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-6 h-6" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="text-cyan-300 hover:scale-110 hover:bg-cyan-500/20 hover:text-cyan-200 transition-all duration-200"
              asChild
            >
              <a href="https://github.com/Ranjith-04" target="_blank" rel="noopener noreferrer">
                <Github className="w-6 h-6" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="text-cyan-300 hover:scale-110 hover:bg-cyan-500/20 hover:text-cyan-200 transition-all duration-200"
              asChild
            >
              <a href="mailto:granjithkumar2004@gmail.com">
                <Mail className="w-6 h-6" />
              </a>
            </Button>
          </motion.div>
          <motion.p
            className="text-blue-200"
            variants={itemVariants}
          >
            © 2025 Ranjith Kumar G. Crafted with React, Motion & passion for innovation.
          </motion.p>
        </motion.div>
      </motion.footer>
    </div>
  );
}