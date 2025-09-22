import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { 
  Home, User, Briefcase, Mail, ExternalLink, Copy, Check, ArrowRight, Download, 
  MapPin, Calendar, Code, Award, Phone, Send, Heart, Github, Linkedin, Twitter, 
  Instagram, Facebook, Youtube, AlertTriangle
} from 'lucide-react';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [emailCopied, setEmailCopied] = useState(false);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');

  // Loading effect
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Email copy functionality
  const copyEmail = () => {
    navigator.clipboard.writeText('mohityadavsatoria@gmail.com');
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  // Form handling
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('sending');

    const serviceId = 'service_d16x66p';
    const templateId = 'template_513eize';
    const publicKey = 'vnSR471fCV7nV0bd7';

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
      to_name: 'Mohit Yadav'
    };

    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then(() => {
        setFormStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setFormStatus(''), 3000);
      })
      .catch(() => {
        setFormStatus('error');
        setTimeout(() => setFormStatus(''), 3000);
      });
  };

  // Scroll tracking for active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Data arrays
  const projects = [
    { 
      id: 1, 
      icon: "", 
      title: "Bollywood News Website", 
      description: "Modern news platform with real-time updates and responsive design", 
      tech: "React • Node.js • MongoDB", 
      url: "Plusonupdates.com", 
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" 
    },
    { 
      id: 2, 
      icon: "", 
      title: "E-commerce Platform", 
      description: "Full-stack shopping experience with cart and payment integration", 
      tech: "React • Express • Stripe", 
      url: "https://mohityadav023.github.io/Menswear-Ecommarce-Website-Mohit-s-Store-/", 
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" 
    },
    { 
      id: 3, 
      icon: "", 
      title: "Youtube clone", 
      description: "Animated personal portfolio with modern glassmorphism design", 
      tech: "React • Framer Motion • CSS", 
      url: " youtube-clone-rosy-pi.vercel.app", 
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)" 
    },
  ];

  const contactInfo = [
    { icon: Phone, title: "Phone", value: "+91 7014233350", link: "tel:+917014233350" },
    { icon: Mail, title: "Email", value: "mohityadavsatoria@gmail.com", link: "mailto:mohityadavsatoria@gmail.com" },
    { icon: MapPin, title: "Address", value: "Kotkasim, Rajasthan, India", link: "https://maps.google.com" }
  ];

  const socialLinks = [
    { icon: Github, url: "https://github.com/mohityadav", color: "#5b7ec2" },
    { icon: Linkedin, url: "https://linkedin.com/in/mohityadav", color: "#5b7ec2" }
  ];

  // Loading screen
  if (isLoading) {
    return (
      <div className="loading-screen">
        <motion.div 
          className="loading-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div 
            className="loading-spinner"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <motion.h2 
            className="loading-text"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Loading Portfolio...
          </motion.h2>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="portfolio-container">      
      {/* Floating particles background */}
      <div className="floating-particles">
        {[...Array(6)].map((_, i) => (
          <motion.div 
            key={i} 
            className={`particle particle-${i + 1}`} 
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3]
            }} 
            transition={{ 
              duration: 10 + i * 2, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }} 
          />
        ))}
      </div>
     
      {/* Enhanced Navigation Bar */}
      <motion.nav 
        className="premium-navbar" 
        initial={{ y: -100, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <div className="navbar-wrapper">
          <motion.div 
            className="navbar-brand" 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <h2>Mohit's Portfolio</h2>
          </motion.div>
          
          <div className="navbar-menu">
            <div className="nav-links-container">
              {[
                { section: 'home', label: 'Home' }, 
                { section: 'about', label: 'About' }, 
                { section: 'projects', label: 'Projects' }, 
                { section: 'contact', label: 'Contact' }
              ].map(({ section, label }) => (
                <motion.a 
                  key={section} 
                  href={`#${section}`} 
                  className={`premium-nav-link ${activeSection === section ? 'active' : ''}`}
                  whileHover={{ scale: 1.05, y: -2 }} 
                  whileTap={{ scale: 0.95 }}
                >
                  <span>{label}</span>
                </motion.a>
              ))}
            </div>
            
            <div className="mobile-nav-container">
              {[
                { section: 'home', icon: Home }, 
                { section: 'about', icon: User }, 
                { section: 'projects', icon: Briefcase }, 
                { section: 'contact', icon: Mail }
              ].map(({ section, icon: Icon }) => (
                <motion.a 
                  key={section} 
                  href={`#${section}`} 
                  className={`premium-mobile-nav-link ${activeSection === section ? 'active' : ''}`}
                  whileHover={{ scale: 1.1, y: -2 }} 
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Enhanced Hero Section */}
      <section id="home" className="premium-hero-section">
        <div className="hero-wrapper">
          <motion.div 
            className="hero-content" 
            initial={{ opacity: 0, x: -50 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.span 
              className="hero-badge" 
              initial={{ opacity: 0, scale: 0.8 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              Frontend Developer
            </motion.span>
            
            <motion.h1 
              className="hero-title" 
              initial={{ opacity: 0, y: 30 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 1, duration: 0.8 }}
            >
              I'm <span className="name-highlight">Mohit Yadav</span>
            </motion.h1>
            
            <motion.p 
              className="hero-description" 
              initial={{ opacity: 0, y: 30 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              Frontend developer with a passion for creating responsive, user-friendly websites. Currently pursuing B.Tech in Computer Science at SITM and working on real-world projects.
            </motion.p>
            
            <motion.div 
              className="hero-action-buttons" 
              initial={{ opacity: 0, y: 30 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 1.4, duration: 0.8 }}
            >
              <motion.a 
                href="/Mohit_Yadav_Resume.pdf"
                download="Mohit_Yadav_Frontend_Developer_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="premium-btn primary" 
                whileHover={{ scale: 1.05, y: -2 }} 
                whileTap={{ scale: 0.95 }}
              >
                <Download size={18} />
                <span>Download CV</span>
              </motion.a>

              <motion.button 
                className="premium-btn secondary" 
                onClick={copyEmail} 
                whileHover={{ scale: 1.05, y: -2 }} 
                whileTap={{ scale: 0.95 }}
              >
                {emailCopied ? <Check size={16} /> : <Copy size={16} />} 
                <span>{emailCopied ? 'Copied!' : 'Copy Email'}</span>
              </motion.button>
            </motion.div>
          </motion.div>
          
          {/* Enhanced Profile Card */}
          <motion.div 
            className="hero-profile-container" 
            initial={{ opacity: 0, scale: 0.8, x: 50 }} 
            animate={{ opacity: 1, scale: 1, x: 0 }} 
            transition={{ duration: 1, delay: 0.6 }}
          >
            <motion.div 
              className="premium-profile-card" 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ 
                initial: { duration: 0.6 },
                hover: { duration: 0.4, type: "spring", stiffness: 300 }
              }}
            >
              <div className="profile-image-wrapper">
                <motion.img 
                  src="/IMG_20250808_21370152.jpeg" 
                  alt="Mohit Yadav" 
                  className="profile-image"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                />
                <div className="image-overlay"></div>
                
                <motion.div 
                  className="verified-indicator"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path 
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
              </div>

              <motion.div 
                className="profile-info"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <h3 className="profile-name">Mohit Yadav</h3>
                <p className="profile-tagline">Frontend Developer focused on intuitive user experiences.</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced About Section */}
      <motion.section 
        id="about" 
        className="premium-about-section" 
        initial={{ opacity: 0 }} 
        whileInView={{ opacity: 1 }} 
        transition={{ duration: 0.8 }} 
        viewport={{ once: true }}
      >
        <div className="about-wrapper">
          <motion.div 
            className="about-text-content" 
            initial={{ opacity: 0, x: -50 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8, delay: 0.2 }} 
            viewport={{ once: true }}
          >
            <motion.h2 
              className="section-title" 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.8 }} 
              viewport={{ once: true }}
            >
              About Me
            </motion.h2>
            
            <motion.p 
              className="about-intro-text" 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.8, delay: 0.3 }} 
              viewport={{ once: true }}
            >
              Hello! I'm Mohit Yadav, a passionate frontend developer dedicated to crafting exceptional digital experiences.I specialize in building modern, responsive, and user-friendly websites.
            </motion.p>
            
            <motion.p 
              className="about-description-text" 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.8, delay: 0.4 }} 
              viewport={{ once: true }}
            >
              Currently pursuing my B.Tech in Computer Science at SITM, I combine academic knowledge with practical expertise to deliver high-quality solutions. My journey in web development started with curiosity and has evolved into a passion for creating innovative digital products.
            </motion.p>
            
            <motion.div 
              className="premium-info-grid" 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.8, delay: 0.5 }} 
              viewport={{ once: true }}
            >
              {[
                { icon: MapPin, title: "Location", value: "Kotkasim, Rajasthan, India" },
                { icon: Calendar, title: "Experience", value: "Fresher" },
                { icon: Code, title: "Specialization", value: "React Development" },
                { icon: Award, title: "Education", value: "B.Tech Computer Science" }
              ].map(({ icon: Icon, title, value }, index) => (
                <motion.div 
                  key={title}
                  className="premium-info-card" 
                  whileHover={{ scale: 1.03, y: -5 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <div className="info-icon-wrapper">
                    <Icon size={22} className="info-icon" />
                  </div>
                  <div className="info-content">
                    <h4>{title}</h4>
                    <p>{value}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="about-image-section" 
            initial={{ opacity: 0, scale: 0.8, x: 50 }} 
            whileInView={{ opacity: 1, scale: 1, x: 0 }} 
            transition={{ duration: 1, delay: 0.3 }} 
            viewport={{ once: true }}
          >
            <motion.div 
              className="premium-about-image-container" 
              whileHover={{ y: -10, scale: 1.02 }} 
              animate={{ y: [0, -8, 0] }} 
              transition={{ 
                y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                hover: { duration: 0.4 }
              }}
            >
              <div className="about-image-frame">
                <motion.img 
                  src="/IMG_20250808_21370666.jpeg"
                  alt="Mohit Yadav - About" 
                  className="about-image" 
                  whileHover={{ scale: 1.05 }} 
                  transition={{ duration: 0.3 }} 
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Enhanced Projects Section */}
      <motion.section 
        id="projects" 
        className="premium-projects-section" 
        initial={{ opacity: 0 }} 
        whileInView={{ opacity: 1 }} 
        transition={{ duration: 0.8 }} 
        viewport={{ once: true }}
      >
        <motion.div 
          className="projects-header-section" 
          initial={{ opacity: 0, y: 50 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }} 
          viewport={{ once: true }}
        >
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Showcasing my best work in web development</p>
        </motion.div>
        
        <div className="premium-projects-grid">
          <AnimatePresence>
            {projects.map((project, index) => (
              <motion.div 
                key={project.id} 
                className="premium-project-card" 
                initial={{ opacity: 0, y: 60 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.8, delay: index * 0.15 }} 
                viewport={{ once: true }} 
                whileHover={{ y: -12, scale: 1.03 }} 
                onHoverStart={() => setHoveredProject(project.id)} 
                onHoverEnd={() => setHoveredProject(null)}
              >
                <div className="project-card-header">
                  <motion.div 
                    className="project-icon-wrapper" 
                    animate={{ 
                      rotate: hoveredProject === project.id ? [0, 10, -10, 0] : 0,
                      scale: hoveredProject === project.id ? 1.1 : 1 
                    }} 
                    transition={{ duration: 0.5 }}
                  >
                    <span className="project-icon">{project.icon}</span>
                  </motion.div>
                  
                  <motion.div 
                    className="project-link-icon" 
                    animate={{ 
                      x: hoveredProject === project.id ? 5 : 0, 
                      y: hoveredProject === project.id ? -5 : 0 
                    }}
                  >
                    <ExternalLink size={20} />
                  </motion.div>
                </div>
                
                <div className="project-card-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <span className="project-technologies">{project.tech}</span>
                  <span className="project-link">{project.url}</span>
                </div>
                
                <motion.div 
                  className="project-hover-background" 
                  style={{ background: project.gradient }}
                  animate={{ 
                    opacity: hoveredProject === project.id ? 0.1 : 0 
                  }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.section>

      {/* Enhanced Skills Section */}
      <motion.section 
        className="premium-skills-section" 
        initial={{ opacity: 0 }} 
        whileInView={{ opacity: 1 }} 
        transition={{ duration: 0.8 }} 
        viewport={{ once: true }}
      >
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 50 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }} 
          viewport={{ once: true }}
        >
          Skills & Technologies
        </motion.h2>
        
        <div className="premium-skills-grid">
          {['React.js', 'JavaScript', 'HTML', 'CSS', 'Git', 'Python (Beginner)'].map((skill, index) => (
            <motion.div 
              key={skill} 
              className="premium-skill-item" 
              initial={{ opacity: 0, scale: 0.8 }} 
              whileInView={{ opacity: 1, scale: 1 }} 
              transition={{ duration: 0.5, delay: index * 0.1 }} 
              viewport={{ once: true }} 
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <span className="skill-text">{skill}</span>
              <div className="skill-glow"></div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Enhanced Contact Section */}
      <motion.section 
        id="contact" 
        className="premium-contact-section" 
        initial={{ opacity: 0 }} 
        whileInView={{ opacity: 1 }} 
        transition={{ duration: 0.8 }} 
        viewport={{ once: true }}
      >
        <div className="contact-wrapper">
          <motion.div 
            className="contact-header-section" 
            initial={{ opacity: 0, y: 50 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8 }} 
            viewport={{ once: true }}
          >
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-subtitle">Let's discuss your next project. I'm always excited to work on amazing ideas!</p>
          </motion.div>
          
          <div className="contact-content-wrapper">
            <motion.div 
              className="contact-info-section" 
              initial={{ opacity: 0, x: -50 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.8, delay: 0.2 }} 
              viewport={{ once: true }}
            >
              <motion.div className="premium-contact-info-card" whileHover={{ y: -8 }}>
                <h3>Contact Information</h3>
                <p>Feel free to reach out through any of these channels. I'll get back to you as soon as possible!</p>
                
                <div className="contact-items-list">
                  {contactInfo.map((item, index) => (
                    <motion.a 
                      key={index} 
                      href={item.link} 
                      className="premium-contact-item" 
                      whileHover={{ x: 8, scale: 1.02 }} 
                      initial={{ opacity: 0, x: -20 }} 
                      whileInView={{ opacity: 1, x: 0 }} 
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }} 
                      viewport={{ once: true }}
                    >
                      <div className="contact-item-icon">
                        <item.icon size={22} />
                      </div>
                      <div className="contact-item-info">
                        <span className="contact-item-label">{item.title}</span>
                        <span className="contact-item-value">{item.value}</span>
                      </div>
                    </motion.a>
                  ))}
                </div>
                
                <div className="premium-social-section">
                  <h4>Follow Me</h4>
                  <div className="premium-social-links">
                    {socialLinks.slice(0, 4).map((social, index) => (
                      <motion.a 
                        key={index} 
                        href={social.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="premium-social-link" 
                        style={{ '--social-color': social.color }} 
                        whileHover={{ scale: 1.15, y: -3 }} 
                        whileTap={{ scale: 0.95 }} 
                        initial={{ opacity: 0, y: 20 }} 
                        whileInView={{ opacity: 1, y: 0 }} 
                        transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }} 
                        viewport={{ once: true }}
                      >
                        <social.icon size={20} />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="contact-form-section" 
              initial={{ opacity: 0, x: 50 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.8, delay: 0.4 }} 
              viewport={{ once: true }}
            >
              <motion.form 
                className="premium-contact-form" 
                onSubmit={handleSubmit} 
                whileHover={{ y: -8 }}
              >
                <div className="form-row">
                  <motion.input 
                    type="text" 
                    name="name" 
                    placeholder="Your Name" 
                    value={formData.name} 
                    onChange={handleInputChange} 
                    required 
                    className="premium-form-input" 
                    whileFocus={{ scale: 1.02 }} 
                  />
                </div>
                
                <div className="form-row">
                  <motion.input 
                    type="email" 
                    name="email" 
                    placeholder="Your Email" 
                    value={formData.email} 
                    onChange={handleInputChange} 
                    required 
                    className="premium-form-input" 
                    whileFocus={{ scale: 1.02 }} 
                  />
                </div>
                
                <div className="form-row">
                  <motion.input 
                    type="text" 
                    name="subject" 
                    placeholder="Subject" 
                    value={formData.subject} 
                    onChange={handleInputChange} 
                    required 
                    className="premium-form-input" 
                    whileFocus={{ scale: 1.02 }} 
                  />
                </div>
                
                <div className="form-row">
                  <motion.textarea 
                    name="message" 
                    placeholder="Your Message" 
                    value={formData.message} 
                    onChange={handleInputChange} 
                    required 
                    rows="5" 
                    className="premium-form-input premium-form-textarea" 
                    whileFocus={{ scale: 1.02 }} 
                  />
                </div>
                
                <motion.button 
                  type="submit" 
                  className="premium-form-submit" 
                  whileHover={{ scale: 1.05, y: -2 }} 
                  whileTap={{ scale: 0.95 }} 
                  disabled={formStatus === 'sending'}
                >
                  {formStatus === 'sending' ? (
                    <>
                      <motion.div 
                        className="premium-spinner" 
                        animate={{ rotate: 360 }} 
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }} 
                      />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
                
                <AnimatePresence>
                  {formStatus === 'success' && (
                    <motion.div 
                      className="premium-form-success" 
                      initial={{ opacity: 0, y: 10 }} 
                      animate={{ opacity: 1, y: 0 }} 
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <Check size={20} />
                      <span>Message sent successfully!</span>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                <AnimatePresence>
                  {formStatus === 'error' && (
                    <motion.div 
                      className="premium-form-error" 
                      initial={{ opacity: 0, y: 10 }} 
                      animate={{ opacity: 1, y: 0 }} 
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <AlertTriangle size={20} />
                      <span>Failed to send message. Please try again!</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.form>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Enhanced Footer */}
      <motion.footer 
        className="premium-footer" 
        initial={{ opacity: 0 }} 
        whileInView={{ opacity: 1 }} 
        transition={{ duration: 0.8 }} 
        viewport={{ once: true }}
      >
        <div className="footer-wrapper">
          <motion.div 
            className="footer-main-section" 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.2 }} 
            viewport={{ once: true }}
          >
            <div className="footer-brand-section">
              <h3>Mohit Yadav</h3>
              <p>Frontend Developer specializing in React.js and modern web technologies.</p>
            </div>
            
            <div className="footer-navigation">
              <div className="footer-nav-column">
                <h4>Quick Links</h4>
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#projects">Projects</a>
                <a href="#contact">Contact</a>
              </div>
              
              <div className="footer-social-column">
                <h4>Connect</h4>
                <div className="footer-social-links">
                  {socialLinks.map((social, index) => (
                    <motion.a 
                      key={index} 
                      href={social.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="footer-social-link" 
                      style={{ '--social-color': social.color }} 
                      whileHover={{ scale: 1.2, y: -3 }} 
                      whileTap={{ scale: 0.95 }}
                    >
                      <social.icon size={18} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="footer-bottom-section" 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            transition={{ duration: 0.8, delay: 0.4 }} 
            viewport={{ once: true }}
          >
            <p>© 2025 Mohit Yadav. Made with <Heart size={16} className="heart-icon" /> in India</p>
            <div className="footer-legal-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </motion.div>
        </div>
      </motion.footer>
    </div>
  );
}

export default App;
