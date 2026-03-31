import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BarChart3, BookOpen, Calendar, Download, Plus, Users, Clock,
  TrendingUp, LogOut, ChevronDown, FileSpreadsheet, Settings
} from 'lucide-react';
import { useAuth } from '../context/useAuth';

const navItems = [
  { id: 'dashboard', label: '学习 Dashboard', icon: BarChart3 },
  { id: 'courses', label: '课程管理', icon: BookOpen },
  { id: 'workshops', label: '工作坊管理', icon: Calendar },
  { id: 'reports', label: '学习报表', icon: FileSpreadsheet },
] as const;

type NavId = typeof navItems[number]['id'];

const timeRanges = ['日', '周', '月', '年'] as const;

// Pre-generated at module load time (outside React render) to satisfy purity rules
const CHART_BARS: number[] = Array.from(
  { length: 30 },
  () => Math.round(20 + Math.random() * 80)
);

// Mock data
const dashboardData = {
  日: { learners: 128, sessions: 342, hours: 186 },
  周: { learners: 487, sessions: 1253, hours: 892 },
  月: { learners: 1842, sessions: 5621, hours: 3847 },
  年: { learners: 8921, sessions: 32450, hours: 21380 },
};

const mockCourses = [
  { id: 1, title: 'AI 提示词工程', category: '研发算法', enrolled: 234, status: '已发布' },
  { id: 2, title: '产品经理 AI 协作流', category: '产品经理', enrolled: 189, status: '已发布' },
  { id: 3, title: 'AI 数据分析实战', category: '研发算法', enrolled: 156, status: '已发布' },
  { id: 4, title: '营销内容 AI 加速', category: '运营市场', enrolled: 143, status: '草稿' },
];

const mockWorkshops = [
  { id: 1, title: 'Prompt Engineering Bootcamp', date: '2026-04-12', seats: 30, registered: 18, status: '报名中' },
  { id: 2, title: '打造你的第一个 AI 产品', date: '2026-04-19', seats: 25, registered: 21, status: '报名中' },
  { id: 3, title: 'AI 营销加速冲刺', date: '2026-04-26', seats: 60, registered: 22, status: '报名中' },
  { id: 4, title: 'Cursor & Claude 工程实战', date: '2026-05-15', seats: 35, registered: 0, status: '即将开放' },
];

const reportFields = [
  { id: 'name', label: '姓名', checked: true },
  { id: 'department', label: '部门', checked: true },
  { id: 'course', label: '课程名称', checked: true },
  { id: 'progress', label: '学习进度', checked: true },
  { id: 'hours', label: '学习时长', checked: true },
  { id: 'startDate', label: '开始日期', checked: false },
  { id: 'lastActive', label: '最近活跃', checked: true },
  { id: 'workshop', label: '工作坊报名', checked: false },
  { id: 'score', label: '测验成绩', checked: false },
];

