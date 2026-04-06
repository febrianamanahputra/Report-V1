import React from 'react';
import { AppState } from '../types';

interface Props {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export default function SettingTab({ state, setState }: Props) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setState(s => ({
      ...s,
      settings: {
        ...s.settings,
        [name]: name === 'rab' || name === 'totalPekan' ? parseFloat(value) || 0 : value
      }
    }));
  };

  const simpanSetting = () => {
    alert('Pengaturan tersimpan');
  };

  return (
    <div className="animate-in fade-in duration-300">
      <p className="text-base font-semibold text-text-main mb-4 flex items-center gap-2 before:content-[''] before:block before:w-1 before:h-4 before:bg-accent before:rounded-sm">
        Pengaturan Proyek
      </p>
      <div className="bg-surface border border-border rounded-xl p-5 mb-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted uppercase tracking-wider">Nama Proyek</label>
            <input type="text" name="nama" value={state.settings.nama} onChange={handleChange} className="text-sm px-3 py-2 border border-border rounded-lg bg-surface text-text-main outline-none focus:border-accent transition-colors" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted uppercase tracking-wider">Pemilik / Klien</label>
            <input type="text" name="klien" value={state.settings.klien} onChange={handleChange} className="text-sm px-3 py-2 border border-border rounded-lg bg-surface text-text-main outline-none focus:border-accent transition-colors" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted uppercase tracking-wider">RAB (Rp)</label>
            <input type="number" name="rab" value={state.settings.rab} onChange={handleChange} className="text-sm px-3 py-2 border border-border rounded-lg bg-surface text-text-main outline-none focus:border-accent transition-colors" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted uppercase tracking-wider">Site Manager</label>
            <input type="text" name="sm" value={state.settings.sm} onChange={handleChange} className="text-sm px-3 py-2 border border-border rounded-lg bg-surface text-text-main outline-none focus:border-accent transition-colors" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted uppercase tracking-wider">Project Manager</label>
            <input type="text" name="pm" value={state.settings.pm} onChange={handleChange} className="text-sm px-3 py-2 border border-border rounded-lg bg-surface text-text-main outline-none focus:border-accent transition-colors" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted uppercase tracking-wider">Total Pekan Pekerjaan</label>
            <input type="number" name="totalPekan" value={state.settings.totalPekan} onChange={handleChange} className="text-sm px-3 py-2 border border-border rounded-lg bg-surface text-text-main outline-none focus:border-accent transition-colors" />
          </div>
        </div>
      </div>
      <button onClick={simpanSetting} className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg font-sans text-sm font-medium cursor-pointer border-none transition-colors bg-accent text-white hover:bg-[#235c42]">
        💾 Simpan Pengaturan
      </button>
    </div>
  );
}
