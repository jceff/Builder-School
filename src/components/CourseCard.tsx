import { Link } from 'react-router-dom';
import { Clock, BookOpen, Star, Award } from 'lucide-react';
import type { Course } from '../data/courses';

interface CourseCardProps {
  course: Course;
  enrolled?: boolean;
  progress?: number;
  variant?: 'default' | 'compact' | 'featured';
}

const levelLabel: Record<string, string> = {
  Beginner: '入门',
  Intermediate: '进阶',
  Advanced: '高阶',
};

export default function CourseCard({ course, enrolled, progress, variant = 'default' }: CourseCardProps) {
  if (variant === 'featured') {
    return (
      <Link
        to={`/courses/${course.id}`}
        className="group flex flex-col border-b border-black/[0.06] pb-8 hover:opacity-60 transition-opacity duration-300"
      >
        <div className="flex items-start justify-between mb-4">
          <span className="text-3xl">{course.icon}</span>
          <span className="text-[10px] text-black/25 font-medium tracking-wider uppercase">
            {levelLabel[course.level] ?? course.level}
          </span>
        </div>

        <h3 className="text-black font-semibold text-lg leading-snug mb-2">
          {course.title}
        </h3>
        <p className="text-black/35 text-sm leading-relaxed flex-1 mb-5 line-clamp-2">
          {course.description}
        </p>

        <div className="flex items-center gap-4 text-black/25 text-xs">
          <span className="flex items-center gap-1.5"><Clock size={11} />{course.duration}</span>
          <span className="flex items-center gap-1.5"><BookOpen size={11} />{course.lessons} lessons</span>
          <span className="flex items-center gap-1 text-black/35">
            <Star size={11} fill="currentColor" />{course.rating}
          </span>
        </div>
      </Link>
    );
  }

  if (variant === 'compact') {
    return (
      <Link
        to={`/courses/${course.id}`}
        className="group flex items-center gap-4 py-4 border-b border-black/[0.04] hover:opacity-60 transition-opacity"
      >
        <span className="text-xl flex-shrink-0">{course.icon}</span>
        <div className="flex-1 min-w-0">
          <h4 className="text-black text-sm font-medium truncate">{course.title}</h4>
          <p className="text-black/30 text-xs mt-0.5">{course.category} · {course.duration}</p>
        </div>
        {enrolled && progress !== undefined && (
          <div className="flex-shrink-0 text-right">
            <div className="text-black/35 text-xs mb-1">{progress}%</div>
            <div className="w-16 h-[2px] bg-black/[0.06] overflow-hidden">
              <div className="h-full bg-black/30" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}
      </Link>
    );
  }

  // Default
  return (
    <Link
      to={`/courses/${course.id}`}
      className="group flex flex-col p-6 border border-black/[0.06] rounded-lg hover:border-black/[0.12] transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <span className="text-2xl">{course.icon}</span>
        <div className="flex items-center gap-2">
          {course.certificate && <Award size={12} className="text-black/20" />}
          <span className="text-[10px] text-black/25 font-medium tracking-wider uppercase">
            {levelLabel[course.level] ?? course.level}
          </span>
        </div>
      </div>

      <h3 className="text-black font-semibold text-[15px] leading-snug mb-1">
        {course.title}
      </h3>
      <p className="text-black/30 text-xs mb-3">{course.category}</p>
      <p className="text-black/40 text-sm leading-relaxed flex-1 mb-5 line-clamp-2">
        {course.description}
      </p>

      {enrolled && progress !== undefined && (
        <div className="mb-4">
          <div className="flex justify-between text-xs text-black/30 mb-1.5">
            <span>进度</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-[2px] bg-black/[0.06] overflow-hidden">
            <div className="h-full bg-black/40 transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-black/[0.04]">
        <div className="flex items-center gap-4 text-black/25 text-xs">
          <span className="flex items-center gap-1"><Clock size={10} />{course.duration}</span>
          <span className="flex items-center gap-1"><BookOpen size={10} />{course.lessons}</span>
        </div>
        <span className="text-black/30 text-xs flex items-center gap-1">
          <Star size={10} fill="currentColor" />{course.rating}
        </span>
      </div>
    </Link>
  );
}
