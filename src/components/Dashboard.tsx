import React from 'react';
import { AppState } from '../types';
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
  Filler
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

interface Props {
  state: AppState;
}

export default function Dashboard({ state }: Props) {
  const labels = state.rekapGaji.map(r => 'P' + r.pekan);
  const kumulTarget: number[] = [];
  const kumulReal: number[] = [];
  let sumT = 0, sumR = 0;
  state.rekapGaji.forEach(r => {
    sumT += r.target; sumR += r.realisasi;
    kumulTarget.push(parseFloat(sumT.toFixed(2)));
    kumulReal.push(parseFloat(sumR.toFixed(2)));
  });

  const kurvaSData = {
    labels,
    datasets: [
      {
        label: 'Target Kumulatif',
        data: kumulTarget,
        borderColor: '#b0c4de',
        backgroundColor: 'transparent',
        borderWidth: 2,
        pointRadius: 2,
        tension: 0.3
      },
      {
        label: 'Realisasi Kumulatif',
        data: kumulReal,
        borderColor: '#2d6a4f',
        backgroundColor: 'rgba(82,183,136,0.08)',
        fill: true,
        borderWidth: 2.5,
        pointRadius: 2,
        tension: 0.3
      },
    ]
  };

  const peranData = {
    labels: state.bobotPekerjaan.map(b => b.no),
    datasets: [
      {
        label: 'Bobot',
        data: state.bobotPekerjaan.map(b => b.bobot),
        backgroundColor: 'rgba(176,196,222,0.7)',
        borderRadius: 4
      },
      {
        label: 'Realisasi',
        data: state.bobotPekerjaan.map(b => b.realisasi),
        backgroundColor: 'rgba(45,106,79,0.8)',
        borderRadius: 4
      },
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' as const, labels: { font: { size: 11 }, boxWidth: 12, padding: 12 } }
    },
    scales: {
      x: { ticks: { font: { size: 10 } } },
      y: { ticks: { callback: (v: any) => v + '%', font: { size: 10 } } }
    }
  };

  return (
    <div className="animate-in fade-in duration-300">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-accent text-white border border-accent rounded-xl p-5">
          <div className="text-xs font-medium uppercase tracking-wide text-white/70 mb-2">Pekan</div>
          <div className="text-3xl font-semibold tracking-tight leading-none">{state.pekan}</div>
          <div className="text-xs text-white/70 mt-1">{state.tglMulai} – {state.tglSelesai}</div>
        </div>
        <div className="bg-[#e8f5ee] border border-[#a0d6b8] rounded-xl p-5">
          <div className="text-xs font-medium uppercase tracking-wide text-muted mb-2">Realisasi Kumulatif</div>
          <div className="text-3xl font-semibold tracking-tight leading-none text-accent">{state.kumLalu + state.progresIni}%</div>
          <div className="text-xs text-muted mt-1">Progres s/d pekan ini</div>
        </div>
        <div className="bg-[#fef3e2] border border-[#f0c070] rounded-xl p-5">
          <div className="text-xs font-medium uppercase tracking-wide text-muted mb-2">Target Kumulatif</div>
          <div className="text-3xl font-semibold tracking-tight leading-none text-warn">{state.targetKumulatif}%</div>
          <div className="text-xs text-muted mt-1">Sesuai time schedule</div>
        </div>
        <div className="bg-[#fdecea] border border-[#f5b3ae] rounded-xl p-5">
          <div className="text-xs font-medium uppercase tracking-wide text-muted mb-2">Deviasi</div>
          <div className="text-3xl font-semibold tracking-tight leading-none text-danger">
            {((state.kumLalu + state.progresIni) - state.targetKumulatif).toFixed(2)}%
          </div>
          <div className="text-xs text-muted mt-1">Tertinggal dari target</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
        <div className="bg-surface border border-border rounded-xl p-5">
          <p className="text-base font-semibold text-text-main mb-4 flex items-center gap-2 before:content-[''] before:block before:w-1 before:h-4 before:bg-accent before:rounded-sm">
            Kurva S – Rencana vs Realisasi
          </p>
          <div className="relative h-[260px]">
            <Line data={kurvaSData} options={chartOptions} />
          </div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5">
          <p className="text-base font-semibold text-text-main mb-4 flex items-center gap-2 before:content-[''] before:block before:w-1 before:h-4 before:bg-accent before:rounded-sm">
            Progres Pekan Ini vs Target
          </p>
          <div className="relative h-[260px]">
            <Bar data={peranData} options={chartOptions} />
          </div>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-xl p-5">
        <p className="text-base font-semibold text-text-main mb-4 flex items-center gap-2 before:content-[''] before:block before:w-1 before:h-4 before:bg-accent before:rounded-sm">
          Progres per Kategori Pekerjaan
        </p>
        <div className="space-y-4">
          {state.bobotPekerjaan.map((b, i) => {
            const pct = b.bobot > 0 ? Math.min(100, (b.realisasi / b.bobot * 100)) : 0;
            const color = pct >= 90 ? '#52b788' : pct >= 60 ? '#e07b39' : '#c0392b';
            return (
              <div key={i} className="mb-4">
                <div className="flex justify-between text-sm mb-1.5">
                  <span>{b.no}. {b.nama}</span>
                  <span style={{ color }} className="font-medium font-mono">{b.realisasi.toFixed(2)}% / {b.bobot.toFixed(2)}%</span>
                </div>
                <div className="h-2 bg-surface2 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, backgroundColor: color }}></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
