import { motion } from 'framer-motion';

const MetricCard = ({ icon: Icon, title, value, unit, trend, color, goal }) => {
  const safeValue = Number(value) || 0;
  const progress = goal ? Math.min((safeValue / goal) * 100, 100) : null;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="card flex flex-col justify-between"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-2xl ${color} text-white shadow-lg`}>
          <Icon className="w-6 h-6" />
        </div>
        {trend !== undefined && trend !== null && (
          <span className={`text-xs font-bold px-2 py-1 rounded-full ${trend > 0 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
            {trend > 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>

      <div>
        <h3 className="text-slate-500 dark:text-slate-400 font-medium text-sm mb-1">{title}</h3>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-display font-bold">{safeValue.toLocaleString()}</span>
          <span className="text-slate-400 text-sm font-medium">{unit}</span>
        </div>
      </div>

      {progress !== null && (
        <div className="mt-6">
          <div className="flex justify-between text-xs mb-2">
            <span className="text-slate-400 font-medium">Progress</span>
            <span className="text-slate-600 dark:text-slate-300 font-bold">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className={`h-full ${color} shadow-lg`}
            ></motion.div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default MetricCard;
