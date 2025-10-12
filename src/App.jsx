import React, { useEffect, useState } from 'react';
import raisenPhoto from './assets/raisen.jpg';


const lines = [
  '> Initializing Cyber Kernel...',
  '> Authenticating user: raisen_thomas',
  '> Scanning ports... ✔️',
  '> Deploying honeypots... 🪤',
  '> Establishing secure connection... 🔐',
  '> Decrypting user data... 🔓',
  '> Loading portfolio interface...',
  '> Welcome, Guest. Access granted.'
];

const skills = [
  { name: 'HTML/CSS', level: 90, category: 'frontend' },
  { name: 'React', level: 85, category: 'frontend' },
  { name: 'Python', level: 85, category: 'backend' },
  { name: 'Flask', level: 75, category: 'backend' },
  { name: 'Java', level: 60, category: 'backend' },
  { name: 'C/C++', level: 55, category: 'backend' },
  { name: 'MongoDB', level: 75, category: 'database' },
  { name: 'SQL', level: 80, category: 'database' },
  { name: 'PyMongo', level: 70, category: 'database' }
];

const certificationsData = {
  'google-cybersecurity': {
    title: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google Career Certificates via Coursera',
    icon: '🛡️',
    status: 'COMPLETED',
    shortDescription: 'Comprehensive 8-course cybersecurity program covering fundamentals, risk management, and hands-on skills.',
    description: 'Comprehensive 8-course program covering cybersecurity fundamentals, risk management, network security, Linux & SQL, threat detection, incident response, and Python automation. Designed to prepare for entry-level cybersecurity roles.',
    completionDate: 'August 5, 2024',
    skills: ['Python Programming', 'Linux & SQL', 'SIEM Tools', 'IDS Systems', 'Risk Assessment', 'Incident Response'],
    stats: {
      courses: '8 Completed',
      certificateId: '1X0LULRAI8PD',
      provider: 'Coursera'
    },
    verificationLink: 'https://coursera.org/verify/professional-cert/1X0LULRAI8PD'
  },
  'tryhackme-presecurity': {
    title: 'TryHackMe Pre Security',
    issuer: 'TryHackMe',
    icon: '🚀',
    status: 'COMPLETED',
    shortDescription: 'Foundational cybersecurity learning path with hands-on practical labs and security fundamentals.',
    description: 'Foundational cybersecurity learning path covering web application security, network security, Linux fundamentals, and Windows security basics. Hands-on practical learning approach.',
    completionDate: 'May 19, 2025',
    skills: ['Web Security', 'Network Basics', 'Linux Fundamentals', 'Windows Security', 'Practical Labs'],
    stats: {
      timeCompleted: '7h 38m',
      certificateId: 'THM-VA14RP0H4C',
      provider: 'TryHackMe'
    }
  },
  'forage-commonwealth': {
    title: 'Commonwealth Bank Cybersecurity Job Simulation',
    issuer: 'Forage Virtual Experience Platform',
    icon: '🏦',
    status: 'COMPLETED',
    shortDescription: 'Real-world cybersecurity job simulation with practical banking security scenarios.',
    description: 'Practical job simulation covering real-world cybersecurity tasks in a banking environment. Completed hands-on exercises in data analysis, incident response, security awareness, and penetration testing.',
    completionDate: 'August 13, 2024',
    skills: ['Data Analysis', 'Incident Response', 'Security Awareness', 'Penetration Testing', 'Banking Security'],
    stats: {
      duration: 'Jul-Aug 2024',
      verificationCode: 'kPCFPaLQgWcrsM7Zh',
      provider: 'Forage'
    }
  },
  'comptia-security': {
    title: 'CompTIA Security+',
    issuer: 'CompTIA',
    icon: '🔐',
    status: 'IN_PROGRESS',
    shortDescription: 'Industry-standard certification covering cybersecurity fundamentals and threat management.',
    description: 'Industry-standard certification covering cybersecurity fundamentals, threat management, cryptography, identity management, and security architecture. Currently preparing for the exam.',
    expectedDate: '2025',
    skills: ['Security Frameworks', 'Cryptography', 'Identity Management', 'Vulnerability Assessment', 'Security Architecture'],
    stats: {
      progress: '75%',
      provider: 'CompTIA'
    }
  },
  'future-certs': {
    title: 'Future Certifications',
    issuer: 'Various Providers',
    icon: '🎯',
    status: 'PLANNED',
    shortDescription: 'Advanced cybersecurity certifications to deepen expertise in offensive and defensive security.',
    description: 'Planning to pursue advanced cybersecurity certifications including CEH (Ethical Hacking), CISSP, or cloud security certifications to deepen expertise in offensive and defensive security.',
    timeline: '2025+',
    skills: ['Ethical Hacking', 'Penetration Testing', 'Cloud Security', 'Advanced Threats'],
    stats: {
      timeline: '2025+',
      focus: 'Advanced Security'
    }
  }
};

