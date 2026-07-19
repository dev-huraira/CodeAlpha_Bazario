import React, { useEffect } from 'react';
import './DeveloperPage.css';

const DeveloperPage = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const frontendSkills = ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "CSS3", "HTML5", "Redux Toolkit"];
  const backendSkills = ["Node.js", "Express.js", "MongoDB", "Mongoose", "REST APIs", "JWT Auth", "Stripe API"];
  const devopsSkills = ["Git & GitHub", "Vercel", "npm", "Postman", "Chrome DevTools", "ESLint"];

  const projects = [
    {
      icon: "🛍️",
      title: "Bazario E-Commerce Platform",
      desc: "A fully-featured B2B and retail e-commerce platform with dynamic cart, wishlist, coupon system, Stripe payments, real-time order tracking, and custom admin dashboard.",
      url: "https://bazario-brown.vercel.app/",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      status: "Live"
    },
    {
      icon: "⚡",
      title: "SharePulse — Secure File Sharing",
      desc: "A fast, privacy-first file sharing platform. Generates a unique 10-minute temporary key to instantly download files. Files auto-expire after download.",
      url: "https://share-pulse.vercel.app/",
      tags: ["React", "One-Time Keys", "Auto-Expiry"],
      status: "Live"
    },
    {
      icon: "🖼️",
      title: "PixAura — All-in-One Image Tools",
      desc: "A client-side utility suite allowing users to compress, resize, convert, and crop images quickly without losing quality.",
      url: "https://pix-aura.vercel.app/",
      tags: ["React", "Next.js", "Image Processing"],
      status: "Live"
    },
    {
      icon: "🤖",
      title: "AI Chatbot Integration",
      desc: "Custom FAQ chatbot featuring a dynamic knowledge base, keyword matching, and typing animations for support integration.",
      tags: ["Botpress", "NLP", "Next.js"],
      status: "Shipped"
    }
  ];

  return (
    <div className="dev-container animate-fadeIn">
      <div className="dev-grid">
        {/* Left Sidebar: Profile Card */}
        <aside className="dev-profile-card">
          <div className="dev-avatar-wrapper">
            <img src="/Huraira.jpg" alt="Muhammad Huraira" className="dev-avatar" />
            <div className="dev-status-badge">Available</div>
          </div>
          
          <h1 className="dev-name">Muhammad Huraira</h1>
          <span className="dev-role">Full Stack Web Developer</span>
          
          <div className="dev-divider"></div>
          
          {/* Action buttons */}
          <a href="mailto:huraira3076@gmail.com" className="dev-action-btn dev-action-btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2"></rect>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
            </svg>
            Email Me
          </a>
          
          <a href="tel:+923326871681" className="dev-action-btn dev-action-btn-secondary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.67 9.16a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.78 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.29 6.29l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            Call Me
          </a>
          
          <div className="dev-divider"></div>
          
          {/* Social icons */}
          <div className="dev-social-row">
            <a href="https://github.com/dev-huraira/" target="_blank" rel="noopener noreferrer" className="dev-social-link" title="GitHub">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/m-huraira-a0a173407" target="_blank" rel="noopener noreferrer" className="dev-social-link" title="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          </div>
        </aside>

        {/* Right Main Content */}
        <main className="dev-main-content">
          {/* About Section */}
          <section className="dev-section">
            <h2 className="dev-section-title">About Me</h2>
            <p className="dev-bio-text">
              I am a dedicated Full Stack Web Developer focused on designing and building clean, high-performance web applications. From crafting elegant and intuitive user interfaces to setting up secure, robust database schemas and backend APIs, I enjoy making the complex simple. I built the Bazario platform using React, Node.js, Express, and MongoDB.
            </p>
          </section>

          {/* Tech Stack Section */}
          <section className="dev-section">
            <h2 className="dev-section-title">Technical Expertise</h2>
            
            <div className="dev-skills-category">
              <div className="dev-skills-category-title">Frontend</div>
              <div className="dev-tags">
                {frontendSkills.map((skill, idx) => (
                  <span key={idx} className="dev-tag">{skill}</span>
                ))}
              </div>
            </div>
            
            <div className="dev-skills-category">
              <div className="dev-skills-category-title">Backend & Database</div>
              <div className="dev-tags">
                {backendSkills.map((skill, idx) => (
                  <span key={idx} className="dev-tag">{skill}</span>
                ))}
              </div>
            </div>
            
            <div className="dev-skills-category">
              <div className="dev-skills-category-title">Workflow & Tools</div>
              <div className="dev-tags">
                {devopsSkills.map((skill, idx) => (
                  <span key={idx} className="dev-tag">{skill}</span>
                ))}
              </div>
            </div>
          </section>

          {/* Featured Projects Section */}
          <section className="dev-section">
            <h2 className="dev-section-title">Featured Work</h2>
            <div className="dev-project-list">
              {projects.map((project, idx) => {
                const isExternal = !!project.url;
                
                const itemContent = (
                  <>
                    <div className="dev-project-icon-box">{project.icon}</div>
                    <div className="dev-project-details">
                      <div className="dev-project-header">
                        <h3 className="dev-project-title">
                          {project.title}
                          {isExternal && (
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '4px' }}>
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                              <polyline points="15 3 21 3 21 9"></polyline>
                              <line x1="10" y1="14" x2="21" y2="3"></line>
                            </svg>
                          )}
                        </h3>
                        <span className="dev-project-badge">{project.status}</span>
                      </div>
                      <p className="dev-project-desc">{project.desc}</p>
                      <div className="dev-tags">
                        {project.tags.map((tag, tIdx) => (
                          <span key={tIdx} className="dev-tag">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </>
                );

                return isExternal ? (
                  <a key={idx} href={project.url} target="_blank" rel="noopener noreferrer" className="dev-project-item dev-project-item-link">
                    {itemContent}
                  </a>
                ) : (
                  <div key={idx} className="dev-project-item">
                    {itemContent}
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default DeveloperPage;
