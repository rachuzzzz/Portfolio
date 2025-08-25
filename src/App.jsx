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

  'phishy': {
    title: 'Phishy',
    subtitle: 'AI-Powered Cybersecurity Training Platform',
    icon: '🎯',
    status: 'COMING_SOON',
    shortDescription: 'A comprehensive cybersecurity training platform that leverages artificial intelligence to create realistic phishing simulations, analyze security metrics, and provide intelligent insights.',
    description: 'Phishy is a cutting-edge cybersecurity training platform that combines artificial intelligence, machine learning, and advanced analytics to deliver enterprise-grade security awareness programs. The platform generates realistic phishing simulations using Mistral 7B LLM, provides real-time analytics, and offers conversational AI assistance for comprehensive security training and assessment.',
    
    keyFeatures: [
      {
        icon: '🤖',
        title: 'AI-Powered Email Generation',
        description: 'Mistral 7B Integration via Ollama for generating realistic phishing emails with multiple scenarios and psychological techniques'
      },
      {
        icon: '📊',
        title: 'Advanced Analytics Engine',
        description: 'Dual processing with Pandas/Polars, real-time metrics, predictive forecasting, and automated risk assessment'
      },
      {
        icon: '💬',
        title: 'Intelligent Assistant',
        description: 'LangChain-powered conversational AI with semantic search, report generation, and multi-modal analysis'
      },
      {
        icon: '🔍',
        title: 'Comprehensive Tracking',
        description: 'Real-time click monitoring, behavioral analytics, pattern recognition, and training effectiveness metrics'
      },
      {
        icon: '🔮',
        title: 'Predictive Analytics',
        description: 'Prophet-based time series forecasting for security trend prediction and anomaly detection'
      },
      {
        icon: '🛡️',
        title: 'Security Compliance',
        description: 'Enterprise-grade security features with input validation, rate limiting, and data privacy protection'
      }
    ],

    techStack: {
      frontend: [
        { name: 'Vanilla JavaScript', level: 88 },
        { name: 'Modern CSS3', level: 92 },
        { name: 'HTML5', level: 95 },
        { name: 'Chart.js', level: 85 },
        { name: 'Responsive Design', level: 90 }
      ],
      backend: [
        { name: 'FastAPI (Python)', level: 92 },
        { name: 'LangChain', level: 85 },
        { name: 'LlamaIndex', level: 82 },
        { name: 'Pandas/Polars', level: 88 },
        { name: 'Prophet', level: 80 }
      ],
      services: [
        { name: 'Ollama (Mistral 7B)', level: 85 },
        { name: 'REST API Design', level: 90 },
        { name: 'CSV Data Processing', level: 88 },
        { name: 'Async Operations', level: 85 }
      ]
    },

    userRoles: [
      {
        role: 'Security Administrators',
        icon: '👨‍💼',
        features: ['Campaign Management', 'Analytics Dashboard', 'Risk Assessment', 'Report Generation']
      },
      {
        role: 'Employees/Trainees',
        icon: '👥',
        features: ['Phishing Simulations', 'Training Materials', 'Progress Tracking', 'Feedback System']
      },
      {
        role: 'AI Assistant',
        icon: '🤖',
        features: ['Conversational Analysis', 'Historical Queries', 'Smart Recommendations', 'Automated Insights']
      }
    ],

    impact: {
      organizations: 'Measurable improvement in security awareness, reduced susceptibility to real phishing attacks, automated training reduces costs',
      employees: 'Enhanced security knowledge, practical phishing recognition skills, personalized training experience',
      security: 'Quantifiable risk reduction, compliance support, data-driven security decisions, scalable training programs'
    },

    stats: [
      { label: 'AI Models', value: '3+', icon: '🤖' },
      { label: 'Analytics', value: 'Real-time', icon: '📊' },
      { label: 'Architecture', value: 'Modular', icon: '🏗️' },
      { label: 'Processing', value: 'Async', icon: '⚡' }
    ],

    links: {
      github: '#',
      live: '#',
      demo: '#'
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
  const [selectedProject, setSelectedProject] = useState(null);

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
      const handleScroll = () => {
        const aboutSection = document.getElementById('about');
        const skillsSection = document.getElementById('skills');
        const projectsSection = document.getElementById('projects');
        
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
      };

      window.addEventListener('scroll', handleScroll);
      setTimeout(() => setAboutVisible(true), 500);
      setTimeout(() => setSkillsVisible(true), 1000);
      setTimeout(() => setProjectsVisible(true), 1500);
      
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [showIntro]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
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

  if (showIntro) {
    return (
      <div className="app">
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
              <button onClick={() => scrollToSection('skills')} className="btn btn-filled">
                &gt; Skills.json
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
                    <div className="stat-number">2</div>
                    <div className="stat-label">Projects Completed</div>
                  </div>
                </div>

                <div className="active-projects">
                  <h3 className="projects-title">
                    <span>&gt;</span> Active Projects
                  </h3>
                  <div className="project-buttons">
                    <button className="btn btn-outline project-btn">
                      &gt; Project Alpha
                    </button>
                    <button className="btn btn-outline project-btn">
                      &gt; Project Beta
                    </button>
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
              <button className="btn btn-filled">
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
                  <div className="project-icon">🎯</div>
                  <div className="project-status">
                    <span className="status-indicator pending"></span>
                    <span className="status-text">COMING SOON</span>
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
                  <button className="btn btn-filled project-action-btn" disabled>
                    &gt; Coming Soon
                  </button>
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