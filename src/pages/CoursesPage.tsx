import { ArrowRight, Award } from 'lucide-react';
import { courses } from '../data/courses';
import CourseCard from '../components/CourseCard';
import { useAuth } from '../context/useAuth';
import { Link } from 'react-router-dom';

// 通识必修课（前3门固定）
const universalCourses = [
  {
    id: 'universal-prompt',
    num: 'Course 1',
    title: '写好你的第一个 Prompt',
    desc: 'Prompting 的精髓就是 Executive Communication —— 给你最聪明的团队成员下 Briefing 的能力。',
    accent: 'from-blue-500 to-blue-400',
    numColor: 'text-blue-600',
    ctaColor: 'text-blue-600',
    courseId: 'ai-engineering-core',
    staticPath: 'courses/universal/course1-prompt/index.html',
  },
  {
    id: 'universal-skill',
    num: 'Course 2',
    title: '创建你的第一个 Skill',
    desc: 'Skill 就是 Prompt Injection —— 把你最好的 Briefing 变成自动注入的配方。',
    accent: 'from-emerald-600 to-emerald-400',
    numColor: 'text-emerald-700',
    ctaColor: 'text-emerald-700',
    courseId: 'ai-data-analytics',
    staticPath: 'courses/universal/course2-skill/index.html',
  },
  {
    id: 'universal-app',
    num: 'Course 3',
    title: '构建你的第一个 App',
    desc: 'App 是 Productized Information —— 把信息变成别人可以反复消费的数据产品。',
    accent: 'from-violet-600 to-violet-400',
    numColor: 'text-violet-700',
    ctaColor: 'text-violet-700',
    courseId: 'ai-leadership',
    staticPath: 'courses/universal/course3-app/index.html',
  },
];

// 职能应用案例课
const domainCourses = [
  {
    icon: '💰',
    title: '财务',
    desc: '月报出数从 2 天到 3 小时。经营分析、预算管控、策略建模、高管汇报，从拿到 brief 到交出结论。',
    tags: '策略建模 · 预算管控 · 经营分析 · 投资研判',
    courseId: 'ai-finance-ops',
    available: true,
  },
  {
    icon: '👥',
    title: '人力',
    desc: '面评写作从 2 小时到 20 分钟。JD 撰写、绩效反馈、人才审美 Skill 全覆盖。',
    tags: '人才盘点 · 人才寻源 · 简历筛选 · 面评撰写',
    courseId: 'ai-hr-talent',
    available: false,
  },
  {
    icon: '🎯',
    title: '产品',
    desc: 'PRD 从 3 天到 3 小时。需求拆解、用户研究、竞品分析的 AI 工作流，从洞察到文档一步到位。',
    tags: '需求拆解 · PRD撰写 · 竞品研究 · 用户调研',
    courseId: 'ai-product-management',
    available: false,
  },
  {
    icon: '📈',
    title: '销售',
    desc: '客户方案准备从 3 天到 3 小时。行业研究、投放方案、数据归因、提案演示的 AI 实战。',
    tags: '客户调研 · 材料准备 · 数据洞察 · 报告撰写',
    courseId: 'ai-marketing-101',
    available: true,
  },
  {
    icon: '⚖️',
    title: '法务',
    desc: '合同审查速度提升 5 倍。自动标注风险条款、对比历史版本、法律研究一键启动。',
    tags: '合同审查 · 合规扫描 · 风险研判 · 条款谈判',
    courseId: null,
    available: false,
  },
  {
    icon: '🚀',
    title: '运营',
    desc: '内容日历从 1 天到 30 分钟。从选题策划到数据洞察到活动执行，用 AI 把运营做扎实。',
    tags: '活动策划 · 用户分析 · 内容生产 · 增长分析',
    courseId: 'ai-customer-success',
    available: false,
  },
];

