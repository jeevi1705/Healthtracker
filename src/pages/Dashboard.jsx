import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import healthService from '../services/healthService';
import { getHealthSuggestions } from '../utils/suggestions';
import MetricCard from '../components/MetricCard';
import HealthChart from '../components/HealthChart';
import HealthForm from '../components/HealthForm';
import { Utensils, Zap, Droplets, Bed, Lightbulb, TrendingUp, Calendar, Pencil, Trash2, Check, X, Heart, Activity, Flame } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const getLocalDateKey = (value) => {
  const date = new Date(value);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const roundOneDecimal = (num) => Math.round((Number(num) || 0) * 10) / 10;

const emptyLog = {
  heartRate: 0,
  pulseRate: 0,
  stepsWalked: 0,
  runCount: 0,
  caloriesConsumed: 0,
  waterIntake: 0,
  sleepHours: 0,
};

const METRIC_OPTIONS = [
  { key: 'stepsWalked', label: 'Steps', title: 'Step Count Trends', color: '#0ea5e9' },
  { key: 'runCount', label: 'Runs', title: 'Run Count Trends', color: '#8b5cf6' },
  { key: 'heartRate', label: 'Heart Rate', title: 'Heart Rate Trends (bpm)', color: '#f43f5e' },
  { key: 'pulseRate', label: 'Pulse Rate', title: 'Pulse Rate Trends (bpm)', color: '#10b981' },
  { key: 'caloriesConsumed', label: 'Calories', title: 'Calorie Intake Trends', color: '#f97316' },
  { key: 'waterIntake', label: 'Water', title: 'Water Intake Trends', color: '#3b82f6' },
  { key: 'sleepHours', label: 'Sleep', title: 'Sleep Hours Trends', color: '#6366f1' },
];

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [healthLogs, setHealthLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [todayLog, setTodayLog] = useState(emptyLog);
  const [chartRange, setChartRange] = useState(7);
  const [activeMetric, setActiveMetric] = useState('stepsWalked');
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState(emptyLog);
  const [deletingId, setDeletingId] = useState(null);

  const fetchHealthData = useCallback(async () => {
    try {
      const data = await healthService.getHealthData();
      setHealthLogs(data);
      const todayKey = getLocalDateKey(new Date());
      const foundToday = data.find((log) => getLocalDateKey(log.date) === todayKey);
      setTodayLog(foundToday ? { ...emptyLog, ...foundToday } : emptyLog);
    } catch (error) {
      if (error.response?.status === 401) {
        toast.error('Session expired. Please log in again.');
        logout();
      } else {
        toast.error(error.response?.data?.message || 'Failed to fetch health data');
      }
    } finally {
      setLoading(false);
    }
  }, [logout]);

  useEffect(() => {
    fetchHealthData();
  }, [fetchHealthData]);

  const handleFormSubmit = async (formData) => {
    try {
      if (todayLog._id) {
        const accumulatedData = {
          // Vital readings (bpm) update to latest checked value when provided
          heartRate: formData.heartRate > 0 ? formData.heartRate : (Number(todayLog.heartRate) || 0),
          pulseRate: formData.pulseRate > 0 ? formData.pulseRate : (Number(todayLog.pulseRate) || 0),
          // Cumulative daily activity/intake counters
          stepsWalked: (Number(todayLog.stepsWalked) || 0) + (formData.stepsWalked || 0),
          runCount: (Number(todayLog.runCount) || 0) + (formData.runCount || 0),
          caloriesConsumed: (Number(todayLog.caloriesConsumed) || 0) + (formData.caloriesConsumed || 0),
          waterIntake: (Number(todayLog.waterIntake) || 0) + (formData.waterIntake || 0),
          sleepHours: roundOneDecimal((Number(todayLog.sleepHours) || 0) + (formData.sleepHours || 0)),
        };
        const updated = await healthService.updateHealthData(todayLog._id, accumulatedData);
        setTodayLog({ ...emptyLog, ...updated });
      } else {
        const created = await healthService.addHealthData(formData);
        setTodayLog({ ...emptyLog, ...created });
      }
      await fetchHealthData();
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save log');
      return false;
    }
  };

  const startEditing = (log) => {
    setEditingId(log._id);
    setEditValues({
      heartRate: log.heartRate || 0,
      pulseRate: log.pulseRate || 0,
      stepsWalked: log.stepsWalked || 0,
      runCount: log.runCount || 0,
      caloriesConsumed: log.caloriesConsumed || 0,
      waterIntake: log.waterIntake || 0,
      sleepHours: log.sleepHours || 0,
    });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditValues(emptyLog);
  };

  const saveEdit = async (id) => {
    try {
      await healthService.updateHealthData(id, {
        heartRate: Math.max(0, Number(editValues.heartRate) || 0),
        pulseRate: Math.max(0, Number(editValues.pulseRate) || 0),
        stepsWalked: Math.max(0, Number(editValues.stepsWalked) || 0),
        runCount: Math.max(0, Number(editValues.runCount) || 0),
        caloriesConsumed: Math.max(0, Number(editValues.caloriesConsumed) || 0),
        waterIntake: Math.max(0, Number(editValues.waterIntake) || 0),
        sleepHours: Math.max(0, roundOneDecimal(editValues.sleepHours)),
      });
      toast.success('Log updated successfully');
      setEditingId(null);
      await fetchHealthData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update log');
    }
  };

  const handleDelete = async (id) => {
    try {
      setDeletingId(id);
      await healthService.deleteHealthData(id);
      toast.success('Log deleted');
      await fetchHealthData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete log');
    } finally {
      setDeletingId(null);
    }
  };

  const suggestions = getHealthSuggestions(todayLog);
  const selectedMetric = METRIC_OPTIONS.find((m) => m.key === activeMetric) || METRIC_OPTIONS[0];

  const slicedLogs = healthLogs.slice(0, chartRange).reverse();
  const chartData = {
    labels: slicedLogs.map((log) =>
      new Date(log.date).toLocaleDateString('en-US',
        chartRange <= 7
          ? { weekday: 'short' }
          : { month: 'short', day: 'numeric' }
      )
    ),
    values: slicedLogs.map((log) => Number(log[selectedMetric.key]) || 0),
  };

  const weeklySteps = healthLogs
    .slice(0, 7)
    .reduce((sum, log) => sum + (Number(log.stepsWalked) || 0), 0);
  const weeklyGoalPct = Math.min(Math.round((weeklySteps / 70000) * 100), 100);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-display font-bold">
            Hello, <span className="gradient-text">{user?.name}</span>!
          </h1>
          <p className="text-slate-500 font-medium">Here&apos;s your health overview for today.</p>
        </div>
        <div className="flex items-center gap-3 glass py-2 px-4 rounded-2xl">
          <Calendar className="w-5 h-5 text-primary-500" />
          <span className="font-bold">
            {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </span>
        </div>
      </div>

      {/* Vitals & Activity Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          icon={Heart}
          title="Heart Rate Check"
          value={todayLog.heartRate}
          unit="bpm"
          color="bg-gradient-to-br from-rose-400 to-rose-600"
          goal={100}
        />
        <MetricCard
          icon={Activity}
          title="Pulse Rate Check"
          value={todayLog.pulseRate}
          unit="bpm"
          color="bg-gradient-to-br from-emerald-400 to-emerald-600"
          goal={100}
        />
        <MetricCard
          icon={Zap}
          title="Step Count"
          value={todayLog.stepsWalked}
          unit="steps"
          color="bg-gradient-to-br from-primary-400 to-primary-600"
          goal={10000}
        />
        <MetricCard
          icon={Flame}
          title="Run Count"
          value={todayLog.runCount}
          unit="runs"
          color="bg-gradient-to-br from-violet-400 to-violet-600"
          goal={5}
        />
      </div>

      {/* Daily Wellness Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard
          icon={Utensils}
          title="Calories Consumed"
          value={todayLog.caloriesConsumed}
          unit="kcal"
          color="bg-gradient-to-br from-orange-400 to-orange-600"
          goal={2000}
        />
        <MetricCard
          icon={Droplets}
          title="Water Intake"
          value={todayLog.waterIntake}
          unit="ml"
          color="bg-gradient-to-br from-blue-400 to-blue-600"
          goal={3000}
        />
        <MetricCard
          icon={Bed}
          title="Sleep Quality"
          value={todayLog.sleepHours}
          unit="hours"
          color="bg-gradient-to-br from-indigo-400 to-indigo-600"
          goal={8}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-8">
          <HealthChart
            title={selectedMetric.title}
            data={chartData}
            color={selectedMetric.color}
            range={chartRange}
            onRangeChange={setChartRange}
            metrics={METRIC_OPTIONS}
            activeMetric={activeMetric}
            onMetricChange={setActiveMetric}
          />

          <HealthForm onSubmit={handleFormSubmit} />
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* AI Suggestions */}
          <div className="p-8 rounded-[2rem] bg-slate-900 text-white shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 gradient-bg rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl opacity-50"></div>
            <div className="flex items-center gap-2 mb-6 relative z-10">
              <Lightbulb className="text-yellow-400 w-6 h-6 animate-pulse" />
              <h3 className="text-xl font-bold font-display">AI Insights</h3>
            </div>
            <div className="space-y-4 relative z-10">
              <AnimatePresence>
                {suggestions.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 hover:bg-white/20 transition-colors"
                  >
                    <p className="text-sm font-medium leading-relaxed opacity-90">{s.text}</p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Goals / Achievements */}
          <div className="card">
            <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
              <TrendingUp className="text-primary-500" />
              This Week&apos;s Goal
            </h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm font-bold mb-2">
                  <span>Weekly Activity</span>
                  <span className="text-primary-500">{weeklyGoalPct}%</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary-500 rounded-full transition-all duration-500"
                    style={{ width: `${weeklyGoalPct}%` }}
                  ></div>
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  {weeklySteps.toLocaleString()} / 70,000 steps logged
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-primary-50 dark:bg-primary-950/30 border border-primary-100 dark:border-primary-900/50">
                <p className="text-xs text-primary-600 dark:text-primary-400 font-bold uppercase tracking-wider mb-1">
                  Total Records
                </p>
                <p className="text-sm font-semibold">
                  {healthLogs.length} {healthLogs.length === 1 ? 'daily log' : 'daily logs'} saved
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Logs History */}
      <div className="card">
        <h3 className="text-2xl font-display font-bold mb-6">Recent Health Logs</h3>
        {healthLogs.length === 0 ? (
          <p className="text-slate-500 text-sm">
            No logs yet. Use the form above to record your first daily health entry.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500">
                  <th className="py-3 pr-4">Date</th>
                  <th className="py-3 px-3">Heart (bpm)</th>
                  <th className="py-3 px-3">Pulse (bpm)</th>
                  <th className="py-3 px-3">Steps</th>
                  <th className="py-3 px-3">Runs</th>
                  <th className="py-3 px-3">Calories</th>
                  <th className="py-3 px-3">Water (ml)</th>
                  <th className="py-3 px-3">Sleep (hrs)</th>
                  <th className="py-3 pl-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {healthLogs.map((log) => {
                  const isEditing = editingId === log._id;
                  return (
                    <tr key={log._id} className="text-sm">
                      <td className="py-4 pr-4 font-semibold whitespace-nowrap">
                        {new Date(log.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </td>
                      <td className="py-4 px-3">
                        {isEditing ? (
                          <input
                            type="number"
                            min="0"
                            value={editValues.heartRate}
                            onChange={(e) => setEditValues((v) => ({ ...v, heartRate: e.target.value }))}
                            className="w-20 px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                          />
                        ) : (
                          `${log.heartRate || 0} bpm`
                        )}
                      </td>
                      <td className="py-4 px-3">
                        {isEditing ? (
                          <input
                            type="number"
                            min="0"
                            value={editValues.pulseRate}
                            onChange={(e) => setEditValues((v) => ({ ...v, pulseRate: e.target.value }))}
                            className="w-20 px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                          />
                        ) : (
                          `${log.pulseRate || 0} bpm`
                        )}
                      </td>
                      <td className="py-4 px-3">
                        {isEditing ? (
                          <input
                            type="number"
                            min="0"
                            value={editValues.stepsWalked}
                            onChange={(e) => setEditValues((v) => ({ ...v, stepsWalked: e.target.value }))}
                            className="w-24 px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                          />
                        ) : (
                          (log.stepsWalked || 0).toLocaleString()
                        )}
                      </td>
                      <td className="py-4 px-3">
                        {isEditing ? (
                          <input
                            type="number"
                            min="0"
                            value={editValues.runCount}
                            onChange={(e) => setEditValues((v) => ({ ...v, runCount: e.target.value }))}
                            className="w-20 px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                          />
                        ) : (
                          `${log.runCount || 0}`
                        )}
                      </td>
                      <td className="py-4 px-3">
                        {isEditing ? (
                          <input
                            type="number"
                            min="0"
                            value={editValues.caloriesConsumed}
                            onChange={(e) => setEditValues((v) => ({ ...v, caloriesConsumed: e.target.value }))}
                            className="w-24 px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                          />
                        ) : (
                          `${(log.caloriesConsumed || 0).toLocaleString()} kcal`
                        )}
                      </td>
                      <td className="py-4 px-3">
                        {isEditing ? (
                          <input
                            type="number"
                            min="0"
                            value={editValues.waterIntake}
                            onChange={(e) => setEditValues((v) => ({ ...v, waterIntake: e.target.value }))}
                            className="w-24 px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                          />
                        ) : (
                          `${(log.waterIntake || 0).toLocaleString()} ml`
                        )}
                      </td>
                      <td className="py-4 px-3">
                        {isEditing ? (
                          <input
                            type="number"
                            min="0"
                            step="0.5"
                            value={editValues.sleepHours}
                            onChange={(e) => setEditValues((v) => ({ ...v, sleepHours: e.target.value }))}
                            className="w-20 px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                          />
                        ) : (
                          `${log.sleepHours || 0} hrs`
                        )}
                      </td>
                      <td className="py-4 pl-3 text-right whitespace-nowrap">
                        {isEditing ? (
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => saveEdit(log._id)}
                              aria-label="Save changes"
                              title="Save changes"
                              className="p-2 rounded-lg bg-green-100 text-green-700 hover:bg-green-200 transition-colors"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={cancelEditing}
                              aria-label="Cancel editing"
                              title="Cancel editing"
                              className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => startEditing(log)}
                              aria-label="Edit log"
                              title="Edit log"
                              className="p-2 rounded-lg text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-950/50 transition-colors"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(log._id)}
                              disabled={deletingId === log._id}
                              aria-label="Delete log"
                              title="Delete log"
                              className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors disabled:opacity-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
