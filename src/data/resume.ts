export interface ResumeMetric {
  value: string;
  numericTarget?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sourceNote: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  skills: string[];
  accentHue: 'blue' | 'silver' | 'cyan';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
  current?: boolean;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  technologies: string[];
  overview: string;
  contribution: string;
  keyFeatures: string[];
  verifiedMetrics: { value: string; label: string }[];
  /**
   * Editable project links — set URLs here when publicly hosted.
   * Left null when the project is internal/enterprise so no fake URLs are shown.
   */
  githubUrl: string | null;
  liveDemoUrl: string | null;
  availabilityNote: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface CertificationItem {
  title: string;
  category: string;
}

export interface ResumeData {
  identity: {
    firstName: string;
    lastName: string;
    fullName: string;
    title: string;
    currentRole: string;
    currentCompany: string;
    location: string;
    rolesForTicker: string[];
    heroIntro: string;
    summary: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    strengths: string[];
    metrics: ResumeMetric[];
  };
  skills: SkillCategory[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  contact: {
    heading: string;
    subtitle: string;
    email: string;
    phone: string;
    linkedinUrl: string;
    linkedinDisplay: string;
    /**
     * Editable placeholder: set your GitHub URL here when ready (e.g. 'https://github.com/username').
     * Kept null when not listed in the source resume.
     */
    githubUrl: string | null;
    githubPlaceholderLabel: string;
    /**
     * Web3Forms public access key (generate free at https://web3forms.com/ using saranyaofc21@gmail.com).
     * Can also be provided via VITE_WEB3FORMS_ACCESS_KEY in .env.
     */
    web3formsAccessKey: string;
    /**
     * Optional static PDF path in /public (e.g. '/Saranya_Selvan_Resume.pdf').
     * When null, the portfolio generates and downloads an editorial formatted resume document
     * and opens a print-ready PDF resume sheet directly from verified resume data.
     */
    resumePdfUrl: string | null;
  };
}

export const RESUME_DATA: ResumeData = {
  identity: {
    firstName: 'SARANYA',
    lastName: 'S',
    fullName: 'SARANYA S',
    title: 'Software Developer',
    currentRole: 'Developer II',
    currentCompany: 'UST',
    location: 'Trivandrum, Kerala',
    rolesForTicker: [
      'AS400 (IBM i) Developer',
      'Legacy Reverse Engineering',
      'Java Migration Documentation',
      'DB2 & SQL Architecture',
      'Production Systems & Testing',
    ],
    heroIntro:
      'Software Developer with 3 years of experience engineering AS400 (IBM i) enterprise applications, partitioning high-volume DB2 architectures, and reverse-engineering 100+ legacy programs into structured documentation for seamless Java migration.',
    summary:
      'Software Developer with 3 years of experience in AS400 (IBM i) application development, RPGLE, SQL, and Mainframe technologies. Skilled in legacy system reverse engineering, technical documentation for Java migration, application maintenance, production support, database management, and software testing. Proficient in RPGLE, SQLRPGLE, DB2, MySQL, and C/C++, with a strong focus on debugging, performance optimization, SDLC, and delivering scalable enterprise solutions.',
  },
  about: {
    heading: 'BEHIND THE CODE.',
    paragraphs: [
      'With 3 years of enterprise engineering experience across AS400 (IBM i) and Mainframe environments at UST, I specialize in bridging mission-critical legacy foundations with modern, maintainable architectures.',
      'My work spans analyzing and reverse-engineering 100+ legacy programs to extract business logic, data flows, and edge cases, high-capacity DB2 database design, and creating clear, structured technical documentation tailored so Java developers can easily understand and migrate the logic into Java.',
      'Beyond architecture analysis and documentation, I anchor production stability through live environment debugging, data validation, comprehensive System, Regression, and Functional testing, defect management with X-analysis, and AI-augmented workflow optimization backed by certified Prompt Engineering.',
    ],
    strengths: [
      'Legacy Reverse Engineering & Rule Extraction',
      'Java Migration Technical Documentation',
      'High-Volume IBM i DB2 Partitioning',
      'Live Production Incident Debugging',
      'System, Regression & Functional Testing',
      'AI-Assisted Workflow & Prompt Engineering',
    ],
    metrics: [
      {
        value: '3',
        numericTarget: 3,
        suffix: ' Yrs',
        label: 'Enterprise Development Experience',
        sourceNote: 'Summary — AS400 (IBM i), RPGLE, SQL & Mainframe',
      },
      {
        value: '100+',
        numericTarget: 100,
        suffix: '+',
        label: 'Legacy Programs Reverse-Engineered',
        sourceNote: 'Modernization Project — Logic, Data Flows & Edge Cases',
      },
      {
        value: '150K+',
        numericTarget: 150,
        suffix: 'K+',
        label: 'Legacy AS400 Lines Analyzed',
        sourceNote: 'Modernization Project — Codebase Analysis',
      },
      {
        value: '300+',
        numericTarget: 300,
        suffix: '+',
        label: 'Critical Business Rules Mapped',
        sourceNote: 'Modernization Project — Java Migration Blueprints',
      },
      {
        value: '100M+',
        numericTarget: 100,
        suffix: 'M+',
        label: 'Transaction Records Preserved',
        sourceNote: 'Database Partitioning — IBM i DB2',
      },
      {
        value: '$150K+',
        numericTarget: 150,
        prefix: '$',
        suffix: 'K+',
        label: 'Annual Over-Refund Losses Eliminated',
        sourceNote: 'Database Partitioning — 0% Discrepancy Errors',
      },
    ],
  },
  skills: [
    {
      id: 'languages',
      index: '01',
      title: 'Core Languages',
      subtitle: 'Enterprise & Modern Programming',
      skills: ['RPGLE', 'RPG', 'SQLRPGLE', 'Java', 'C/C++', 'HTML/CSS'],
      accentHue: 'blue',
    },
    {
      id: 'databases',
      index: '02',
      title: 'Databases & Platforms',
      subtitle: 'High-Volume Data & Mainframe Systems',
      skills: ['IBM i (AS400)', 'DB2', 'SQL', 'MySQL', 'Mainframe', 'Batch Processing'],
      accentHue: 'cyan',
    },
    {
      id: 'modernization',
      index: '03',
      title: 'Architecture & Delivery',
      subtitle: 'Modernization, Documentation & Quality',
      skills: [
        'Legacy System Modernization',
        'Reverse Engineering',
        'Technical Documentation',
        'Java Migration',
        'SDLC',
        'Performance Optimization',
        'Production Support',
        'System, Regression & Functional Testing',
      ],
      accentHue: 'silver',
    },
    {
      id: 'tooling',
      index: '04',
      title: 'Developer & Workflow Tools',
      subtitle: 'IDE, Analysis, Version Control & AI',
      skills: [
        'X-analysis',
        'VS Code',
        'Eclipse',
        'Basic Git',
        'Microsoft Excel',
        'Microsoft Word',
        'Prompt Engineering',
      ],
      accentHue: 'blue',
    },
  ],
  experience: [
    {
      id: 'ust-dev-2',
      role: 'Developer II',
      company: 'UST',
      duration: 'Nov 2023 – Present',
      location: 'Trivandrum, Kerala',
      current: true,
      responsibilities: [
        'Analyzing RPGLE/AS400 legacy applications, performing code analysis, and converting workflows and database logic to support the migration to maintainable Java systems.',
        'Resolving production incidents by debugging live environments, validating data, and collaborating with cross-functional teams to ensure business and service continuity.',
        'Executing comprehensive testing methodologies (System, Regression, Functional, etc.) and managing defects using tracking tools like X-analysis.',
        'Leveraging data tools like Excel, basic automation, and certified Prompt Engineering skills to optimize daily workflows and effectively utilize AI-generated content.',
      ],
      technologies: [
        'RPGLE',
        'AS400 (IBM i)',
        'SQLRPGLE',
        'Java',
        'DB2',
        'X-analysis',
        'Microsoft Excel',
        'Prompt Engineering',
      ],
    },
    {
      id: 'ust-dev-1',
      role: 'Developer I',
      company: 'UST',
      duration: 'May 2023 – Oct 2023',
      location: 'Trivandrum, Kerala',
      current: false,
      responsibilities: [
        'Gained Mainframe training, foundational knowledge of enterprise application development, database management, and batch processing.',
        'Worked on healthcare technology systems, supporting data processing, system workflows, and backend operations in a Mainframe environment.',
      ],
      technologies: [
        'Mainframe',
        'Enterprise Databases',
        'Batch Processing',
        'Healthcare Technology Systems',
      ],
    },
  ],
  projects: [
    {
      id: 'modernization',
      index: '01',
      title: 'Legacy AS400 Modernization',
      subtitle: 'Legacy Reverse Engineering & Java Migration Documentation',
      category: 'Enterprise Migration',
      technologies: ['SQL', 'AS400', 'RPGLE', 'Technical Docs', 'Java Migration'],
      overview:
        'A strategic enterprise modernization initiative focused on analyzing legacy AS400 architecture and producing clear, structured technical documentation so engineering teams can cleanly migrate business logic into Java.',
      contribution:
        'Analyzed and reverse-engineered 100+ legacy programs to extract business logic, data flows, and edge cases, and created clear, structured technical documentation tailored so Java developers can easily understand and migrate the logic into Java.',
      keyFeatures: [
        'Analyzed and reverse-engineered 100+ legacy programs to extract business logic, data flows, and edge cases.',
        'Created clear, structured technical documentation tailored so Java developers can easily understand and migrate the logic into Java.',
        'Conducted comprehensive reverse engineering across over 150,000 lines of legacy AS400 code.',
        'Mapped 300+ critical business rules and dependencies for seamless Java migration.',
      ],
      verifiedMetrics: [
        { value: '100+', label: 'Legacy Programs Reverse-Engineered' },
        { value: '150,000+', label: 'Lines of Legacy Code Analyzed' },
        { value: '300+', label: 'Critical Business Rules Mapped' },
      ],
      githubUrl: null,
      liveDemoUrl: null,
      availabilityNote:
        'Enterprise project — source & deployment links omitted per resume (configurable in src/data/resume.ts).',
    },
    {
      id: 'database-partitioning',
      index: '02',
      title: 'IBM i DB2 Database Partitioning',
      subtitle: '10-Year Historical Coupon Sales Retention & Accuracy Engine',
      category: 'Database Architecture',
      technologies: ['SQL', 'DB2', 'AS400', 'IBM i'],
      overview:
        'High-scale IBM i DB2 partitioned table engineering designed to overcome single-member physical file limits and guarantee 100% original sales lookup accuracy for member refunds.',
      contribution:
        'Engineered partitioned DB2 tables retaining up to 10 years of coupon sales records from 2020 onward and replaced flawed override lookups with direct original transaction data.',
      keyFeatures: [
        'Engineered IBM i DB2 partitioned tables to store up to 10 years of historical coupon sales data.',
        'Expanded retention capacity by 400% and preserved over 100M+ transaction records from 2020 onward without exceeding physical single-member file limits.',
        'Replaced inaccurate setup override lookups with direct, 100% accurate original sales data.',
        'Eliminated an estimated $150K+ in annual over-refund losses, reducing member refund discrepancy errors to 0% for purchases made over 2 years prior.',
      ],
      verifiedMetrics: [
        { value: '400%', label: 'Retention Capacity Expansion' },
        { value: '100M+', label: 'Transaction Records Preserved' },
        { value: '$150K+', label: 'Annual Over-Refunds Eliminated' },
        { value: '0%', label: 'Refund Discrepancy (>2 Yrs)' },
      ],
      githubUrl: null,
      liveDemoUrl: null,
      availabilityNote:
        'Enterprise project — source & deployment links omitted per resume (configurable in src/data/resume.ts).',
    },
  ],
  education: [
    {
      degree: 'Master of Computer Application',
      institution: 'Saintgits College of Engineering',
      location: 'Kottayam, Kerala',
      period: '2020 – 2022',
    },
  ],
  certifications: [
    {
      title: 'Claude Certified Developer',
      category: 'AI & Developer Certification',
    },
    {
      title: 'Prompt Engineering',
      category: 'AI Workflow Optimization',
    },
  ],
  contact: {
    heading: 'LET’S BUILD SOMETHING EXTRAORDINARY.',
    subtitle:
      'Have an opportunity, an interesting project, or simply want to connect? Let’s talk.',
    email: 'saranyaofc21@gmail.com',
    phone: '+91 8113956466',
    linkedinUrl: 'https://www.linkedin.com/in/saranya-selvan-9b3820206/',
    linkedinDisplay: 'linkedin.com/in/saranya-selvan-9b3820206',
    githubUrl: 'https://github.com/Devu21-droid',
    githubPlaceholderLabel: 'github.com/Devu21-droid',
    web3formsAccessKey: 'f9bd1a3c-5639-41eb-8ffb-322ce899dc46',
    resumePdfUrl: null,
  },
};
