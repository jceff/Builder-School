import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSSOLogin = async () => {
    setLoading(true);
    try {
      const success = await login('demo@redbook.com', 'demo');
      if (success) navigate('/dashboard');
    } catch { /* ignore */ } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
      <div className="text-center max-w-sm w-full">
        <Link to="/" className="text-black font-black text-2xl tracking-tight inline-block mb-3">
          Builder School
        </Link>

        <p className="text-black/30 text-sm mb-12">
          cowork with AI
        </p>

        <button
          onClick={handleSSOLogin}
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 py-3.5 bg-[#ff2442] hover:bg-[#e61e3a] disabled:opacity-50 text-white text-sm font-bold rounded-full transition-colors shadow-sm"
        >
          {loading ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>
              RED Pass 登录
            </>
          )}
        </button>

        <p className="text-black/15 text-xs mt-8">
          使用公司 RED Pass 统一身份认证登录
        </p>
      </div>
    </div>
  );
}
