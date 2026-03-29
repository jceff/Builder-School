export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type CourseCategory =
  | 'Marketing & Growth'
  | 'Product Management'
  | 'Engineering'
  | 'Data & Analytics'
  | 'Customer Success'
  | 'HR & Talent'
  | 'Finance & Operations'
  | 'Leadership';

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: CourseCategory;
  level: CourseLevel;
  duration: string;
  lessons: number;
  enrolled: number;
  rating: number;
  instructor: string;
  instructorRole: string;
  tags: string[];
  featured: boolean;
  color: string;
  icon: string;
  certificate: boolean;
}

export const courses: Course[] = [
  {
    id: 'ai-marketing-101',
    title: 'AI-Powered Marketing',
    subtitle: 'From Campaign to Conversion',
    description: 'Learn to leverage AI tools to craft compelling campaigns, automate content pipelines, and analyze customer behavior at scale.',
    category: 'Marketing & Growth',
    level: 'Beginner',
    duration: '6 hrs',
    lessons: 12,
    enrolled: 2840,
    rating: 4.9,
    instructor: 'Sarah Chen',
    instructorRole: 'Head of Growth, TechCorp',
    tags: ['ChatGPT', 'Content AI', 'A/B Testing', 'Analytics'],
    featured: true,
    color: 'from-violet-600 to-purple-800',
    icon: '📣',
    certificate: true,
  },
  {
    id: 'ai-product-management',
    title: 'AI for Product Managers',
    subtitle: 'Build Smarter Products Faster',
    description: 'Discover how PMs use AI for user research, roadmap prioritization, spec writing, and competitive analysis.',
    category: 'Product Management',
    level: 'Intermediate',
    duration: '8 hrs',
    lessons: 16,
    enrolled: 1920,
    rating: 4.8,
    instructor: 'James Liu',
    instructorRole: 'Senior PM, Notion',
    tags: ['Roadmapping', 'User Research', 'PRD Writing', 'Claude'],
    featured: true,
    color: 'from-orange-500 to-rose-600',
    icon: '🗺️',
    certificate: true,
  },
  {
    id: 'ai-engineering-core',
    title: 'AI-Augmented Engineering',
    subtitle: 'Code 10x Faster with AI',
    description: 'Master GitHub Copilot, Cursor, and Claude API to accelerate development, automate code review, and ship better software.',
    category: 'Engineering',
    level: 'Intermediate',
    duration: '10 hrs',
    lessons: 20,
    enrolled: 3512,
    rating: 4.9,
    instructor: 'Alex Park',
    instructorRole: 'Staff Engineer, Stripe',
    tags: ['Cursor', 'GitHub Copilot', 'Claude API', 'Testing'],
    featured: true,
    color: 'from-cyan-500 to-blue-700',
    icon: '⚡',
    certificate: true,
  },
  {
    id: 'ai-data-analytics',
    title: 'AI for Data Analysts',
    subtitle: 'Turn Data into Decisions',
    description: 'Use AI to automate SQL generation, build dashboards with natural language, and surface insights from complex datasets.',
    category: 'Data & Analytics',
    level: 'Beginner',
    duration: '7 hrs',
    lessons: 14,
    enrolled: 1680,
    rating: 4.7,
    instructor: 'Mei Zhang',
    instructorRole: 'Data Lead, Airbnb',
    tags: ['SQL AI', 'BI Tools', 'Python', 'Visualization'],
    featured: false,
    color: 'from-emerald-500 to-teal-700',
    icon: '📊',
    certificate: true,
  },
  {
    id: 'ai-customer-success',
    title: 'AI in Customer Success',
    subtitle: 'Scale Support Without Scaling Headcount',
    description: 'Build AI-powered support workflows, train custom chatbots, and use predictive analytics to reduce churn.',
    category: 'Customer Success',
    level: 'Beginner',
    duration: '5 hrs',
    lessons: 10,
    enrolled: 1240,
    rating: 4.6,
    instructor: 'Priya Nair',
    instructorRole: 'CS Director, Zendesk',
    tags: ['Chatbots', 'Automation', 'NPS Analysis', 'Intercom'],
    featured: false,
    color: 'from-pink-500 to-fuchsia-700',
    icon: '💬',
    certificate: false,
  },
  {
    id: 'ai-hr-talent',
    title: 'AI for HR & Talent',
    subtitle: 'Reimagine the People Function',
    description: 'Transform recruiting, onboarding, and performance management with AI tools that amplify your HR team.',
    category: 'HR & Talent',
    level: 'Beginner',
    duration: '4 hrs',
    lessons: 8,
    enrolled: 980,
    rating: 4.5,
    instructor: 'Nina Torres',
    instructorRole: 'People Ops, Figma',
    tags: ['Recruiting AI', 'Onboarding', 'Performance', 'JD Writing'],
    featured: false,
    color: 'from-amber-500 to-orange-600',
    icon: '👥',
    certificate: false,
  },
  {
    id: 'ai-finance-ops',
    title: 'AI for Finance & Ops',
    subtitle: 'Automate the Back Office',
    description: 'Apply AI to financial modeling, forecasting, expense automation, and operational reporting at enterprise scale.',
    category: 'Finance & Operations',
    level: 'Advanced',
    duration: '9 hrs',
    lessons: 18,
    enrolled: 760,
    rating: 4.8,
    instructor: 'David Kim',
    instructorRole: 'CFO, Series B Startup',
    tags: ['Forecasting', 'Excel AI', 'Automation', 'Reporting'],
    featured: false,
    color: 'from-slate-500 to-zinc-700',
    icon: '💰',
    certificate: true,
  },
  {
    id: 'ai-leadership',
    title: 'AI Strategy for Leaders',
    subtitle: 'Lead the AI Transformation',
    description: 'A comprehensive program for executives to develop AI strategy, build AI-ready teams, and navigate the ethical landscape.',
    category: 'Leadership',
    level: 'Advanced',
    duration: '12 hrs',
    lessons: 24,
    enrolled: 1420,
    rating: 4.9,
    instructor: 'Rachel Moore',
    instructorRole: 'Ex-VP, Google AI',
    tags: ['Strategy', 'Change Management', 'Ethics', 'ROI'],
    featured: true,
    color: 'from-indigo-600 to-violet-800',
    icon: '🚀',
    certificate: true,
  },
];

export const getFeaturedCourses = () => courses.filter(c => c.featured);
export const getCourseById = (id: string) => courses.find(c => c.id === id);
export const getCoursesByCategory = (category: CourseCategory) =>
  courses.filter(c => c.category === category);