export default function CoursesPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-white pt-16">

      {/* Hero */}
      <section className="py-14 border-b border-black/[0.06] text-center">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-black/20 text-xs font-semibold tracking-[0.25em] uppercase mb-4">AI Academy</p>
          <h1 className="text-4xl sm:text-5xl font-black text-black tracking-tighter leading-none mb-4">
            从会用 AI 到靠 AI 出活
          </h1>
          <p className="text-black/35 text-base leading-relaxed">
            3 门通识必修课 + 6 个职能方向<br />
            从写好一个 Prompt 到做出一个数据产品
          </p>
        </div>
      </section>

      {/* ── 通识必修课 ── */}
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-10 py-16">
        <div className="flex items-center gap-3 mb-8">
          <h2 className="text-xl font-bold text-black tracking-tight">通识必修</h2>
          <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full tracking-widest uppercase">
            Speaking the same language
          </span>
          <span className="ml-auto text-xs text-black/25 font-medium">从这里开始</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {universalCourses.map(uc => {
            const course = courses.find(c => c.id === uc.courseId);
            const enrolled = user?.enrolledCourses.find(e => e.courseId === uc.courseId);
            // 跳转到静态课程 HTML（相对于当前页面 base）
            const href = uc.staticPath
              ? `${window.location.href.split('#')[0].replace(/\/?$/, '')}/${uc.staticPath}`
              : `/courses/${uc.courseId}`;
            return (
              <a
                key={uc.id}
                href={href}
                className="group flex flex-col bg-white border border-black/[0.07] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                {/* accent bar */}
                <div className={`h-1 bg-gradient-to-r ${uc.accent}`} />
                <div className="flex flex-col flex-1 p-7">
                  <p className={`text-[10px] font-bold tracking-widest uppercase mb-3 ${uc.numColor}`}>{uc.num}</p>
                  <h3 className="text-black font-bold text-lg leading-snug mb-2.5">{uc.title}</h3>
                  <p className="text-black/40 text-sm leading-relaxed flex-1">{uc.desc}</p>
                  {enrolled && (
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-black/25 mb-1">
                        <span>进度</span><span>{enrolled.progress}%</span>
                      </div>
                      <div className="w-full h-[2px] bg-black/[0.06] rounded-full overflow-hidden">
                        <div className="h-full bg-black/30" style={{ width: `${enrolled.progress}%` }} />
                      </div>
                    </div>
                  )}
                  <div className={`flex items-center gap-1.5 mt-5 text-sm font-semibold ${uc.ctaColor} group-hover:gap-3 transition-all`}>
                    开始学习 <ArrowRight size={13} />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>

      {/* ── 应用案例课 ── */}
      <div className="bg-black/[0.02] border-t border-black/[0.04]">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-10 py-16">
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-xl font-bold text-black tracking-tight">职能专项</h2>
            <span className="text-[10px] font-semibold text-black/30 bg-white border border-black/[0.08] px-3 py-1 rounded-full tracking-widest uppercase">
              完成通识课后解锁
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {domainCourses.map(dc => {
              const enrolled = dc.courseId
                ? user?.enrolledCourses.find(e => e.courseId === dc.courseId)
                : undefined;

              const cardContent = (
                <div className="flex flex-col items-center text-center p-7 h-full">
                  <div className="w-12 h-12 rounded-xl bg-black/[0.04] flex items-center justify-center text-2xl mb-4">
                    {dc.icon}
                  </div>
                  <h3 className="text-black font-bold text-lg mb-2">{dc.title}</h3>
                  <p className="text-black/40 text-sm leading-relaxed flex-1 mb-3">{dc.desc}</p>
                  <p className="text-black/20 text-xs leading-relaxed mb-5">{dc.tags}</p>
                  {dc.available && dc.courseId ? (
                    <span className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-semibold bg-black text-white group-hover:bg-black/80 transition-colors">
                      开始学习 <ArrowRight size={12} />
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-black/25 bg-black/[0.04] px-4 py-2 rounded-full">
                      即将推出
                    </span>
                  )}
                  {enrolled && (
                    <div className="w-full mt-4">
                      <div className="flex justify-between text-xs text-black/25 mb-1">
                        <span>进度</span><span>{enrolled.progress}%</span>
                      </div>
                      <div className="w-full h-[2px] bg-black/[0.06] rounded-full overflow-hidden">
                        <div className="h-full bg-black/30" style={{ width: `${enrolled.progress}%` }} />
                      </div>
                    </div>
                  )}
                </div>
              );

              if (dc.available && dc.courseId) {
                return (
                  <Link
                    key={dc.title}
                    to={`/courses/${dc.courseId}`}
                    className="group flex flex-col bg-white border border-black/[0.07] rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    {cardContent}
                  </Link>
                );
              }

              return (
                <div
                  key={dc.title}
                  className="flex flex-col bg-white border border-black/[0.07] rounded-2xl shadow-sm opacity-60 cursor-default"
                >
                  {cardContent}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Certificate banner */}
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-10 py-10">
        <div className="flex items-center gap-3 p-5 border border-black/[0.06] rounded-2xl">
          <Award size={18} className="text-black/20 flex-shrink-0" />
          <p className="text-sm text-black/35">
            完成课程可获得专属证书，支持分享到个人主页和 LinkedIn
          </p>
        </div>
      </div>

    </div>
  );
}
