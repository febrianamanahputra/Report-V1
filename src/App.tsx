import React, { useState } from 'react';
import { initialState } from './initialData';
import { AppState } from './types';
import Dashboard from './components/Dashboard';
import PekerjaanTab from './components/Pekerjaan';
import AbsensiTab from './components/Absensi';
import MaterialTab from './components/Material';
import LaporanTab from './components/Laporan';
import SettingTab from './components/Setting';
import PrintLayout from './components/PrintLayout';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

export default function App() {
  const [state, setState] = useState<AppState>(initialState);
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'pekerjaan', label: 'Pekerjaan' },
    { id: 'absensi', label: 'Absensi & Gaji' },
    { id: 'material', label: 'Material' },
    { id: 'laporan', label: 'Isi Laporan' },
    { id: 'setting', label: 'Pengaturan' },
  ];

  const handlePrint = () => {
    window.print();
  };

  const fmtDate = (d: string) => {
    try {
      return format(new Date(d), 'd MMM yyyy', { locale: id });
    } catch {
      return d;
    }
  };

  return (
    <div className="min-h-screen bg-app-bg text-text-main font-sans print:bg-white">
      {/* HEADER */}
      <div className="bg-accent text-white px-8 py-6 pb-5 flex justify-between items-center flex-wrap gap-4 print:hidden">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Laporan Pekanan – {state.settings.nama}</h1>
          <div className="text-[13px] opacity-80 mt-0.5">
            PIC: {state.settings.sm} &nbsp;·&nbsp; RAB: Rp {state.settings.rab.toLocaleString('id-ID')}
          </div>
        </div>
        <div className="bg-white/20 border border-white/30 rounded-full px-4 py-1.5 text-[13px] font-medium whitespace-nowrap">
          Pekan {state.pekan} · {fmtDate(state.tglMulai)} – {fmtDate(state.tglSelesai)}
        </div>
      </div>

      {/* NAV TABS */}
      <div className="bg-surface border-b border-border flex px-8 overflow-x-auto print:hidden">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-3.5 text-[13px] font-medium whitespace-nowrap border-b-2 transition-colors ${
              activeTab === tab.id
                ? 'text-accent border-accent'
                : 'text-muted border-transparent hover:text-text-main'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* PAGES */}
      <div className="p-7 max-w-[1100px] mx-auto print:hidden">
        {activeTab === 'dashboard' && <Dashboard state={state} />}
        {activeTab === 'pekerjaan' && <PekerjaanTab state={state} setState={setState} />}
        {activeTab === 'absensi' && <AbsensiTab state={state} setState={setState} />}
        {activeTab === 'material' && <MaterialTab state={state} setState={setState} />}
        {activeTab === 'laporan' && <LaporanTab state={state} setState={setState} onPrint={handlePrint} />}
        {activeTab === 'setting' && <SettingTab state={state} setState={setState} />}
      </div>

      {/* PRINT AREA */}
      <PrintLayout state={state} />
    </div>
  );
}

