'use client';
import { Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

interface RadarProps {
  title: string;
  labels: string[];
  data: number[];
}

export default function RadarChart({ title, labels, data }: RadarProps) {
  const chartData = {
    labels,
    datasets: [{
      label: title,
      data,
      backgroundColor: 'rgba(212, 160, 23, 0.1)',
      borderColor: '#D4A017',
      borderWidth: 2,
      pointBackgroundColor: '#D4A017',
      pointBorderColor: '#F5F5F5',
    }],
  };
  const options = {
    scales: {
      r: {
        min: 0,
        max: 5,
        ticks: {
          stepSize: 1,
          color: '#D4A017',
          font: {
            size: typeof window !== 'undefined' && window.innerWidth < 768 ? 20 : 16,
            strokeStyle: '#FFFFFF',
            strokeWidth: 2,
          },
          backdropColor: '#1F1F1F',
          callback: function(value: any) {
            return value.toString();
          }
        },
        grid: { color: '#555555' },
        angleLines: { color: '#555555' },
        pointLabels: { color: '#D4A017', font: { size: 16 } },
      }
    },
    plugins: { legend: { display: false } },
  };
  return (
    <div className="bg-[#2A2A2A] p-3 rounded-lg">
      <h3 className="text-[#D4A017] text-lg font-semibold mb-3 text-center">{title}</h3>
      <Radar data={chartData} options={options} />
    </div>
  );
}