const projectsData = {
  'urban-unity': {
    title: 'UrbanUnity',
    subtitle: 'Municipal Services Management Platform',
    icon: '🏙️',
    status: 'ACTIVE',
    shortDescription: 'A comprehensive digital platform bridging citizens and municipal authorities through streamlined issue reporting and community engagement.',
    description: 'UrbanUnity is a comprehensive digital platform designed to bridge the gap between citizens and municipal authorities, streamlining issue reporting, service requests, and community engagement. The platform empowers residents to actively participate in their city\'s development while enabling efficient management of urban infrastructure and services.',
    
    keyFeatures: [
      {
        icon: '🏛️',
        title: 'Multi-Role System',
        description: 'Citizens report issues, Government officials manage and assign, Contractors execute and update status'
      },
      {
        icon: '📍',
        title: 'Interactive Issue Reporting',
        description: 'Leaflet maps, Cloudinary photo upload, Kerala-focused geolocation, real-time geocoding'
      },
      {
        icon: '🔄',
        title: 'Workflow Management',
        description: 'Complete lifecycle tracking from Pending → In Progress → Resolved → Completed with quality control'
      },
      {
        icon: '📊',
        title: 'Analytics & Insights',
        description: 'Chart.js visualizations, performance metrics, citizen feedback analysis with rating systems'
      },
      {
        icon: '🤖',
        title: 'AI-Powered Assistant',
        description: 'Intelligent chatbot with context-aware responses and 24/7 support availability'
      },
      {
        icon: '🔐',
        title: 'Security Features',
        description: 'Werkzeug password hashing, role-based access control, input validation and file security'
      }
    ],

    techStack: {
      frontend: [
        { name: 'HTML5/CSS3', level: 95 },
        { name: 'Bootstrap 5', level: 90 },
        { name: 'JavaScript ES6+', level: 88 },
        { name: 'Leaflet.js', level: 85 },
        { name: 'Chart.js', level: 82 },
        { name: 'GSAP', level: 80 }
      ],
      backend: [
        { name: 'Flask (Python)', level: 90 },
        { name: 'MongoDB', level: 85 },
        { name: 'PyMongo', level: 85 },
        { name: 'Werkzeug', level: 88 }
      ],
      services: [
        { name: 'Cloudinary', level: 85 },
        { name: 'OpenStreetMap API', level: 82 },
        { name: 'Real-time Geocoding', level: 80 }
      ]
    },

    userRoles: [
      {
        role: 'Citizens',
        icon: '👥',
        features: ['Issue Reporting', 'Real-time Tracking', 'Feedback System', 'Personal Dashboard']
      },
      {
        role: 'Government Officials',
        icon: '🏛️',
        features: ['Issue Management', 'Contractor Assignment', 'Quality Verification', 'Analytics Dashboard']
      },
      {
        role: 'Contractors',
        icon: '🔧',
        features: ['Task Dashboard', 'Status Updates', 'Proof Submission', 'Revision Management']
      }
    ],

    impact: {
      citizens: 'Simplified reporting, transparent tracking, direct communication, improved civic engagement',
      government: 'Streamlined workflow, data-driven decisions, better satisfaction metrics, enhanced accountability',
      contractors: 'Centralized assignments, clear specifications, performance tracking, streamlined processes'
    },

    stats: [
      { label: 'User Roles', value: '3', icon: '👥' },
      { label: 'Core Features', value: '15+', icon: '⚡' },
      { label: 'Tech Stack', value: '10+', icon: '🛠️' },
      { label: 'Deployment', value: '100%', icon: '🚀' }
    ],

    links: {
      github: 'https://github.com/rachuzzzz/Urban-Unity',
      live: 'https://urban-unity.onrender.com'
    }
  },

  'optimax': {
    title: 'OptimaX',
    subtitle: 'Intelligent SQL Chat Application',
    icon: '💬',
    status: 'COMPLETED',
    shortDescription: 'AI-Powered Natural Language to SQL with 100% Local Execution - Query 7.7M+ traffic accident records using natural language with 70-80% faster response times.',
    description: 'OptimaX is an intelligent SQL chat application that allows users to query traffic accident data using natural language. Built with modern web technologies and powered by local LLMs via Ollama, it delivers fast, secure, and privacy-focused database interactions without any cloud dependencies. Features heuristic routing, multi-level caching, and real-time chart visualization.',

    keyFeatures: [
      {
        icon: '💬',
        title: 'Natural Language Queries',
        description: 'Ask questions in plain English and get SQL results instantly with intelligent query understanding'
      },
      {
        icon: '🔒',
        title: '100% Local Execution',
        description: 'All AI processing runs locally via Ollama (Phi-3 Mini, Qwen2.5-Coder 3B) - no cloud APIs required'
      },
      {
        icon: '⚡',
        title: 'Lightning Fast Performance',
        description: '70-80% faster with heuristic routing and multi-level caching (99.6% faster for cached queries)'
      },
      {
        icon: '🎨',
        title: 'Modern Glass UI',
        description: 'Beautiful glass morphism design with smooth animations and intuitive user experience'
      },
      {
        icon: '📊',
        title: 'Real-time Charts',
        description: 'Automatic chart detection and visualization with Chart.js for data insights'
      },
      {
        icon: '🔧',
        title: 'Developer Tools',
        description: 'Built-in debug panel with SQL query inspection and performance metrics'
      }
    ],

    techStack: {
      frontend: [
        { name: 'Angular 20', level: 95 },
        { name: 'TypeScript 5.9', level: 92 },
        { name: 'SCSS', level: 90 },
        { name: 'Chart.js', level: 88 },
        { name: 'ng2-charts', level: 85 },
        { name: 'RxJS', level: 90 }
      ],
      backend: [
        { name: 'FastAPI', level: 95 },
        { name: 'Python 3.10+', level: 92 },
        { name: 'Ollama (Phi-3, Qwen2.5)', level: 90 },
        { name: 'llama-index', level: 88 },
        { name: 'SQLAlchemy', level: 85 }
      ],
      services: [
        { name: 'PostgreSQL 14+', level: 92 },
        { name: 'Heuristic Routing', level: 90 },
        { name: 'Multi-level Cache', level: 88 },
        { name: 'Async Processing', level: 85 }
      ]
    },

    apiEndpoints: [
      {
        method: 'POST',
        endpoint: '/chat',
        description: 'Send natural language queries and get SQL results with automatic chart detection'
      },
      {
        method: 'GET',
        endpoint: '/performance',
        description: 'Get real-time performance metrics including cache hit rate and response times'
      },
      {
        method: 'GET',
        endpoint: '/table-info',
        description: 'Get database schema information and table structure'
      },
      {
        method: 'GET',
        endpoint: '/system-prompts',
        description: 'Get current system prompts for LLM customization'
      },
      {
        method: 'POST',
        endpoint: '/system-prompts',
        description: 'Update system prompts for fine-tuning query understanding'
      }
    ],

    userRoles: [
      {
        role: 'Data Analysts',
        icon: '📊',
        features: ['Natural Language Queries', 'Real-time Visualization', 'Export Results', 'Query History']
      },
      {
        role: 'Developers',
        icon: '👨‍💻',
        features: ['SQL Inspection', 'Performance Metrics', 'Debug Panel', 'API Integration']
      },
      {
        role: 'Business Users',
        icon: '👔',
        features: ['Simple Query Interface', 'Automatic Charts', 'Insights Dashboard', 'No SQL Required']
      }
    ],

    impact: {
      organizations: 'Democratizes database access with natural language queries, eliminating the need for SQL expertise while maintaining 100% data privacy through local execution',
      users: 'Query complex datasets effortlessly with conversational interface, get instant visualizations, and benefit from 70-80% faster response times',
      technology: 'Showcases advanced optimization techniques: heuristic routing (60-80% hit rate), multi-level caching (99.6% faster), and local LLM integration for privacy-first AI'
    },

    stats: [
      { label: 'Dataset Size', value: '7.7M+', icon: '📊' },
      { label: 'Speed Boost', value: '70-80%', icon: '⚡' },
      { label: 'Cache Hit Rate', value: '99.6%', icon: '🎯' },
      { label: 'Privacy', value: '100%', icon: '🔒' }
    ],

    links: {
      github: 'https://github.com/yourusername/optimax',
      live: 'http://localhost:4200',
      demo: 'http://localhost:8002/docs'
    }
  },

  'phishy': {
    title: 'Phishy',
    subtitle: 'Advanced Cybersecurity Training Platform',
    icon: '🎯',
    status: 'COMPLETED',
    shortDescription: 'A comprehensive phishing simulation and training platform powered by AI/LLM technology for security awareness training with advanced analytics and forecasting capabilities.',
    description: 'Phishy is an advanced cybersecurity training platform that leverages AI-powered phishing simulation with comprehensive analytics and forecasting. Built with FastAPI and powered by Mistral 7B via Ollama, it provides realistic phishing scenarios, tracks user behavior, and delivers actionable security insights through natural language queries and predictive analytics.',
    
    keyFeatures: [
      {
        icon: '🤖',
        title: 'AI-Generated Phishing Emails',
        description: 'Uses Mistral 7B via Ollama for realistic phishing simulations with multiple scenario types and advanced targeting'
      },
      {
        icon: '📊',
        title: 'Dual-Engine Analytics',
        description: 'Advanced analytics with Pandas and Polars for performance comparison, comprehensive metrics, and user profiling'
      },
      {
        icon: '💬',
        title: 'LangChain Admin Assistant',
        description: 'AI-powered assistant for security insights, natural language queries, and automated report generation'
      },
      {
        icon: '🔮',
        title: 'Prophet Forecasting',
        description: 'Click trend forecasting, risk assessment, and predictive analytics for security planning'
      },
      {
        icon: '🔍',
        title: 'Historical Query System',
        description: 'LlamaIndex-powered natural language queries over historical data with vector indexing and semantic search'
      },
      {
        icon: '📈',
        title: 'Comprehensive Tracking',
        description: 'Real-time click logging, user behavior analysis, and detailed training effectiveness metrics'
      }
    ],

    techStack: {
      frontend: [
        { name: 'FastAPI Docs UI', level: 95 },
        { name: 'Interactive API', level: 92 },
        { name: 'Real-time Analytics', level: 88 },
        { name: 'Training Materials', level: 85 },
        { name: 'Responsive Design', level: 90 }
      ],
      backend: [
        { name: 'FastAPI (Python)', level: 95 },
        { name: 'Ollama (Mistral 7B)', level: 90 },
        { name: 'LangChain', level: 88 },
        { name: 'LlamaIndex', level: 85 },
        { name: 'Prophet Forecasting', level: 82 }
      ],
      services: [
        { name: 'Pandas Analytics', level: 92 },
        { name: 'Polars Processing', level: 88 },
        { name: 'CSV Data Storage', level: 90 },
        { name: 'Uvicorn Server', level: 85 },
        { name: 'Docker Support', level: 80 }
      ]
    },

    apiEndpoints: [
      {
        method: 'POST',
        endpoint: '/llm/generate-email',
        description: 'Generate AI-powered phishing emails with custom scenarios'
      },
      {
        method: 'POST',
        endpoint: '/analytics/analyze',
        description: 'Advanced analytics with Pandas/Polars dual-engine processing'
      },
      {
        method: 'POST',
        endpoint: '/admin/query',
        description: 'Natural language queries to LangChain admin assistant'
      },
      {
        method: 'POST',
        endpoint: '/forecast/generate',
        description: 'Generate click trend forecasts with Prophet'
      },
      {
        method: 'POST',
        endpoint: '/query/historical',
        description: 'Natural language queries over historical data'
      },
      {
        method: 'GET',
        endpoint: '/track/click',
        description: 'Track user clicks with comprehensive logging'
      }
    ],

    userRoles: [
      {
        role: 'Security Administrators',
        icon: '👨‍💼',
        features: ['AI Email Generation', 'Advanced Analytics', 'Risk Assessment', 'Forecasting Dashboard']
      },
      {
        role: 'Training Participants',
        icon: '👥',
        features: ['Phishing Simulations', 'Click Tracking', 'Training Materials', 'Behavior Analysis']
      },
      {
        role: 'AI Assistant',
        icon: '🤖',
        features: ['Natural Language Queries', 'Historical Analysis', 'Automated Reports', 'Conversation History']
      }
    ],

    impact: {
      organizations: 'Advanced phishing simulation platform with AI-powered email generation, comprehensive analytics, and predictive forecasting for proactive security training',
      employees: 'Realistic training scenarios powered by AI, detailed performance tracking, and personalized learning paths based on behavior analysis',
      security: 'Data-driven security insights, predictive risk assessment, trend forecasting, and automated report generation for informed decision-making'
    },

    stats: [
      { label: 'API Endpoints', value: '20+', icon: '🔗' },
      { label: 'AI Frameworks', value: '4', icon: '🤖' },
      { label: 'Analytics Engines', value: '2', icon: '📊' },
      { label: 'Status', value: 'Production', icon: '🚀' }
    ],

    links: {
      github: 'https://github.com/raisenthomas/phishy',
      live: 'http://localhost:8000',
      demo: 'http://localhost:8000/docs'
    }
  }
};

