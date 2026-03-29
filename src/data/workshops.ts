export type WorkshopFormat = 'In-Person' | 'Online' | 'Hybrid';
export type WorkshopStatus = 'Open' | 'Almost Full' | 'Waitlist' | 'Upcoming';

export interface Workshop {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  date: string;
  time: string;
  location: string;
  format: WorkshopFormat;
  status: WorkshopStatus;
  seats: number;
  seatsLeft: number;
  token: number;
  facilitator: string;
  facilitatorRole: string;
  duration: string;
  tags: string[];
  color: string;
  featured: boolean;
  registrationUrl: string;
}

export const workshops: Workshop[] = [
  {
    id: 'ws-prompt-engineering-bj',
    title: 'Prompt Engineering Bootcamp',
    subtitle: 'Master the Art of Talking to AI',
    description: '全天高强度工作坊，覆盖高阶 Prompt 技巧、思维链推理，以及为业务流程构建生产级提示词。',
    date: '2026年4月12日',
    time: '09:00 – 18:00',
    location: '北京 · 三里屯',
    format: 'In-Person',
    status: 'Open',
    seats: 30,
    seatsLeft: 12,
    token: 10,
    facilitator: 'Jason Wei',
    facilitatorRole: 'AI Researcher',
    duration: '1天',
    tags: ['Prompting', 'Claude', 'GPT-4', 'Workflow'],
    color: 'from-[#86ea86] to-[#11422e]',
    featured: true,
    registrationUrl: '#register-prompt-bj',
  },
  {
    id: 'ws-ai-product-sh',
    title: '打造你的第一个 AI 产品',
    subtitle: '从想法到原型，2天完成',
    description: '手把手带你用无代码/低代码 AI 工具搭建可运行的产品原型，全程有经验丰富的产品负责人指导。',
    date: '2026年4月19–20日',
    time: '10:00 – 17:00',
    location: '上海 · 新天地',
    format: 'In-Person',
    status: 'Almost Full',
    seats: 25,
    seatsLeft: 4,
    token: 20,
    facilitator: 'Lily Song',
    facilitatorRole: 'Product Lead',
    duration: '2天',
    tags: ['Product', 'No-Code', 'Prototype', 'AI Tools'],
    color: 'from-orange-500 to-rose-600',
    featured: true,
    registrationUrl: '#register-product-sh',
  },
  {
    id: 'ws-ai-marketing-hybrid',
    title: 'AI 营销加速冲刺',
    subtitle: '用 AI 让内容产出翻倍',
    description: '3小时混合工作坊，学习用 AI 创作、改编和分发多渠道营销内容，包含现场演示和实操练习。',
    date: '2026年4月26日',
    time: '14:00 – 17:00',
    location: '北京 + 线上同步',
    format: 'Hybrid',
    status: 'Open',
    seats: 60,
    seatsLeft: 38,
    token: 5,
    facilitator: 'Mike Zhao',
    facilitatorRole: 'Growth Director',
    duration: '3小时',
    tags: ['Marketing', 'Content', 'SEO', 'Social Media'],
    color: 'from-[#0e70e8] to-cyan-600',
    featured: true,
    registrationUrl: '#register-marketing-hybrid',
  },
  {
    id: 'ws-ai-leadership-gz',
    title: 'AI 领导力论坛',
    subtitle: 'AI 时代的战略思维',
    description: '专为管理者设计的半天论坛，聚焦 AI 战略制定、组织变革管理和投资回报评估。',
    date: '2026年5月8日',
    time: '13:00 – 18:00',
    location: '广州 · 珠江新城',
    format: 'In-Person',
    status: 'Upcoming',
    seats: 40,
    seatsLeft: 40,
    token: 15,
    facilitator: 'Rachel Moore',
    facilitatorRole: 'Ex-VP, Google AI',
    duration: '半天',
    tags: ['Leadership', 'Strategy', 'Executive', 'ROI'],
    color: 'from-amber-500 to-orange-600',
    featured: false,
    registrationUrl: '#register-leadership-gz',
  },
  {
    id: 'ws-engineering-cursor',
    title: 'Cursor & Claude 工程实战',
    subtitle: '用 AI 写代码，速度提升 10 倍',
    description: '动手工作坊，覆盖 Cursor IDE、Claude Code 和 AI 辅助测试，用 AI 结对编程端到端完成一个真实功能。',
    date: '2026年5月15日',
    time: '09:00 – 17:00',
    location: '深圳 · 南山',
    format: 'Hybrid',
    status: 'Open',
    seats: 35,
    seatsLeft: 22,
    token: 10,
    facilitator: 'Alex Park',
    facilitatorRole: 'Staff Engineer',
    duration: '1天',
    tags: ['Engineering', 'Cursor', 'Claude Code', 'Testing'],
    color: 'from-cyan-500 to-[#0e70e8]',
    featured: false,
    registrationUrl: '#register-engineering-sz',
  },
  {
    id: 'ws-data-analytics',
    title: 'AI 数据分析大师班',
    subtitle: '用自然语言提问你的数据',
    description: '学习用 AI 生成 SQL、制作数据可视化和提炼洞察，结合电商和 SaaS 真实数据集实操。',
    date: '2026年5月22日',
    time: '19:00 – 21:30',
    location: '上海 · 长宁',
    format: 'In-Person',
    status: 'Upcoming',
    seats: 30,
    seatsLeft: 30,
    token: 8,
    facilitator: 'Mei Zhang',
    facilitatorRole: 'Data Lead',
    duration: '2.5小时',
    tags: ['Data', 'SQL', 'Python', 'Analytics'],
    color: 'from-[#86ea86] to-[#0e70e8]',
    featured: false,
    registrationUrl: '#register-data-analytics',
  },
];

export const getFeaturedWorkshops = () => workshops.filter(w => w.featured);
export const getUpcomingWorkshops = () =>
  [...workshops].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
