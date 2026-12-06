import React, { useState, useEffect, useRef } from 'react';
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Download,
  Code2,
  Sparkles,
  Check,
  Copy,
  Send,
  GraduationCap,
  Briefcase,
  X,
  Menu,
  Layers,
  Cpu,
  Database,
  Globe,
  FileText,
  Printer,
  ZoomIn,
  Server,
  BrainCircuit,
  Camera,
  BadgeCheck,
  Calendar,
  ArrowUpRight,
  Terminal,
  Zap
} from 'lucide-react';

/**
- Color Palette Tokens (Strictly derived from user's palette):
- - Deep Background: #28104E
- - Darker Surface:  #1B0938
- - Royal Purple:    #6237A0
- - Vibrant Accent:  #9754CB
- - Soft Lavender:   #DEACF5
 */

// ============================================================================
// DATA: Exact Resume Sync (Santhipriyan_R Resume_3.pdf)
// ============================================================================

const PROFILE = {
  name: 'Santhipriyan R',
  shortLogo: 'SR',
  avatarUrl: '/Santhipriyan-dp.jpeg',
  resumePdfUrl: '/Santhipriyan_R_Resume.pdf',
  roleBadge: 'B.Tech CSE @ IIIT Kottayam • Software Engineer',
  roles: [
    'Full-Stack Software Engineer',
    'AI & RAG Systems Architect',
    'React & FastAPI Developer',
    'Cloud & Backend Engineer'
  ],
  summary:
    'Computer Science Engineering student at IIIT Kottayam with hands-on experience in full-stack development, AI/ML integration, REST APIs, database design, and cloud deployment. Developed and deployed CareLens AI and CareFlow, with a strong foundation in programming, data structures, algorithms, and software engineering.',
  location: 'Alappuzha, Kerala',
  email: 'santhipriyan2007@gmail.com',
  phone: '+91 8075466470',
  github: 'https://github.com/santhipriyan2007',
  linkedin: 'https://www.linkedin.com/in/santhipriyan-r-a91572370'
};

const STATS = [
  { label: 'B.Tech CGPA/SGPA', numericValue: 8.1, decimals: 1, suffix: ' / 10', detail: 'IIIT Kottayam (First Year)' },
  { label: 'Deployed Platforms', numericValue: 2, decimals: 0, suffix: '+', detail: 'CareLens AI & CareFlow' },
  { label: 'Class XII Score', numericValue: 94, decimals: 0, suffix: '%', detail: 'Higher Secondary (2025)' },
  { label: 'Class X Score', numericValue: 93, decimals: 0, suffix: '%', detail: 'Secondary Education (2023)' }
];

const MARQUEE_TECH = [
  'React.js',
  'FastAPI',
  'Python',
  'Java',
  'Google Gemini',
  'FAISS Vector DB',
  'RAG Pipelines',
  'EasyOCR',
  'Node.js',
  'Express.js',
  'PostgreSQL',
  'Supabase',
  'Docker',
  'Tailwind CSS',
  'JWT Security',
  'Vercel & Render'
];

const PROJECTS = [
  {
    id: 'carelens-ai',
    title: 'CareLens AI',
    subtitle: 'Intelligent Clinical Decision Support & Medical Report Analysis',
    tag: 'AI / Healthcare SaaS',
    featured: true,
    description:
      'Developed a full-stack AI healthcare platform using React, FastAPI, Google Gemini, EasyOCR, Supabase, and FAISS with RAG-driven medical chat, OCR report extraction, and containerized cloud deployment.',
    highlights: [
      'Developed a full-stack AI healthcare platform using React, FastAPI, Google Gemini, EasyOCR, Supabase, and FAISS.',
      'Implemented PDF text extraction, OCR, AI-assisted report analysis, clinical summaries, risk assessment, report comparison, and analytics.',
      'Built a RAG pipeline using Sentence Transformers and FAISS for semantic retrieval and AI medical chat with structured LLM output validation.',
      'Implemented JWT authentication, bcrypt password hashing, role-based access control, private storage, and file validation.',
      'Containerized the backend using Docker and deployed on Vercel and Render, resolving dependency and CORS issues.'
    ],
    tech: [
      'React',
      'FastAPI',
      'Google Gemini',
      'EasyOCR',
      'Sentence Transformers',
      'FAISS',
      'Supabase',
      'Docker',
      'Vercel & Render'
    ],
    metrics: [
      { label: 'Pipeline', value: 'OCR + RAG' },
      { label: 'Security', value: 'JWT + RBAC' },
      { label: 'Infra', value: 'Dockerized' }
    ],
    githubUrl: 'https://github.com/santhipriyan2007',
    liveUrl: 'https://github.com/santhipriyan2007'
  },
  {
    id: 'careflow',
    title: 'CareFlow',
    subtitle: 'Smart Appointment & Patient Management System',
    tag: 'Full-Stack Clinic Platform',
    featured: true,
    description:
      'Developed a full-stack healthcare management platform using React.js, Node.js, Express.js, PostgreSQL, and Supabase featuring appointment scheduling, lead pipelines, treatment tracking, and analytics.',
    highlights: [
      'Developed a full-stack healthcare management platform using React.js, Node.js, Express.js, PostgreSQL, and Supabase.',
      'Implemented patient and lead management, appointment scheduling, treatment monitoring, payments, and analytics dashboards.',
      'Designed REST APIs, JWT-based authentication and authorization, and secure database operations.',
      'Conducted API testing using Postman, resolved production issues, and deployed the application on Vercel and Render.'
    ],
    tech: [
      'React.js',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Supabase',
      'Tailwind CSS',
      'Recharts',
      'JWT',
      'Postman'
    ],
    metrics: [
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Auth', value: 'JWT Guards' },
      { label: 'Testing', value: 'Postman' }
    ],
    githubUrl: 'https://github.com/santhipriyan2007',
    liveUrl: 'https://github.com/santhipriyan2007'
  }
];

const SKILL_GROUPS = [
  {
    id: 'languages',
    title: 'Languages',
    icon: Code2,
    skills: ['Java', 'Python', 'C', 'JavaScript']
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: Globe,
    skills: ['React.js', 'HTML', 'CSS', 'Tailwind CSS', 'Vite', 'Recharts']
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: Server,
    skills: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs', 'JWT Authentication']
  },
  {
    id: 'aiml',
    title: 'AI / ML',
    icon: BrainCircuit,
    skills: ['Google Gemini', 'OCR', 'EasyOCR', 'RAG', 'Sentence Transformers', 'FAISS']
  },
  {
    id: 'databases',
    title: 'Databases & Deployment',
    icon: Database,
    skills: ['PostgreSQL', 'Supabase', 'Git', 'GitHub', 'Postman', 'Docker', 'Vercel', 'Render']
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    icon: Cpu,
    skills: [
      'Data Structures & Algorithms',
      'Database Design',
      'Debugging',
      'API Integration',
      'Software Deployment'
    ]
  }
];

const SOFT_SKILLS = [
  'Adaptive Learning',
  'Teamwork & Collaboration',
  'Communication',
  'Problem Solving',
  'Time Management'
];

