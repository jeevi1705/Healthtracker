import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { Mail, Lock, Calendar, KeyRound, ChevronRight, Eye, EyeOff, ArrowLeft } from 'lucide-react';

const ForgotPassword = () => {
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || '');
  const [dateOfBirth, setDateOfBirth] = useState(location.state?.dateOfBirth || '');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { resetPassword } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (newPassword.length < 6) {
      setErrorMsg('New password must be at least 6 characters.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMsg('Passwords do not match. Please enter the same password twice.');
      return;
    }

    setIsSubmitting(true);
    const result = await resetPassword(email.trim(), dateOfBirth, newPassword);
    setIsSubmitting(false);

    if (result.success) {
      toast.success(result.message || 'Password updated successfully!', { id: 'reset-status' });
      navigate('/login', { state: { email: email.trim() } });
    } else {
      setErrorMsg(result.message);
      toast.error(result.message, { id: 'reset-status' });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <div className="w-full max-w-md card">
        <div className="text-center mb-8">
          <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-xl shadow-primary-500/30">
            <KeyRound className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-display font-bold">Set New Password</h1>
          <p className="text-slate-500 mt-2">Enter your email and choose a new password</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 text-sm font-medium">
              {errorMsg}
            </div>
          )}

          <div>
            <label htmlFor="reset-email" className="block text-sm font-semibold mb-2 ml-1">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors w-5 h-5" />
              <input
                id="reset-email"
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
            <label htmlFor="reset-dob" className="block text-sm font-semibold mb-2 ml-1">
              Date of Birth <span className="text-xs font-normal text-slate-400">(for account verification)</span>
            </label>
            <div className="relative group">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors w-5 h-5" />
              <input
                id="reset-dob"
                type="date"
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                max={new Date().toISOString().split('T')[0]}
                className="input-field pl-12"
              />
            </div>
            <p className="text-xs text-slate-400 mt-1.5 ml-1">
              Leave blank if your account was created without a date of birth.
            </p>
          </div>

          <div>
            <label htmlFor="reset-new-password" className="block text-sm font-semibold mb-2 ml-1">New Password</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors w-5 h-5" />
              <input
                id="reset-new-password"
                type={showPassword ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="input-field pl-12 pr-12"
                required
                minLength={6}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide passwords' : 'Show passwords'}
                title={showPassword ? 'Hide passwords' : 'Show passwords'}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary-500 focus:text-primary-500 focus:outline-none transition-colors p-1 rounded-lg"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="reset-confirm-password" className="block text-sm font-semibold mb-2 ml-1">Confirm New Password</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors w-5 h-5" />
              <input
                id="reset-confirm-password"
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className="input-field pl-12"
                required
                minLength={6}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full btn-primary py-4 flex items-center justify-center gap-2 group disabled:opacity-70"
          >
            {isSubmitting ? 'Updating Password...' : 'Save New Password'}
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="text-center mt-8 text-slate-500">
          <Link to="/login" className="inline-flex items-center gap-1.5 text-primary-600 font-bold hover:underline">
            <ArrowLeft className="w-4 h-4" />
            Back to Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
