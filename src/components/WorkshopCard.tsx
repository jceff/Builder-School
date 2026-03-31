import { Link } from 'react-router-dom';
import { Calendar, MapPin, Clock, Users, ExternalLink, User } from 'lucide-react';
import type { Workshop } from '../data/workshops';

interface WorkshopCardProps {
  workshop: Workshop;
  registered?: boolean;
  variant?: 'default' | 'featured' | 'compact';
  onRegister?: () => void;
}

const statusLabel: Record<string, string> = {
  Open: '报名中',
  'Almost Full': '报名中',
  Waitlist: '报名截止',
  Upcoming: '即将开放',
};

const formatLabel: Record<string, string> = {
  'In-Person': '线下',
  Online: '线上',
  Hybrid: '混合',
};

function SeatsBar({ workshop }: { workshop: Workshop }) {
  const pct = Math.round(((workshop.seats - workshop.seatsLeft) / workshop.seats) * 100);
  return (
    <div className="mb-5">
      <div className="flex justify-between text-xs text-black/30 mb-2">
        <span className="flex items-center gap-1">
          <Users size={10} />
          线下剩余 <strong className="text-black/50">{workshop.seatsLeft}</strong> 席
        </span>
        <span>{workshop.seats - workshop.seatsLeft}/{workshop.seats}</span>
      </div>
      <div className="w-full h-[2px] bg-black/[0.06] overflow-hidden">
        <div className="h-full bg-black/25 transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export default function WorkshopCard({ workshop, registered, variant = 'default', onRegister }: WorkshopCardProps) {
  const status = statusLabel[workshop.status] ?? workshop.status;

  if (variant === 'featured') {
    return (
      <div className="group flex flex-col p-6 border border-black/[0.06] rounded-lg hover:border-black/[0.12] transition-all duration-300">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-[10px] text-black/35 font-medium tracking-wider uppercase border border-black/[0.08] px-2 py-0.5 rounded">
            {status}
          </span>
          <span className="text-[10px] text-black/20 tracking-wider uppercase">
            {formatLabel[workshop.format]}
          </span>
        </div>

        <h3 className="text-black font-bold text-lg leading-snug mb-1">{workshop.title}</h3>
        <p className="text-black/35 text-sm mb-3">{workshop.subtitle}</p>
        <p className="text-black/25 text-sm leading-relaxed flex-1 mb-5 line-clamp-3">{workshop.description}</p>

        {workshop.format !== 'Online' && <SeatsBar workshop={workshop} />}

        <div className="flex flex-col gap-1.5 text-xs text-black/30 mb-5">
          <div className="flex items-center gap-1.5">
            <User size={10} className="text-black/15" />
            <span className="text-black/50 font-medium">{workshop.facilitator}</span>
            <span className="text-black/10">·</span>
            <span>{workshop.facilitatorRole}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="flex items-center gap-1"><Calendar size={10} />{workshop.date}</span>
            <span className="flex items-center gap-1"><Clock size={10} />{workshop.duration}</span>
            <span className="flex items-center gap-1"><MapPin size={10} />{workshop.location}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-black/[0.04]">
          <div className="text-black/40 text-sm">
            <span className="text-black/20 text-xs mr-1">Token</span>
            <strong>${workshop.token}</strong>
          </div>
          {registered ? (
            <span className="text-xs text-black/30 border border-black/[0.08] px-3 py-1.5 rounded">已报名 ✓</span>
          ) : (
            <a
              href={workshop.registrationUrl}
              onClick={(e) => { e.preventDefault(); onRegister?.(); }}
              className="flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium text-white bg-black hover:bg-black/85 rounded-full transition-colors"
            >
              立即报名
              <ExternalLink size={11} />
            </a>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-4 py-4 border-b border-black/[0.04] hover:opacity-60 transition-opacity">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <h4 className="text-black text-sm font-medium truncate">{workshop.title}</h4>
            <span className="text-[10px] text-black/25 tracking-wider uppercase flex-shrink-0">{status}</span>
          </div>
          <div className="flex items-center gap-3 text-black/25 text-xs">
            <span className="flex items-center gap-1"><Calendar size={9} />{workshop.date}</span>
            <span className="flex items-center gap-1"><MapPin size={9} />{workshop.location}</span>
          </div>
        </div>
        <div className="flex-shrink-0 text-right">
          <div className="text-black/35 text-xs">Token ${workshop.token}</div>
          {registered ? (
            <span className="text-black/25 text-xs">已报名</span>
          ) : (
            <Link to="/workshops" className="text-black/40 text-xs hover:text-black transition-colors">查看 →</Link>
          )}
        </div>
      </div>
    );
  }

  // Default
  return (
    <div className="group flex flex-col p-5 border border-black/[0.06] rounded-lg hover:border-black/[0.12] transition-all duration-300">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-[10px] text-black/35 font-medium tracking-wider uppercase border border-black/[0.08] px-2 py-0.5 rounded">
          {status}
        </span>
        <span className="text-[10px] text-black/20 tracking-wider uppercase">{formatLabel[workshop.format]}</span>
      </div>

      <h3 className="text-black font-semibold text-[15px] mb-0.5">{workshop.title}</h3>
      <p className="text-black/30 text-xs mb-3">{workshop.subtitle}</p>
      <p className="text-black/25 text-sm leading-relaxed flex-1 mb-4 line-clamp-2">{workshop.description}</p>

      {workshop.format !== 'Online' && <SeatsBar workshop={workshop} />}

      <div className="flex items-center justify-between pt-3 border-t border-black/[0.04]">
        <div className="text-black/35 text-sm">
          <span className="text-black/15 text-xs mr-1">Token</span>${workshop.token}
        </div>
        {registered ? (
          <span className="text-black/30 text-xs">已报名 ✓</span>
        ) : (
          <a
            href={workshop.registrationUrl}
            onClick={(e) => { e.preventDefault(); onRegister?.(); }}
            className="text-xs font-medium text-white bg-black hover:bg-black/85 px-3 py-1 rounded-full transition-colors flex items-center gap-1"
          >
            立即报名 <ExternalLink size={10} />
          </a>
        )}
      </div>
    </div>
  );
}
