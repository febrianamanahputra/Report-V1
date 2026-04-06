import React from 'react';
import { AppState, Pekerjaan } from '../types';

interface Props {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export default function PekerjaanTab({ state, setState }: Props) {
  const updatePekPersen = (type: 'ini' | 'depan', idx: number, val: string) => {
    const list = type === 'ini' ? [...state.pekerjaanIni] : [...state.pekerjaanDepan];
    list[idx].persen = parseInt(val) || 0;
    setState(s => ({ ...s, [type === 'ini' ? 'pekerjaanIni' : 'pekerjaanDepan']: list }));
  };

  const removePek = (type: 'ini' | 'depan', idx: number) => {
    const list = type === 'ini' ? [...state.pekerjaanIni] : [...state.pekerjaanDepan];
    list.splice(idx, 1);
    setState(s => ({ ...s, [type === 'ini' ? 'pekerjaanIni' : 'pekerjaanDepan']: list }));
  };

  const addPek = (type: 'ini' | 'depan') => {
    const nama = prompt('Nama pekerjaan:');
    if (!nama) return;
    const list = type === 'ini' ? [...state.pekerjaanIni] : [...state.pekerjaanDepan];
    list.push({ nama, persen: 0 });
    setState(s => ({ ...s, [type === 'ini' ? 'pekerjaanIni' : 'pekerjaanDepan']: list }));
  };

  const renderPekList = (arr: Pekerjaan[], type: 'ini' | 'depan') => (
    <div className="divide-y divide-border">
      {arr.map((p, i) => {
        const color = p.persen >= 90 ? '#52b788' : p.persen >= 60 ? '#e07b39' : '#c0392b';
        return (
          <div key={i} className="flex items-center gap-3 py-3">
            <div className="flex-1 text-sm">{p.nama}</div>
            <div className="w-[120px]">
              <div className="h-2 bg-surface2 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${p.persen}%`, backgroundColor: color }}></div>
              </div>
            </div>
            <input
              type="number"
              min="0"
              max="100"
              value={p.persen}
              onChange={(e) => updatePekPersen(type, i, e.target.value)}
              className="w-16 px-2 py-1 text-xs text-center border border-border rounded bg-surface"
            />
            <span className="text-xs text-muted">%</span>
            <button onClick={() => removePek(type, i)} className="px-2 py-1 text-xs bg-[#fdecea] text-danger border border-[#f5b3ae] rounded hover:bg-danger hover:text-white transition-colors">✕</button>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="animate-in fade-in duration-300">
      <p className="text-base font-semibold text-text-main mb-4 flex items-center gap-2 before:content-[''] before:block before:w-1 before:h-4 before:bg-accent before:rounded-sm">
        Pekerjaan Pekan Ini
      </p>
      <div className="bg-surface border border-border rounded-xl p-5 mb-6">
        {renderPekList(state.pekerjaanIni, 'ini')}
        <button onClick={() => addPek('ini')} className="w-full mt-3 py-2.5 border-2 border-dashed border-border rounded-lg text-sm text-muted hover:border-accent hover:text-accent hover:bg-[#e8f5ee] transition-colors flex items-center justify-center gap-2">
          + Tambah pekerjaan pekan ini
        </button>
      </div>

      <p className="text-base font-semibold text-text-main mb-4 flex items-center gap-2 before:content-[''] before:block before:w-1 before:h-4 before:bg-accent before:rounded-sm">
        Rencana Pekan Depan
      </p>
      <div className="bg-surface border border-border rounded-xl p-5 mb-6">
        {renderPekList(state.pekerjaanDepan, 'depan')}
        <button onClick={() => addPek('depan')} className="w-full mt-3 py-2.5 border-2 border-dashed border-border rounded-lg text-sm text-muted hover:border-accent hover:text-accent hover:bg-[#e8f5ee] transition-colors flex items-center justify-center gap-2">
          + Tambah rencana pekan depan
        </button>
      </div>

      <p className="text-base font-semibold text-text-main mb-4 flex items-center gap-2 before:content-[''] before:block before:w-1 before:h-4 before:bg-accent before:rounded-sm">
        Rekap Bobot Pekerjaan
      </p>
      <div className="bg-surface border border-border rounded-xl p-5 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b border-border">
              <th className="py-2 px-3 text-xs font-semibold text-muted uppercase tracking-wider whitespace-nowrap">No</th>
              <th className="py-2 px-3 text-xs font-semibold text-muted uppercase tracking-wider whitespace-nowrap">Uraian Pekerjaan</th>
              <th className="py-2 px-3 text-xs font-semibold text-muted uppercase tracking-wider whitespace-nowrap">Bobot</th>
              <th className="py-2 px-3 text-xs font-semibold text-muted uppercase tracking-wider whitespace-nowrap">Realisasi</th>
              <th className="py-2 px-3 text-xs font-semibold text-muted uppercase tracking-wider whitespace-nowrap">Progress</th>
              <th className="py-2 px-3 text-xs font-semibold text-muted uppercase tracking-wider whitespace-nowrap">Status</th>
            </tr>
          </thead>
          <tbody>
            {state.bobotPekerjaan.map((b, i) => {
              const pct = b.bobot > 0 ? (b.realisasi / b.bobot * 100) : 0;
              const badgeClass = pct >= 90 ? 'bg-[#d4edda] text-[#1d6a3a]' : pct >= 60 ? 'bg-[#fff3cd] text-[#856404]' : 'bg-[#fdecea] text-[#8b1a14]';
              const label = pct >= 90 ? 'Hampir Selesai' : pct >= 60 ? 'Berjalan' : 'Belum/Terlambat';
              return (
                <tr key={i} className="border-b border-border hover:bg-surface2 transition-colors last:border-0">
                  <td className="py-2.5 px-3 font-mono text-xs text-muted">{b.no}</td>
                  <td className="py-2.5 px-3">{b.nama}</td>
                  <td className="py-2.5 px-3 font-mono">{b.bobot.toFixed(2)}%</td>
                  <td className="py-2.5 px-3 font-mono">{b.realisasi.toFixed(2)}%</td>
                  <td className="py-2.5 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-surface2 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${Math.min(100, pct).toFixed(0)}%`, backgroundColor: pct >= 90 ? '#52b788' : pct >= 60 ? '#e07b39' : '#c0392b' }}></div>
                      </div>
                      <span className="text-xs font-mono">{pct.toFixed(0)}%</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-3">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-medium ${badgeClass}`}>{label}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
