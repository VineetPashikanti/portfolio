import React, { useEffect } from 'react';
import './index.css';

/* ─── SVG Icons ─────────────────────────────────────── */
const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);
const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.64 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.55 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const LinkedinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
  </svg>
);
const ShieldIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);
const CodeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
  </svg>
);
const DatabaseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
  </svg>
);
const StarIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);
const AwardIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);

/* ─── Data ───────────────────────────────────────────── */
const skillCategories = [
  {
    label: 'Penetration Testing & Offensive',
    color: '#f472b6',
    Icon: ShieldIcon,
    pills: ['Burp Suite', 'Nmap', 'SQLMap', 'SQL Injection', 'Hydra', 'Gobuster', 'OWASP', 'Metasploit', 'John the Ripper'],
  },
  {
    label: 'SOC & Defensive Security',
    color: '#0ff0c0',
    Icon: ShieldIcon,
    pills: ['Wireshark', 'TShark', 'Zeek', 'Snort', 'Splunk', 'ELK Stack', 'Sysmon', 'Wazuh', 'Autopsy', 'Volatility', 'OpenVAS'],
  },
  {
    label: 'Security Domains',
    color: '#22d3ee',
    Icon: ShieldIcon,
    pills: ['Network Security', 'Web Security', 'SIEM', 'Threat Hunting', 'Incident Response', 'Digital Forensics', 'Malware Analysis', 'VPN', 'Wireless Security'],
  },
  {
    label: 'Crypto & Compliance',
    color: '#a78bfa',
    Icon: ShieldIcon,
    pills: ['AES', 'RSA', 'SHA', 'TLS/SSL', 'MITRE ATT&CK', 'NIST Framework', 'ISO 27001', 'Risk Assessment', 'Firewalls'],
  },
  {
    label: 'Programming Languages',
    color: '#fbbf24',
    Icon: CodeIcon,
    pills: ['Python', 'C', 'C++', 'Java', 'Bash', 'JavaScript', 'PHP', 'HTML/CSS'],
  },
  {
    label: 'Modern & Backend',
    color: '#34d399',
    Icon: DatabaseIcon,
    pills: ['MySQL', 'AI/ML', 'Cloud Computing', 'TCP/IP', 'Access Control', 'Data Mining', 'Software Engineering'],
  },
];

const projects = [
  {
    num: '01',
    name: 'Secure Messaging System with E2E Encryption',
    stack: 'Python · AES-256 · RSA · Socket Programming · Cryptography',
    accent: 'linear-gradient(to right, #0ff0c0, #22d3ee)',
    bullets: [
      'Designed hybrid cryptography (AES-256 + RSA) end-to-end encrypted messaging app.',
      'Integrated user authentication, session key generation, and encrypted message handling.',
      'Eliminated plaintext exposure, defending against MITM attacks and packet sniffing.',
    ],
    stat: '100% encryption coverage · Zero plaintext exposure',
  },
  {
    num: '02',
    name: 'Cyber Breach Simulation & Incident Response Playbook',
    stack: 'Network Security · MITRE ATT&CK · SIEM · IAM · Cloud Security',
    accent: 'linear-gradient(to right, #f472b6, #a78bfa)',
    bullets: [
      'Simulated full-chain cyberattack: MITM, credential compromise, supply-chain infiltration, data exfiltration.',
      'Developed an Incident Response Playbook (detection → containment → forensics → hardening).',
      'Mapped attack lifecycle to MITRE ATT&CK and NIST frameworks end-to-end.',
    ],
    stat: '40% improvement in incident response efficiency',
  },
  {
    num: '03',
    name: 'NGO Android App for Community Support',
    stack: 'Java (Android) · AI · Firebase',
    accent: 'linear-gradient(to right, #fbbf24, #f472b6)',
    bullets: [
      'Built AI-powered Android platform for donations, event coordination, and community awareness.',
      'Implemented role-based access (donors, NGO staff, volunteers) with secure data flows.',
      'Reduced unauthorized data access by 25% and improved coordination efficiency by 30%.',
    ],
    stat: '30% efficiency gain · 25% security improvement',
  },
];

const education = [
  {
    role: 'MS – Cybersecurity',
    org: 'Robert Morris University, USA',
    date: 'Aug 2025 – Dec 2026',
    desc: 'Pursuing graduate specialization in cybersecurity with focus on offensive/defensive security and digital forensics.',
  },
  {
    role: 'B.Tech – Computer Science & Engineering',
    org: 'Malla Reddy College of Engineering & Technology',
    date: 'Aug 2019 – Jun 2023',
    desc: 'Core foundation in CS, software engineering, networks, and applied AI/ML.',
  },
  {
    role: 'Machine Learning Intern',
    org: 'MSME Bharat Intern (Virtual)',
    date: '2022',
    desc: 'Worked on applied ML tasks including data preprocessing, model training, and evaluation.',
  },
];