const CERTIFICATIONS = [
  {
    id: 'google-ai',
    title: 'Google AI Essentials',
    subtitle: 'Specialization Certificate (5 Courses)',
    issuer: 'Google • Coursera',
    issuerType: 'coursera',
    date: 'Sep 23, 2025',
    credentialId: '69TPJ00P16GR',
    verifyUrl: 'https://coursera.org/verify/specialization/69TPJ00P16GR',
    signatory: 'Amanda Brophy',
    signatoryRole: 'Global Director of Google Career Certificates',
    category: 'Artificial Intelligence',
    courses: [
      'Introduction to AI',
      'Maximize Productivity With AI Tools',
      'Discover the Art of Prompting',
      'Use AI Responsibly',
      'Stay Ahead of the AI Curve'
    ],
    skills: ['Generative AI', 'AI Workflows', 'Responsible AI', 'Productivity Systems'],
    description:
      'Completed the 5-course Google Specialization on Coursera covering generative AI foundations, responsible AI deployment, prompt engineering, and workflow automation.',
    imageUrl: '/certs/google-ai-essentials.png'
  },
  {
    id: 'google-prompting',
    title: 'Google Prompting Essentials',
    subtitle: 'Specialization Certificate (4 Courses)',
    issuer: 'Google • Coursera',
    issuerType: 'coursera',
    date: 'Oct 4, 2025',
    credentialId: '54Z4LSUI7CCE',
    verifyUrl: 'https://coursera.org/verify/specialization/54Z4LSUI7CCE',
    signatory: 'Amanda Brophy',
    signatoryRole: 'Global Director of Google Career Certificates',
    category: 'LLM Engineering',
    courses: [
      'Start Writing Prompts like a Pro',
      'Design Prompts for Everyday Work Tasks',
      'Speed Up Data Analysis and Presentation Building',
      'Use AI as a Creative or Expert Partner'
    ],
    skills: ['Structured Prompting', 'Few-Shot Design', 'Data Analysis AI', 'Output Validation'],
    description:
      'Completed the 4-course Google Specialization on designing structured prompts, accelerating data analysis, and applying advanced LLM reasoning techniques.',
    imageUrl: '/certs/google-prompting-essentials.png'
  },
  {
    id: 'launched-web',
    title: 'Web Development Internship',
    subtitle: 'Certificate of Internship Completion',
    issuer: 'LaunchED Global',
    issuerType: 'launched',
    date: '01/05/2026 - 30/06/2026',
    credentialId: 'LED007-IN2011',
    verifyUrl: null,
    signatory: 'Sr. HR Manager & Academic Head',
    signatoryRole: 'Futureex.ai in association with LaunchED Global',
    category: 'Full-Stack Engineering',
    courses: [
      'Mentorship Program on Web Development',
      'Frontend Architecture & Responsive UI Engineering',
      'Backend REST API & Database Integration',
      'Production Deployment & Code Review'
    ],
    skills: ['React.js', 'REST APIs', 'Database Integration', 'Responsive UI'],
    description:
      'Successfully completed the Mentorship Program on Web Development from Futureex.ai in association with LaunchED Global (Certificate ID: LED007-IN2011).',
    imageUrl: '/certs/launched-global-internship.png'
  }
];

const JOURNEY = [
  {
    period: '2029 (Expected)',
    title: 'B.Tech in Computer Science and Engineering',
    organization: 'Indian Institute of Information Technology Kottayam (IIIT Kottayam)',
    metric: 'CGPA/SGPA Average: 8.1 / 10 (First Year)',
    type: 'education',
    details:
      'Coursework and active project development in Data Structures & Algorithms, Database Design, REST APIs, AI/ML Integration, and Software Deployment.'
  },
  {
    period: '2026',
    title: 'Volunteer, TEDx IIIT Kottayam',
    organization: 'TEDx IIIT Kottayam',
    metric: 'Leadership & Activities',
    type: 'leadership',
    details:
      'Supported event operations, team coordination, logistics, audience engagement, and speaker management.'
  },
  {
    period: '01/05/2026 – 30/06/2026',
    title: 'Web Development Internship',
    organization: 'LaunchED Global',
    metric: 'Certificate ID: LED007-IN2011',
    type: 'experience',
    details:
      'Completed the Mentorship Program on Web Development in association with Futureex.ai, building full-stack interfaces and REST API integrations.'
  },
  {
    period: '2025',
    title: 'Class XII - Higher Secondary Education',
    organization: 'Higher Secondary Board',
    metric: 'Percentage: 94%',
    type: 'education',
    details: 'Completed Higher Secondary Education with 94% aggregate.'
  },
  {
    period: '2023',
    title: 'Class X - Secondary Education',
    organization: 'Secondary Board',
    metric: 'Percentage: 93%',
    type: 'education',
    details: 'Completed Secondary Education with 93% aggregate.'
  }
];

