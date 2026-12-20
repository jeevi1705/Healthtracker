import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const toRgba = (color, alpha = 0.12) => {
  if (color.startsWith('rgb(')) {
    return color.replace('rgb(', 'rgba(').replace(')', `, ${alpha})`);
  }
  if (color.startsWith('#')) {
    const hex = color.slice(1);
    const full = hex.length === 3 ? hex.split('').map((c) => c + c).join('') : hex;
    const r = parseInt(full.slice(0, 2), 16);
    const g = parseInt(full.slice(2, 4), 16);
    const b = parseInt(full.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
  }
  return 'rgba(14, 165, 233, 0.12)';
};

const HealthChart = ({
  data,
  type = 'line',
  title,
  color = '#0ea5e9',
  range = 7,
  onRangeChange,
  metrics = [],
  activeMetric,
  onMetricChange,
}) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        padding: 12,
        titleFont: { size: 14, weight: 'bold' },
        bodyFont: { size: 13 },
        cornerRadius: 8,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(148, 163, 184, 0.2)',
        },
        ticks: {
          color: '#94a3b8',
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#94a3b8',
        },
      },
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
  };

  const chartData = {
    labels: data.labels,
    datasets: [
      {
        fill: true,
        label: title,
        data: data.values,
        borderColor: color,
        backgroundColor: toRgba(color, 0.15),
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: color,
        borderWidth: 3,
      },
    ],
  };

  return (
    <div className="card min-h-[420px]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h3 className="text-xl font-display font-bold">{title}</h3>
        <div className="flex items-center flex-wrap gap-2">
          {metrics.length > 0 && (
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-xl p-1 gap-1">
              {metrics.map((metric) => (
                <button
                  key={metric.key}
                  type="button"
                  onClick={() => onMetricChange?.(metric.key)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                    activeMetric === metric.key
                      ? 'bg-white dark:bg-slate-900 text-primary-600 dark:text-primary-400 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  {metric.label}
                </button>
              ))}
            </div>
          )}
          <select
            value={range}
            onChange={(e) => onRangeChange?.(Number(e.target.value))}
            aria-label="Chart date range"
            className="bg-slate-100 dark:bg-slate-800 rounded-lg px-3 py-1.5 text-xs font-bold outline-none border-none cursor-pointer"
          >
            <option value={7}>Last 7 Days</option>
            <option value={30}>Last 30 Days</option>
          </select>
        </div>
      </div>

      <div className="h-[300px] flex items-center justify-center">
        {data.labels.length === 0 ? (
          <p className="text-slate-400 text-sm font-medium text-center">
            No health logs yet. Add your first entry below to see trends here!
          </p>
        ) : type === 'line' ? (
          <Line options={options} data={chartData} />
        ) : (
          <Bar options={options} data={chartData} />
        )}
      </div>
    </div>
  );
};

export default HealthChart;
