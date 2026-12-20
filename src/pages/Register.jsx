import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { Mail, Lock, User, UserPlus, ChevronRight, Calendar, Eye, EyeOff, LogIn, KeyRound } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    dateOfBirth: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [accountExists, setAccountExists] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const { name, email, password, dateOfBirth } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (e.target.name === 'email') {
      setAccountExists(false);
      setErrorMsg('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setAccountExists(false);
    setIsSubmitting(true);

    const trimmedEmail = email.trim();
    const result = await register(name.trim(), trimmedEmail, password, dateOfBirth);

    if (result.success) {
      toast.success('Account created successfully!', { id: 'register-status' });
      navigate('/dashboard');
    } else {
      const isDuplicate = result.message?.toLowerCase().includes('already exists');
      setAccountExists(isDuplicate);
      setErrorMsg(
        isDuplicate
          ? `An account with "${trimmedEmail}" already exists. You cannot register the same email twice — please sign in or reset your password instead.`
          : result.message
      );
      toast.error(
        isDuplicate ? 'Email already registered. Sign in or reset password.' : result.message,
        { id: 'register-status' }
      );
    }

    setIsSubmitting(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <div className="w-full max-w-md card">
        <div className="text-center mb-10">
          <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-xl shadow-primary-500/30">
            <UserPlus className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-display font-bold">Start Your Journey</h1>
          <p className="text-slate-500 mt-2">Create an account to track your health metrics</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {errorMsg && (
            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 text-sm font-medium space-y-3">
              <p>{errorMsg}</p>
              {accountExists && (
                <div className="flex flex-wrap gap-2">
                  <Link
                    to="/login"
                    state={{ email: email.trim() }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-600 text-white text-xs font-bold hover:bg-primary-500 transition-colors"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    Login Instead
                  </Link>
                  <Link
                    to="/forgot-password"
                    state={{ email: email.trim(), dateOfBirth }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 text-primary-600 dark:text-primary-400 border border-primary-300 dark:border-primary-800 text-xs font-bold hover:bg-primary-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    Set New Password
                  </Link>
                </div>
              )}
            </div>
          )}

          <div>
            <label htmlFor="register-name" className="block text-sm font-semibold mb-2 ml-1">Full Name</label>
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors w-5 h-5" />
              <input
                id="register-name"
                type="text"
                name="name"
                value={name}
                onChange={onChange}
                placeholder="John Doe"
                className="input-field pl-12"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="register-email" className="block text-sm font-semibold mb-2 ml-1">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors w-5 h-5" />
              <input
                id="register-email"
                type="email"
                name="email"
                value={email}
                onChange={onChange}
                placeholder="name@example.com"
                className="input-field pl-12"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="register-password" className="block text-sm font-semibold mb-2 ml-1">Password</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors w-5 h-5" />
              <input
                id="register-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={password}
                onChange={onChange}
                placeholder="••••••••"
                className="input-field pl-12 pr-12"
                required
                minLength={6}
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

          <div>
            <label htmlFor="register-dob" className="block text-sm font-semibold mb-2 ml-1">Date of Birth</label>
            <div className="relative group">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors w-5 h-5" />
              <input
                id="register-dob"
                type="date"
                name="dateOfBirth"
                value={dateOfBirth}
                onChange={onChange}
                max={new Date().toISOString().split('T')[0]}
                className="input-field pl-12"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full btn-primary py-4 flex items-center justify-center gap-2 group disabled:opacity-70"
          >
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="text-center mt-8 text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-600 font-bold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