const certGroups = [
  { label: 'TryHackMe Paths', items: ['Pre Security', 'Cyber Security 101', 'Jr. Pentester', 'CompTIA+ Pentesting', 'Offensive Pentesting', 'Red Teamer', 'Web App Pentesting', 'SOC Lvl 1 & 2', 'Web Fundamentals'] },
  { label: 'Coursera', items: ['Foundations of Cybersecurity', 'AWS S3 Basics', 'English for Effective Speaking'] },
  { label: 'Infosys Springboard', items: ['Machine Learning', 'AI Primer', 'AI Foundation'] },
  { label: 'Other Platforms', items: ['Python, C++ – SoloLearn', 'C, C++, Python Full Stack – GCS', 'NPTEL: Cloud Computing', 'PTE Mepro Pearson – GSE'] },
];

/* ─── Component ─────────────────────────────────────── */
export default function App() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.scroll-reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* ── HERO ─────────────────────────────── */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <div className="hero-badge fade-up d1">
                <span className="dot" />
                MS Cybersecurity · Robert Morris University
              </div>

              <h1 className="hero-name fade-up d2">
                <span className="gradient-text">Vineet</span>
                <br />Pashikanti
              </h1>

              <p className="hero-subtitle fade-up d3">
                Cybersecurity graduate with expertise in red-team/blue-team operations,
                penetration testing, incident response, digital forensics, and cryptographic systems.
              </p>

              <div className="hero-contacts fade-up d4">
                <a href="mailto:pashikantivineet@gmail.com" className="hero-contact-link">
                  <MailIcon /> pashikantivineet@gmail.com
                </a>
                <a href="tel:+16144461430" className="hero-contact-link">
                  <PhoneIcon /> +1 614-446-1430
                </a>
                <a href="https://linkedin.com/in/vineet-pashikanti-709b46283/" target="_blank" rel="noopener noreferrer" className="hero-contact-link">
                  <LinkedinIcon /> vineet-pashikanti
                </a>
              </div>
            </div>

            {/* Photo placeholder */}
            <div className="photo-ring fade-up d5">
              <div className="photo-inner">
                <img src="/vineet.jpeg" alt="Vineet Pashikanti" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', borderRadius: '50%', display: 'block' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────── */}
      <section className="skills-section">
        <div className="wrap">
          <p className="sec-label scroll-reveal">Technical Arsenal</p>
          <div className="sec-divider scroll-reveal">
            <h2>Skills</h2>
            <div className="divider-line" />
          </div>
          <div className="skills-grid">
            {skillCategories.map((cat, i) => (
              <div key={cat.label} className="skill-category scroll-reveal" style={{ transitionDelay: `${i * 0.07}s` }}>
                <div className="skill-cat-title" style={{ color: cat.color }}>
                  <span className="cat-dot" style={{ background: cat.color }} />
                  {cat.label}
                </div>
                <div className="skill-pills">
                  {cat.pills.map((p) => (
                    <span key={p} className="skill-pill">{p}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ─────────────────────────── */}
      <section>
        <div className="wrap">
          <p className="sec-label scroll-reveal">Featured Work</p>
          <div className="sec-divider scroll-reveal">
            <h2>Projects</h2>
            <div className="divider-line" />
          </div>
          <div className="projects-grid">
            {projects.map((proj, i) => (
              <div
                key={proj.num}
                className="project-card scroll-reveal"
                style={{ '--card-accent': proj.accent, transitionDelay: `${i * 0.1}s` }}
              >
                <div className="project-number mono">PROJECT {proj.num}</div>
                <h3 className="project-name">{proj.name}</h3>
                <div className="project-stack mono">{proj.stack}</div>
                <ul className="project-bullets">
                  {proj.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
                <div className="project-stat mono">{proj.stat}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDUCATION & EXPERIENCE ───────────── */}
      <section>
        <div className="wrap">
          <p className="sec-label scroll-reveal">Background</p>
          <div className="sec-divider scroll-reveal">
            <h2>Education & Experience</h2>
            <div className="divider-line" />
          </div>
          <div className="timeline">
            {education.map((item, i) => (
              <div key={item.role} className="tl-item scroll-reveal" style={{ transitionDelay: `${i * 0.12}s` }}>
                <div className="tl-card">
                  <div className="tl-role">{item.role}</div>
                  <div className="tl-org">{item.org}</div>
                  <div className="tl-date mono">{item.date}</div>
                  <p className="tl-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ───────────────────── */}
      <section className="certs-section">
        <div className="wrap">
          <p className="sec-label scroll-reveal">Credentials</p>
          <div className="sec-divider scroll-reveal">
            <h2>Certifications</h2>
            <div className="divider-line" />
          </div>
          <div className="cert-grid">
            {certGroups.map((grp) =>
              grp.items.map((cert, i) => (
                <div key={cert} className="cert-chip scroll-reveal" style={{ transitionDelay: `${i * 0.04}s` }}>
                  <span className="cert-icon"><AwardIcon /></span>
                  <span><strong style={{ color: 'var(--text-3)', fontSize: '0.7rem', fontFamily: 'JetBrains Mono', display: 'block', marginBottom: '2px' }}>{grp.label}</strong>{cert}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────── */}
      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} Vineet Pashikanti · Built with React & Vite · Ready for Vercel</span>
        </div>
      </footer>
    </>
  );
}
