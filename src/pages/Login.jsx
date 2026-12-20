import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { Mail, Lock, LogIn, ChevronRight, Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    const result = await login(email.trim(), password);

    if (result.success) {
      toast.success('Welcome back!', { id: 'login-status' });
      navigate('/dashboard');
    } else {
      setErrorMsg(result.message);
      toast.error(result.message, { id: 'login-status' });
    }

    setIsSubmitting(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <div className="w-full max-w-md card">
        <div className="text-center mb-10">
          <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-xl shadow-primary-500/30">
            <LogIn className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-display font-bold">Welcome Back</h1>
          <p className="text-slate-500 mt-2">Sign in to track your progress</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 text-sm font-medium space-y-2">
              <p>{errorMsg}</p>
              {errorMsg.toLowerCase().includes('password') && (
                <Link
                  to="/forgot-password"
                  state={{ email: email.trim() }}
                  className="inline-block text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline"
                >
                  Set New Password →
                </Link>
              )}
            </div>
          )}

          <div>
            <label htmlFor="login-email" className="block text-sm font-semibold mb-2 ml-1">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors w-5 h-5" />
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="input-field pl-12"
                required
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2 ml-1 mr-1">
              <label htmlFor="login-password" className="block text-sm font-semibold">Password</label>
              <Link
                to="/forgot-password"
                state={{ email: email.trim() }}
                className="text-xs font-semibold text-primary-600 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors w-5 h-5" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input-field pl-12 pr-12"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                title={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary-500 focus:text-primary-500 focus:outline-none transition-colors p-1 rounded-lg"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full btn-primary py-4 flex items-center justify-center gap-2 group disabled:opacity-70"
          >
            {isSubmitting ? 'Signing in...' : 'Sign In'}
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="text-center mt-8 text-slate-500">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="text-primary-600 font-bold hover:underline">
            Register Now
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
