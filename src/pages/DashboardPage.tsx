import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen, Calendar, Award, Flame, Clock, TrendingUp,
  ChevronRight, LogOut, LayoutDashboard, MapPin
} from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { courses } from '../data/courses';
import { workshops } from '../data/workshops';

const tabList = [
  { id: 'overview', label: '概览', icon: LayoutDashboard },
  { id: 'courses', label: '我的课程', icon: BookOpen },
  { id: 'workshops', label: '我的工作坊', icon: Calendar },
] as const;

type Tab = typeof tabList[number]['id'];

export default function DashboardPage() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-6">
        <h2 className="text-black text-xl font-bold">请先登录</h2>
        <Link to="/login" className="px-5 py-2 bg-black text-white text-sm font-medium rounded-full">立即登录</Link>
      </div>
    );
  }

  const enrolledCourseData = user.enrolledCourses.map(e => ({ ...e, course: courses.find(c => c.id === e.courseId) })).filter(e => e.course);
  const registeredWorkshopData = user.registeredWorkshops.map(r => ({ ...r, workshop: workshops.find(w => w.id === r.workshopId) })).filter(r => r.workshop);
  const completedCourses = enrolledCourseData.filter(e => e.progress === 100);
  const inProgressCourses = enrolledCourseData.filter(e => e.progress < 100);
  const avgProgress = enrolledCourseData.length > 0 ? Math.round(enrolledCourseData.reduce((a, b) => a + b.progress, 0) / enrolledCourseData.length) : 0;

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-10">
        <div className="flex flex-col lg:flex-row gap-10">

          {/* SIDEBAR */}
          <aside className="lg:w-64 flex-shrink-0 space-y-6">
            <div className="pb-6 border-b border-black/[0.06]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-black/[0.04] flex items-center justify-center text-black font-bold text-lg">{user.avatar}</div>
                <div>
                  <h2 className="text-black font-bold text-base">{user.name}</h2>
                  <p className="text-black/25 text-xs">{user.title}</p>
                </div>
              </div>
              <div className="flex gap-6 text-center">
                <div>
                  <div className="text-black font-bold text-lg">{user.streak}</div>
                  <div className="text-black/15 text-[10px] flex items-center justify-center gap-1"><Flame size={9} /> 连续天</div>
                </div>
                <div>
                  <div className="text-black font-bold text-lg">{user.totalHours}</div>
                  <div className="text-black/15 text-[10px]">学习时长</div>
                </div>
                <div>
                  <div className="text-black font-bold text-lg">{user.certificates.length}</div>
                  <div className="text-black/15 text-[10px] flex items-center justify-center gap-1"><Award size={9} /> 证书</div>
                </div>
              </div>
            </div>

            <nav className="space-y-0.5">
              {tabList.map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-all ${
                    activeTab === tab.id ? 'text-black font-semibold bg-black/[0.03]' : 'text-black/30 hover:text-black hover:bg-black/[0.02]'
                  }`}>
                  <tab.icon size={14} />
                  {tab.label}
                  {tab.id === 'courses' && enrolledCourseData.length > 0 && <span className="ml-auto text-[10px] text-black/20">{enrolledCourseData.length}</span>}
                  {tab.id === 'workshops' && registeredWorkshopData.length > 0 && <span className="ml-auto text-[10px] text-black/20">{registeredWorkshopData.length}</span>}
                </button>
              ))}
            </nav>

            <div className="pt-4 border-t border-black/[0.06] space-y-0.5">
              <Link to="/courses" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-black/25 hover:text-black transition-colors"><BookOpen size={14} /> 浏览课程</Link>
              <Link to="/workshops" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-black/25 hover:text-black transition-colors"><Calendar size={14} /> 浏览工作坊</Link>
              <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-black/15 hover:text-black transition-colors"><LogOut size={14} /> 退出登录</button>
            </div>
          </aside>

          {/* MAIN */}
          <main className="flex-1 min-w-0">

            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div className="pb-6 border-b border-black/[0.06]">
                  <p className="text-black/15 text-xs mb-1">已坚持 {user.streak} 天</p>
                  <h1 className="text-black text-2xl font-black tracking-tight mb-1">欢迎回来，{user.name.split(' ')[0]}</h1>
                  <p className="text-black/25 text-sm">你已完成 <strong className="text-black/50">{user.totalHours} 小时</strong> 的 AI 学习</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { label: '已报名课程', value: enrolledCourseData.length, icon: BookOpen },
                    { label: '已完成', value: completedCourses.length, icon: Award },
                    { label: '工作坊', value: registeredWorkshopData.length, icon: Calendar },
                    { label: '平均进度', value: `${avgProgress}%`, icon: TrendingUp },
                  ].map(stat => (
                    <div key={stat.label} className="p-5 border border-black/[0.06] rounded-lg">
                      <stat.icon size={14} className="text-black/15 mb-3" />
                      <div className="text-black font-bold text-2xl tracking-tight">{stat.value}</div>
                      <div className="text-black/20 text-xs mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {inProgressCourses.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-black font-bold text-base">继续学习</h2>
                      <button onClick={() => setActiveTab('courses')} className="text-black/25 text-sm hover:text-black flex items-center gap-1 transition-colors">查看全部 <ChevronRight size={13} /></button>
                    </div>
                    <div className="space-y-2">
                      {inProgressCourses.map(({ course, progress, courseId }) => course && (
                        <Link key={courseId} to={`/courses/${courseId}`} className="group flex items-center gap-4 p-4 border border-black/[0.04] rounded-lg hover:border-black/[0.08] transition-all">
                          <span className="text-2xl flex-shrink-0">{course.icon}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <h3 className="text-black text-sm font-semibold truncate">{course.title}</h3>
                              <span className="text-black/25 text-xs ml-3 flex-shrink-0">{progress}%</span>
                            </div>
                            <div className="flex items-center gap-3 mb-2 text-black/20 text-xs">
                              <span>{course.category}</span>
                              <span className="flex items-center gap-1"><Clock size={9} /> {course.duration}</span>
                            </div>
                            <div className="w-full h-[2px] bg-black/[0.06] overflow-hidden">
                              <div className="h-full bg-black/30 transition-all" style={{ width: `${progress}%` }} />
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {registeredWorkshopData.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-black font-bold text-base">即将到来的工作坊</h2>
                      <button onClick={() => setActiveTab('workshops')} className="text-black/25 text-sm hover:text-black flex items-center gap-1 transition-colors">查看全部 <ChevronRight size={13} /></button>
                    </div>
                    <div className="space-y-2">
                      {registeredWorkshopData.slice(0, 2).map(({ workshop, workshopId }) => workshop && (
                        <div key={workshopId} className="flex items-center gap-4 p-4 border border-black/[0.04] rounded-lg">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-black text-sm font-semibold">{workshop.title}</h3>
                              <span className="text-black/20 text-[10px] tracking-wider uppercase border border-black/[0.06] px-2 py-0.5 rounded flex-shrink-0">已报名</span>
                            </div>
                            <div className="flex gap-3 mt-1.5 text-black/20 text-xs">
                              <span className="flex items-center gap-1"><Calendar size={9} />{workshop.date}</span>
                              <span className="flex items-center gap-1"><MapPin size={9} />{workshop.location}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'courses' && (
              <div>
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-black/[0.06]">
                  <h2 className="text-black text-xl font-bold tracking-tight">我的课程</h2>
                  <Link to="/courses" className="text-black/25 text-sm hover:text-black transition-colors flex items-center gap-1"><BookOpen size={13} /> 继续探索</Link>
                </div>
                {enrolledCourseData.length === 0 ? (
                  <div className="py-20 text-center">
                    <h3 className="text-black font-medium text-base mb-2">还没有报名任何课程</h3>
                    <p className="text-black/25 text-sm mb-6">开启你的 AI 学习旅程</p>
                    <Link to="/courses" className="px-5 py-2 bg-black text-white text-sm font-medium rounded-full">浏览课程</Link>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {inProgressCourses.length > 0 && (
                      <div>
                        <h3 className="text-black/20 text-xs font-medium tracking-wider uppercase mb-3">学习中</h3>
                        <div className="space-y-2">
                          {inProgressCourses.map(({ course, progress, courseId }) => course && (
                            <Link key={courseId} to={`/courses/${courseId}`} className="group flex items-center gap-4 p-5 border border-black/[0.04] rounded-lg hover:border-black/[0.08] transition-all">
                              <span className="text-2xl flex-shrink-0">{course.icon}</span>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-0.5">
                                  <h3 className="text-black font-semibold truncate">{course.title}</h3>
                                  <span className="text-black/25 text-sm ml-4 flex-shrink-0">{progress}%</span>
                                </div>
                                <p className="text-black/20 text-xs mb-3">{course.category} · {course.level} · {course.duration}</p>
                                <div className="w-full h-[2px] bg-black/[0.06] overflow-hidden">
                                  <div className="h-full bg-black/30" style={{ width: `${progress}%` }} />
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                    {completedCourses.length > 0 && (
                      <div>
                        <h3 className="text-black/20 text-xs font-medium tracking-wider uppercase mb-3 mt-6">已完成</h3>
                        <div className="space-y-2">
                          {completedCourses.map(({ course, courseId }) => course && (
                            <div key={courseId} className="flex items-center gap-4 p-5 border border-black/[0.04] rounded-lg opacity-60">
                              <span className="text-2xl flex-shrink-0">{course.icon}</span>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-0.5">
                                  <h3 className="text-black font-semibold truncate">{course.title}</h3>
                                  {user.certificates.includes(courseId) && <Award size={12} className="text-black/20 flex-shrink-0" />}
                                </div>
                                <p className="text-black/20 text-xs">{course.category}</p>
                              </div>
                              <span className="text-black/20 text-xs flex-shrink-0">✓ 已完成</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'workshops' && (
              <div>
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-black/[0.06]">
                  <h2 className="text-black text-xl font-bold tracking-tight">我的工作坊</h2>
                  <Link to="/workshops" className="text-black/25 text-sm hover:text-black transition-colors flex items-center gap-1"><Calendar size={13} /> 报名更多</Link>
                </div>
                {registeredWorkshopData.length === 0 ? (
                  <div className="py-20 text-center">
                    <h3 className="text-black font-medium text-base mb-2">还没有报名任何工作坊</h3>
                    <p className="text-black/25 text-sm mb-6">报名线下工作坊，动手实践 AI</p>
                    <Link to="/workshops" className="px-5 py-2 bg-black text-white text-sm font-medium rounded-full">浏览工作坊</Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {registeredWorkshopData.map(({ workshop, workshopId, registeredAt }) => workshop && (
                      <div key={workshopId} className="p-6 border border-black/[0.04] rounded-lg">
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div>
                            <h3 className="text-black font-bold text-base mb-0.5">{workshop.title}</h3>
                            <p className="text-black/25 text-sm">{workshop.subtitle}</p>
                          </div>
                          <span className="text-black/20 text-[10px] tracking-wider uppercase border border-black/[0.06] px-2 py-0.5 rounded flex-shrink-0">已报名 ✓</span>
                        </div>
                        <div className="flex flex-wrap gap-4 text-black/25 text-xs mb-3">
                          <span className="flex items-center gap-1"><Calendar size={10} />{workshop.date}</span>
                          <span className="flex items-center gap-1"><Clock size={10} />{workshop.time}</span>
                          <span className="flex items-center gap-1"><MapPin size={10} />{workshop.location}</span>
                        </div>
                        <div className="flex flex-wrap gap-2 pt-3 border-t border-black/[0.04]">
                          {workshop.tags.map(tag => <span key={tag} className="text-[10px] px-2 py-0.5 border border-black/[0.04] text-black/20 rounded">{tag}</span>)}
                          <span className="ml-auto text-black/15 text-xs">报名于 {registeredAt}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  );
}
