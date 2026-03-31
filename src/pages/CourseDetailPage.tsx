// TODO [迭代]: 课程详情页目前为 v1 简版（展示课程信息 + 报名）。
// 后续迭代需要实现：视频播放器、课程大纲章节展开、Lesson 进度更新、讲师介绍卡片。
// 排期前请与启山确认详情页的交互设计稿。

import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, BookOpen, Star, Award, Users, CheckCircle } from 'lucide-react';
import { getCourseById } from '../data/courses';
import { useAuth } from '../context/useAuth';

const levelLabel: Record<string, string> = {
  Beginner: '入门',
  Intermediate: '进阶',
  Advanced: '高阶',
};

export default function CourseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated, enrollCourse } = useAuth();

  const course = id ? getCourseById(id) : undefined;

  if (!course) {
    return (
      <div className="min-h-screen bg-white pt-16 flex flex-col items-center justify-center gap-6">
        <p className="text-black/30 text-sm">找不到该课程</p>
        <Link
          to="/courses"
          className="flex items-center gap-2 text-sm text-black hover:opacity-60 transition-opacity"
        >
          <ArrowLeft size={14} /> 返回课程列表
        </Link>
      </div>
    );
  }

  const enrolled = user?.enrolledCourses.find(e => e.courseId === course.id);
  const progress = enrolled?.progress ?? 0;

  const handleEnroll = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    enrollCourse(course.id);
  };

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Back nav */}
      <div className="border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-4">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-sm text-black/30 hover:text-black transition-colors"
          >
            <ArrowLeft size={14} /> 课程列表
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="py-16 border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[10px] text-black/25 font-medium tracking-[0.2em] uppercase border border-black/[0.06] px-2 py-0.5 rounded">
                {course.category}
              </span>
              <span className="text-[10px] text-black/20 tracking-[0.2em] uppercase">
                {levelLabel[course.level] ?? course.level}
              </span>
              {course.certificate && (
                <span className="flex items-center gap-1 text-[10px] text-black/25 tracking-[0.2em] uppercase border border-black/[0.06] px-2 py-0.5 rounded">
                  <Award size={9} /> 含证书
                </span>
              )}
            </div>

            <div className="flex items-start gap-5 mb-6">
              <span className="text-5xl leading-none mt-1">{course.icon}</span>
              <div>
                <h1 className="text-4xl sm:text-5xl font-black text-black tracking-tighter leading-none mb-3">
                  {course.title}
                </h1>
                <p className="text-black/40 text-lg font-light">{course.subtitle}</p>
              </div>
            </div>

            <p className="text-black/50 text-base leading-relaxed mb-8 max-w-xl">
              {course.description}
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-black/30 mb-8">
              <span className="flex items-center gap-1.5">
                <Star size={13} fill="currentColor" className="text-black/40" />
                <strong className="text-black/60">{course.rating}</strong>
              </span>
              <span className="flex items-center gap-1.5">
                <Users size={13} />
                {course.enrolled.toLocaleString()} 人已报名
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={13} />
                {course.duration}
              </span>
              <span className="flex items-center gap-1.5">
                <BookOpen size={13} />
                {course.lessons} 节课
              </span>
            </div>

            {/* CTA */}
            {enrolled ? (
              <div className="flex items-center gap-4">
                <div className="flex-1 max-w-xs">
                  <div className="flex justify-between text-xs text-black/30 mb-1.5">
                    <span>学习进度</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="w-full h-[3px] bg-black/[0.06] overflow-hidden rounded-full">
                    <div
                      className="h-full bg-black/40 transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
                <Link
                  to="/dashboard"
                  className="px-6 py-2.5 text-sm font-medium text-white bg-black hover:bg-black/85 rounded-full transition-colors"
                >
                  {progress === 100 ? '查看证书' : '继续学习'}
                </Link>
              </div>
            ) : (
              <button
                onClick={handleEnroll}
                className="px-8 py-3 text-sm font-medium text-white bg-black hover:bg-black/85 rounded-full transition-colors"
              >
                立即报名
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Course info grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Tags + Instructor */}
            <div className="lg:col-span-2 space-y-10">
              {/* Tags */}
              <div>
                <h2 className="text-black font-bold text-base mb-4">涵盖技能</h2>
                <div className="flex flex-wrap gap-2">
                  {course.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs text-black/40 border border-black/[0.08] rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* What you'll learn — placeholder */}
              <div>
                <h2 className="text-black font-bold text-base mb-4">你将学到</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    `掌握 ${course.tags[0] ?? 'AI'} 的核心工作流`,
                    '将 AI 工具融入你的日常工作',
                    '通过真实案例理解最佳实践',
                    '完成后获得可分享的技能证书',
                  ].map(item => (
                    <div key={item} className="flex items-start gap-2.5 text-sm text-black/50">
                      <CheckCircle size={14} className="text-black/20 mt-0.5 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Lesson list placeholder */}
              <div>
                <h2 className="text-black font-bold text-base mb-4">
                  课程大纲
                  <span className="text-black/20 text-sm font-normal ml-2">{course.lessons} 节</span>
                </h2>
                {/* TODO [迭代]: 接入真实 lesson 数据后替换此占位列表 */}
                <div className="space-y-0 border border-black/[0.06] rounded-lg overflow-hidden">
                  {Array.from({ length: Math.min(course.lessons, 6) }, (_, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 px-5 py-4 border-b border-black/[0.04] last:border-0"
                    >
                      <span className="text-black/10 text-xs font-mono w-5 flex-shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="h-3 bg-black/[0.04] rounded w-2/3" />
                      </div>
                      <div className="flex items-center gap-1 text-black/15 text-xs">
                        <Clock size={10} />
                        <span>~20 min</span>
                      </div>
                      {enrolled && (enrolled.completedLessons ?? []).includes(i + 1) && (
                        <CheckCircle size={12} className="text-black/20 flex-shrink-0" />
                      )}
                    </div>
                  ))}
                  {course.lessons > 6 && (
                    <div className="px-5 py-4 text-black/20 text-xs text-center">
                      + {course.lessons - 6} 节更多内容（报名后解锁）
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Instructor card */}
            <aside className="space-y-6">
              <div className="p-6 border border-black/[0.06] rounded-lg">
                <h2 className="text-black font-bold text-sm mb-5">讲师</h2>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-black/[0.04] flex items-center justify-center text-black font-bold text-base flex-shrink-0">
                    {course.instructor.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-black font-semibold text-sm">{course.instructor}</p>
                    <p className="text-black/30 text-xs">{course.instructorRole}</p>
                  </div>
                </div>
              </div>

              {/* Quick facts */}
              <div className="p-6 border border-black/[0.06] rounded-lg space-y-4">
                <h2 className="text-black font-bold text-sm">课程详情</h2>
                {[
                  { label: '难度', value: levelLabel[course.level] ?? course.level },
                  { label: '总时长', value: course.duration },
                  { label: '课节数', value: `${course.lessons} 节` },
                  { label: '证书', value: course.certificate ? '完成后颁发' : '无' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-black/25">{label}</span>
                    <span className="text-black/60 font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </aside>

          </div>
        </div>
      </section>
    </div>
  );
}
