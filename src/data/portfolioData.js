/**
 * Centralized portfolio data configuration.
 * Update the bracketed placeholders below with your actual personal,
 * project, and academic details.
 */

export const PERSONAL_INFO = {
  name: 'Mangali Venkata Sai Kumar',
  brandMark: 'MS',
  role: 'Aspiring Full Stack Developer',
  educationStatus: 'Computer Science Student',
  location: 'Dehradun, India',
  email: 'saikuma5670@gmail.com',
  github: {
    label: 'Mangali Venkata Sai Kumar',
    url: 'https://github.com/saikumar5670',
    isPlaceholder: false,
  },
  linkedin: {
    label: '[Your LinkedIn Profile]',
    url: '#linkedin-placeholder',
    isPlaceholder: true,
  },
  heroDescription:
    'A Computer Science student based in Dehradun, India, passionate about turning ideas into clean, responsive, and reliable full-stack web applications.',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_CONTENT = {
  lead: 'I am a Computer Science student in Dehradun, India, building a strong foundation in software engineering and modern full-stack web development.',
  paragraphs: [
    'My journey into programming started with learning core logic and problem-solving in C++, which sparked my curiosity about how software works under the hood. Over time, that curiosity expanded into building interactive user interfaces and full-stack web applications.',
    'Today, I focus on full-stack JavaScript development—crafting clean, accessible frontends with React.js, HTML5, and CSS3, and pairing them with structured REST APIs and databases using Node.js, Express.js, and MongoDB.',
    'When tackling a technical problem, I prefer breaking complex requirements into small, testable pieces, reading documentation carefully, and iterating until the solution is both clear and maintainable. I am eager to keep learning, take on real-world engineering challenges, and grow alongside experienced developers.',
  ],
  pillars: [
    {
      title: 'Software Craft',
      description: 'Writing modular, readable code with attention to component structure and maintainability.',
      icon: 'Code2',
    },
    {
      title: 'Full Stack Focus',
      description: 'Connecting intuitive React interfaces with Node.js, Express.js, and MongoDB backends.',
      icon: 'Layers',
    },
    {
      title: 'Problem Solving',
      description: 'Approaching bugs and new features systematically through structured debugging and logic.',
      icon: 'Cpu',
    },
    {
      title: 'Continuous Learning',
      description: 'Actively exploring modern web patterns, developer tools, and best practices every day.',
      icon: 'Sparkles',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages & problem solving',
    icon: 'Terminal',
    skills: [
      { name: 'C++', tag: 'Core Logic' },
      { name: 'JavaScript', tag: 'ES6+' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive UI & component architecture',
    icon: 'Layout',
    skills: [
      { name: 'HTML5', tag: 'Semantic' },
      { name: 'CSS3', tag: 'Flexbox & Grid' },
      { name: 'React.js', tag: 'SPA & Hooks' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server logic & RESTful services',
    icon: 'Server',
    skills: [
      { name: 'Node.js', tag: 'Runtime' },
      { name: 'Express.js', tag: 'REST APIs' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Data modeling & persistence',
    icon: 'Database',
    skills: [{ name: 'MongoDB', tag: 'NoSQL' }],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Workflow, version control & API testing',
    icon: 'Wrench',
    skills: [
      { name: 'Git', tag: 'Version Control' },
      { name: 'GitHub', tag: 'Collaboration' },
      { name: 'VS Code', tag: 'Editor' },
      { name: 'Postman', tag: 'API Testing' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'quickbasket',
    title: 'QuickBasket – Blinkit Clone',
    category: 'Full Stack Web Application',
    status: 'Featured Project',
    description:
      'A full-stack grocery delivery web application inspired by Blinkit. It allows users to browse products, manage their shopping cart, place orders and interact with an authentication system.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      {
        title: 'User authentication',
        detail: 'Account registration, login flow, and protected user actions.',
      },
      {
        title: 'Product management',
        detail: 'Browse categorized grocery items with structured catalog data.',
      },
      {
        title: 'Shopping cart',
        detail: 'Add, update quantities, and remove items dynamically before checkout.',
      },
      {
        title: 'Order management',
        detail: 'Place grocery orders and view order summaries and statuses.',
      },
      {
        title: 'Admin dashboard',
        detail: 'Dedicated interface to manage products, inventory, and customer orders.',
      },
      {
        title: 'REST API integration',
        detail: 'Frontend connected to structured Node.js & Express.js API endpoints.',
      },
    ],
    links: {
      liveDemo: {
        url: '#quickbasket-live-demo',
        isPlaceholder: true,
      },
      github: {
        url: '#quickbasket-github',
        isPlaceholder: true,
      },
    },
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: 'btech-cse',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Uttaranchal University',
    year: '3rd Year',
    location: 'Dehradun, India',
    status: 'Current Education',
    note: '',
  },
];
