import { useState } from 'react';
import { Search, SlidersHorizontal, X, Award } from 'lucide-react';
import { courses, type CourseCategory, type CourseLevel } from '../data/courses';
import CourseCard from '../components/CourseCard';
import { useAuth } from '../context/useAuth';

const tabs = [
  { label: '产品经理', categories: ['Product Management'] as CourseCategory[] },
  { label: '运营市场', categories: ['Marketing & Growth'] as CourseCategory[] },
  { label: '研发算法', categories: ['Engineering', 'Data & Analytics'] as CourseCategory[] },
  { label: '专业职能', categories: ['HR & Talent', 'Customer Success', 'Finance & Operations'] as CourseCategory[] },
  { label: '设计美学', categories: ['Leadership'] as CourseCategory[] },
];

const levels: CourseLevel[] = ['Beginner', 'Intermediate', 'Advanced'];
const levelLabels: Record<CourseLevel, string> = {
  Beginner: '入门',
  Intermediate: '进阶',
  Advanced: '高阶',
};

export default function CoursesPage() {
  const [search, setSearch] = useState('');
  const [selectedTab, setSelectedTab] = useState<string | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<CourseLevel | null>(null);
  const [certOnly, setCertOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const { user } = useAuth();

  const activeCategories: CourseCategory[] = selectedTab
    ? (tabs.find(t => t.label === selectedTab)?.categories ?? [])
    : [];

  const filtered = courses.filter(c => {
    if (search && !c.title.toLowerCase().includes(search.toLowerCase()) &&
        !c.description.toLowerCase().includes(search.toLowerCase()) &&
        !c.category.toLowerCase().includes(search.toLowerCase())) return false;
    if (activeCategories.length > 0 && !activeCategories.includes(c.category)) return false;
    if (selectedLevel && c.level !== selectedLevel) return false;
    if (certOnly && !c.certificate) return false;
    return true;
  });

  const clearFilters = () => {
    setSearch('');
    setSelectedTab(null);
    setSelectedLevel(null);
    setCertOnly(false);
  };

  const hasFilters = search || selectedTab || selectedLevel || certOnly;

  return (
    <div className="min-h-screen bg-white pt-16">
      <section className="py-16 border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <p className="text-black/15 text-xs font-medium tracking-[0.3em] uppercase mb-4">AI Academy</p>
          <h1 className="text-4xl sm:text-5xl font-black text-black tracking-tighter mb-3">
            按职能学习
          </h1>
          <p className="text-black/35 text-base max-w-lg">
            专为不同职能角色设计的 AI 课程，让你不只是学会 AI，而是真正用好 AI。
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-10">
        {/* Tabs */}
        <div className="flex gap-1 overflow-x-auto pb-2 mb-8">
          <button
            onClick={() => setSelectedTab(null)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm transition-all ${
              !selectedTab ? 'bg-black text-white font-medium' : 'text-black/30 hover:text-black'
            }`}
          >
            全部课程
          </button>
          {tabs.map(tab => (
            <button
              key={tab.label}
              onClick={() => setSelectedTab(selectedTab === tab.label ? null : tab.label)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm transition-all ${
                selectedTab === tab.label ? 'bg-black text-white font-medium' : 'text-black/30 hover:text-black'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search + Filter */}
        <div className="flex gap-3 mb-8">
          <div className="flex-1 relative">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-black/15" />
            <input
              type="text"
              placeholder="搜索课程..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-transparent border border-black/[0.08] focus:border-black/20 rounded-lg text-black placeholder:text-black/20 text-sm outline-none transition-colors"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-black/20 hover:text-black transition-colors">
                <X size={14} />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-3 rounded-lg text-sm border transition-all ${
              showFilters || selectedLevel || certOnly
                ? 'border-black/20 text-black' : 'border-black/[0.08] text-black/30 hover:text-black hover:border-black/15'
            }`}
          >
            <SlidersHorizontal size={14} />
            筛选
          </button>
          {hasFilters && (
            <button onClick={clearFilters} className="px-4 py-3 rounded-lg text-sm text-black/20 hover:text-black transition-colors">
              清除
            </button>
          )}
        </div>

        {showFilters && (
          <div className="mb-8 p-5 border border-black/[0.06] rounded-lg">
            <div className="flex flex-wrap gap-6">
              <div>
                <p className="text-black/25 text-xs font-medium tracking-wider uppercase mb-3">难度等级</p>
                <div className="flex gap-2">
                  {levels.map(level => (
                    <button
                      key={level}
                      onClick={() => setSelectedLevel(selectedLevel === level ? null : level)}
                      className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                        selectedLevel === level ? 'bg-black text-white font-medium' : 'text-black/30 hover:text-black border border-black/[0.06]'
                      }`}
                    >
                      {levelLabels[level]}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-black/25 text-xs font-medium tracking-wider uppercase mb-3">证书</p>
                <button
                  onClick={() => setCertOnly(!certOnly)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs transition-all ${
                    certOnly ? 'bg-black text-white font-medium' : 'text-black/30 hover:text-black border border-black/[0.06]'
                  }`}
                >
                  <Award size={11} />
                  仅显示有证书课程
                </button>
              </div>
            </div>
          </div>
        )}

        <p className="text-black/20 text-sm mb-6">
          共找到 <strong className="text-black/50">{filtered.length}</strong> 门课程
          {selectedTab && <span className="text-black/35 ml-1">· {selectedTab}</span>}
        </p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map(course => {
              const enrolled = user?.enrolledCourses.find(e => e.courseId === course.id);
              return (
                <CourseCard key={course.id} course={course} variant="default" enrolled={!!enrolled} progress={enrolled?.progress} />
              );
            })}
          </div>
        ) : (
          <div className="py-24 text-center">
            <h3 className="text-black font-medium text-lg mb-2">未找到匹配课程</h3>
            <p className="text-black/25 mb-6 text-sm">请调整搜索词或筛选条件</p>
            <button onClick={clearFilters} className="px-5 py-2 bg-black text-white text-sm font-medium rounded-full hover:bg-black/85 transition-colors">
              清除全部筛选
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
