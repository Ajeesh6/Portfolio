export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  // { id: 'experience', label: 'Experience' },
  // { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_INFO_CARDS = [
  {
    title: 'Development Interests',
    description:
      'Building responsive user interfaces, designing structured REST APIs, and integrating reliable database architectures.',
    iconName: 'Layers',
  },
  {
    title: 'Technologies',
    description:
      'Focused on JavaScript across the MERN and MEAN stacks, including React.js, Angular, Node.js, Express.js, and MongoDB.',
    iconName: 'Cpu',
  },
  {
    title: 'Development Approach',
    description:
      'Writing clean, maintainable code with attention to security, role-based access control, and smooth user experiences.',
    iconName: 'ShieldCheck',
  },
];

export const SKILL_CATEGORIES = [
  {
    category: 'Languages & Core Web',
    skills: [
      { name: 'JavaScript (ES6+)', icon: 'Code2' },
      { name: 'TypeScript', icon: 'Braces' },
      { name: 'HTML5', icon: 'FileCode2' },
      { name: 'CSS3', icon: 'Palette' },
    ],
  },
  {
    category: 'Frontend Development',
    skills: [
      { name: 'React.js', icon: 'Atom' },
      { name: 'Angular', icon: 'Triangle' },
      { name: 'Tailwind CSS', icon: 'Wind' },
      { name: 'Bootstrap', icon: 'LayoutGrid' },
      { name: 'Redux', icon: 'Layers' },
      { name: 'Responsive Web Design', icon: 'Smartphone' },
    ],
  },
  {
    category: 'Backend & APIs',
    skills: [
      { name: 'Node.js', icon: 'Server' },
      { name: 'Express.js', icon: 'Workflow' },
      { name: 'RESTful API Development', icon: 'Globe' },
      { name: 'MVC Architecture', icon: 'Boxes' },
      { name: 'JWT Authentication', icon: 'KeyRound' },
      { name: 'Role-Based Access Control (RBAC)', icon: 'Shield' },
    ],
  },
  {
    category: 'Database & Tools',
    skills: [
      { name: 'MongoDB', icon: 'Database' },
      { name: 'Mongoose', icon: 'HardDrive' },
      { name: 'Git & GitHub', icon: 'GitBranch' },
      { name: 'Postman', icon: 'Send' },
      { name: 'Visual Studio Code', icon: 'Terminal' },
      { name: 'Render', icon: 'Cloud' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'medislot',
    title: 'MediSlot – Doctor Appointment Booking System',
    description:
      'A doctor appointment platform that enables patients to discover doctors, book available slots, and make payments through Razorpay. Features JWT authentication, role-based access, and appointment management for Patients, Doctors, and Admins.',
    tags: [
      'React.js',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Razorpay',
    ],
    image: '/images/projects/medislot-thumbnail.png',
    imageAlt: 'MediSlot Doctor Appointment Booking System screenshot placeholder',
    githubUrl: 'https://github.com/Ajeesh6/MediSlot',
    liveUrl: 'https://medislot-frontend-gxaf.onrender.com/',
  },
  {
    id: 'palettegen',
    title: 'PaletteGen – Color Palette Generator',
    description:
      'A color palette creation tool that helps designers generate, customize, and save palettes containing 2–6 colors. Includes user authentication and export options for CSS, Tailwind CSS, JSON, and SVG formats.',
    tags: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    image: '/images/projects/palettegen-thumbnail.png',
    imageAlt: 'PaletteGen Color Palette Generator screenshot placeholder',
    githubUrl: 'https://github.com/Ajeesh6/paletteGen',
    liveUrl: 'https://palettegen-frontend.onrender.com/',
  },
  {
    id: 'tour-management',
    title: 'Tour Management System',
    description:
      'A tour booking application for exploring destinations and managing travel packages. Features REST APIs for tour and booking operations, CRUD functionality, and a React interface backed by a MongoDB database.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    image: '/images/projects/tour-thumbnail.png',
    imageAlt: 'Tour Management System screenshot placeholder',
    githubUrl: 'https://github.com/Ajeesh6/Tour-management',
    liveUrl: null,
  },
];

export const EXPERIENCE = [
  {
    role: 'Full Stack Developer Intern',
    company: 'Luminat Technolab',
    location: 'Kochi',
    period: 'November 2022 – May 2023',
    highlights: [
      'Received hands-on training in frontend development using Angular and React.js, focusing on building responsive user interfaces.',
      'Practiced developing RESTful APIs and backend functionality using Node.js and Express.js.',
      'Gained practical experience with MongoDB, including data modeling, CRUD operations, and database queries.',
      'Applied full-stack development concepts through practical projects, feature implementation, debugging, and application deployment.',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: null,
    university: 'Indira Gandhi National Open University',
    period: '2024 – 2026',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: null,
    university: 'University of Calicut',
    period: '2019 – 2022',
  },
];

export const CONTACT_INFO = [
  {
    label: 'Email',
    value: 'ajeeshvs185@gmail.com',
    href: 'mailto:ajeeshvs185@gmail.com',
    iconName: 'Mail',
    external: false,
  },
  {
    label: 'Phone',
    value: '+91 9539733217',
    href: 'tel:+919539733217',
    iconName: 'Phone',
    external: false,
  },
  {
    label: 'GitHub',
    value: 'github.com/Ajeesh6',
    href: 'https://github.com/Ajeesh6',
    iconName: 'Github',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/ajeesh-vs',
    href: 'https://www.linkedin.com/in/ajeesh-vs/',
    iconName: 'Linkedin',
    external: true,
  },
  {
    label: 'Location',
    value: 'Thrissur, Kerala, India',
    href: null,
    iconName: 'MapPin',
    external: false,
  },
];
