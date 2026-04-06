import React from 'react';
import { AppState, GajiHari } from '../types';

interface Props {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const hariKeys: (keyof GajiHari)[] = ['ahad', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'];
const hariLabels = ['Ahd', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

export default function AbsensiTab({ state, setState }: Props) {
  let totalGaji = 0;
  const hariBesar = [0, 0, 0, 0, 0, 0, 0];

  state.workers.forEach(w => {
    const total = hariKeys.reduce((s, h) => s + (w.gaji[h] || 0), 0);
    totalGaji += total;
    hariKeys.forEach((h, hi) => { hariBesar[hi] += (w.gaji[h] || 0); });
  });

  const maxIdx = hariBesar.indexOf(Math.max(...hariBesar));
  const hariRamai = hariLabels[maxIdx];

  const toggleHadir = (wi: number, hari: keyof GajiHari) => {
    const newWorkers = [...state.workers];
    const w = newWorkers[wi];
    const defaultGaji = w.jabatan === 'Kepala Tukang' ? 175000 : w.jabatan === 'Tukang' ? 150000 : 100000;
    w.gaji[hari] = w.gaji[hari] > 0 ? 0 : defaultGaji;
    setState(s => ({ ...s, workers: newWorkers }));
  };

  const addWorker = () => {
    const nama = prompt('Nama pekerja:');
    if (!nama) return;
    const jabatan = prompt('Jabatan (Kepala Tukang / Tukang / Buruh / Spesialis):') || 'Tukang';
    setState(s => ({
      ...s,
      workers: [...s.workers, { nama, jabatan, gaji: { ahad: 0, senin: 0, selasa: 0, rabu: 0, kamis: 0, jumat: 0, sabtu: 0 } }]
    }));
  };

  const removeWorker = (idx: number) => {
    if (!confirm(`Hapus ${state.workers[idx].nama}?`)) return;
    const newWorkers = [...state.workers];
    newWorkers.splice(idx, 1);
    setState(s => ({ ...s, workers: newWorkers }));
  };

  return (
    <div className="animate-in fade-in duration-300">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-[#e8f5ee] border border-[#a0d6b8] rounded-xl p-5">
          <div className="text-xs font-medium uppercase tracking-wide text-muted mb-2">Total Gaji Pekan Ini</div>
          <div className="text-2xl font-semibold tracking-tight leading-none text-accent">Rp {totalGaji.toLocaleString('id')}</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5">
          <div className="text-xs font-medium uppercase tracking-wide text-muted mb-2">Total Pekerja</div>
          <div className="text-2xl font-semibold tracking-tight leading-none">{state.workers.length}</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5">
          <div className="text-xs font-medium uppercase tracking-wide text-muted mb-2">Hari Paling Ramai</div>
          <div className="text-2xl font-semibold tracking-tight leading-none">{hariRamai}</div>
        </div>
      </div>

      <p className="text-base font-semibold text-text-main mb-4 flex items-center gap-2 before:content-[''] before:block before:w-1 before:h-4 before:bg-accent before:rounded-sm">
        Absensi Pekerja
      </p>
      <div className="bg-surface border border-border rounded-xl p-5 mb-6">
        <div className="flex gap-3 mb-4 flex-wrap items-center">
          <div className="flex items-center gap-1.5 text-xs">
            <div className="w-3.5 h-3.5 rounded-sm bg-[#d4edda] border border-[#a3d4b5]"></div>
            <span>Hadir</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <div className="w-3.5 h-3.5 rounded-sm bg-surface2 border border-border"></div>
            <span>Tidak hadir / 0</span>
          </div>
        </div>
        
        <div className="divide-y divide-border">
          {state.workers.map((w, wi) => {
            const total = hariKeys.reduce((s, h) => s + (w.gaji[h] || 0), 0);
            const initials = w.nama.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
            return (
              <div key={wi} className="flex items-center gap-3 py-2.5">
                <div className="w-9 h-9 rounded-full bg-surface2 flex items-center justify-center text-sm font-semibold text-accent shrink-0">
                  {initials}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">{w.nama}</div>
                  <div className="text-xs text-muted">{w.jabatan}</div>
                </div>
                <div className="hidden sm:flex gap-1 ml-auto flex-wrap">
                  {hariKeys.map((h, hi) => {
                    const val = w.gaji[h] || 0;
                    const hadir = val > 0;
                    return (
                      <div
                        key={h}
                        onClick={() => toggleHadir(wi, h)}
                        className={`w-9 h-7 rounded-md border text-[11px] flex flex-col items-center justify-center cursor-pointer relative ${hadir ? 'bg-[#d4edda] border-[#a3d4b5] text-[#1d6a3a]' : 'bg-surface2 border-border'}`}
                      >
                        <span className="text-[9px] font-medium opacity-70 leading-none">{hariLabels[hi]}</span>
                        <span className="text-[10px] font-mono">{hadir ? (val / 1000) + 'k' : '-'}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="text-sm font-semibold text-accent min-w-[70px] text-right font-mono">
                  Rp {total.toLocaleString('id')}
                </div>
                <button onClick={() => removeWorker(wi)} className="px-2 py-1 text-xs bg-[#fdecea] text-danger border border-[#f5b3ae] rounded hover:bg-danger hover:text-white transition-colors">✕</button>
              </div>
            );
          })}
        </div>
        <button onClick={addWorker} className="w-full mt-3 py-2.5 border-2 border-dashed border-border rounded-lg text-sm text-muted hover:border-accent hover:text-accent hover:bg-[#e8f5ee] transition-colors flex items-center justify-center gap-2">
          + Tambah pekerja
        </button>
      </div>

      <div className="h-px bg-border my-5"></div>
      
      <p className="text-base font-semibold text-text-main mb-4 flex items-center gap-2 before:content-[''] before:block before:w-1 before:h-4 before:bg-accent before:rounded-sm">
        Rekap Gaji Per Pekan
      </p>
      <div className="bg-surface border border-border rounded-xl p-5 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b border-border">
              <th className="py-2 px-3 text-xs font-semibold text-muted uppercase tracking-wider whitespace-nowrap">Pekan</th>
              <th className="py-2 px-3 text-xs font-semibold text-muted uppercase tracking-wider whitespace-nowrap">Tanggal</th>
              <th className="py-2 px-3 text-xs font-semibold text-muted uppercase tracking-wider whitespace-nowrap">Gaji Pekerja</th>
              <th className="py-2 px-3 text-xs font-semibold text-muted uppercase tracking-wider whitespace-nowrap">Realisasi Progres</th>
              <th className="py-2 px-3 text-xs font-semibold text-muted uppercase tracking-wider whitespace-nowrap">Progres Kumulatif</th>
              <th className="py-2 px-3 text-xs font-semibold text-muted uppercase tracking-wider whitespace-nowrap">Target Kumulatif</th>
              <th className="py-2 px-3 text-xs font-semibold text-muted uppercase tracking-wider whitespace-nowrap">Deviasi Upah</th>
            </tr>
          </thead>
          <tbody>
            {state.rekapGaji.map((r, i) => (
              <tr key={i} className="border-b border-border hover:bg-surface2 transition-colors last:border-0">
                <td className="py-2.5 px-3 font-mono">{r.pekan}</td>
                <td className="py-2.5 px-3">{r.tanggal}</td>
                <td className="py-2.5 px-3 font-mono">Rp {r.gaji.toLocaleString('id')}</td>
                <td className="py-2.5 px-3 font-mono">{r.realisasi.toFixed(2)}%</td>
                <td className="py-2.5 px-3 font-mono">{r.kumulatif.toFixed(2)}%</td>
                <td className="py-2.5 px-3 font-mono">{r.target.toFixed(2)}%</td>
                <td className={`py-2.5 px-3 font-mono ${r.deviasi >= 0 ? 'text-accent' : 'text-danger'}`}>
                  {r.deviasi > 0 ? '+' : ''}{r.deviasi.toFixed(2)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
