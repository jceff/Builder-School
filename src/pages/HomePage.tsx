import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { getFeaturedCourses } from '../data/courses';
import { getFeaturedWorkshops } from '../data/workshops';
import CourseCard from '../components/CourseCard';

export default function HomePage() {
  const featuredCourses = getFeaturedCourses();
  const featuredWorkshops = getFeaturedWorkshops();

  return (
    <div className="min-h-screen bg-white">

      {/* HERO */}
      <section className="relative pt-32 pb-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-black/25 text-xs font-medium tracking-[0.3em] uppercase mb-8">
              小红书人专属的 AI Enable 平台
            </p>

            <h1 className="text-6xl sm:text-7xl lg:text-[5.5rem] font-black tracking-tighter leading-none mb-6">
              Builder School
            </h1>

            <p className="text-xl sm:text-2xl font-light text-black/40 tracking-wide mb-4">
              cowork with AI
            </p>

            <p className="text-black/30 text-sm leading-relaxed max-w-md mb-12 italic">
              "Master the AI core skills that fit your role.
              Change the way you work from day one."
            </p>

            <div className="flex items-center gap-6">
              <Link
                to="/courses"
                className="flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-black hover:bg-black/85 rounded-full transition-colors"
              >
                AI Academy
                <ArrowRight size={14} />
              </Link>
              <Link
                to="/workshops"
                className="flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors"
              >
                AI Builders Workshop
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* NUMBERED SECTIONS */}
      <section className="border-t border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-20">

            {/* LEFT: Courses — show 2 */}
            <div className="py-16 lg:py-20 lg:border-r lg:border-black/[0.06] lg:pr-16">
              <div className="flex items-baseline gap-4 mb-10">
                <span className="text-black/[0.06] text-5xl font-black tracking-tighter">01</span>
                <div>
                  <h2 className="text-black font-bold text-xl tracking-tight">AI Academy</h2>
                  <p className="text-black/30 text-sm mt-1">按职能学习 AI 核心技能</p>
                </div>
              </div>

              <div className="space-y-0">
                {featuredCourses.slice(0, 2).map(course => (
                  <CourseCard key={course.id} course={course} variant="featured" />
                ))}
              </div>

              <Link
                to="/courses"
                className="mt-8 inline-flex items-center gap-2 text-sm text-black/30 hover:text-black transition-colors"
              >
                查看全部课程
                <ArrowRight size={13} />
              </Link>
            </div>

            {/* RIGHT: Workshops — show 2 */}
            <div className="py-16 lg:py-20 border-t lg:border-t-0 border-black/[0.06]">
              <div className="flex items-baseline gap-4 mb-10">
                <span className="text-black/[0.06] text-5xl font-black tracking-tighter">02</span>
                <div>
                  <h2 className="text-black font-bold text-xl tracking-tight">AI Builders Workshop</h2>
                  <p className="text-black/30 text-sm mt-1">Hands-on 实践工作坊</p>
                </div>
              </div>

              <div className="space-y-6">
                {featuredWorkshops.slice(0, 2).map(workshop => (
                  <div key={workshop.id} className="group py-6 border-b border-black/[0.04]">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-[10px] text-black/30 font-medium tracking-wider uppercase border border-black/[0.06] px-2 py-0.5 rounded">
                        {workshop.status === 'Open' || workshop.status === 'Almost Full' ? '报名中' :
                         workshop.status === 'Upcoming' ? '即将开放' : '报名截止'}
                      </span>
                      <span className="text-[10px] text-black/15 tracking-wider uppercase">
                        {workshop.format === 'Online' ? '线上' : workshop.format === 'Hybrid' ? '混合' : '线下'}
                      </span>
                    </div>

                    <h3 className="text-black font-semibold text-base mb-2 group-hover:opacity-60 transition-opacity">
                      {workshop.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-black/30 text-xs mb-4">
                      <span>{workshop.date}</span>
                      <span>{workshop.location}</span>
                      <span className="text-black/40 font-medium">{workshop.facilitator}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-black/35 text-sm">
                        <span className="text-black/20 text-xs mr-1">Token</span>
                        <strong>${workshop.token}</strong>
                      </span>
                      <a
                        href={workshop.registrationUrl}
                        onClick={e => e.preventDefault()}
                        className="flex items-center gap-1.5 text-xs text-black/30 hover:text-black transition-colors"
                      >
                        立即报名 <ExternalLink size={10} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to="/workshops"
                className="mt-8 inline-flex items-center gap-2 text-sm text-black/30 hover:text-black transition-colors"
              >
                查看全部工作坊
                <ArrowRight size={13} />
              </Link>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
