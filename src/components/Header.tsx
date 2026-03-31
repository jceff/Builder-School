import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, BookOpen } from 'lucide-react';
import { useAuth } from '../context/useAuth';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    navigate('/');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-black/[0.06]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-16">

          <Link to="/" className="text-black font-black text-lg tracking-tight">
            Builder School
          </Link>

          {/* No nav tabs — removed per feedback */}

          <div className="flex items-center gap-4">
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 text-black/50 hover:text-black transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-[#ff2442] flex items-center justify-center text-white text-xs font-bold">
                    {user.avatar}
                  </div>
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-12 w-52 bg-white border border-black/[0.08] rounded-lg shadow-lg overflow-hidden">
                    <div className="px-4 py-3 border-b border-black/[0.06]">
                      <p className="text-black text-sm font-semibold">{user.name}</p>
                      <p className="text-black/30 text-xs">{user.email}</p>
                    </div>
                    <div className="p-1">
                      <Link to="/dashboard" onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-md text-black/40 hover:text-black hover:bg-black/[0.03] text-sm transition-colors">
                        <BookOpen size={14} /> 学习记录
                      </Link>
                      <Link to="/admin" onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-md text-black/40 hover:text-black hover:bg-black/[0.03] text-sm transition-colors">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                        后台管理
                      </Link>
                      <button onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-black/25 hover:text-black hover:bg-black/[0.03] text-sm transition-colors">
                        <LogOut size={14} /> 退出登录
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="px-5 py-1.5 text-sm font-medium text-white bg-black hover:bg-black/85 rounded-full transition-colors">
                登录
              </Link>
            )}

            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-1.5 text-black/35 hover:text-black transition-colors">
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-black/[0.06] px-6 py-5">
          {!isAuthenticated ? (
            <Link to="/login" onClick={() => setMenuOpen(false)} className="block text-center py-2.5 text-sm font-medium text-white bg-black rounded-full">
              登录
            </Link>
          ) : (
            <div className="space-y-1">
              <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="block px-3 py-3 text-sm text-black/40 hover:text-black">学习记录</Link>
              <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="block w-full text-left px-3 py-3 text-sm text-black/25 hover:text-black">退出登录</button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
