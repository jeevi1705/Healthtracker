import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Activity, Menu, X, Moon, Sun, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const handleLogout = () => {
    setIsMenuOpen(false);
    logout();
    navigate('/');
  };

  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : 'U';

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-3">
        <div className="max-w-7xl mx-auto glass rounded-2xl px-6 py-3 flex items-center justify-between transition-all duration-300">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 group">
            <div className="p-2 gradient-bg rounded-xl shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform duration-300">
              <Activity className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-display font-bold gradient-text">HealthFlow</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {user ? (
              <>
                <Link to="/dashboard" className="font-medium hover:text-primary-500 transition-colors">Dashboard</Link>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setIsDark((prev) => !prev)}
                    aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                    title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                    className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                  </button>
                  <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800"></div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-sm font-semibold">{user.name}</p>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="text-xs text-slate-500 hover:text-red-500 transition-colors inline-flex items-center gap-1"
                      >
                        <LogOut className="w-3 h-3" />
                        Logout
                      </button>
                    </div>
                    <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white font-bold text-lg shadow-md">
                      {userInitial}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsDark((prev) => !prev)}
                  aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                  title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                  className="p-2 mr-4 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors"
                >
                  {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
                <Link to="/login" className="font-medium hover:text-primary-500 transition-colors">Login</Link>
                <Link to="/register" className="btn-primary">Get Started</Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="md:hidden mt-2 glass rounded-2xl p-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-300">
            {user ? (
              <>
                <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="font-medium hover:text-primary-500 transition-colors">Dashboard</Link>
                <hr className="border-slate-200 dark:border-slate-800" />
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white font-bold shadow-md">
                    {userInitial}
                  </div>
                  <div>
                    <p className="font-semibold">{user.name}</p>
                    <button type="button" onClick={handleLogout} className="text-sm text-red-500 hover:underline inline-flex items-center gap-1">
                      <LogOut className="w-3.5 h-3.5" />
                      Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setIsMenuOpen(false)} className="font-medium hover:text-primary-500 transition-colors">Login</Link>
                <Link to="/register" onClick={() => setIsMenuOpen(false)} className="btn-primary text-center">Get Started</Link>
              </>
            )}
          </div>
        )}
      </nav>
      {/* Spacer for fixed navbar */}
      <div className="h-20 md:h-28"></div>
    </>
  );
};

export default Navbar;
