import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  Menu, 
  ArrowRight, 
  CheckCircle, 
  Code, 
  Database, 
  Cloud, 
  Palette, 
  Layout, 
  Cpu,
  Linkedin,
  Github,
  Twitter,
  Dribbble,
  Home,
  Folder,
  Cpu as MemoryIcon,
  Mail,
  Box,
  X
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <Terminal className="text-primary w-8 h-8" />
            <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Dev<span className="text-primary">Portfolio</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Home</a>
            <a href="#about" className="text-sm font-medium hover:text-primary transition-colors text-slate-600 dark:text-slate-400">About</a>
            <a href="#projects" className="text-sm font-medium hover:text-primary transition-colors text-slate-600 dark:text-slate-400">Projects</a>
            <a href="#skills" className="text-sm font-medium hover:text-primary transition-colors text-slate-600 dark:text-slate-400">Skills</a>
            <button className="bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-lg text-sm font-bold transition-all shadow-lg shadow-primary/20">
              Hire Me
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-600 dark:text-slate-400">
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-16 left-0 right-0 bg-white dark:bg-background-dark border-b border-slate-200 dark:border-slate-800 p-4 shadow-xl"
          >
            <div className="flex flex-col space-y-4">
              <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium p-2">Home</a>
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium p-2">About</a>
              <a href="#projects" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium p-2">Projects</a>
              <a href="#skills" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium p-2">Skills</a>
              <button className="bg-primary text-white p-3 rounded-lg font-bold">Hire Me</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-12 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 text-center lg:text-left z-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 text-gradient leading-tight">
            Crafting Digital Excellence
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Full-stack developer specializing in building exceptional digital experiences. I turn complex problems into elegant, high-performance web applications.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a href="#projects" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all flex items-center justify-center gap-2 group shadow-xl shadow-primary/20">
              View My Work
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 px-8 py-4 rounded-xl text-lg font-bold transition-all text-center">
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex-1 relative w-full aspect-square max-w-[500px]"
        >
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-[100px]"></div>
          <div className="relative w-full h-full glass-effect rounded-3xl overflow-hidden border border-white/10 flex items-center justify-center">
            <motion.div 
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="w-64 h-64 bg-gradient-to-br from-primary via-indigo-500 to-purple-600 rounded-2xl shadow-2xl shadow-primary/50 flex items-center justify-center"
            >
              <Box className="text-white w-32 h-32" strokeWidth={1} />
            </motion.div>
            <div className="absolute top-4 right-4 bg-white/10 backdrop-blur px-3 py-2 rounded-lg border border-white/20">
              <span className="text-xs font-mono text-white/80">render_mode: optimized</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900/50" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuATD_7fpwptMBlfGZZdjuPuDvil2pRN27SESkFJUx1ctO98Z-CDkgIDAAXOvSOrLR80_4WC_nrI_WGI5VSKnJLC3NFsP2on0WjDAvTI50MPl2KA74i0-Ci9tGUIh9x1sNDF-s4qgCvcJsYvgcw1MEmx8fbqrSKqLAP9JgDW37aP2IlVtA0czl3hNIYG5OFgoEXNA3dPsavGRHbfnyQxNRzmnChTk9I6Q79z30XjJien6zCbFuxccKTKhgRa2leHMoFFs7D4sOCoaP8" 
                alt="Profile" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary p-6 rounded-2xl shadow-xl">
              <p className="text-4xl font-bold text-white leading-none">8+</p>
              <p className="text-sm text-white/80 font-medium">Years Experience</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-4">About Me</h2>
            <h3 className="text-3xl font-bold mb-6">Innovating at the intersection of design and code.</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              Based in San Francisco, I'm a software engineer passionate about creating intuitive user interfaces and robust backend systems. My journey started with a curiosity for how the web works, which evolved into a professional career building products for startups and enterprise clients.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {[
                "Performance Driven",
                "User Centric Design",
                "Clean Code Architecture",
                "Agile Methodology"
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle className="text-primary w-5 h-5 flex-shrink-0" />
                  <p className="text-sm font-medium">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skills = [
    { name: "JavaScript", icon: <Code /> },
    { name: "React / Next.js", icon: <Layout /> },
    { name: "Node.js", icon: <Cpu /> },
    { name: "PostgreSQL", icon: <Database /> },
    { name: "AWS / Vercel", icon: <Cloud /> },
    { name: "Tailwind CSS", icon: <Palette /> },
  ];

  return (
    <section className="py-24" id="skills">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-4">Expertise</h2>
          <h3 className="text-4xl font-bold">Technical Arsenal</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {skills.map((skill, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-colors flex flex-col items-center gap-4 text-center group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                {skill.icon}
              </div>
              <span className="font-bold text-sm">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Nova Analytics Platform",
      desc: "A high-performance real-time data visualization dashboard with interactive 3D elements.",
      tags: ["Next.js", "Three.js"],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDw6NOsNXNqaXXy2RfSykx2EtZxz3TXzfaWN19zQfXdYsNsjlHzNp9FAIqL1SHu8HDCWqYu2QaUKVflFUL7LqxMVXS2AyzpJtm8jmcVorPlbV_EIkINzElWGircYL4RGl95g_V_IlwrH0qDSxyX1QwNOjSJaORKIGqSzd5l3xbhZdI9aOBBApHmpiL1qZuk8RWifcgZYkp4_3tmutVsbuwweypZWdWaa1w8vgbbO3s-wlJzLCLwTQKygIlBTQQgFJmMG2qrOjAaw88"
    },
    {
      title: "Vogue Market",
      desc: "Custom headless commerce solution with ultra-fast page transitions and secure checkout.",
      tags: ["E-commerce", "Stripe"],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDNR5nzcirGFVaazvy4ARVE_YNMvwkEgK6knwfL-8lLy2TqiTW0UkBZt_2JbnH_XuBiwjNNYbSnkRmTbqfVsCmbMzoFpHQkIxpOca4QzDLDQKg6UcRgaDcA2Zn-Yw65Rs7A5XCAxU15OiAfWGEeZerWJK9IsEUEmUOtRDijSvE3EYzvVLQVOu2pPFsGAyOOsuuQ6jHj01ws2sEduaGqJePEUpuABe5deD-Pfsngi9U3zSUVgd23SJ0uZ1zccOhTl-II6YmpOsiOWJ4"
    },
    {
      title: "SyncAI Collaboration",
      desc: "Real-time collaborative workspace integrated with GPT-4 for automated workflow generation.",
      tags: ["Open AI", "WebSockets"],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDALf6mqRPJGFD-aL3P3-Y71EEzAKmaRbu0y-B1EMJPFGW5utq-uTiGH8WELmaBIbK0k1UVMvquFOn_A4rXtBVkgseMqBPyoV6Z3cUdsU8dk2Fu6cOW27xU12dZGkQ5Kx-_QFocWKzrxXCB9xy0yv7ILwcpGihI_A373X4q43uEz3LnsbtWxWda71pGxTbO2HaW5gOFGmFjnplpvacjhLFDwdf7UdJVu9wKIvfmQULSZ3Ppu8MAUYmcNFgBhQl05XH6DpohYATs1PE"
    }
  ];

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900/30" id="projects">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-4">Portfolio</h2>
            <h3 className="text-4xl font-bold">Featured Projects</h3>
          </div>
          <a href="#" className="text-primary font-bold flex items-center gap-2 hover:underline">
            View All Projects
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-all hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="aspect-video relative overflow-hidden bg-slate-200 dark:bg-slate-700">
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-primary px-6 py-2 rounded-full font-bold">View Case Study</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-4">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-2 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded uppercase">{tag}</span>
                  ))}
                </div>
                <h4 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{project.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-primary rounded-3xl p-12 overflow-hidden text-center text-white">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-black/20 rounded-full blur-[100px]"></div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 relative z-10">Ready to start your next project?</h2>
          <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto relative z-10">
            I'm currently accepting new freelance projects and full-time opportunities. Let's build something incredible together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <a href="mailto:hello@devportfolio.com" className="bg-white text-primary hover:bg-slate-100 px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-lg">
              Get in Touch
            </a>
            <a href="#" className="bg-primary/20 hover:bg-primary/30 border border-white/30 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all">
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Terminal className="text-primary w-6 h-6" />
            <span className="text-lg font-bold">DevPortfolio</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-primary text-sm font-medium transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-primary text-sm font-medium transition-colors"><Github className="w-5 h-5" /></a>
            <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-primary text-sm font-medium transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-primary text-sm font-medium transition-colors"><Dribbble className="w-5 h-5" /></a>
          </div>
          <p className="text-sm text-slate-500">© 2024 DevPortfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const MobileNav = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background-light dark:bg-background-dark border-t border-slate-200 dark:border-slate-800 px-4 pb-6 pt-2">
      <div className="flex justify-around items-center">
        <a href="#" className="flex flex-col items-center gap-1 text-primary">
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-bold">Home</span>
        </a>
        <a href="#projects" className="flex flex-col items-center gap-1 text-slate-500 dark:text-slate-400">
          <Folder className="w-6 h-6" />
          <span className="text-[10px] font-bold">Projects</span>
        </a>
        <a href="#skills" className="flex flex-col items-center gap-1 text-slate-500 dark:text-slate-400">
          <MemoryIcon className="w-6 h-6" />
          <span className="text-[10px] font-bold">Skills</span>
        </a>
        <a href="#contact" className="flex flex-col items-center gap-1 text-slate-500 dark:text-slate-400">
          <Mail className="w-6 h-6" />
          <span className="text-[10px] font-bold">Contact</span>
        </a>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <div className="selection:bg-primary/30">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CTA />
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
}
