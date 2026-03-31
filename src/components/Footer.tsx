import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-black/[0.06]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-20">
        <blockquote className="max-w-2xl">
          <p className="text-2xl sm:text-3xl font-light text-black/60 leading-relaxed tracking-tight">
            "AI won't replace humans — but humans who cowork with AI will replace those who don't."
          </p>
          <cite className="block mt-6 text-sm text-black/20 not-italic tracking-widest uppercase">
            — Builder School
          </cite>
        </blockquote>
      </div>

      <div className="border-t border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-black/15 text-xs tracking-wide">© 2026 Builder School</p>
          <div className="flex items-center gap-6">
            <Link to="/courses" className="text-black/25 hover:text-black text-xs transition-colors">AI Academy</Link>
            <Link to="/workshops" className="text-black/25 hover:text-black text-xs transition-colors">AI Builders Workshop</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
