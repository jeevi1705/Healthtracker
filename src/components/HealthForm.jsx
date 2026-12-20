import { useState } from 'react';
import { Utensils, Zap, Droplets, Bed, Save, Heart, Activity, Flame } from 'lucide-react';
import { toast } from 'react-hot-toast';

const HealthForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    heartRate: '',
    pulseRate: '',
    stepsWalked: '',
    runCount: '',
    caloriesConsumed: '',
    waterIntake: '',
    sleepHours: '',
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const submissionData = {
      heartRate: Math.max(0, Number(formData.heartRate) || 0),
      pulseRate: Math.max(0, Number(formData.pulseRate) || 0),
      stepsWalked: Math.max(0, Number(formData.stepsWalked) || 0),
      runCount: Math.max(0, Number(formData.runCount) || 0),
      caloriesConsumed: Math.max(0, Number(formData.caloriesConsumed) || 0),
      waterIntake: Math.max(0, Number(formData.waterIntake) || 0),
      sleepHours: Math.max(0, Number(formData.sleepHours) || 0),
    };

    const hasValue = Object.values(submissionData).some((val) => val > 0);
    if (!hasValue) {
      toast.error('Please enter at least one health metric');
      return;
    }

    setIsSaving(true);
    const saved = await onSubmit(submissionData);
    setIsSaving(false);

    if (saved) {
      setFormData({
        heartRate: '',
        pulseRate: '',
        stepsWalked: '',
        runCount: '',
        caloriesConsumed: '',
        waterIntake: '',
        sleepHours: '',
      });
      toast.success('Health data logged successfully!');
    }
  };

  const fields = [
    { name: 'heartRate', label: 'Heart Rate', icon: Heart, unit: 'bpm', color: 'text-rose-500', bg: 'bg-rose-100 dark:bg-rose-950/50', step: '1', placeholder: '72' },
    { name: 'pulseRate', label: 'Pulse Rate', icon: Activity, unit: 'bpm', color: 'text-emerald-500', bg: 'bg-emerald-100 dark:bg-emerald-950/50', step: '1', placeholder: '74' },
    { name: 'stepsWalked', label: 'Step Count', icon: Zap, unit: 'steps', color: 'text-primary-500', bg: 'bg-primary-100 dark:bg-primary-950/50', step: '1', placeholder: '0' },
    { name: 'runCount', label: 'Run Count', icon: Flame, unit: 'runs', color: 'text-violet-500', bg: 'bg-violet-100 dark:bg-violet-950/50', step: '1', placeholder: '0' },
    { name: 'caloriesConsumed', label: 'Calories', icon: Utensils, unit: 'kcal', color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-950/50', step: '1', placeholder: '0' },
    { name: 'waterIntake', label: 'Water', icon: Droplets, unit: 'ml', color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-950/50', step: '1', placeholder: '0' },
    { name: 'sleepHours', label: 'Sleep', icon: Bed, unit: 'hours', color: 'text-indigo-500', bg: 'bg-indigo-100 dark:bg-indigo-950/50', step: '0.5', placeholder: '0' },
  ];

  return (
    <div className="card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8">
        <h3 className="text-2xl font-display font-bold">Log Today&apos;s Data</h3>
        <p className="text-sm text-slate-500 font-medium">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {fields.map((field) => (
            <div key={field.name} className="relative group">
              <label htmlFor={`log-${field.name}`} className="flex items-center gap-2 text-sm font-bold mb-3 ml-1 text-slate-600 dark:text-slate-400">
                <div className={`p-1.5 rounded-lg ${field.bg} ${field.color}`}>
                  <field.icon className="w-4 h-4" />
                </div>
                {field.label} ({field.unit})
              </label>
              <input
                id={`log-${field.name}`}
                type="number"
                name={field.name}
                min="0"
                step={field.step}
                value={formData[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                className="input-field"
              />
            </div>
          ))}
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="w-full btn-primary py-4 mt-4 flex items-center justify-center gap-2 group disabled:opacity-70"
        >
          <Save className="w-5 h-5 group-hover:scale-110 transition-transform" />
          {isSaving ? 'Saving...' : 'Save Daily Log'}
        </button>
      </form>
    </div>
  );
};

export default HealthForm;
