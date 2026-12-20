import { Link } from 'react-router-dom';
import { Activity, Shield, BarChart3, Zap, Utensils, Droplets, Bed, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const FeatureCard = ({ icon: Icon, title, description, color }) => (
  <motion.div
    whileHover={{ y: -10 }}
    className="card group cursor-default"
  >
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300 ${color}`}>
      <Icon className="text-white w-7 h-7" />
    </div>
    <h3 className="text-xl font-display font-bold mb-3">{title}</h3>
    <p className="text-slate-500 dark:text-slate-400 leading-relaxed border-l-2 border-slate-100 dark:border-slate-800 pl-4">
      {description}
    </p>
  </motion.div>
);

const Landing = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-32 pb-20">
      {/* Hero Section */}
      <section className="relative pt-12 text-center md:text-left md:flex items-center gap-12 max-w-7xl mx-auto">
        <div className="md:w-1/2 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-bold text-sm tracking-wide uppercase mb-6">
              Empower Your Wellness
            </span>
            <h1 className="text-6xl md:text-7xl font-display font-bold leading-tight">
              Track Your <br />
              <span className="gradient-text">Health Evolution</span>
            </h1>
            <p className="text-xl text-slate-500 dark:text-slate-400 mt-6 leading-relaxed max-w-lg">
              Unlock your body&apos;s potential with Super Health Tracker. Monitor metrics, set ambitious goals, and see your progress in real-time.
            </p>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {user ? (
              <Link to="/dashboard" className="btn-primary flex items-center justify-center gap-2 group text-lg py-4 px-8">
                Go to Dashboard
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <>
                <Link to="/register" className="btn-primary flex items-center justify-center gap-2 group text-lg py-4 px-8">
                  Start Free Today
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/login" className="glass py-4 px-8 rounded-xl font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-center">
                  Sign In
                </Link>
              </>
            )}
          </motion.div>
        </div>

        <motion.div
          className="md:w-1/2 mt-20 md:mt-0 relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute -top-10 -left-10 w-40 h-40 gradient-bg rounded-full blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent rounded-full blur-3xl opacity-20 animate-pulse-slow"></div>

          <div className="glass rounded-[3rem] p-8 shadow-2xl relative overflow-hidden backdrop-blur-2xl border-white/30">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-slate-500 font-medium">Daily Steps</p>
                <p className="text-4xl font-bold">12,482</p>
              </div>
              <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center text-white">
                <Activity strokeWidth={3} />
              </div>
            </div>
            <div className="space-y-6">
              <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full gradient-bg w-[75%] rounded-full shadow-lg shadow-primary-500/50"></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/50 dark:bg-slate-900/50 rounded-2xl border border-white/20">
                  <p className="text-xs text-slate-500 mb-1">Calories</p>
                  <p className="text-xl font-bold">1,850 kcal</p>
                </div>
                <div className="p-4 bg-white/50 dark:bg-slate-900/50 rounded-2xl border border-white/20">
                  <p className="text-xs text-slate-500 mb-1">Sleep</p>
                  <p className="text-xl font-bold">7.5 Hours</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-7xl mx-auto px-4">
        {[
          { label: 'Users', value: '10K+', color: 'text-primary-500' },
          { label: 'Health Logs', value: '1M+', color: 'text-accent' },
          { label: 'Accuracy', value: '99.9%', color: 'text-green-500' },
          { label: 'Uptime', value: '24/7', color: 'text-orange-500' },
        ].map((stat, i) => (
          <div key={i} className="text-center group">
            <h4 className={`text-4xl font-bold mb-2 group-hover:scale-110 transition-transform ${stat.color}`}>{stat.value}</h4>
            <p className="text-slate-500 font-medium">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Master Your Metrics</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Everything you need to calibrate your healthy lifestyle in one beautifully dynamic interface.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon={Utensils}
            title="Calorie Intelligence"
            description="Log meals with precision. Track macros and understand your caloric balance daily."
            color="bg-orange-500 shadow-orange-500/20"
          />
          <FeatureCard
            icon={Zap}
            title="Activity Engine"
            description="Record workouts and steps. Visualize your energy expenditure and movement patterns."
            color="bg-primary-500 shadow-primary-500/20"
          />
          <FeatureCard
            icon={Droplets}
            title="Hydration Flow"
            description="Smart water intake tracking. Set targets and never miss a drop with reminders."
            color="bg-blue-500 shadow-blue-500/20"
          />
          <FeatureCard
            icon={Bed}
            title="Sleep Analysis"
            description="Monitor your recovery. Deep dive into sleep patterns to optimize your rest."
            color="bg-indigo-500 shadow-indigo-500/20"
          />
          <FeatureCard
            icon={BarChart3}
            title="Insight Visuals"
            description="Interactive charts give you a helicopter view of your health progress over time."
            color="bg-accent shadow-accent/20"
          />
          <FeatureCard
            icon={Shield}
            title="Data Sanctuary"
            description="Your personal health data is encrypted and secure. Privacy is our top priority."
            color="bg-green-500 shadow-green-500/20"
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="gradient-bg rounded-[2.5rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-primary-500/30">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>

          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 relative z-10">Ready to transform?</h2>
          <p className="text-white/80 text-xl max-w-2xl mx-auto mb-10 relative z-10 leading-relaxed font-medium">
            Join thousands of users who have reached their goals with Super Health Tracker.
          </p>
          <Link
            to={user ? '/dashboard' : '/register'}
            className="inline-flex items-center gap-3 bg-white text-primary-600 px-10 py-5 rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-xl hover:shadow-white/20 relative z-10"
          >
            {user ? 'Open Dashboard' : 'Get Started Now'}
            <Activity className="w-6 h-6" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Landing;
