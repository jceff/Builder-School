import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { workshops, type WorkshopFormat, type WorkshopStatus } from '../data/workshops';
import WorkshopCard from '../components/WorkshopCard';
import { useAuth } from '../context/useAuth';
import { useNavigate } from 'react-router-dom';

const formats: WorkshopFormat[] = ['In-Person', 'Online', 'Hybrid'];
const formatLabels: Record<WorkshopFormat, string> = {
  'In-Person': '线下',
  Online: '线上',
  Hybrid: '混合',
};

type StatusFilter = '报名中' | '即将开放' | '报名截止';
const statusFilters: StatusFilter[] = ['报名中', '即将开放', '报名截止'];
const statusFilterMap: Record<StatusFilter, WorkshopStatus[]> = {
  '报名中': ['Open', 'Almost Full'],
  '即将开放': ['Upcoming'],
  '报名截止': ['Waitlist'],
};

export default function WorkshopsPage() {
  const [search, setSearch] = useState('');
  const [selectedFormat, setSelectedFormat] = useState<WorkshopFormat | null>(null);
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<StatusFilter | null>(null);

  const { user, isAuthenticated, registerWorkshop } = useAuth();
  const navigate = useNavigate();

  const filtered = workshops.filter(w => {
    if (
      search &&
      !w.title.toLowerCase().includes(search.toLowerCase()) &&
      !w.description.toLowerCase().includes(search.toLowerCase())
    ) return false;
    if (selectedFormat && w.format !== selectedFormat) return false;
    if (selectedStatusFilter) {
      const allowed = statusFilterMap[selectedStatusFilter];
      if (!allowed.includes(w.status)) return false;
    }
    return true;
  });

  const handleRegister = (workshopId: string) => {
    if (!isAuthenticated) { navigate('/login'); return; }
    registerWorkshop(workshopId);
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedFormat(null);
    setSelectedStatusFilter(null);
  };
  const hasFilters = search || selectedFormat || selectedStatusFilter;
  const openCount = workshops.filter(w => w.status === 'Open' || w.status === 'Almost Full').length;

  return (
    <div className="min-h-screen bg-white pt-16">
      <section className="py-16 border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <p className="text-black/20 text-xs font-medium tracking-[0.3em] uppercase mb-4">Hands-on</p>
          <h1 className="text-4xl sm:text-5xl font-black text-black tracking-tighter mb-3">
            AI Builders Workshop
          </h1>
          <p className="text-black/40 text-base max-w-lg mb-8">
            与同伴共学，向专家实践。在真实场景中掌握 AI 工具，改变你的团队工作方式。
          </p>
          <div className="flex gap-6 text-sm text-black/30">
            <span><strong className="text-black/50">{openCount}</strong> 场正在报名</span>
            <span><strong className="text-black/50">{workshops.length}</strong> 场即将举办</span>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-10">
        {/* Search */}
        <div className="flex gap-3 mb-6">
          <div className="flex-1 relative">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-black/15" />
            <input
              type="text"
              placeholder="搜索工作坊..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-transparent border border-black/[0.08] focus:border-black/20 rounded-lg text-black placeholder:text-black/20 text-sm outline-none transition-colors"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-black/20 hover:text-black transition-colors"
              >
                <X size={14} />
              </button>
            )}
          </div>
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="px-4 py-3 text-sm text-black/20 hover:text-black transition-colors"
            >
              清除
            </button>
          )}
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          {formats.map(fmt => (
            <button
              key={fmt}
              onClick={() => setSelectedFormat(selectedFormat === fmt ? null : fmt)}
              className={`px-4 py-1.5 rounded-full text-sm transition-all ${
                selectedFormat === fmt
                  ? 'bg-black text-white font-medium'
                  : 'text-black/30 hover:text-black border border-black/[0.06]'
              }`}
            >
              {formatLabels[fmt]}
            </button>
          ))}
          <div className="w-px bg-black/[0.06] mx-1" />
          {statusFilters.map(sf => (
            <button
              key={sf}
              onClick={() => setSelectedStatusFilter(selectedStatusFilter === sf ? null : sf)}
              className={`px-4 py-1.5 rounded-full text-sm transition-all ${
                selectedStatusFilter === sf
                  ? 'bg-black text-white font-medium'
                  : 'text-black/30 hover:text-black border border-black/[0.06]'
              }`}
            >
              {sf}
            </button>
          ))}
        </div>

        <p className="text-black/20 text-sm mb-6">
          共找到 <strong className="text-black/50">{filtered.length}</strong> 场工作坊
        </p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(workshop => {
              const registered = user?.registeredWorkshops.some(r => r.workshopId === workshop.id);
              return (
                <WorkshopCard
                  key={workshop.id}
                  workshop={workshop}
                  registered={registered}
                  variant="default"
                  onRegister={() => handleRegister(workshop.id)}
                />
              );
            })}
          </div>
        ) : (
          <div className="py-24 text-center">
            <h3 className="text-black font-medium text-lg mb-2">未找到匹配的工作坊</h3>
            <p className="text-black/25 mb-6 text-sm">请调整搜索词或筛选条件</p>
            <button
              onClick={clearFilters}
              className="px-5 py-2 bg-black text-white text-sm font-medium rounded-full hover:bg-black/85 transition-colors"
            >
              清除全部筛选
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
