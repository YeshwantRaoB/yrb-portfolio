const image = (file) => `${process.env.PUBLIC_URL}/images/${file}`;

export const profile = {
  name: 'Yeshwant Rao B',
  email: 'byeshwantrao@gmail.com',
  location: 'Mangaluru, Karnataka · IST',
  availability: 'Available for freelance projects',
  resumeUrl:
    'https://drive.google.com/file/d/1BJTLqMPqL4a8PXV-h6l85I_a3bfqk5k0k/view?usp=sharing',
  photo: image('profile.jpg'),
};

export const navItems = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'stack', label: 'Stack' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const heroFacts = [
  { label: 'Experience', value: '5+ years hands-on' },
  { label: 'Currently', value: 'Software Developer at Indeeya' },
];

export const coreStack = [
  'Linux',
  'React',
  'Next.js',
  'Node.js',
  'Express',
  'MongoDB',
  'Docker',
  'AWS',
  'Networking',
];

export const socials = [
  { label: 'GitHub', href: 'https://github.com/YeshwantRaoB', icon: 'github' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/yeshwant-rao-b-9a9125288/',
    icon: 'linkedin',
  },
  { label: 'Instagram', href: 'https://instagram.com/yeshwant_rao_', icon: 'instagram' },
  { label: 'YouTube', href: 'https://youtube.com/@raobyeshwant', icon: 'youtube' },
];

