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
      backgroundColor: 'rgba(234, 179, 8, 0.2)',
      borderColor: '#EAB308',
      borderWidth: 3,
      pointBackgroundColor: '#EAB308',
      pointBorderColor: '#fff',
    }],
  };
  const options = {
    scales: { r: { min: 1, max: 5, ticks: { stepSize: 1 } } },
    plugins: { legend: { display: false } },
  };
  return (
    <div className="bg-[#0A2540] p-6 rounded-2xl border border-yellow-400/30">
      <h3 className="text-xl font-bold text-yellow-400 mb-4 text-center">{title}</h3>
      <Radar data={chartData} options={options} />
    </div>
  );
}