// ============================================================================
// CLIENT-SIDE REAL PDF GENERATOR (Zero External Dependencies)
// ============================================================================
const generateAndDownloadResumePDF = () => {
  const a = document.createElement('a');
  a.href = PROFILE.resumePdfUrl;
  a.download = 'Santhipriyan_R_Resume.pdf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};

// ============================================================================
// AUTHENTIC CERTIFICATE DOCUMENT ARTWORK (With Automatic Image Fallback)
// ============================================================================

const CertificateVisual = ({ cert, large = false }) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [cert.imageUrl]);

  if (cert.imageUrl && !imgFailed) {
    return (
      <img
        src={cert.imageUrl}
        alt={`${cert.title} Certificate`}
        onError={() => setImgFailed(true)}
        className={`w-full ${
          large ? 'max-h-[68vh] object-contain bg-white' : 'h-52 object-cover object-top bg-white'
        } rounded-xl border border-[#6237A0]/50 shadow-sm`}
      />
    );
  }

  if (cert.issuerType === 'coursera') {
    return (
      <div
        className={`relative w-full ${
          large ? 'p-6 sm:p-9' : 'h-52 p-4'
        } rounded-xl bg-white text-slate-900 border-2 border-[#9754CB]/70 shadow-inner flex flex-col justify-between overflow-hidden select-none`}
      >
        <div className="absolute top-0 left-3 sm:left-5 bottom-0 w-16 sm:w-24 bg-[#DCE4EC] border-x border-slate-200 flex flex-col items-center pt-3 px-1.5 text-center pointer-events-none">
          <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white border-2 border-slate-400 flex flex-col items-center justify-center shadow-sm">
            <span className="text-[5px] uppercase tracking-widest text-slate-500 font-bold">
              Learning Without Limits
            </span>
            <span className="text-[9px] sm:text-[11px] font-extrabold text-slate-800 tracking-tight">
              coursera
            </span>
            <span className="text-[4.5px] uppercase tracking-wider text-slate-500">
              Specialization
            </span>
          </div>
          <div className="w-full mt-2 py-0.5 bg-[#374B5A] text-white text-[8px] sm:text-[9px] font-bold">
            {cert.courses?.length || 5} Courses
          </div>
          {large && cert.courses && (
            <div className="mt-3 space-y-1.5 text-left w-full px-1">
              {cert.courses.map((c, i) => (
                <p key={i} className="text-[7px] leading-tight font-semibold text-slate-800">
                  {c}
                </p>
              ))}
            </div>
          )}
        </div>

        <div className="pl-20 sm:pl-28 flex flex-col justify-between h-full">
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 sm:w-12 sm:h-12 border border-slate-200 rounded flex items-center justify-center p-1.5 bg-white">
              <svg className="w-full h-full" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
            </div>

            <div className="text-right">
              <p className="font-serif italic text-xs sm:text-sm text-slate-800 border-b border-slate-400 pb-0.5">
                {cert.signatory}
              </p>
              <p className="text-[8px] text-slate-600 mt-0.5 leading-tight">
                Amanda Brophy
                <br />
                Global Director of Google Career Certificates
              </p>
            </div>
          </div>

          <div className="my-auto py-1">
            <p className="text-[10px] text-slate-600">{cert.date}</p>
            <p className={`${large ? 'text-xl sm:text-2xl' : 'text-sm'} font-extrabold text-slate-900 tracking-wide mt-0.5`}>
              SANTHIPRIYAN R
            </p>
            <p className="text-[9px] text-slate-600">
              has successfully completed the online Specialization
            </p>
            <h4 className={`${large ? 'text-2xl sm:text-3xl mt-1' : 'text-base mt-0.5'} font-bold text-slate-900 leading-tight`}>
              {cert.title}
            </h4>
            {large && (
              <p className="text-xs text-slate-600 mt-2 max-w-md leading-relaxed">
                {cert.description}
              </p>
            )}
          </div>

          <div className="flex items-end justify-between pt-2 text-[8px] sm:text-[9px] text-slate-500">
            <span className="max-w-[58%] leading-tight">
              This certificate attests to the learner's completion of an online program delivered via Coursera.
            </span>
            <div className="text-right">
              <span className="block text-slate-600">Verify this certificate at:</span>
              <span className="text-[#2563EB] underline font-mono text-[8px]">
                coursera.org/verify/specialization/{cert.credentialId}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${
        large ? 'p-7 sm:p-10' : 'h-52 p-4'
      } rounded-xl bg-white text-slate-900 border-2 border-[#6237A0]/70 shadow-inner flex flex-col justify-between overflow-hidden select-none`}
    >
      <div className="absolute top-0 left-0 w-10 h-10 bg-gradient-to-br from-[#E11D48] via-[#E11D48] to-transparent opacity-90 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-10 h-10 bg-gradient-to-tl from-[#E11D48] via-[#E11D48] to-transparent opacity-90 pointer-events-none" />

      <div className="flex items-center justify-between gap-2 pl-4">
        <div>
          <span className="font-extrabold text-xs sm:text-sm tracking-tight text-slate-900">
            Launch<span className="text-[#E11D48]">ed</span>
          </span>
          <span className="block text-[8px] font-bold text-slate-600 -mt-1 ml-6">
            Global
          </span>
        </div>
        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-slate-300 flex items-center justify-center text-[6px] font-bold tracking-wider text-slate-700 text-center px-1">
          FUTUREEX AI
        </div>
      </div>

      <div className="text-center my-auto py-1">
        <h4 className={`${large ? 'text-xl sm:text-2xl' : 'text-xs'} font-extrabold tracking-wide text-slate-900 uppercase`}>
          CERTIFICATE OF INTERNSHIP COMPLETION
        </h4>
        <p className="text-[8px] sm:text-[10px] uppercase tracking-widest text-slate-600 mt-0.5">
          PRESENTED TO
        </p>
        <p className={`${large ? 'text-2xl sm:text-3xl my-1.5' : 'text-base my-0.5'} font-serif italic font-semibold text-[#D9534F] border-b border-amber-500/70 inline-block px-6`}>
          Santhipriyan R
        </p>
        <p className={`${large ? 'text-xs max-w-lg mx-auto mt-1.5' : 'text-[9px] mt-1'} text-slate-700 leading-snug`}>
          has successfully completed Mentorship Program on Web Development from Futureex.ai in associated with Launched Global. During this internship, the student has found to be keen and enthusiastic candidate.
        </p>
      </div>

      <div className="flex items-end justify-between pt-1 text-[8px] sm:text-[9px] text-slate-700">
        <div className="flex items-center gap-4">
          <div className="text-center">
            <p className="font-serif italic text-slate-800 border-b border-amber-500 px-2">
              Sr. HR
            </p>
            <p className="text-[7px] text-slate-500 mt-0.5">Sr. HR Manager</p>
          </div>
          <div className="text-center">
            <p className="font-serif italic text-slate-800 border-b border-amber-500 px-2">
              Ashok
            </p>
            <p className="text-[7px] text-slate-500 mt-0.5">Academic Head</p>
          </div>
        </div>

        <div className="text-right">
          <span className="inline-flex items-center gap-1 bg-slate-900 text-white px-1.5 py-0.5 rounded text-[7px] font-semibold mb-0.5">
            <BadgeCheck className="w-2.5 h-2.5 text-emerald-400" />
            Verified Certificate
          </span>
          <p className="font-mono text-[8px] text-slate-800">
            Certificate ID: <strong>{cert.credentialId}</strong>
          </p>
          <p className="font-mono text-[8px] text-slate-600">
            Duration: <strong>{cert.date}</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// EXTREME MOTION & INTERACTIVE PHYSICS COMPONENTS
// ============================================================================

/**
- Custom Interactive Cursor Glow Aura (Desktop Pointer)
 */
const CursorSpotlight = () => {
  const glowRef = useRef(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    const handleMove = (e) => {
      el.style.transform = `translate3d(${e.clientX - 240}px, ${e.clientY - 240}px, 0)`;
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="fixed top-0 left-0 w-[480px] h-[480px] rounded-full pointer-events-none z-0 opacity-35 hidden md:block transition-transform duration-150 ease-out"
      style={{
        background:
          'radial-gradient(circle, rgba(222,172,245,0.22) 0%, rgba(151,84,203,0.12) 38%, rgba(40,16,78,0) 70%)'
      }}
    />
  );
};

/**
- Magnetic Button Wrapper — Pulls subtly toward cursor on hover
 */
const MagneticWrap = ({ children, strength = 0.28, className = '' }) => {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`
      }}
      className={`inline-block transition-transform duration-200 ease-out ${className}`}
    >
      {children}
    </div>
  );
};

/**
- Animated Metric Counter (Counts up when scrolled into view)
 */
const AnimatedCounter = ({ value, decimals = 0, suffix = '' }) => {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frameId;
    const startAnimation = () => {
      const duration = 1350;
      const startTime = performance.now();
      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        setDisplay(value * eased);
        if (progress < 1) {
          frameId = requestAnimationFrame(tick);
        }
      };
      frameId = requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver !== 'undefined') {
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            startAnimation();
            obs.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      obs.observe(el);
      return () => {
        obs.disconnect();
        cancelAnimationFrame(frameId);
      };
    } else {
      startAnimation();
    }
  }, [value]);

  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
};

const ProfileAvatar = ({ src, alt, className = '' }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [src]);

  if (src && !imgError) {
    return (
      <img
        src={src}
        alt={alt}
        onError={() => setImgError(true)}
        className={`object-cover object-top ${className}`}
      />
    );
  }

  return (
    <div
      className={`bg-gradient-to-br from-[#6237A0] via-[#9754CB] to-[#28104E] flex flex-col items-center justify-center text-white select-none ${className}`}
      aria-label={alt}
    >
      <span className="font-extrabold tracking-tight text-lg sm:text-2xl text-[#DEACF5]">
        SR
      </span>
    </div>
  );
};

/**
- Interactive Particle Constellation + Mouse Shockwave Ripple Canvas
 */
const ConstellationCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: null, y: null };
    const ripples = [];
    const particleCount = Math.min(72, Math.floor((width * height) / 18500));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      radius: Math.random() * 2 + 0.8
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleClick = (e) => {
      ripples.push({ x: e.clientX, y: e.clientY, radius: 6, alpha: 0.65 });
      for (const p of particles) {
        const dx = p.x - e.clientX;
        const dy = p.y - e.clientY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 180 && dist > 1) {
          p.vx += (dx / dist) * 2.2;
          p.vy += (dy / dist) * 2.2;
        }
      }
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw click shockwave ripples
      for (let r = ripples.length - 1; r >= 0; r--) {
        const rip = ripples[r];
        rip.radius += 4.5;
        rip.alpha *= 0.94;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(222, 172, 245, ${rip.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        if (rip.alpha < 0.02) ripples.splice(r, 1);
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        // Dampen burst velocity smoothly back to ambient drift
        p.vx *= 0.992;
        p.vy *= 0.992;
        if (Math.abs(p.vx) < 0.15) p.vx += (Math.random() - 0.5) * 0.05;
        if (Math.abs(p.vy) < 0.15) p.vy += (Math.random() - 0.5) * 0.05;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(222, 172, 245, 0.55)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(151, 84, 203, ${(1 - dist / 140) * 0.3})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 185) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(222, 172, 245, ${(1 - dist / 185) * 0.48})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-85"
    />
  );
};

/**
- 3D Perspective Tilt Card with Interactive Cursor Spotlight Glare
 */
const TiltCard = ({ children, className = '' }) => {
  const cardRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState(
    'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'
  );
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width;
    const normY = (e.clientY - rect.top) / rect.height;
    const rotX = -(normY - 0.5) * 8;
    const rotY = (normX - 0.5) * 8;
    setTransformStyle(
      `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.015,1.015,1.015)`
    );
    setGlarePos({ x: normX * 100, y: normY * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransformStyle('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
      className={`relative overflow-hidden transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {/* Dynamic Cursor Spotlight Glare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-0"
        style={{
          opacity: glarePos.opacity,
          background: `radial-gradient(360px circle at ${glarePos.x}% ${glarePos.y}%, rgba(222, 172, 245, 0.16), transparent 65%)`
        }}
      />
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </div>
  );
};

const RevealSection = ({ children, className = '', delay = 0 }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-[0.98]'
      } ${className}`}
    >
      {children}
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [activeNav, setActiveNav] = useState('about');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [typedRole, setTypedRole] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Interactive Filters & Modals
  const [selectedSkillTab, setSelectedSkillTab] = useState('all');
  const [activeProjectModal, setActiveProjectModal] = useState(null);
  const [activeCertModal, setActiveCertModal] = useState(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  // Profile Photo & Certificate Scans
  const [avatarSrc, setAvatarSrc] = useState(PROFILE.avatarUrl);
  const [customCertImages, setCustomCertImages] = useState({});

  // Direct Email Composer State
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: 'Software Engineering Internship / Collaboration',
    message: ''
  });
  const [emailSentStatus, setEmailSentStatus] = useState('idle');
  const [copiedField, setCopiedField] = useState(null);

  // Typewriter Effect for Hero Subheadline
  useEffect(() => {
    const currentFullRole = PROFILE.roles[roleIndex];
    const typingSpeed = isDeleting ? 34 : 68;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setTypedRole(currentFullRole.slice(0, typedRole.length + 1));
        if (typedRole.length + 1 === currentFullRole.length) {
          setTimeout(() => setIsDeleting(true), 1600);
        }
      } else {
        setTypedRole(currentFullRole.slice(0, typedRole.length - 1));
        if (typedRole.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [typedRole, isDeleting, roleIndex]);

  // Active Section Scroll Spy + Top Progress Bar
  useEffect(() => {
    const sections = ['about', 'projects', 'skills', 'certifications', 'journey', 'contact'];
    const handleScroll = () => {
      const totalScroll =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (totalScroll > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / totalScroll) * 100)));
      }

      const scrollPos = window.scrollY + 180;
      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el && el.offsetTop <= scrollPos && el.offsetTop + el.offsetHeight > scrollPos) {
          setActiveNav(sec);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const copyToClipboard = (text, fieldKey) => {
    navigator.clipboard?.writeText(text);
    setCopiedField(fieldKey);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const handleDirectEmailSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) return;

    setEmailSentStatus('sending');
    const mailtoSubject = encodeURIComponent(
      `[Portfolio Contact] ${contactForm.subject} — from ${contactForm.name}`
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${contactForm.name}\nReply-To: ${contactForm.email}\n\nMessage:\n${contactForm.message}`
    );

    setTimeout(() => {
      setEmailSentStatus('sent');
      window.location.href = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
      setTimeout(() => setEmailSentStatus('idle'), 5000);
    }, 550);
  };

  const handleCertImageUpload = (certId, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setCustomCertImages((prev) => ({ ...prev, [certId]: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setAvatarSrc(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const visibleSkillGroups =
    selectedSkillTab === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedSkillTab);

  return (
    <div className="min-h-screen bg-[#28104E] text-[#F7F0FC] font-sans selection:bg-[#9754CB] selection:text-white relative overflow-x-hidden">
      {/* Custom Keyframe Animations */}
      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-16px) rotate(1.8deg); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spinReverseSlow {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50% { opacity: 0.88; transform: scale(1.08); }
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes shimmerSweep {
          0% { transform: translateX(-140%) skewX(-20deg); }
          100% { transform: translateX(260%) skewX(-20deg); }
        }
        @keyframes marqueeScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes heroSlideUp {
          0% { opacity: 0; transform: translateY(28px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-float {
          animation: floatSlow 6.5s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spinSlow 14s linear infinite;
        }
        .animate-spin-reverse {
          animation: spinReverseSlow 22s linear infinite;
        }
        .animate-pulse-glow {
          animation: pulseGlow 5.5s ease-in-out infinite;
        }
        .animate-hero-1 {
          animation: heroSlideUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .animate-hero-2 {
          animation: heroSlideUp 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.12s both;
        }
        .animate-hero-3 {
          animation: heroSlideUp 0.95s cubic-bezier(0.16, 1, 0.3, 1) 0.24s both;
        }
        .animate-hero-4 {
          animation: heroSlideUp 1.05s cubic-bezier(0.16, 1, 0.3, 1) 0.36s both;
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marqueeScroll 32s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        .btn-shimmer {
          position: relative;
          overflow: hidden;
        }
        .btn-shimmer::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 45%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent);
          animation: shimmerSweep 3.4s ease-in-out infinite;
        }
        .gradient-text-animated {
          background: linear-gradient(120deg, #DEACF5, #9754CB, #FFFFFF, #DEACF5);
          background-size: 240% 240%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: gradientShift 5s ease infinite;
        }
        .glass-panel {
          background: rgba(27, 9, 56, 0.72);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(151, 84, 203, 0.32);
        }
        .glass-card {
          background: linear-gradient(145deg, rgba(98, 55, 160, 0.24), rgba(27, 9, 56, 0.82));
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(222, 172, 245, 0.24);
          box-shadow: 0 20px 50px -15px rgba(15, 4, 34, 0.65);
        }
        .bg-cyber-grid {
          background-image:
            linear-gradient(to right, rgba(151, 84, 203, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(151, 84, 203, 0.08) 1px, transparent 1px);
          background-size: 48px 48px;
        }
        @media print {
          body * { visibility: hidden; }
          #printable-resume, #printable-resume * { visibility: visible; }
          #printable-resume {
            position: fixed;
            left: 0;
            top: 0;
            width: 100%;
            background: #ffffff !important;
            color: #111827 !important;
            padding: 20px !important;
          }
        }
      `}</style>

      {/* Subtle Architectural Cyber Grid + Ambient Floating Gradient Orbs */}
      <div className="fixed inset-0 bg-cyber-grid pointer-events-none z-0" aria-hidden="true" />
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-[#6237A0]/40 blur-[125px] animate-pulse-glow" />
        <div className="absolute top-1/3 -right-28 w-[30rem] h-[30rem] rounded-full bg-[#9754CB]/30 blur-[135px] animate-float" />
        <div className="absolute -bottom-32 left-1/4 w-[28rem] h-[28rem] rounded-full bg-[#DEACF5]/18 blur-[130px]" />
      </div>

      {/* Interactive Cursor Glow Aura & Constellation Canvas */}
      <CursorSpotlight />
      <ConstellationCanvas />

      {/* ====================================================================
          STICKY GLASSMORPHIC NAVIGATION BAR WITH SCROLL TELEMETRY BAR
      ==================================================================== */}
      <header className="sticky top-0 z-40 glass-panel border-b border-[#6237A0]/45">
        {/* Live Scroll Progress Indicator */}
        <div
          className="h-[2.5px] bg-gradient-to-r from-[#6237A0] via-[#9754CB] to-[#DEACF5] transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3.5 flex items-center justify-between">
          {/* Profile Avatar & Brand Identity */}
          <button
            onClick={() => scrollToSection('about')}
            className="flex items-center gap-3 group focus:outline-none cursor-pointer"
          >
            <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-[#DEACF5] via-[#9754CB] to-[#6237A0] p-[2px] shadow-lg shadow-[#9754CB]/40 group-hover:scale-110 transition-transform duration-300 overflow-hidden">
              <ProfileAvatar
                src={avatarSrc}
                alt="Santhipriyan R"
                className="w-full h-full rounded-full"
              />
            </div>
            <div className="text-left">
              <span className="block font-bold text-white tracking-tight text-base sm:text-lg leading-none group-hover:text-[#DEACF5] transition-colors">
                Santhipriyan R
              </span>
              <span className="block text-[11px] text-[#DEACF5]/80 font-mono mt-0.5">
                IIIT Kottayam • SWE
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1.5 bg-[#1B0938]/75 p-1.5 rounded-full border border-[#6237A0]/45">
            {[
              { id: 'about', label: 'About' },
              { id: 'projects', label: 'Projects' },
              { id: 'skills', label: 'Skills' },
              { id: 'certifications', label: 'Certifications' },
              { id: 'journey', label: 'Journey' },
              { id: 'contact', label: 'Contact' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                  activeNav === item.id
                    ? 'bg-gradient-to-r from-[#6237A0] to-[#9754CB] text-white shadow-md shadow-[#9754CB]/40 scale-105'
                    : 'text-[#DEACF5]/80 hover:text-white hover:bg-[#6237A0]/30'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Primary Resume & Contact Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <MagneticWrap strength={0.2}>
              <button
                onClick={() => setResumeModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-[#6237A0]/40 hover:bg-[#6237A0]/70 text-[#DEACF5] border border-[#9754CB]/50 transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Resume</span>
              </button>
            </MagneticWrap>
            <MagneticWrap strength={0.25}>
              <button
                onClick={() => scrollToSection('contact')}
                className="btn-shimmer inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#9754CB] to-[#6237A0] hover:from-[#DEACF5] hover:to-[#9754CB] hover:text-[#28104E] text-white shadow-lg shadow-[#9754CB]/35 transition-all cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Hire / Contact</span>
              </button>
            </MagneticWrap>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="md:hidden p-2.5 rounded-xl bg-[#6237A0]/30 border border-[#9754CB]/40 text-[#DEACF5]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden px-4 pb-5 pt-2 space-y-2 bg-[#1B0938]/95 border-b border-[#6237A0]/50">
            {['about', 'projects', 'skills', 'certifications', 'journey', 'contact'].map((sec) => (
              <button
                key={sec}
                onClick={() => scrollToSection(sec)}
                className="block w-full text-left px-4 py-2.5 rounded-xl capitalize text-sm font-medium text-[#DEACF5] hover:bg-[#6237A0]/40"
              >
                {sec}
              </button>
            ))}
            <div className="pt-2 flex gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setResumeModalOpen(true);
                }}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-[#6237A0] text-white flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" /> Resume
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28 pb-24">
        {/* ==================================================================
            HERO SECTION
        ================================================================== */}
        <section id="about" className="pt-12 sm:pt-20 lg:pt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Intro & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="animate-hero-1 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#6237A0]/40 border border-[#DEACF5]/40 text-[#DEACF5] text-xs sm:text-sm font-medium shadow-lg shadow-[#6237A0]/20">
                <Sparkles className="w-4 h-4 text-[#DEACF5] animate-spin-slow" />
                <span>{PROFILE.roleBadge}</span>
              </div>

              <h1 className="animate-hero-2 text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.08]">
                Hi, I'm{' '}
                <span className="gradient-text-animated block sm:inline">
                  {PROFILE.name}
                </span>
              </h1>

              {/* Dynamic Typewriter Role */}
              <div className="animate-hero-2 h-9 flex items-center text-lg sm:text-2xl font-mono text-[#DEACF5]">
                <span className="text-[#9754CB] mr-2"></span>
                <span>{typedRole}</span>
                <span className="w-2.5 h-6 bg-[#DEACF5] ml-1 animate-pulse inline-block" />
              </div>

              <p className="animate-hero-3 text-base sm:text-lg text-[#EFE3F7]/85 max-w-2xl leading-relaxed">
                {PROFILE.summary}
              </p>

              {/* Magnetic Action Buttons */}
              <div className="animate-hero-3 flex flex-wrap items-center gap-3.5 pt-2">
                <MagneticWrap strength={0.22}>
                  <button
                    onClick={generateAndDownloadResumePDF}
                    className="btn-shimmer inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-semibold text-white bg-gradient-to-r from-[#9754CB] to-[#6237A0] hover:from-[#DEACF5] hover:to-[#9754CB] hover:text-[#28104E] shadow-xl shadow-[#9754CB]/35 transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Resume (PDF)</span>
                  </button>
                </MagneticWrap>

                
                <div className="flex items-center gap-2.5">
                  <MagneticWrap strength={0.3}>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub Profile"
                      className="p-3.5 rounded-2xl glass-card text-[#DEACF5] hover:text-white hover:border-[#DEACF5] transition-all block"
                    >
                      <FaGithub className="w-5 h-5" />
                    </a>
                  </MagneticWrap>
                  <MagneticWrap strength={0.3}>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn Profile"
                      className="p-3.5 rounded-2xl glass-card text-[#DEACF5] hover:text-white hover:border-[#DEACF5] transition-all block"
                    >
                      <FaLinkedin className="w-5 h-5" />
                    </a>
                  </MagneticWrap>
                  <MagneticWrap strength={0.3}>
                    <button
                      onClick={() => scrollToSection('contact')}
                      aria-label="Send Email"
                      className="p-3.5 rounded-2xl glass-card text-[#DEACF5] hover:text-white hover:border-[#DEACF5] transition-all cursor-pointer"
                    >
                      <Mail className="w-5 h-5" />
                    </button>
                  </MagneticWrap>
                </div>
              </div>

              {/* Key Metric Pills with Animated Counters */}
              <div className="animate-hero-4 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="glass-card rounded-2xl p-3.5 border border-[#9754CB]/30 hover:border-[#DEACF5]/70 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="text-xl sm:text-2xl font-extrabold text-white">
                      <AnimatedCounter
                        value={stat.numericValue}
                        decimals={stat.decimals}
                        suffix={stat.suffix}
                      />
                    </div>
                    <div className="text-xs font-semibold text-[#DEACF5] mt-0.5">
                      {stat.label}
                    </div>
                    <div className="text-[11px] text-[#EFE3F7]/65 mt-0.5">
                      {stat.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Dual-Ring Orbital Profile Portrait + Live System Telemetry */}
            <div className="lg:col-span-5 space-y-6 animate-hero-2">
              <div className="flex flex-col items-center">
                <div className="relative w-60 h-60 sm:w-68 sm:h-68 flex items-center justify-center group">
                  {/* Outer Dashed Gyroscope Ring */}
                  <div
                    className="absolute -inset-4 rounded-full border border-dashed border-[#DEACF5]/45 animate-spin-reverse pointer-events-none"
                    aria-hidden="true"
                  >
                    <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#DEACF5] shadow-md shadow-[#DEACF5]" />
                    <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#9754CB]" />
                  </div>

                  {/* Primary Conic Gradient Orbital Ring */}
                  <div
                    className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#6237A0] via-[#DEACF5] to-[#9754CB] opacity-90 blur-[2px] animate-spin-slow"
                    aria-hidden="true"
                  />

                  {/* Ambient Radial Halo */}
                  <div
                    className="absolute -inset-6 rounded-full bg-[#9754CB]/30 blur-2xl animate-pulse-glow pointer-events-none"
                    aria-hidden="true"
                  />

                  {/* Inner Portrait Frame */}
                  <div className="relative w-[calc(100%-10px)] h-[calc(100%-10px)] rounded-full p-1.5 bg-[#1B0938] overflow-hidden shadow-2xl">
                    <ProfileAvatar
                      src={avatarSrc}
                      alt="Santhipriyan R — Software Engineer"
                      className="w-full h-full rounded-full transition-transform duration-700 group-hover:scale-108"
                    />
                  </div>

                  {/* Floating Status Pill */}
                  <div className="absolute -bottom-2.5 px-4 py-1.5 rounded-full bg-[#1B0938]/95 border border-[#DEACF5]/65 shadow-xl flex items-center gap-2 text-xs font-semibold text-[#DEACF5]">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>Open to SWE Roles</span>
                  </div>

                  {/* Quick Photo Swap Trigger on Hover */}
                  <label
                    title="Preview another profile picture"
                    className="absolute top-2 right-2 p-2 rounded-full bg-[#1B0938]/90 border border-[#9754CB]/60 text-[#DEACF5] hover:bg-[#9754CB] hover:text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-lg"
                  >
                    <Camera className="w-4 h-4" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Compact Live Engineering Telemetry Card */}
              <TiltCard className="glass-card rounded-3xl p-5 sm:p-6 border border-[#9754CB]/35">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#6237A0]/45">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#DEACF5]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#9754CB]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#6237A0]" />
                  </div>
                  <span className="text-xs font-mono text-[#DEACF5]/85 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-[#9754CB]" />
                    santhipriyan@iiitk:~
                  </span>
                </div>

                <div className="space-y-3 font-mono text-xs sm:text-sm">
                  <div className="p-3 rounded-2xl bg-[#1B0938]/85 border border-[#6237A0]/45 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-white font-semibold">
                        B.Tech CSE — IIIT Kottayam
                      </p>
                      <p className="text-[#DEACF5] text-xs">
                        CGPA/SGPA: 8.1 / 10 • Class XII: 94%
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-[#6237A0]/45 text-[#DEACF5] text-xs font-bold">
                      2029
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 rounded-2xl bg-[#6237A0]/25 border border-[#9754CB]/35 hover:border-[#DEACF5]/50 transition-colors">
                      <span className="block text-xs font-bold text-white">
                        CareLens AI
                      </span>
                      <span className="text-[11px] text-[#DEACF5]">
                        RAG • FastAPI • Gemini
                      </span>
                    </div>
                    <div className="p-3 rounded-2xl bg-[#6237A0]/25 border border-[#9754CB]/35 hover:border-[#DEACF5]/50 transition-colors">
                      <span className="block text-xs font-bold text-white">
                        CareFlow SaaS
                      </span>
                      <span className="text-[11px] text-[#DEACF5]">
                        React • Node • Postgres
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </section>

        {/* ==================================================================
            INFINITE KINETIC TECH STACK RIBBON
        ================================================================== */}
        <section aria-label="Technology Stack Ticker" className="-mx-4 sm:-mx-6 lg:-mx-8">
          <div className="relative py-4 bg-[#1B0938]/75 border-y border-[#6237A0]/45 overflow-hidden">
            <div className="animate-marquee flex items-center gap-4">
              {[...MARQUEE_TECH, ...MARQUEE_TECH].map((item, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#28104E]/90 border border-[#9754CB]/35 text-xs sm:text-sm font-mono text-[#DEACF5] whitespace-nowrap"
                >
                  <Zap className="w-3.5 h-3.5 text-[#9754CB]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================
            FEATURED PROJECTS SHOWCASE
        ================================================================== */}
        <section id="projects" className="scroll-mt-24">
          <RevealSection>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#DEACF5]">
                  01 // Engineered Systems
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
                  Featured Projects
                </h2>
              </div>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#DEACF5] hover:text-white transition-colors group"
              >
                <span>View All Repositories on GitHub</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {PROJECTS.map((project) => (
                <TiltCard
                  key={project.id}
                  className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between group border border-[#9754CB]/35 hover:border-[#DEACF5]/75"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-[#6237A0]/55 text-[#DEACF5] border border-[#DEACF5]/35">
                        {project.tag}
                      </span>
                      <div className="flex items-center gap-2">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} Source Code`}
                          className="p-2 rounded-xl bg-[#1B0938]/85 text-[#DEACF5] hover:text-white hover:bg-[#6237A0] transition-colors"
                        >
                          <FaGithub className="w-4 h-4" />
                        </a>
                        <button
                          onClick={() => setActiveProjectModal(project)}
                          className="px-3.5 py-1.5 rounded-xl bg-[#9754CB]/35 hover:bg-[#9754CB] text-xs font-semibold text-white transition-colors cursor-pointer"
                        >
                          Architecture Details
                        </button>
                      </div>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-[#DEACF5] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium text-[#DEACF5]/90 mt-1">
                      {project.subtitle}
                    </p>

                    <p className="text-sm sm:text-base text-[#EFE3F7]/80 mt-4 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="grid grid-cols-3 gap-2.5 my-6">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-2.5 rounded-xl bg-[#1B0938]/85 border border-[#6237A0]/45 text-center group-hover:border-[#9754CB]/60 transition-colors"
                        >
                          <div className="text-xs sm:text-sm font-bold text-[#DEACF5]">
                            {m.value}
                          </div>
                          <div className="text-[11px] text-[#EFE3F7]/65">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <ul className="space-y-2 mb-6">
                      {project.highlights.slice(0, 2).map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#EFE3F7]/85"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#DEACF5] shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#6237A0]/40 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#28104E]/90 text-[#DEACF5] border border-[#6237A0]/50 hover:border-[#DEACF5]/60 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              ))}
            </div>
          </RevealSection>
        </section>

        {/* ==================================================================
            INTERACTIVE TECHNICAL SKILLS MATRIX & SOFT SKILLS
        ================================================================== */}
        <section id="skills" className="scroll-mt-24">
          <RevealSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#DEACF5]">
                  02 // Technical Arsenal
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
                  Skills & Stack
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedSkillTab('all')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    selectedSkillTab === 'all'
                      ? 'bg-[#9754CB] text-white shadow-md shadow-[#9754CB]/40'
                      : 'bg-[#1B0938]/75 text-[#DEACF5] border border-[#6237A0]/45 hover:border-[#DEACF5]/55'
                  }`}
                >
                  All Domains
                </button>
                {SKILL_GROUPS.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setSelectedSkillTab(g.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      selectedSkillTab === g.id
                        ? 'bg-[#9754CB] text-white shadow-md shadow-[#9754CB]/40'
                        : 'bg-[#1B0938]/75 text-[#DEACF5] border border-[#6237A0]/45 hover:border-[#DEACF5]/55'
                    }`}
                  >
                    {g.title.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleSkillGroups.map((group) => {
                const IconComponent = group.icon;
                return (
                  <TiltCard
                    key={group.id}
                    className="glass-card rounded-3xl p-6 border border-[#6237A0]/45 hover:border-[#DEACF5]/65"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-5">
                        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#6237A0] to-[#9754CB] flex items-center justify-center text-white shadow-lg shadow-[#9754CB]/30">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-bold text-white">{group.title}</h3>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium bg-[#1B0938]/90 text-[#F7F0FC] border border-[#9754CB]/35 hover:border-[#DEACF5] hover:bg-[#6237A0]/45 hover:scale-105 transition-all"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </TiltCard>
                );
              })}
            </div>

            {/* Soft Skills Bar */}
            <div className="mt-6 glass-card rounded-3xl p-5 sm:p-6 border border-[#6237A0]/45 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-mono uppercase tracking-wider text-[#DEACF5] font-semibold">
                Soft Skills:
              </span>
              <div className="flex flex-wrap gap-2">
                {SOFT_SKILLS.map((soft) => (
                  <span
                    key={soft}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#6237A0]/35 text-[#F7F0FC] border border-[#DEACF5]/30 hover:border-[#DEACF5] transition-colors"
                  >
                    {soft}
                  </span>
                ))}
              </div>
            </div>
          </RevealSection>
        </section>

        {/* ==================================================================
            CERTIFICATIONS & CREDENTIALS GALLERY
        ================================================================== */}
        <section id="certifications" className="scroll-mt-24">
          <RevealSection>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#DEACF5]">
                  03 // Verified Credentials
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
                  Certifications & Internships
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#DEACF5]/80 max-w-md">
                Click any certificate to inspect the full credential and course breakdown, or verify directly on Coursera.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {CERTIFICATIONS.map((cert) => {
                const customImg = customCertImages[cert.id];
                const mergedCert = { ...cert, imageUrl: customImg || cert.imageUrl };

                return (
                  <TiltCard
                    key={cert.id}
                    className="glass-card rounded-3xl p-5 flex flex-col justify-between border border-[#9754CB]/35 hover:border-[#DEACF5]/75 group"
                  >
                    <div>
                      <div
                        onClick={() => setActiveCertModal(mergedCert)}
                        className="relative rounded-2xl overflow-hidden cursor-pointer group/img"
                      >
                        <CertificateVisual cert={mergedCert} />

                        <div className="absolute inset-0 bg-[#28104E]/65 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#DEACF5] text-[#28104E] text-xs font-bold shadow-lg transform scale-95 group-hover/img:scale-100 transition-transform">
                            <ZoomIn className="w-4 h-4" />
                            Inspect Certificate
                          </span>
                        </div>
                      </div>

                      <div className="mt-5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono text-[#DEACF5]">
                            {cert.issuer}
                          </span>
                          <span className="text-[11px] font-mono text-[#EFE3F7]/70 flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-[#9754CB]" />
                            {cert.date}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-white mt-1">
                          {cert.title}
                        </h3>
                        <p className="text-sm text-[#EFE3F7]/80 mt-2 leading-relaxed">
                          {cert.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#6237A0]/40 flex flex-wrap items-center justify-between gap-2">
                      <button
                        onClick={() => setActiveCertModal(mergedCert)}
                        className="text-xs font-semibold text-[#DEACF5] hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>Inspect Credential</span>
                        <ZoomIn className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-2">
                        {cert.verifyUrl && (
                          <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#9754CB]/30 hover:bg-[#9754CB] text-white border border-[#DEACF5]/40 inline-flex items-center gap-1 transition-colors"
                          >
                            <span>Verify</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}

                        <label className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#6237A0]/30 hover:bg-[#6237A0]/60 text-[#DEACF5] border border-[#9754CB]/40 cursor-pointer transition-colors">
                          Attach Scan
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleCertImageUpload(cert.id, e)}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>
                  </TiltCard>
                );
              })}
            </div>
          </RevealSection>
        </section>

        {/* ==================================================================
            EDUCATION & LEADERSHIP TIMELINE
        ================================================================== */}
        <section id="journey" className="scroll-mt-24">
          <RevealSection>
            <div className="mb-10">
              <span className="text-xs font-mono uppercase tracking-widest text-[#DEACF5]">
                04 // Academic & Leadership Track
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
                Education & Experience
              </h2>
            </div>

            <div className="relative pl-6 sm:pl-10 border-l-2 border-[#6237A0] space-y-8">
              {JOURNEY.map((item, idx) => (
                <div key={idx} className="relative group">
                  <span className="absolute -left-[33px] sm:-left-[49px] top-1.5 w-4 h-4 rounded-full bg-[#DEACF5] ring-4 ring-[#28104E] shadow-md shadow-[#DEACF5]/60 group-hover:scale-125 transition-transform" />

                  <div className="glass-card rounded-3xl p-6 border border-[#6237A0]/45 hover:border-[#DEACF5]/60 hover:translate-x-1 transition-all duration-300">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full bg-[#6237A0]/45 text-[#DEACF5]">
                        {item.type === 'education' ? (
                          <GraduationCap className="w-3.5 h-3.5" />
                        ) : (
                          <Briefcase className="w-3.5 h-3.5" />
                        )}
                        {item.period}
                      </span>
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#1B0938] text-[#DEACF5] border border-[#9754CB]/45">
                        {item.metric}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mt-1">
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium text-[#DEACF5] mt-0.5">
                      {item.organization}
                    </p>
                    <p className="text-sm text-[#EFE3F7]/80 mt-3 leading-relaxed">
                      {item.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </RevealSection>
        </section>

        {/* ==================================================================
            DIRECT EMAIL CONTACT HUB
        ================================================================== */}
        <section id="contact" className="scroll-mt-24">
          <RevealSection>
            <div className="glass-card rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#9754CB]/45 relative overflow-hidden">
              <div
                className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-[#9754CB]/25 blur-3xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 relative z-10">
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-[#DEACF5]">
                      05 // Direct Communication
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
                      Let's Build Something Extraordinary
                    </h2>
                    <p className="text-sm sm:text-base text-[#EFE3F7]/80 mt-3 leading-relaxed">
                      Whether you're hiring for Software Engineering roles, collaborating on AI/full-stack products, or want to connect—send a direct email right here.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="p-4 rounded-2xl bg-[#1B0938]/85 border border-[#6237A0]/50 hover:border-[#DEACF5]/50 transition-colors flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-[#6237A0]/40 flex items-center justify-center text-[#DEACF5] shrink-0">
                          <Mail className="w-5 h-5" />
                        </div>
                        <div className="truncate">
                          <div className="text-xs text-[#DEACF5]/75">Direct Email</div>
                          <a
                            href={`mailto:${PROFILE.email}`}
                            className="text-sm font-semibold text-white hover:text-[#DEACF5] truncate block"
                          >
                            {PROFILE.email}
                          </a>
                        </div>
                      </div>
                      <button
                        onClick={() => copyToClipboard(PROFILE.email, 'email')}
                        className="p-2 rounded-xl bg-[#6237A0]/30 hover:bg-[#6237A0] text-[#DEACF5] hover:text-white transition-colors cursor-pointer shrink-0"
                        title="Copy Email"
                      >
                        {copiedField === 'email' ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#1B0938]/85 border border-[#6237A0]/50 hover:border-[#DEACF5]/50 transition-colors flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#6237A0]/40 flex items-center justify-center text-[#DEACF5] shrink-0">
                          <Phone className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-xs text-[#DEACF5]/75">Phone</div>
                          <div className="text-sm font-semibold text-white">
                            {PROFILE.phone}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => copyToClipboard(PROFILE.phone, 'phone')}
                        className="p-2 rounded-xl bg-[#6237A0]/30 hover:bg-[#6237A0] text-[#DEACF5] hover:text-white transition-colors cursor-pointer"
                        title="Copy Phone"
                      >
                        {copiedField === 'phone' ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#1B0938]/85 border border-[#6237A0]/50 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#6237A0]/40 flex items-center justify-center text-[#DEACF5] shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-[#DEACF5]/75">Location</div>
                        <div className="text-sm font-semibold text-white">
                          {PROFILE.location}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <form
                    onSubmit={handleDirectEmailSubmit}
                    className="p-6 sm:p-8 rounded-3xl bg-[#1B0938]/90 border border-[#6237A0]/50 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-white">
                        Send Direct Email
                      </h3>
                      <span className="text-xs font-mono text-[#DEACF5]/80">
                        To: {PROFILE.email}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#DEACF5] mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Jane Doe"
                          value={contactForm.name}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, name: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-[#28104E]/90 border border-[#6237A0]/60 text-white placeholder-[#DEACF5]/40 text-sm focus:outline-none focus:border-[#DEACF5] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#DEACF5] mb-1.5">
                          Your Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="jane@company.com"
                          value={contactForm.email}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, email: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-[#28104E]/90 border border-[#6237A0]/60 text-white placeholder-[#DEACF5]/40 text-sm focus:outline-none focus:border-[#DEACF5] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#DEACF5] mb-1.5">
                        Subject
                      </label>
                      <input
                        type="text"
                        value={contactForm.subject}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, subject: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#28104E]/90 border border-[#6237A0]/60 text-white text-sm focus:outline-none focus:border-[#DEACF5] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#DEACF5] mb-1.5">
                        Message *
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Hi Santhipriyan, we reviewed your CareLens AI project and would love to discuss..."
                        value={contactForm.message}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, message: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#28104E]/90 border border-[#6237A0]/60 text-white placeholder-[#DEACF5]/40 text-sm focus:outline-none focus:border-[#DEACF5] transition-colors resize-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <MagneticWrap strength={0.2}>
                        <button
                          type="submit"
                          disabled={emailSentStatus === 'sending'}
                          className="btn-shimmer inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-semibold text-white bg-gradient-to-r from-[#9754CB] to-[#6237A0] hover:from-[#DEACF5] hover:to-[#9754CB] hover:text-[#28104E] shadow-lg shadow-[#9754CB]/30 transition-all cursor-pointer"
                        >
                          <Send className="w-4 h-4" />
                          <span>
                            {emailSentStatus === 'sending'
                              ? 'Launching Email Client...'
                              : emailSentStatus === 'sent'
                              ? 'Email Ready & Dispatched!'
                              : 'Send Email Directly'}
                          </span>
                        </button>
                      </MagneticWrap>

                      {emailSentStatus === 'sent' && (
                        <span className="text-xs text-emerald-300 font-medium flex items-center gap-1.5">
                          <Check className="w-4 h-4" /> Opened your mail app addressed to {PROFILE.email}
                        </span>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </RevealSection>
        </section>
      </main>

      {/* ====================================================================
          FOOTER
      ==================================================================== */}
      <footer className="relative z-10 border-t border-[#6237A0]/40 bg-[#1B0938]/85 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DEACF5]/75">
          <div>
            © {new Date().getFullYear()} <span className="text-white font-semibold">Santhipriyan R</span>. Crafted with React, Tailwind CSS & Custom Motion.
          </div>
          <div className="flex items-center gap-5">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-white">
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">
              LinkedIn
            </a>
            <button onClick={() => setResumeModalOpen(true)} className="hover:text-white cursor-pointer">
              Resume
            </button>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          PROJECT ARCHITECTURE MODAL
      ==================================================================== */}
      {activeProjectModal && (
        <div
          className="fixed inset-0 z-50 bg-[#1B0938]/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveProjectModal(null)}
        >
          <div
            className="glass-panel max-w-2xl w-full rounded-3xl p-6 sm:p-8 border border-[#DEACF5]/40 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-mono text-[#DEACF5]">
                  {activeProjectModal.tag}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  {activeProjectModal.title}
                </h3>
                <p className="text-sm text-[#DEACF5]/90">
                  {activeProjectModal.subtitle}
                </p>
              </div>
              <button
                onClick={() => setActiveProjectModal(null)}
                className="p-2 rounded-xl bg-[#6237A0]/40 text-white hover:bg-[#9754CB] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#EFE3F7]/85 leading-relaxed">
              {activeProjectModal.description}
            </p>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#DEACF5] mb-3">
                Key Engineering Contributions
              </h4>
              <ul className="space-y-2.5">
                {activeProjectModal.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-[#F7F0FC]/90 bg-[#28104E]/70 p-3 rounded-xl border border-[#6237A0]/40"
                  >
                    <Layers className="w-4 h-4 text-[#DEACF5] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {activeProjectModal.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-[#6237A0]/40 text-[#DEACF5] border border-[#9754CB]/40"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          CERTIFICATION LIGHTBOX MODAL
      ==================================================================== */}
      {activeCertModal && (
        <div
          className="fixed inset-0 z-50 bg-[#1B0938]/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveCertModal(null)}
        >
          <div
            className="glass-panel max-w-3xl w-full rounded-3xl p-6 sm:p-8 border border-[#DEACF5]/40 shadow-2xl max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs font-mono text-[#DEACF5]">
                  {activeCertModal.issuer} • {activeCertModal.date}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {activeCertModal.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveCertModal(null)}
                className="p-2 rounded-xl bg-[#6237A0]/40 text-white hover:bg-[#9754CB] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <CertificateVisual cert={activeCertModal} large />

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {activeCertModal.skills.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1 rounded-full text-xs bg-[#6237A0]/40 text-[#DEACF5] border border-[#9754CB]/40"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {activeCertModal.verifyUrl && (
                  <a
                    href={activeCertModal.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#9754CB] to-[#6237A0] text-white hover:from-[#DEACF5] hover:to-[#9754CB] hover:text-[#28104E] transition-all"
                  >
                    <BadgeCheck className="w-4 h-4" />
                    <span>Verify on Coursera</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <button
                  onClick={() =>
                    copyToClipboard(activeCertModal.credentialId, activeCertModal.id)
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono bg-[#1B0938] border border-[#6237A0]/60 text-[#DEACF5] hover:border-[#DEACF5] cursor-pointer"
                >
                  {copiedField === activeCertModal.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied ID</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>ID: {activeCertModal.credentialId}</span>
                    </>
                  )}
                </button>

                <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#6237A0]/40 border border-[#9754CB]/50 text-[#DEACF5] hover:text-white cursor-pointer transition-colors">
                  <span>Swap Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      handleCertImageUpload(activeCertModal.id, e);
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = () =>
                          setActiveCertModal((prev) => ({
                            ...prev,
                            imageUrl: reader.result
                          }));
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          INTERACTIVE RESUME PREVIEW & DOWNLOAD MODAL (EXACT SYNC)
      ==================================================================== */}
      {resumeModalOpen && (
        <div className="w-full h-[75vh] bg-slate-900">
          <iframe
           src={`${PROFILE.resumePdfUrl}#view=FitH`}
           title="Santhipriyan R Resume"
           className="w-full h-full border-0"
          />
        </div>
      )}
    </div>
  );
}