export const projects = [
  {
    id: 'sentripark',
    title: 'SentriPark',
    subtitle: 'Intelligent campus vehicle security suite',
    category: 'AI · Mobile · Backend',
    size: 'lg',
    summary:
      'A cross-platform campus vehicle access and monitoring system with OCR-based licence plate recognition, built with React Native, Express and MongoDB.',
    overview:
      'SentriPark automates vehicle entry and exit on a campus using real-time licence plate recognition. Security staff get instant notifications while administrators manage access, users and media from a single dashboard. The system is modular, secured with role-based access, and its backend runs live on Vercel.',
    highlights: [
      'Real-time licence plate recognition (ALPR) automates vehicle entry at campus gates.',
      'Instant admin notifications with secure cloud media handling.',
      'Role-based access control using Clerk Auth and JWT-secured APIs.',
      'Analytics dashboard, bulk user import and a live backend deployed on Vercel.',
      'Presented at the National Level Project Competition 2025, Bangalore Institute of Technology.',
    ],
    stack: ['React Native', 'Express', 'MongoDB', 'Clerk Auth', 'JWT', 'OCR / ALPR', 'Vercel'],
    links: [{ label: 'Watch demo', href: 'https://youtu.be/lfxcjYPZ-yQ' }],
    cover: image('work-sentripark.webp'),
    coverAlt: 'SentriPark shield logo with a car, for the campus vehicle security suite',
    coverMode: 'contain',
    coverTone: 'paper',
    images: [
      {
        src: image('work-sentripark.webp'),
        alt: 'SentriPark logo — intelligent campus vehicle security suite',
        fit: 'contain',
        tone: 'paper',
      },
      {
        src: image('work-sentripark-cert.webp'),
        alt: 'Certificate of participation from Bangalore Institute of Technology for the National Level Project Competition 2025',
        fit: 'contain',
        tone: 'paper',
      },
    ],
  },
  {
    id: 'macpro',
    title: 'MacPro Technologies Portal',
    subtitle: 'Recruitment & aptitude testing platform',
    category: 'Enterprise web',
    size: 'lg',
    summary:
      'An enterprise website and recruitment platform for a precision manufacturing company, with online aptitude testing and applicant management.',
    overview:
      'MacPro Technologies needed a dynamic website that also handled hiring. I built a full portal that streamlines the hiring workflow end to end — from job posting and online aptitude tests to applicant screening and exportable reports.',
    highlights: [
      'Online aptitude test system with real-time scoring and analytics.',
      'Job portal where applicants browse and apply for open positions.',
      'Admin dashboard for job postings, applicants and test configuration.',
      'Role-based access control with JWT authentication.',
      'Email notifications for applicants and recruiters, plus exportable recruitment reports.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    links: [{ label: 'Visit site', href: 'https://macpro-technologies.com' }],
    cover: image('work-macpro.jpg'),
    coverAlt: 'MacPro Technologies website homepage showing precision manufacturing machinery',
    coverMode: 'cover',
    coverTone: 'paper',
    images: [
      {
        src: image('work-macpro.jpg'),
        alt: 'MacPro Technologies website homepage',
        fit: 'cover',
        tone: 'paper',
      },
    ],
  },
  {
    id: 'kpt-portal',
    title: 'KPT Incubation Cell Portal',
    subtitle: 'Portal for Karnataka Polytechnic’s Incubation Cell',
    category: 'Web',
    size: 'md',
    summary:
      'A responsive web portal for Karnataka Polytechnic’s Incubation Cell, presenting programs, startups and application guidelines.',
    overview:
      'The Incubation Cell needed a public-facing home for its programs and student startups. The portal covers everything a visitor needs to understand and apply — program overviews, application guidelines and an interactive dashboard — with a mobile-first layout and smooth motion.',
    highlights: [
      'Program overviews and application guidelines in one place.',
      'Startup and project showcase sections.',
      'Interactive dashboard for incubator activity.',
      'Mobile-first, responsive design with smooth animations.',
    ],
    stack: ['React', 'Tailwind CSS'],
    links: [{ label: 'Visit site', href: 'https://kpt-incubation-cell.netlify.app/' }],
    cover: image('work-kpt.jpg'),
    coverAlt: 'KPT Incubation Cell portal homepage with the headline “Empowering Tomorrow’s Innovators”',
    coverMode: 'cover',
    coverTone: 'paper',
    images: [
      {
        src: image('work-kpt.jpg'),
        alt: 'KPT Incubation Cell portal homepage',
        fit: 'cover',
        tone: 'paper',
      },
    ],
  },
  {
    id: 'amritha-clinic',
    title: 'Amritha Clinic Website',
    subtitle: 'Multispeciality clinic & diagnostic centre',
    category: 'Web',
    size: 'md',
    summary:
      'A modern, user-friendly clinic website with service listings, doctor profiles and an embedded appointment booking form.',
    overview:
      'A complete web presence for Amritha Multispeciality Clinic & Diagnostic Centre. The site pairs a calm, accessible layout with the information patients look for first — services, doctors and a way to book an appointment — and is optimised for performance and accessibility across devices.',
    highlights: [
      'Service listings and doctor profiles.',
      'Embedded appointment booking form.',
      'Optimised for performance and accessibility.',
      'Responsive layout across phones, tablets and desktops.',
    ],
    stack: ['React', 'Tailwind CSS'],
    links: [{ label: 'Visit site', href: 'https://amritha-clinic.netlify.app/' }],
    cover: image('work-amritha.jpg'),
    coverAlt: 'Amritha Clinic website homepage with the headline “Your Health, Our Priority”',
    coverMode: 'cover',
    coverTone: 'paper',
    images: [
      {
        src: image('work-amritha.jpg'),
        alt: 'Amritha Clinic website homepage',
        fit: 'cover',
        tone: 'paper',
      },
    ],
  },
  {
    id: 'linux-distro',
    title: 'Custom Linux Distribution',
    subtitle: 'Built from scratch with Linux From Scratch',
    category: 'Systems · Linux',
    size: 'sm',
    summary:
      'A Linux operating system built from scratch using Linux From Scratch (LFS), with a hardened kernel and a security-focused toolset.',
    overview:
      'Rather than installing a distribution, I assembled one — compiling the toolchain, kernel and userland from source with Linux From Scratch. The result is a lean system with a hardened kernel, bundled network analysis tools and a custom scriptable firewall.',
    highlights: [
      'Built from source following Linux From Scratch (LFS) 12.x.',
      'Hardened kernel configuration.',
      'Bundled Wireshark and Nmap for network analysis.',
      'Custom scriptable firewall for traffic control.',
    ],
    stack: ['Linux From Scratch', 'Bash', 'Kernel', 'Networking', 'Security'],
    links: [],
    cover: image('work-lfs.png'),
    coverAlt: 'Terminal running neofetch inside a Linux From Scratch system',
    coverMode: 'contain',
    coverTone: 'ink',
    images: [
      {
        src: image('work-lfs.png'),
        alt: 'neofetch output on the custom Linux From Scratch system',
        fit: 'contain',
        tone: 'ink',
      },
      {
        src: image('work-lfs-nmap.webp'),
        alt: 'Nmap scan running in a terminal',
        fit: 'contain',
        tone: 'ink',
      },
    ],
  },
  {
    id: 'vpn-server',
    title: 'Self-Hosted VPN Server',
    subtitle: 'Encrypted private networking on hardened Linux',
    category: 'Networking · Security',
    size: 'sm',
    summary:
      'A self-hosted VPN server on hardened Linux, providing encrypted private network access and secure remote connectivity.',
    overview:
      'A fully functional VPN deployed on a hardened Linux server to give secure, encrypted access to private networks. The tunnel is managed as a systemd service, so it starts with the host and restarts cleanly on failure.',
    highlights: [
      'WireGuard tunnel deployed and managed as a systemd service.',
      'Hardened Linux host with a minimal attack surface.',
      'Encrypted remote access to private network resources.',
      'Hands-on grounding in system administration and network security.',
    ],
    stack: ['Linux', 'WireGuard', 'systemd', 'Networking'],
    links: [],
    cover: image('work-vpn.webp'),
    coverAlt: 'Terminal showing systemctl status for a WireGuard VPN service',
    coverMode: 'contain',
    coverTone: 'ink',
    images: [
      {
        src: image('work-vpn.webp'),
        alt: 'systemctl status output for the WireGuard VPN service',
        fit: 'contain',
        tone: 'ink',
      },
    ],
  },
  {
    id: 'gesture-recognition',
    title: 'Gesture Recognition Software',
    subtitle: 'Real-time hand tracking, built for fun',
    category: 'AI · Computer Vision',
    size: 'sm',
    summary:
      'Real-time hand and finger-movement recognition software, built as a hands-free controller for Subway Surfers.',
    overview:
      'A computer-vision experiment that recognises fine hand movements in real time. I used it as a controller for Subway Surfers — lift a finger, swipe right, and the on-screen character moves — to explore how fast and responsive a gesture pipeline could be.',
    highlights: [
      'Real-time hand landmark tracking from a webcam feed.',
      'Classification of fine finger movements such as up and right.',
      'Gestures mapped directly to game controls for hands-free play.',
      'Focused on low latency and responsive input.',
    ],
    stack: ['Computer Vision', 'Gesture tracking', 'Real-time'],
    links: [],
    cover: image('work-gesture-2.webp'),
    coverAlt: 'Webcam frame with tracked hand landmarks and the label UP',
    coverMode: 'cover',
    coverTone: 'ink',
    images: [
      {
        src: image('work-gesture-2.webp'),
        alt: 'Hand landmark tracking detecting an UP gesture',
        fit: 'cover',
        tone: 'ink',
      },
      {
        src: image('work-gesture-1.webp'),
        alt: 'Hand landmark tracking detecting a RIGHT gesture',
        fit: 'cover',
        tone: 'ink',
      },
      {
        src: image('work-gesture-3.webp'),
        alt: 'Hand landmark tracking detecting another gesture',
        fit: 'cover',
        tone: 'ink',
      },
    ],
  },
];

export const services = [
  {
    icon: 'code',
    title: 'Software development',
    description:
      'Practical web applications and internal tools built with React, Next.js, Node.js and C# (.NET) — from first concept to deployment.',
    tags: ['React', 'Next.js', 'Node.js', 'C# / .NET'],
  },
  {
    icon: 'server',
    title: 'IT infrastructure & system administration',
    description:
      'End-to-end ownership of IT environments — Linux and Windows servers, networking, virtualisation and day-to-day operations.',
    tags: ['Linux', 'Networking', 'Virtualisation', 'Monitoring'],
  },
  {
    icon: 'erp',
    title: 'ERP solutions & implementation',
    description:
      'ERP setup, implementation and support that maps software to how the business actually runs, with workflow automation on top.',
    tags: ['ERP implementation', 'Workflow automation', 'Data migration', 'Support'],
  },
  {
    icon: 'shield',
    title: 'Cybersecurity & hardening',
    description:
      'Hardening servers and networks, reviewing access and configurations, and putting the controls in place to keep infrastructure locked down.',
    tags: ['Security audits', 'Hardening', 'VPN & firewalls', 'Monitoring'],
  },
  {
    icon: 'automation',
    title: 'Automation & scripting',
    description:
      'Bash and Python automation for the repetitive work — backups, reporting, deployments and routine IT operations.',
    tags: ['Bash', 'Python', 'Backups', 'Task automation'],
  },
  {
    icon: 'support',
    title: 'Consulting & technical support',
    description:
      'Ongoing technical support, troubleshooting and IT consulting for businesses that need a dependable technical partner.',
    tags: ['IT consulting', 'Troubleshooting', 'Architecture', 'Retainer support'],
  },
];

export const processSteps = [
  { title: 'Scope call', description: 'We talk through goals, constraints and timeline.' },
  { title: 'Proposal', description: 'A clear plan with deliverables, milestones and cost.' },
  { title: 'Build & review', description: 'Regular updates and milestone reviews as I build.' },
  { title: 'Launch & support', description: 'Deployment, testing and post-launch support.' },
];

export const engagementNote =
  'Engagements: project-based, hourly consulting, or a monthly retainer.';

export const skillGroups = [
  {
    label: 'Systems & infrastructure',
    items: [
      { icon: 'linux', name: 'Linux', description: 'Daily driver, server administration and hardening.' },
      {
        icon: 'virtualization',
        name: 'Virtualisation',
        description: 'KVM, Docker and Proxmox virtual infrastructure.',
      },
      { icon: 'network', name: 'Networking', description: 'IP, DNS, routing, VPNs and firewalls.' },
      { icon: 'terminal', name: 'Terminal & scripting', description: 'Bash automation and command-line tooling.' },
      {
        icon: 'hardware',
        name: 'Computer hardware',
        description: 'System assembly, diagnostics and troubleshooting.',
      },
      { icon: 'aws', name: 'AWS', description: 'Deploying and managing workloads on Amazon Web Services.' },
    ],
  },
  {
    label: 'Web & software',
    items: [
      { icon: 'react', name: 'React.js', description: 'Component-driven front-end development with hooks.' },
      { icon: 'next', name: 'Next.js', description: 'Server rendering and static generation for React.' },
      { icon: 'tailwind', name: 'Tailwind CSS', description: 'Utility-first design systems and responsive UI.' },
      { icon: 'html', name: 'HTML & CSS', description: 'Semantic, accessible markup with modern layout.' },
      { icon: 'express', name: 'Node.js & Express', description: 'Robust REST APIs and backend services.' },
      { icon: 'mongodb', name: 'MongoDB', description: 'NoSQL schema design and data modelling.' },
      { icon: 'firebase', name: 'Google Firebase', description: 'Realtime app backends and managed services.' },
    ],
  },
  {
    label: 'Languages & practice',
    items: [
      { icon: 'python', name: 'Python', description: 'Scripting, automation and backend systems.' },
      { icon: 'java', name: 'Java', description: 'Object-oriented programming and application development.' },
      { icon: 'sql', name: 'PL/SQL', description: 'Stored procedures, triggers and complex queries.' },
      { icon: 'cogs', name: 'Problem solving', description: 'Debugging and designing logical systems.' },
      { icon: 'brain', name: 'AI prompt engineering', description: 'Practical prompting for modern AI tools.' },
      { icon: 'opensource', name: 'Open source', description: 'Using and contributing to FOSS tooling.' },
      {
        icon: 'speaking',
        name: 'Speaking & presentation',
        description: 'Explaining technical ideas to any audience.',
      },
    ],
  },
];

export const about = {
  paragraphs: [
    "I'm Yeshwant Rao B, a software developer and IT consultant based in Mangaluru, India. I work across software development, IT infrastructure, ERP solutions and cybersecurity — focusing on building practical solutions and improving business operations.",
    "Currently I'm a Software Developer at Indeeya while also supporting IT and ERP operations as a consultant. My experience spans software development, system administration, networking, ERP implementation, automation and troubleshooting, and I enjoy solving real-world technical problems while continuously expanding my skills.",
  ],
  facts: [
    { label: 'Based in', value: 'Mangaluru, Karnataka' },
    { label: 'Experience', value: '5+ years · delivery & operations' },
    { label: 'Currently', value: 'Software Developer at Indeeya' },
    { label: 'Focus', value: 'Software · IT infra · ERP · Security' },
    { label: 'Languages', value: 'English · Hindi · Kannada · Telugu' },
    { label: 'Availability', value: 'Open to freelance projects' },
  ],
};

export const experience = [
  {
    role: 'Software Developer',
    organization: 'Indeeya · Full-time',
    period: 'Dec 2026 – Present',
    location: 'Bengaluru, Karnataka · Hybrid',
    summary:
      'Working across software development, enterprise IT infrastructure and ERP consulting — contributing to software solutions while overseeing and supporting business technology environments.',
    tags: ['Software Development', 'Project Management'],
  },
  {
    role: 'System Administrator',
    organization: 'MacPro Technologies Pvt Ltd · Full-time',
    period: 'Mar 2026 – Dec 2026',
    location: 'Bengaluru, Karnataka · On-site',
    summary:
      'Sole IT administrator responsible for managing the complete IT infrastructure and technology operations across the organisation.',
    tags: ['ERP Implementations', 'Security Monitoring'],
  },
  {
    role: 'Founder & IT Consultant',
    organization: 'YRB Infotech Consultancy · Freelance',
    period: 'May 2020 – Nov 2026',
    location: 'Hybrid',
    summary:
      'Provided end-to-end IT consulting and software development services to businesses, from infrastructure and cybersecurity to automation, software and technical support.',
    tags: ['Web Development', 'ERP', 'Cybersecurity', 'Automation'],
  },
  {
    role: 'Software Developer Intern',
    organization: 'META-i Technologies Pvt Ltd · Internship',
    period: 'Oct 2025 – Mar 2026',
    location: 'Bengaluru, Karnataka · On-site',
    summary:
      'Developed a bulk email management system in C# (.NET) with template management, CSV-based recipient uploads, SMTP integration and attachment support.',
    tags: ['C# / .NET', 'SMTP', 'Database-driven apps'],
  },
  {
    role: 'Network & Computer Lab Setup',
    organization: 'Karnataka (Govt.) Polytechnic, Mangalore · Freelance',
    period: 'Nov 2025',
    location: 'Mangaluru, Karnataka · On-site',
    summary:
      'Planned and implemented a complete network and computer lab infrastructure, including system deployment, LAN connectivity, network configuration and workstation setup.',
    tags: ['Networking', 'System Configuration', 'System Administration'],
  },
];

export const certifications = [
  {
    title: 'Certified in Cybersecurity',
    issuer: 'ISC2',
    href: null,
  },
  {
    title: 'Job Ready Employability Skills',
    issuer: 'Wadhwani Foundation',
    href: 'https://drive.google.com/file/d/1jmRfBICYjMIJrgCWzqjVu0JX9i9zmUvG/view',
  },
  {
    title: 'Cloud Computing and Distributed Systems',
    issuer: 'NPTEL · IIT Kanpur',
    href: 'https://drive.google.com/file/d/1XHLM0VRQJAqZT2jwWCv60znPsLU3kOwB/view?usp=drive_link',
  },
  {
    title: 'Cyber Security and Privacy',
    issuer: 'NPTEL · IIT Madras',
    href: 'https://drive.google.com/file/d/1-0SZTK-3VjpHYSjORnFIoQZ1fxK8xCKE/view?usp=sharing',
  },
  {
    title: 'React Associate Developer',
    issuer: 'Infosys Springboard',
    href: 'https://drive.google.com/file/d/1j4slWiFk3rYXRXoJBszrgYMHYvNMkoP2/view?usp=sharing',
  },
];

export const recognition = [
  {
    year: '2025',
    title: '1st place — Paper Presentation',
    detail:
      'TEKTRIX District Level Technical Competition, SDM Polytechnic Ujire — “Trends in Computer Science and Engineering”.',
  },
  {
    year: '2025',
    title: 'National Level Project Competition',
    detail:
      'Presented SentriPark at the Department of Computer Science & Engineering, Bangalore Institute of Technology.',
  },
  {
    year: '2024',
    title: '2nd place — Paper Presentation',
    detail: '4th ISTE State Level Student Convention for Polytechnics.',
  },
  {
    year: null,
    title: 'Public speaking & technical presentations',
    detail: 'Delivered talks and project demos at academic events and exhibitions.',
  },
];