export default function AdminPage() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState<NavId>('dashboard');
  const [timeRange, setTimeRange] = useState<typeof timeRanges[number]>('月');
  const [fields, setFields] = useState(reportFields);



  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-4">
        <h2 className="text-black text-lg font-bold">请先登录</h2>
        <Link to="/login" className="px-5 py-2 bg-black text-white text-sm font-medium rounded-full">登录</Link>
      </div>
    );
  }

  const stats = dashboardData[timeRange];

  const toggleField = (id: string) => {
    setFields(prev => prev.map(f => f.id === id ? { ...f, checked: !f.checked } : f));
  };

  return (
    <div className="min-h-screen bg-[#fafafa] pt-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* SIDEBAR */}
          <aside className="lg:w-56 flex-shrink-0 space-y-4">
            <div className="pb-4 border-b border-black/[0.06]">
              <div className="flex items-center gap-2 mb-1">
                <Settings size={14} className="text-black/20" />
                <h2 className="text-black font-bold text-sm">后台管理</h2>
              </div>
              <p className="text-black/25 text-xs">{user.name}</p>
            </div>

            <nav className="space-y-0.5">
              {navItems.map(item => (
                <button key={item.id} onClick={() => setActiveNav(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-all ${
                    activeNav === item.id ? 'text-black font-semibold bg-white shadow-sm' : 'text-black/30 hover:text-black'
                  }`}>
                  <item.icon size={14} />
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="pt-4 border-t border-black/[0.06]">
              <Link to="/dashboard" className="flex items-center gap-3 px-3 py-2.5 text-sm text-black/25 hover:text-black transition-colors">
                <BookOpen size={14} /> 返回学习
              </Link>
              <button onClick={() => { logout(); navigate('/'); }}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-black/15 hover:text-black transition-colors">
                <LogOut size={14} /> 退出
              </button>
            </div>
          </aside>

          {/* MAIN */}
          <main className="flex-1 min-w-0">

            {/* ===== DASHBOARD ===== */}
            {activeNav === 'dashboard' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-black text-xl font-bold tracking-tight">学习情况 Dashboard</h1>
                  <div className="flex bg-white rounded-lg shadow-sm border border-black/[0.06] overflow-hidden">
                    {timeRanges.map(t => (
                      <button key={t} onClick={() => setTimeRange(t)}
                        className={`px-4 py-2 text-xs font-medium transition-colors ${timeRange === t ? 'bg-black text-white' : 'text-black/30 hover:text-black'}`}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white p-6 rounded-lg border border-black/[0.06]">
                    <Users size={16} className="text-black/15 mb-3" />
                    <div className="text-black font-bold text-3xl tracking-tight">{stats.learners.toLocaleString()}</div>
                    <div className="text-black/25 text-xs mt-1">学习人数</div>
                  </div>
                  <div className="bg-white p-6 rounded-lg border border-black/[0.06]">
                    <TrendingUp size={16} className="text-black/15 mb-3" />
                    <div className="text-black font-bold text-3xl tracking-tight">{stats.sessions.toLocaleString()}</div>
                    <div className="text-black/25 text-xs mt-1">学习人次</div>
                  </div>
                  <div className="bg-white p-6 rounded-lg border border-black/[0.06]">
                    <Clock size={16} className="text-black/15 mb-3" />
                    <div className="text-black font-bold text-3xl tracking-tight">{stats.hours.toLocaleString()}</div>
                    <div className="text-black/25 text-xs mt-1">学习时长（小时）</div>
                  </div>
                </div>

                {/* Trend placeholder */}
                <div className="bg-white p-6 rounded-lg border border-black/[0.06]">
                  <h3 className="text-black font-semibold text-sm mb-4">学习趋势</h3>
                  <div className="h-48 flex items-end gap-1">
                    {CHART_BARS.map((h, i) => (
                      <div key={i} className="flex-1 bg-black/[0.06] hover:bg-black/[0.12] rounded-t transition-colors" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                  <div className="flex justify-between text-[10px] text-black/15 mt-2">
                    <span>30天前</span>
                    <span>今天</span>
                  </div>
                </div>

                {/* Top courses */}
                <div className="bg-white p-6 rounded-lg border border-black/[0.06]">
                  <h3 className="text-black font-semibold text-sm mb-4">热门课程 Top 5</h3>
                  <div className="space-y-3">
                    {mockCourses.slice(0, 4).map((c, i) => (
                      <div key={c.id} className="flex items-center gap-3">
                        <span className="text-black/10 text-xs font-bold w-5">{String(i + 1).padStart(2, '0')}</span>
                        <div className="flex-1">
                          <p className="text-black text-sm font-medium">{c.title}</p>
                          <p className="text-black/20 text-xs">{c.category}</p>
                        </div>
                        <span className="text-black/30 text-xs"><strong className="text-black/50">{c.enrolled}</strong> 人</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ===== COURSES MANAGEMENT ===== */}
            {activeNav === 'courses' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-black text-xl font-bold tracking-tight">课程管理</h1>
                  <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-black rounded-full hover:bg-black/85 transition-colors">
                    <Plus size={14} /> 创建课程
                  </button>
                </div>
                <div className="bg-white rounded-lg border border-black/[0.06] overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-black/[0.06]">
                        <th className="text-left px-5 py-3 text-black/30 font-medium text-xs tracking-wider uppercase">课程名称</th>
                        <th className="text-left px-5 py-3 text-black/30 font-medium text-xs tracking-wider uppercase">分类</th>
                        <th className="text-left px-5 py-3 text-black/30 font-medium text-xs tracking-wider uppercase">报名人数</th>
                        <th className="text-left px-5 py-3 text-black/30 font-medium text-xs tracking-wider uppercase">状态</th>
                        <th className="px-5 py-3" />
                      </tr>
                    </thead>
                    <tbody>
                      {mockCourses.map(c => (
                        <tr key={c.id} className="border-b border-black/[0.03] hover:bg-black/[0.01] transition-colors">
                          <td className="px-5 py-4 font-medium text-black">{c.title}</td>
                          <td className="px-5 py-4 text-black/35">{c.category}</td>
                          <td className="px-5 py-4 text-black/35">{c.enrolled}</td>
                          <td className="px-5 py-4">
                            <span className={`text-xs px-2 py-0.5 rounded ${c.status === '已发布' ? 'bg-black/[0.04] text-black/40' : 'bg-black/[0.02] text-black/20'}`}>{c.status}</span>
                          </td>
                          <td className="px-5 py-4 text-right">
                            <button className="text-black/20 hover:text-black text-xs transition-colors">编辑</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ===== WORKSHOPS MANAGEMENT ===== */}
            {activeNav === 'workshops' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-black text-xl font-bold tracking-tight">工作坊管理</h1>
                  <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-black rounded-full hover:bg-black/85 transition-colors">
                    <Plus size={14} /> 创建工作坊
                  </button>
                </div>
                <div className="bg-white rounded-lg border border-black/[0.06] overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-black/[0.06]">
                        <th className="text-left px-5 py-3 text-black/30 font-medium text-xs tracking-wider uppercase">工作坊名称</th>
                        <th className="text-left px-5 py-3 text-black/30 font-medium text-xs tracking-wider uppercase">日期</th>
                        <th className="text-left px-5 py-3 text-black/30 font-medium text-xs tracking-wider uppercase">报名/总席</th>
                        <th className="text-left px-5 py-3 text-black/30 font-medium text-xs tracking-wider uppercase">状态</th>
                        <th className="px-5 py-3" />
                      </tr>
                    </thead>
                    <tbody>
                      {mockWorkshops.map(w => (
                        <tr key={w.id} className="border-b border-black/[0.03] hover:bg-black/[0.01] transition-colors">
                          <td className="px-5 py-4 font-medium text-black">{w.title}</td>
                          <td className="px-5 py-4 text-black/35">{w.date}</td>
                          <td className="px-5 py-4 text-black/35">{w.registered}/{w.seats}</td>
                          <td className="px-5 py-4">
                            <span className="text-xs px-2 py-0.5 rounded bg-black/[0.04] text-black/40">{w.status}</span>
                          </td>
                          <td className="px-5 py-4 text-right space-x-3">
                            <button className="text-black/20 hover:text-black text-xs transition-colors">编辑</button>
                            <button className="text-black/20 hover:text-black text-xs transition-colors">复制报名链接</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ===== REPORTS ===== */}
            {activeNav === 'reports' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-black text-xl font-bold tracking-tight">学习报表管理</h1>
                  <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-black rounded-full hover:bg-black/85 transition-colors">
                    <Download size={14} /> 导出报表
                  </button>
                </div>

                {/* Field selector */}
                <div className="bg-white p-6 rounded-lg border border-black/[0.06]">
                  <div className="flex items-center gap-2 mb-4">
                    <ChevronDown size={14} className="text-black/20" />
                    <h3 className="text-black font-semibold text-sm">定制导出字段</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {fields.map(f => (
                      <button key={f.id} onClick={() => toggleField(f.id)}
                        className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                          f.checked ? 'bg-black text-white font-medium' : 'text-black/30 border border-black/[0.06] hover:text-black'
                        }`}>
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Preview table */}
                <div className="bg-white rounded-lg border border-black/[0.06] overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-black/[0.06]">
                        {fields.filter(f => f.checked).map(f => (
                          <th key={f.id} className="text-left px-5 py-3 text-black/30 font-medium text-xs tracking-wider uppercase whitespace-nowrap">{f.label}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { name: '张三', department: '产品部', course: 'AI 提示词工程', progress: '85%', hours: '12h', lastActive: '今天' },
                        { name: '李四', department: '市场部', course: '营销内容 AI 加速', progress: '62%', hours: '8h', lastActive: '昨天' },
                        { name: '王五', department: '研发部', course: 'AI 数据分析实战', progress: '100%', hours: '20h', lastActive: '3天前' },
                        { name: '赵六', department: '设计部', course: '产品经理 AI 协作流', progress: '45%', hours: '5h', lastActive: '1周前' },
                        { name: '钱七', department: '人力部', course: 'AI 提示词工程', progress: '30%', hours: '3h', lastActive: '今天' },
                      ].map((row, i) => (
                        <tr key={i} className="border-b border-black/[0.03] hover:bg-black/[0.01] transition-colors">
                          {fields.filter(f => f.checked).map(f => (
                            <td key={f.id} className="px-5 py-3.5 text-black/40 whitespace-nowrap">
                              {f.id === 'name' ? <span className="text-black font-medium">{row.name}</span> :
                               f.id === 'department' ? row.department :
                               f.id === 'course' ? row.course :
                               f.id === 'progress' ? row.progress :
                               f.id === 'hours' ? row.hours :
                               f.id === 'lastActive' ? row.lastActive : '—'}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="text-black/15 text-xs">预览仅展示前 5 条数据。导出时将包含全部学习记录。</p>
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  );
}
