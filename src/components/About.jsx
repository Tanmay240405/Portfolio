import { useState, useEffect, useRef } from 'react'
import { ExternalLink, GitBranch } from 'lucide-react'
import './About.css'

const SKILLS_LIST = ['HTML', 'CSS', 'Javascript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'Figma', 'Swift', 'Xcode', 'C', 'C++'];

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';

function DecryptText({ text, speed = 50 }) {
  const [displayText, setDisplayText] = useState(() => 
    text.split('').map(char => char === ' ' ? ' ' : CHARS[Math.floor(Math.random() * CHARS.length)]).join('')
  );
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  
  useEffect(() => {
    if (!inView) return;

    let iteration = 0;
    let interval = setInterval(() => {
      setDisplayText(text.split('').map((char, index) => {
        if (index < iteration) {
          return char;
        }
        if (char === ' ') return ' ';
        return CHARS[Math.floor(Math.random() * CHARS.length)];
      }).join(''));
      
      if (iteration >= text.length) {
        clearInterval(interval);
      }
      iteration += 1 / 3; // reveal 1 character every 3 ticks
    }, speed);
    
    return () => clearInterval(interval);
  }, [text, speed, inView]);
  
  return <span ref={ref} className="decrypt-text">{displayText}</span>;
}

const PROJECTS_DATA = {
  'golfforgood': {
    name: 'GolfForGood',
    desc: 'Full-stack, subscription-driven web application using React, Node.js, Express, Prisma, and Supabase that merges golf score tracking with automated charitable giving.',
    image: '/G4G.png',
    link: 'https://golf4-good-evwd.vercel.app/',
    github: 'https://github.com/Tanmay240405/Golf4Good',
    tags: ['React', 'Node.js', 'Prisma', 'Supabase']
  },
  'resumeforgeai': {
    name: 'ResumeForgeAI',
    desc: 'An intelligent resume builder that leverages AI to generate ATS-optimized content, offering real-time scoring, tailored bullet points, and dynamic PDF generation.',
    image: '/ResumeForgeAI.png',
    link: 'https://resume-forge-ai.tanmaysaxena.me',
    github: 'https://github.com/Tanmay240405/ResumeForgeAI.git',
    tags: ['React', 'Vite', 'NLP', 'PDF']
  },
  'f1dashboard': {
    name: 'F1 Dashboard',
    desc: 'High-engagement F1 web app featuring a Neo-Brutalist UI with GSAP scroll-triggered motion sequences and cloud-integrated asset delivery via AWS S3.',
    image: '/F1.Experience.png',
    link: 'https://f1.experience.tanmaysaxena.me/',
    github: 'https://github.com/Tanmay240405/F1.experience.git',
    tags: ['React', 'Charts', 'API', 'CSS']
  },
  'paintbynumbers': {
    name: 'Paint By Numbers AI',
    desc: 'Full-stack web platform that transforms user-uploaded images into paint-by-numbers templates via an ML pipeline combining image segmentation, color quantization, and contour extraction.',
    image: '/PaintbyNumbers.png',
    link: 'https://paint-by-numbers.tanmaysaxena.me',
    github: 'https://github.com/Tanmay240405/Paint-By-Number-web.git',
    tags: ['Python', 'OpenCV', 'K-Means']
  },
  'abcd': {
    name: 'ABCD',
    desc: 'Native iOS app guiding users through face portrait creation using Apple’s Vision framework for facial landmark detection, PencilKit for Pencil input, and CoreImage.',
    image: 'coming-soon',
    link: 'https://github.com/Tanmay240405/ABCD_AnyBodyCanDraw.git',
    github: 'https://github.com/Tanmay240405/ABCD_AnyBodyCanDraw.git',
    tags: ['iOS', 'Vision', 'PencilKit']
  }
};

export default function About() {
  const [history, setHistory] = useState([
    { type: 'system', text: 'tanmayOS v2.0.4 loaded.' },
    { type: 'system', text: 'Type "help" to see available commands.' }
  ]);
  const [input, setInput] = useState('');
  const [path, setPath] = useState('~'); 
  const [activeView, setActiveView] = useState(null); // start blank
  const [activeProject, setActiveProject] = useState(null);
  
  const inputRef = useRef(null);
  const terminalBodyRef = useRef(null);

  const scrollToBottom = () => {
    if (terminalBodyRef.current) {
        terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const executeCommand = (cmdStr) => {
    const args = cmdStr.trim().split(' ').filter(Boolean);
    if (args.length === 0) return;
    
    const command = args[0].toLowerCase();
    let response = [];
    let newPath = path;
    let newView = activeView;
    let newProj = activeProject;

    if (cmdStr.toLowerCase() === 'explore skills') {
        response = [
            { type: 'output', text: 'Loading tech stack module...' },
            { type: 'output', text: `[LANGUAGES/TOOLS]: ${SKILLS_LIST.join(', ')}` }
        ];
        newPath = '~';
        newView = 'skills';
        newProj = null;
    } else if (cmdStr.toLowerCase() === 'explore projects') {
        newPath = '~/projects';
        newView = 'projects_dir';
        newProj = null;
        response = [
            { type: 'output', text: 'Navigated to ~/projects' },
            ...Object.keys(PROJECTS_DATA).map(key => ({ type: 'output', text: `drwxr-xr-x  ${key}` }))
        ];
    } else if (command === 'help') {
        response = [
            { type: 'output', text: 'Available commands:' },
            { type: 'output', text: '  explore skills   - View tech stack & list languages' },
            { type: 'output', text: '  explore projects - Navigate to projects directory' },
            { type: 'output', text: '  ls               - List directory contents' },
            { type: 'output', text: '  cd <dir>         - Change directory' },
            { type: 'output', text: '  clear            - Clear terminal' }
        ];
    } else if (command === 'clear') {
        setHistory([]);
        setInput('');
        return;
    } else if (command === 'ls') {
        if (path === '~') {
            response = [{ type: 'output', text: 'drwxr-xr-x  projects' }];
        } else if (path === '~/projects') {
            response = Object.keys(PROJECTS_DATA).map(key => ({ type: 'output', text: `drwxr-xr-x  ${key}` }));
        } else if (path.startsWith('~/projects/')) {
            response = [
                { type: 'output', text: '-rw-r--r--  readme.md' },
                { type: 'output', text: '-rw-r--r--  source.code' }
            ];
        }
    } else if (command === 'cd') {
        const target = args[1]?.toLowerCase();
        if (!target || target === '~') {
            newPath = '~';
            newView = null; // go back to blank if home? Or maybe just keep it blank unless skills is run.
            newProj = null;
        } else if (target === '..') {
            if (path.startsWith('~/projects/')) {
                newPath = '~/projects';
                newView = 'projects_dir';
                newProj = null;
            } else if (path === '~/projects') {
                newPath = '~';
                newView = null;
                newProj = null;
            }
        } else if (path === '~' && target === 'projects') {
            newPath = '~/projects';
            newView = 'projects_dir';
            newProj = null;
        } else if (path === '~/projects' && PROJECTS_DATA[target]) {
            newPath = `~/projects/${target}`;
            newView = 'project_detail';
            newProj = PROJECTS_DATA[target];
            response = [
                { type: 'output', text: `Accessing ${newProj.name}...` },
                { type: 'output', text: `> ${newProj.desc}` }
            ];
        } else {
            response = [{ type: 'error', text: `cd: no such file or directory: ${target}` }];
        }
    } else {
        response = [{ type: 'error', text: `Command not found: ${command}` }];
    }

    setHistory(prev => [...prev, { type: 'command', text: `guest@portfolio:${path}$ ${cmdStr}` }, ...response]);
    setPath(newPath);
    setActiveView(newView);
    setActiveProject(newProj);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault(); // Prevent scroll jump
      executeCommand(input);
    }
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <section className="about section" id="about">
      <div className="orb orb-cyan about__orb" />
      <div className="container about__container">
        <div className="about__header">
          <p className="section-label" style={{ justifyContent: 'center' }}>System Diagnostics</p>
          <h2 className="section-title">
            Developer <span>Console</span>
          </h2>
        </div>

        <div className="about__layout">
          {/* Left Column - Terminal */}
          <div className="about__left terminal-wrapper" onClick={focusInput}>
            <div className="terminal-header">
              <span className="terminal-dot red"></span>
              <span className="terminal-dot yellow"></span>
              <span className="terminal-dot green"></span>
              <span className="terminal-title">guest@tanmay-portfolio:~</span>
            </div>
            <div className="terminal-body" ref={terminalBodyRef}>
              {history.map((line, idx) => (
                <div key={idx} className={`term-line term-${line.type}`}>
                  {line.text}
                </div>
              ))}
              <div className="term-input-line">
                <span className="term-prompt">guest@portfolio:{path}$</span>
                <input
                  ref={inputRef}
                  type="text"
                  className="term-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  spellCheck="false"
                  autoComplete="off"
                />
              </div>
            </div>
            <div className="terminal-suggestions">
                <span className="suggestion-chip" onClick={() => executeCommand('explore skills')}>&gt; explore skills</span>
                <span className="suggestion-chip" onClick={() => executeCommand('explore projects')}>&gt; explore projects</span>
                {path === '~/projects' && (
                  <span className="suggestion-chip" onClick={() => executeCommand('cd golfforgood')}>&gt; cd golfforgood</span>
                )}
            </div>
          </div>

          {/* Right Column - Dynamic Card */}
          <div className="about__right dynamic-board">
            
            {activeView === null && (
              <div className="board-content fade-in initial-state-view" key="initial">
                <h3 className="matrix-welcome"><DecryptText text="WELCOME TO MY SYSTEM" /></h3>
                <p className="matrix-sub"><DecryptText text="AWAITING COMMAND INPUT..." speed={30} /></p>
              </div>
            )}

            {activeView === 'skills' && (
              <div className="board-content fade-in" key="skills">
                <h3 className="board-title">Tech Stack</h3>
                <div className="minimalist-skills-grid">
                  {SKILLS_LIST.map((skill) => (
                    <div className="minimalist-skill-tag" key={skill}>
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeView === 'projects_dir' && (
              <div className="board-content fade-in dir-view" key="projects_dir">
                <h3 className="board-title">~/projects</h3>
                <p className="dir-instructions">Use <code>cd &lt;project_name&gt;</code> in the terminal to view details.</p>
                <div className="dir-grid">
                  {Object.keys(PROJECTS_DATA).map(key => (
                     <div className="dir-folder" key={key} onClick={() => executeCommand(`cd ${key}`)}>
                        <span className="folder-icon">📁</span>
                        <span className="folder-name">{key}</span>
                     </div>
                  ))}
                </div>
              </div>
            )}

            {activeView === 'project_detail' && activeProject && (
              <div className="board-content fade-in project-view" key={activeProject.name}>
                <h3 className="board-title">{activeProject.name}</h3>
                <p className="dir-instructions">Type <code>cd ..</code> in the terminal to go back.</p>
                
                <div className="active-project-card">
                  <div className="active-project-image-wrapper">
                    {activeProject.image === 'coming-soon' ? (
                      <div className="coming-soon-placeholder">COMING SOON</div>
                    ) : (
                      <img src={activeProject.image} alt={activeProject.name} className="active-project-image" />
                    )}
                  </div>
                  
                  <div className="active-project-tags">
                     {activeProject.tags.map(tag => (
                        <span key={tag} className="active-project-tag">{tag}</span>
                     ))}
                  </div>

                  <div className="active-project-actions">
                     <a 
                       href="#projects" 
                       className="cyber-btn primary-btn"
                       onClick={(e) => {
                         e.preventDefault();
                         document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                       }}
                     >
                        <ExternalLink size={18} />
                        Go to Project
                     </a>
                     {activeProject.github && (
                        <a href={activeProject.github} target="_blank" rel="noreferrer" className="cyber-btn secondary-btn">
                           <GitBranch size={18} />
                           Source Code
                        </a>
                     )}
                  </div>
                </div>
              </div>
            )}
            
            <div className="board-scanline"></div>
          </div>
        </div>
      </div>
    </section>
  )
}