export default function App() {
  const [displayedLines, setDisplayedLines] = useState([]);
  const [showIntro, setShowIntro] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [skillsVisible, setSkillsVisible] = useState(false);
  const [aboutVisible, setAboutVisible] = useState(false);
  const [projectsVisible, setProjectsVisible] = useState(false);
  const [certificationsVisible, setCertificationsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCertification, setSelectedCertification] = useState(null);
  const [activeSection, setActiveSection] = useState('home');
  const [showNavigation, setShowNavigation] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayedLines((prev) => {
        if (prev.length === lines.length) {
          clearInterval(interval);
          setTimeout(() => {
            setFadeOut(true);
            setTimeout(() => setShowIntro(true), 800);
          }, 1000);
          return prev;
        }
        return [...prev, lines[prev.length]];
      });
    }, 800);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (showIntro) {
      // Mobile touch optimization
      const isMobile = window.innerWidth <= 768;
      if (isMobile) {
        // Prevent zoom on double tap for better UX
        let lastTouchEnd = 0;
        const preventZoom = (e) => {
          const now = (new Date()).getTime();
          if (now - lastTouchEnd <= 300) {
            e.preventDefault();
          }
          lastTouchEnd = now;
        };
        document.addEventListener('touchend', preventZoom, { passive: false });
      }

      const handleScroll = () => {
        const sections = [
          { id: 'home', element: document.querySelector('.header-section') },
          { id: 'about', element: document.getElementById('about') },
          { id: 'skills', element: document.getElementById('skills') },
          { id: 'projects', element: document.getElementById('projects') },
          { id: 'certifications', element: document.getElementById('certifications') },
          { id: 'contact', element: document.querySelector('.contact-section') }
        ];

        // Show navigation after scrolling past header
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = Math.min((scrollY / docHeight) * 100, 100);
        
        setShowNavigation(scrollY > window.innerHeight * 0.5);
        setScrollProgress(progress);

        // Determine active section
        let currentActive = 'home';
        sections.forEach(({ id, element }) => {
          if (element) {
            const rect = element.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.5) {
              currentActive = id;
            }
          }
        });
        setActiveSection(currentActive);

        // Existing visibility logic
        const aboutSection = document.getElementById('about');
        const skillsSection = document.getElementById('skills');
        const projectsSection = document.getElementById('projects');
        const certificationsSection = document.getElementById('certifications');
        
        if (aboutSection) {
          const aboutRect = aboutSection.getBoundingClientRect();
          if (aboutRect.top < window.innerHeight * 0.7) {
            setAboutVisible(true);
          }
        }
        
        if (skillsSection) {
          const skillsRect = skillsSection.getBoundingClientRect();
          if (skillsRect.top < window.innerHeight * 0.7) {
            setSkillsVisible(true);
          }
        }

        if (projectsSection) {
          const projectsRect = projectsSection.getBoundingClientRect();
          if (projectsRect.top < window.innerHeight * 0.7) {
            setProjectsVisible(true);
          }
        }

        if (certificationsSection) {
          const certificationsRect = certificationsSection.getBoundingClientRect();
          if (certificationsRect.top < window.innerHeight * 0.7) {
            setCertificationsVisible(true);
          }
        }
      };

      window.addEventListener('scroll', handleScroll);
      setTimeout(() => setAboutVisible(true), 500);
      setTimeout(() => setSkillsVisible(true), 1000);
      setTimeout(() => setProjectsVisible(true), 1500);
      setTimeout(() => setCertificationsVisible(true), 2000);
      
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [showIntro]);

  const scrollToSection = (sectionId) => {
    let element;
    
    if (sectionId === 'home') {
      element = document.querySelector('.header-section');
    } else if (sectionId === 'contact') {
      element = document.querySelector('.contact-section');
    } else {
      element = document.getElementById(sectionId);
    }
    
    if (element) {
      // Set scrolling state
      setIsScrolling(true);
      
      // Get the element's position
      const elementTop = element.offsetTop;
      const isMobile = window.innerWidth <= 768;
      const offsetHeight = showNavigation ? (isMobile ? 56 : 64) : 0; // Account for navigation bar height
      const targetPosition = elementTop - offsetHeight;
      
      // Custom smooth scroll with easing - optimized for mobile
      const startPosition = window.pageYOffset;
      const distance = targetPosition - startPosition;
      const duration = Math.min(Math.abs(distance) / (isMobile ? 2 : 1.5), isMobile ? 800 : 1200); // Faster on mobile
      let startTime = null;
      
      const easeInOutQuart = (t) => {
        return t < 0.5 ? 8 * t * t * t * t : 1 - 8 * (--t) * t * t * t;
      };
      
      const animation = (currentTime) => {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        const ease = easeInOutQuart(progress);
        
        window.scrollTo(0, startPosition + distance * ease);
        
        if (progress < 1) {
          requestAnimationFrame(animation);
        } else {
          setActiveSection(sectionId);
          setIsScrolling(false);
        }
      };
      
      requestAnimationFrame(animation);
    }
  };

  const openProjectModal = (projectKey) => {
    setSelectedProject(projectKey);
    document.body.style.overflow = 'hidden';
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  const openCertificationModal = (certKey) => {
    setSelectedCertification(certKey);
    document.body.style.overflow = 'hidden';
  };

  const closeCertificationModal = () => {
    setSelectedCertification(null);
    document.body.style.overflow = 'unset';
  };

  if (showIntro) {
    return (
      <div className={`app ${isScrolling ? 'scrolling' : ''}`}>
        {/* Navigation Bar */}
        <nav className={`navigation ${showNavigation ? 'visible' : ''}`}>
          <div className="scroll-progress" style={{width: `${scrollProgress}%`}}></div>
          <div className="nav-container">
            <div className="nav-brand">
              <span>&gt;</span> Raisen.dev
            </div>
            <div className="nav-links">
              {[
                { id: 'home', label: 'Home', icon: '🏠' },
                { id: 'about', label: 'About', icon: '👨‍💻' },
                { id: 'skills', label: 'Skills', icon: '⚡' },
                { id: 'projects', label: 'Projects', icon: '🚀' },
                { id: 'certifications', label: 'Certs', icon: '🛡️' },
                { id: 'contact', label: 'Contact', icon: '📧' }
              ].map(({ id, label, icon }) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  disabled={isScrolling}
                  className={`nav-link ${activeSection === id ? 'active' : ''} ${isScrolling ? 'disabled' : ''}`}
                >
                  <span className="nav-icon">{icon}</span>
                  <span className="nav-label">{label}</span>
                  {isScrolling && activeSection === id && <span className="loading-spinner"></span>}
                </button>
              ))}
            </div>
          </div>
        </nav>
        {/* Header Section */}
        <div className="header-section">
          <div className="intro">
            <div className="profile-container">
              <img src={raisenPhoto} alt="Raisen Thomas" className="profile-img" />

              <div className="profile-border"></div>
              <div className="profile-ping"></div>
            </div>
            
            <h1 className="main-title">
              <span className="cursor-blink">&gt;</span> Raisen Thomas
            </h1>
            
            <div className="subtitle">
              <span className="cursor-blink">_</span> Full Stack Developer & Cybersecurity Enthusiast
            </div>

            <div className="nav-buttons">
              <button onClick={() => scrollToSection('about')} className="btn btn-outline">
                &gt; About.exe
              </button>
              <button onClick={() => scrollToSection('skills')} className="btn btn-outline">
                &gt; Skills.json
              </button>
              <button onClick={() => scrollToSection('projects')} className="btn btn-filled">
                &gt; Projects.dir
              </button>
            </div>

            <div className="scroll-indicator">
              <p>&gt; Scroll down to explore_</p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div id="about" className={`about-section ${aboutVisible ? 'visible' : ''}`}>
          <div className="about-content">
            <div className="about-image">
              <div className="large-profile-container">
                <img 
                  src={raisenPhoto} 
                  alt="Raisen Thomas - Full Profile" 
                  className="large-profile-img"
                />
                <div className="image-overlay">
                  <div className="status-info">
                    <p>&gt; System Status: <span>ACTIVE</span></p>
                    <p>&gt; Security Level: <span>MAXIMUM</span></p>
                  </div>
                </div>
                <div className="image-border"></div>
                <div className="image-ping"></div>
              </div>
            </div>

            <div className="about-text">
              <div className="about-card">
                <h2 className="section-title">
                  <span>&gt;</span> About.exe
                  <span className="status-dot"></span>
                </h2>
                
                <div className="about-paragraphs">
                  <p>
                    I'm Raisen Varughese Thomas, a final-year Information Technology student with a strong passion for cybersecurity and ethical hacking. I thrive on learning through hands-on experience, whether it's building secure applications, analyzing threats, or configuring enterprise-grade systems in my home lab. With certifications like the Google Cybersecurity Certificate and ongoing prep for the CompTIA Security+ exam, I'm steadily sharpening my skills for a career in offensive and defensive security. Beyond the terminal, I'm someone who believes in lifelong learning, practical impact, and staying curious.
                  </p>
                </div>

                <div className="stats-grid">
                  <div className="stat-item">
                    <div className="stat-number">BTech</div>
                    <div className="stat-label">Student</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">3</div>
                    <div className="stat-label">Projects Completed</div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div id="skills" className={`skills-section ${skillsVisible ? 'visible' : ''}`}>
          <div className="skills-content">
            <div className="skills-header">
              <h2 className="section-title">
                <span>&gt;</span> Skills.json
                <span className="status-dot"></span>
              </h2>
              <p>Technical expertise across programming languages and technologies</p>
            </div>

            <div className="skills-grid">
              {['frontend', 'backend', 'database'].map((category, categoryIndex) => (
                <div key={category} className="skill-category" style={{animationDelay: `${categoryIndex * 200}ms`}}>
                  <h3 className="category-title">
                    {category === 'frontend' && '🎨'} 
                    {category === 'backend' && '⚙️'} 
                    {category === 'database' && '🗄️'} 
                    {category}
                  </h3>
                  
                  <div className="skills-list">
                    {skills.filter(skill => skill.category === category).map((skill, index) => (
                      <div key={skill.name} className="skill-item">
                        <div className="skill-header">
                          <span className="skill-name">{skill.name}</span>
                          <span className="skill-percentage">{skill.level}%</span>
                        </div>
                        <div className="skill-bar">
                          <div 
                            className="skill-progress"
                            style={{
                              width: skillsVisible ? `${skill.level}%` : '0%',
                              transitionDelay: `${(categoryIndex * 200) + (index * 100)}ms`
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="action-buttons">
              <button onClick={() => scrollToSection('projects')} className="btn btn-outline">
                &gt; View Projects
              </button>
              <button onClick={() => scrollToSection('contact')} className="btn btn-filled">
                &gt; Contact Me
              </button>
            </div>
          </div>
        </div>

        {/* Projects Section */}
        <div id="projects" className={`projects-section ${projectsVisible ? 'visible' : ''}`}>
          <div className="projects-content">
            <div className="projects-header">
              <h2 className="section-title">
                <span>&gt;</span> Projects.dir
                <span className="status-dot"></span>
              </h2>
              <p>Showcasing innovative solutions and technical implementations</p>
            </div>

            <div className="projects-grid">
              <div className="project-card">
                <div className="project-header">
                  <div className="project-icon">🏙️</div>
                  <div className="project-status">
                    <span className="status-indicator active"></span>
                    <span className="status-text">ACTIVE</span>
                  </div>
                </div>
                
                <h3 className="project-title">&gt; UrbanUnity</h3>
                <p className="project-description">
                  {projectsData['urban-unity'].shortDescription}
                </p>
                
                <div className="project-tech">
                  <span className="tech-tag">React</span>
                  <span className="tech-tag">Flask</span>
                  <span className="tech-tag">MongoDB</span>
                  <span className="tech-tag">Python</span>
                </div>
                
                <div className="project-actions">
                  <button 
                    onClick={() => openProjectModal('urban-unity')}
                    className="btn btn-outline project-action-btn"
                  >
                    &gt; View Details
                  </button>
                  <button className="btn btn-filled project-action-btn">
                    &gt; Live Demo
                  </button>
                </div>
              </div>

              <div className="project-card">
                <div className="project-header">
                  <div className="project-icon">💬</div>
                  <div className="project-status">
                    <span className="status-indicator active"></span>
                    <span className="status-text">COMPLETED</span>
                  </div>
                </div>

                <h3 className="project-title">&gt; OptimaX</h3>
                <p className="project-description">
                  {projectsData['optimax'].shortDescription}
                </p>

                <div className="project-tech">
                  <span className="tech-tag">Angular</span>
                  <span className="tech-tag">FastAPI</span>
                  <span className="tech-tag">PostgreSQL</span>
                  <span className="tech-tag">Ollama</span>
                </div>

                <div className="project-actions">
                  <button
                    onClick={() => openProjectModal('optimax')}
                    className="btn btn-outline project-action-btn"
                  >
                    &gt; View Details
                  </button>
                  <a
                    href="http://localhost:4200"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-filled project-action-btn"
                  >
                    &gt; Live Demo
                  </a>
                </div>
              </div>

              <div className="project-card">
                <div className="project-header">
                  <div className="project-icon">🎯</div>
                  <div className="project-status">
                    <span className="status-indicator active"></span>
                    <span className="status-text">COMPLETED</span>
                  </div>
                </div>

                <h3 className="project-title">&gt; Phishy</h3>
                <p className="project-description">
                  {projectsData['phishy'].shortDescription}
                </p>

                <div className="project-tech">
                  <span className="tech-tag">FastAPI</span>
                  <span className="tech-tag">LangChain</span>
                  <span className="tech-tag">Mistral 7B</span>
                  <span className="tech-tag">Python</span>
                </div>

                <div className="project-actions">
                  <button
                    onClick={() => openProjectModal('phishy')}
                    className="btn btn-outline project-action-btn"
                  >
                    &gt; View Details
                  </button>
                  <a
                    href="http://localhost:8000/docs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-filled project-action-btn"
                  >
                    &gt; Live API Docs
                  </a>
                </div>
              </div>

              {/* Placeholder for future projects */}
              <div className="project-card coming-soon">
                <div className="project-header">
                  <div className="project-icon">🚀</div>
                  <div className="project-status">
                    <span className="status-indicator pending"></span>
                    <span className="status-text">COMING SOON</span>
                  </div>
                </div>
                
                <h3 className="project-title">&gt; Next Project</h3>
                <p className="project-description">
                  Exciting new project in development. Stay tuned for updates on this 
                  innovative solution that will showcase cutting-edge technologies.
                </p>
                
                <div className="project-tech">
                  <span className="tech-tag">TBD</span>
                </div>
                
                <div className="project-actions">
                  <button className="btn btn-outline project-action-btn" disabled>
                    &gt; In Development
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications Section */}
        <div id="certifications" className={`certifications-section ${certificationsVisible ? 'visible' : ''}`}>
          <div className="certifications-content">
            <div className="certifications-header">
              <h2 className="section-title">
                <span>&gt;</span> Certifications.cert
                <span className="status-dot"></span>
              </h2>
              <p>Professional certifications and continuous learning journey</p>
            </div>

            <div className="certifications-grid">
              {Object.keys(certificationsData).map((certKey) => {
                const cert = certificationsData[certKey];
                return (
                  <div key={certKey} className={`certification-card-compact ${cert.status.toLowerCase().replace('_', '-')}`}>
                    <div className="cert-header-compact">
                      <div className="cert-icon-compact">{cert.icon}</div>
                      <div className="cert-status-compact">
                        <span className={`status-indicator ${cert.status === 'COMPLETED' ? 'active' : 'pending'}`}></span>
                        <span className="status-text">{cert.status.replace('_', ' ')}</span>
                      </div>
                    </div>
                    
                    <h3 className="cert-title-compact">&gt; {cert.title}</h3>
                    <p className="cert-issuer-compact">{cert.issuer}</p>
                    <p className="cert-description-compact">{cert.shortDescription}</p>
                    
                    <div className="cert-actions-compact">
                      <button 
                        onClick={() => openCertificationModal(certKey)}
                        className="btn btn-outline cert-details-btn"
                      >
                        &gt; View Details
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="contact-section">
          <div className="contact-content">
            <h2 className="section-title">
              <span>&gt;</span> Contact.me
              <span className="status-dot"></span>
            </h2>
            
            <div className="contact-grid">
              <div className="contact-card">
                <div className="contact-icon">📧</div>
                <h3>&gt; Email</h3>
                <a href="mailto:thomasraisen123@gmail.com" className="contact-link">
                  thomasraisen123@gmail.com
                </a>
              </div>
              
              <div className="contact-card">
                <div className="contact-icon">💼</div>
                <h3>&gt; LinkedIn</h3>
                <a href="https://www.linkedin.com/in/raisen-thomas/" target="_blank" rel="noopener noreferrer" className="contact-link">
                  linkedin.com/in/raisen-thomas
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="footer">
          <p>
            &gt; System Status: <span>ONLINE</span> | 
            Last Updated: {new Date().toLocaleString()} | 
            Uptime: <span>99.9%</span>
          </p>
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <div className="project-modal-overlay" onClick={closeProjectModal}>
            <div className="project-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div className="modal-title-section">
                  <div className="modal-icon">{projectsData[selectedProject].icon}</div>
                  <div>
                    <h2 className="modal-title">&gt; {projectsData[selectedProject].title}</h2>
                    <p className="modal-subtitle">{projectsData[selectedProject].subtitle}</p>
                    <div className="project-stats-mini">
                      {projectsData[selectedProject].stats.map((stat, index) => (
                        <div key={index} className="stat-mini">
                          <span className="stat-icon">{stat.icon}</span>
                          <span className="stat-value">{stat.value}</span>
                          <span className="stat-label">{stat.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <button className="modal-close" onClick={closeProjectModal}>
                  <span>✕</span>
                </button>
              </div>

              <div className="modal-content">
                <div className="modal-section overview-section">
                  <h3>&gt; Project Overview</h3>
                  <div className="overview-content">
                    <p className="overview-description">{projectsData[selectedProject].description}</p>
                    <div className="quick-links">
                      <a href={projectsData[selectedProject].links.github} target="_blank" rel="noopener noreferrer" className="quick-link github">
                        <span>📂</span> GitHub
                      </a>
                      <a href={projectsData[selectedProject].links.live} target="_blank" rel="noopener noreferrer" className="quick-link live">
                        <span>🚀</span> Live Demo
                      </a>
                    </div>
                  </div>
                </div>

                <div className="modal-section">
                  <h3>&gt; Key Features & Capabilities</h3>
                  <div className="features-showcase">
                    {projectsData[selectedProject].keyFeatures.map((feature, index) => (
                      <div key={index} className="feature-card">
                        <div className="feature-header">
                          <span className="feature-icon">{feature.icon}</span>
                          <h4 className="feature-title">{feature.title}</h4>
                        </div>
                        <p className="feature-description">{feature.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="modal-section">
                  <h3>&gt; Technology Stack</h3>
                  <div className="tech-stack-advanced">
                    <div className="tech-category">
                      <h4><span>🎨</span> Frontend Technologies</h4>
                      <div className="tech-items">
                        {projectsData[selectedProject].techStack.frontend.map((tech, index) => (
                          <div key={index} className="tech-item-advanced">
                            <div className="tech-info">
                              <span className="tech-name">{tech.name}</span>
                              <span className="tech-percentage">{tech.level}%</span>
                            </div>
                            <div className="tech-bar">
                              <div className="tech-progress" style={{width: `${tech.level}%`}}></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="tech-category">
                      <h4><span>⚙️</span> Backend Technologies</h4>
                      <div className="tech-items">
                        {projectsData[selectedProject].techStack.backend.map((tech, index) => (
                          <div key={index} className="tech-item-advanced">
                            <div className="tech-info">
                              <span className="tech-name">{tech.name}</span>
                              <span className="tech-percentage">{tech.level}%</span>
                            </div>
                            <div className="tech-bar">
                              <div className="tech-progress" style={{width: `${tech.level}%`}}></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="tech-category">
                      <h4><span>☁️</span> Services & APIs</h4>
                      <div className="tech-items">
                        {projectsData[selectedProject].techStack.services.map((tech, index) => (
                          <div key={index} className="tech-item-advanced">
                            <div className="tech-info">
                              <span className="tech-name">{tech.name}</span>
                              <span className="tech-percentage">{tech.level}%</span>
                            </div>
                            <div className="tech-bar">
                              <div className="tech-progress" style={{width: `${tech.level}%`}}></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {(selectedProject === 'phishy' || selectedProject === 'optimax') && projectsData[selectedProject].apiEndpoints && (
                  <div className="modal-section">
                    <h3>&gt; API Endpoints</h3>
                    <div className="api-endpoints-grid">
                      {projectsData[selectedProject].apiEndpoints.map((endpoint, index) => (
                        <div key={index} className="api-endpoint-card">
                          <div className="endpoint-header">
                            <span className={`http-method ${endpoint.method.toLowerCase()}`}>{endpoint.method}</span>
                            <code className="endpoint-path">{endpoint.endpoint}</code>
                          </div>
                          <p className="endpoint-description">{endpoint.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="modal-section">
                  <h3>&gt; User Roles & Functionality</h3>
                  <div className="user-roles-section">
                    {projectsData[selectedProject].userRoles.map((userRole, index) => (
                      <div key={index} className="user-role-card">
                        <div className="role-header">
                          <span className="role-icon">{userRole.icon}</span>
                          <h4 className="role-title">{userRole.role}</h4>
                        </div>
                        <div className="role-features">
                          {userRole.features.map((feature, fIndex) => (
                            <div key={fIndex} className="role-feature">
                              <span className="feature-bullet">▶</span>
                              {feature}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="modal-section">
                  <h3>&gt; Project Impact & Benefits</h3>
                  <div className="impact-section">
                    {selectedProject === 'urban-unity' ? (
                      <>
                        <div className="impact-card">
                          <h4><span>👥</span> For Citizens</h4>
                          <p>{projectsData[selectedProject].impact.citizens}</p>
                        </div>
                        <div className="impact-card">
                          <h4><span>🏛️</span> For Government</h4>
                          <p>{projectsData[selectedProject].impact.government}</p>
                        </div>
                        <div className="impact-card">
                          <h4><span>🔧</span> For Contractors</h4>
                          <p>{projectsData[selectedProject].impact.contractors}</p>
                        </div>
                      </>
                    ) : selectedProject === 'optimax' ? (
                      <>
                        <div className="impact-card">
                          <h4><span>🏢</span> For Organizations</h4>
                          <p>{projectsData[selectedProject].impact.organizations}</p>
                        </div>
                        <div className="impact-card">
                          <h4><span>👥</span> For Users</h4>
                          <p>{projectsData[selectedProject].impact.users}</p>
                        </div>
                        <div className="impact-card">
                          <h4><span>🚀</span> Technology Innovation</h4>
                          <p>{projectsData[selectedProject].impact.technology}</p>
                        </div>
                      </>
                    ) : selectedProject === 'phishy' ? (
                      <>
                        <div className="impact-card">
                          <h4><span>🏢</span> For Organizations</h4>
                          <p>{projectsData[selectedProject].impact.organizations}</p>
                        </div>
                        <div className="impact-card">
                          <h4><span>👥</span> For Employees</h4>
                          <p>{projectsData[selectedProject].impact.employees}</p>
                        </div>
                        <div className="impact-card">
                          <h4><span>🛡️</span> For Security</h4>
                          <p>{projectsData[selectedProject].impact.security}</p>
                        </div>
                      </>
                    ) : null}
                  </div>
                </div>

                <div className="modal-actions-footer">
                  <div className="action-buttons-grid">
                    <a 
                      href={projectsData[selectedProject].links.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-outline modal-action-btn"
                    >
                      <span>📂</span> 
                      <div>
                        <strong>View Source Code</strong>
                        <small>Explore the repository</small>
                      </div>
                    </a>
                    <a 
                      href={projectsData[selectedProject].links.live} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-filled modal-action-btn"
                    >
                      <span>🚀</span>
                      <div>
                        <strong>Live Application</strong>
                        <small>Try the platform</small>
                      </div>
                    </a>
                    {projectsData[selectedProject].links.demo && (
                      <a 
                        href={projectsData[selectedProject].links.demo} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="btn btn-outline modal-action-btn"
                      >
                        <span>🎥</span>
                        <div>
                          <strong>View Demo</strong>
                          <small>Watch demonstration</small>
                        </div>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Certification Modal */}
        {selectedCertification && (
          <div className="project-modal-overlay" onClick={closeCertificationModal}>
            <div className="project-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div className="modal-title-section">
                  <div className="modal-icon">{certificationsData[selectedCertification].icon}</div>
                  <div>
                    <h2 className="modal-title">&gt; {certificationsData[selectedCertification].title}</h2>
                    <p className="modal-subtitle">{certificationsData[selectedCertification].issuer}</p>
                    <div className="cert-status-badge">
                      <span className={`status-indicator ${certificationsData[selectedCertification].status === 'COMPLETED' ? 'active' : 'pending'}`}></span>
                      <span className="status-text">{certificationsData[selectedCertification].status.replace('_', ' ')}</span>
                    </div>
                  </div>
                </div>
                <button className="modal-close" onClick={closeCertificationModal}>
                  <span>✕</span>
                </button>
              </div>

              <div className="modal-content">
                <div className="modal-section overview-section">
                  <h3>&gt; Certification Overview</h3>
                  <div className="overview-content">
                    <p className="overview-description">{certificationsData[selectedCertification].description}</p>
                  </div>
                </div>

                <div className="modal-section">
                  <h3>&gt; Skills & Competencies</h3>
                  <div className="cert-skills-modal">
                    {certificationsData[selectedCertification].skills.map((skill, index) => (
                      <span key={index} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>

                <div className="modal-section">
                  <h3>&gt; Certification Details</h3>
                  <div className="cert-details-grid">
                    {Object.entries(certificationsData[selectedCertification].stats).map(([key, value]) => (
                      <div key={key} className="cert-detail-item">
                        <span className="detail-label">{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:</span>
                        <span className="detail-value">{value}</span>
                      </div>
                    ))}
                    {certificationsData[selectedCertification].completionDate && (
                      <div className="cert-detail-item">
                        <span className="detail-label">Completed:</span>
                        <span className="detail-value">{certificationsData[selectedCertification].completionDate}</span>
                      </div>
                    )}
                    {certificationsData[selectedCertification].expectedDate && (
                      <div className="cert-detail-item">
                        <span className="detail-label">Expected:</span>
                        <span className="detail-value">{certificationsData[selectedCertification].expectedDate}</span>
                      </div>
                    )}
                    {certificationsData[selectedCertification].timeline && (
                      <div className="cert-detail-item">
                        <span className="detail-label">Timeline:</span>
                        <span className="detail-value">{certificationsData[selectedCertification].timeline}</span>
                      </div>
                    )}
                  </div>
                </div>

                {certificationsData[selectedCertification].verificationLink && (
                  <div className="modal-actions-footer">
                    <div className="action-buttons-grid">
                      <a 
                        href={certificationsData[selectedCertification].verificationLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="btn btn-filled modal-action-btn"
                      >
                        <span>🔍</span> 
                        <div>
                          <strong>Verify Certificate</strong>
                          <small>View official verification</small>
                        </div>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Scroll to Top Button */}
        <button 
          className={`scroll-to-top ${showNavigation ? 'visible' : ''}`}
          onClick={() => scrollToSection('home')}
          aria-label="Scroll to top"
        >
          ↑
        </button>
      </div>
    );
  }

  return (
    <div className={`loading-screen ${fadeOut ? 'fade-out' : ''}`}>
      <div className="terminal">
        <div className="terminal-header">
          <div className="terminal-buttons">
            <div className="terminal-button red"></div>
            <div className="terminal-button yellow"></div>
            <div className="terminal-button green"></div>
          </div>
          <span className="terminal-title">terminal@raisen-portfolio:~$</span>
        </div>
        
        <div className="terminal-content">
          {displayedLines.map((line, idx) => (
            <div key={idx} className="terminal-line">
              <span className="terminal-arrow">▶</span>
              <p className="terminal-text" style={{animationDelay: `${idx * 0.2}s`}}>
                {line}
              </p>
            </div>
          ))}
          
          {displayedLines.length < lines.length && (
            <div className="terminal-line">
              <span className="terminal-arrow">▶</span>
              <div className="terminal-cursor"></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}