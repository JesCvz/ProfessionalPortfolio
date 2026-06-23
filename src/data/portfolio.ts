// All content sourced exclusively from the OLD ProfessionalPortfolio.

export const profile = {
  name: 'Jesus Marroquin',
  title: 'Senior Software Engineer',
  photo: './assets/jesus.jpg',
  cv: './assets/cv.pdf',
  tagline: 'Crafting digital experiences with passion and innovation',
  about: [
    "I'm a Senior Software Engineer with 4+ years of full-stack experience. My expertise lies in backend development using C#, Python, Java, and PHP, complemented by frontend proficiency with React and Angular.",
    "As a Technical Lead, I've guided client engagements, optimized resource allocation, and delivered successful outcomes across multiple projects.",
  ],
  links: {
    linkedin: 'https://www.linkedin.com/in/jesusmarroquin/',
    github: 'https://github.com/JesCvz',
  },
};

export const skills = [
  { name: 'Problem Solving', description: 'Analytical thinking and creative solutions' },
  { name: 'Communication', description: 'Clear and effective interpersonal skills' },
  { name: 'Team Leadership', description: 'Inspiring and guiding collaborative efforts' },
  { name: 'Continuous Learning', description: 'Staying current with industry trends' },
  { name: 'Project Management', description: 'Organizing and delivering on time' },
  { name: 'Quality Assurance', description: 'Ensuring excellence in deliverables' },
  { name: 'Innovation', description: 'Creative approaches to complex challenges' },
  { name: 'Documentation', description: 'Clear and comprehensive knowledge sharing' },
  { name: 'AI & Automation', description: 'Leveraging AI tools and automation for efficiency' },
];

export const techStacks = {
  Frontend: [
    { name: 'React', logo: './assets/react.png' },
    { name: 'Angular', logo: './assets/angular.png' },
  ],
  Backend: [
    { name: 'PHP', logo: './assets/php.png' },
    { name: 'C#', logo: './assets/csharp.png' },
    { name: 'Java', logo: './assets/java.png' },
    { name: 'Python', logo: './assets/python.png' },
    { name: 'Node.js', logo: './assets/node.png' },
  ],
  Cloud: [
    { name: 'AWS', logo: './assets/aws.png' },
    { name: 'Azure', logo: './assets/azure.png' },
  ],
};

export const currentEmployer = {
  name: 'Ascendion',
  logo: './assets/ascendion.png',
};

export const projects = [
  {
    logo: './assets/microsoft.png',
    company: 'Microsoft',
    area: 'Full Stack Software Engineering',
    techStack: {
      Frontend: 'React',
      Backend: '.NET',
      Databases: 'SQL Server',
      Cloud: 'Azure',
    },
    achievements: [
      'Leveraged existing skills while embracing expanded responsibilities as a Senior Software Engineer from Ascendion',
      'Utilized React and C# with .NET, along with Azure DevOps for streamlined project management and deployment',
      'Oversaw entire project lifecycle from design and development to implementation and maintenance',
      'Managed a development team to ensure delivery of high-quality, scalable solutions',
      'Led client discussions, incorporated new requirements, and drove alignment with business goals',
      'Recognized for dedication, hard work, and significant contributions to the successful launch of a critical product',
    ],
  },
  {
    logo: './assets/Meta.png',
    company: 'Meta',
    area: 'Legal Platforms Engineering',
    techStack: {
      Frontend: 'React',
      Backend: 'PHP (Hack), Python, C++',
      Databases: 'MySQL, Apache Cassandra',
      Cloud: 'AWS',
    },
    achievements: [
      'Developed an enhancement to the internal "Rules" system that emits an event whenever a case is opened. A downstream service consumes that event to automatically generate tasks in an external tool, giving outside agents access to them.',
      'Migrated 80,000 cases to a new platform following the deprecation of the legacy tool.',
      'Engineered a text-extraction and translation pipeline for case records (PDFs), enabling multilingual support and expediting case processing.',
      'Developed a GenAI chatbot on Llama to guide helpdesk inquiries, improving solution accuracy and routing efficiency for external agents.',
    ],
  },
  {
    logo: './assets/ATT.png',
    company: 'AT&T',
    area: 'On-demand Streaming Services',
    techStack: {
      Frontend: 'React',
      Backend: 'Java Spring Boot',
      Databases: 'Oracle Databases',
      Cloud: 'AWS',
    },
    achievements: [
      'Designed and implemented a purchase API integrating Affirm for seamless service transactions.',
      'Developed a file-encryption API for AWS S3 uploads, ensuring end-to-end data protection.',
      'Authored comprehensive documentation for legacy-dependent features, streamlining maintenance and onboarding.',
      'Built multiple frontend order forms with corresponding backend APIs to automate order processing.',
      'Introduced JUnit-based unit tests for previously untested APIs and functions, boosting overall code reliability.',
    ],
  },
];
