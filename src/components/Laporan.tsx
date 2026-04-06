import React, { useRef } from 'react';
import { AppState } from '../types';
import * as XLSX from 'xlsx';
import { Save, Printer, Upload } from 'lucide-react';

interface Props {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  onPrint: () => void;
}

export default function LaporanTab({ state, setState, onPrint }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setState(s => ({ ...s, [name]: name === 'pekan' || name === 'kumLalu' || name === 'progresIni' || name === 'targetKumulatif' ? parseFloat(value) || 0 : value }));
  };

  const realisasi = state.kumLalu + state.progresIni;
  const deviasi = realisasi - state.targetKumulatif;

  const simpanLaporan = () => {
    alert('Laporan tersimpan!');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        
        // Example: Read the first sheet
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws, { header: 1 });
        
        console.log("Data XLS berhasil dibaca:", data);
        alert(`File XLS "${file.name}" berhasil diunggah! Data telah dibaca di console.`);
        
        // TODO: Map the parsed XLS data to the `setState` here based on your exact XLS structure.
        // Example:
        // setState(s => ({ ...s, progresIni: data[0][1] }));
        
      } catch (error) {
        console.error("Error reading XLS file:", error);
        alert("Gagal membaca file XLS. Pastikan formatnya benar.");
      }
      
      // Reset input so the same file can be uploaded again if needed
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    };
    reader.readAsBinaryString(file);
  };

  return (
    <div className="animate-in fade-in duration-300">
      <p className="text-base font-semibold text-text-main mb-4 flex items-center gap-2 before:content-[''] before:block before:w-1 before:h-4 before:bg-accent before:rounded-sm">
        Informasi Umum Pekan Ini
      </p>
      <div className="bg-surface border border-border rounded-xl p-5 mb-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted uppercase tracking-wider">Nomor Pekan</label>
            <input type="number" name="pekan" value={state.pekan} onChange={handleChange} min="1" max="30" className="text-sm px-3 py-2 border border-border rounded-lg bg-surface text-text-main outline-none focus:border-accent transition-colors" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted uppercase tracking-wider">Tanggal Mulai</label>
            <input type="date" name="tglMulai" value={state.tglMulai} onChange={handleChange} className="text-sm px-3 py-2 border border-border rounded-lg bg-surface text-text-main outline-none focus:border-accent transition-colors" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted uppercase tracking-wider">Tanggal Selesai</label>
            <input type="date" name="tglSelesai" value={state.tglSelesai} onChange={handleChange} className="text-sm px-3 py-2 border border-border rounded-lg bg-surface text-text-main outline-none focus:border-accent transition-colors" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted uppercase tracking-wider">Cuaca</label>
            <select name="cuaca" value={state.cuaca} onChange={handleChange} className="text-sm px-3 py-2 border border-border rounded-lg bg-surface text-text-main outline-none focus:border-accent transition-colors">
              <option value="Cerah">☀️ Cerah</option>
              <option value="Berawan">🌤 Berawan</option>
              <option value="Mendung">☁️ Mendung</option>
              <option value="Gerimis">🌦 Gerimis</option>
              <option value="Hujan">🌧 Hujan</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted uppercase tracking-wider">Jam Kerja</label>
            <input type="text" name="jamKerja" value={state.jamKerja} onChange={handleChange} className="text-sm px-3 py-2 border border-border rounded-lg bg-surface text-text-main outline-none focus:border-accent transition-colors" />
          </div>
        </div>
      </div>

      <p className="text-base font-semibold text-text-main mb-4 flex items-center gap-2 before:content-[''] before:block before:w-1 before:h-4 before:bg-accent before:rounded-sm">
        Progres Kumulatif
      </p>
      <div className="bg-surface border border-border rounded-xl p-5 mb-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted uppercase tracking-wider">Kumulatif Pekan Lalu (%)</label>
            <input type="number" name="kumLalu" step="0.01" value={state.kumLalu} onChange={handleChange} className="text-sm px-3 py-2 border border-border rounded-lg bg-surface text-text-main outline-none focus:border-accent transition-colors" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted uppercase tracking-wider">Progres Pekan Ini (%)</label>
            <input type="number" name="progresIni" step="0.01" value={state.progresIni} onChange={handleChange} className="text-sm px-3 py-2 border border-border rounded-lg bg-surface text-text-main outline-none focus:border-accent transition-colors" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted uppercase tracking-wider">Target Kumulatif (%)</label>
            <input type="number" name="targetKumulatif" step="0.01" value={state.targetKumulatif} onChange={handleChange} className="text-sm px-3 py-2 border border-border rounded-lg bg-surface text-text-main outline-none focus:border-accent transition-colors" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted uppercase tracking-wider">Realisasi Kumulatif (otomatis)</label>
            <input type="number" value={realisasi.toFixed(4)} readOnly className="text-sm px-3 py-2 border border-border rounded-lg bg-surface2 text-text-main outline-none cursor-not-allowed" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted uppercase tracking-wider">Deviasi (otomatis)</label>
            <input type="number" value={deviasi.toFixed(4)} readOnly className="text-sm px-3 py-2 border border-border rounded-lg bg-surface2 text-text-main outline-none cursor-not-allowed" />
          </div>
        </div>
      </div>

      <p className="text-base font-semibold text-text-main mb-4 flex items-center gap-2 before:content-[''] before:block before:w-1 before:h-4 before:bg-accent before:rounded-sm">
        Kendala & Catatan
      </p>
      <div className="bg-surface border border-border rounded-xl p-5 mb-7">
        <div className="flex flex-col gap-1.5 mb-4">
          <label className="text-xs font-medium text-muted uppercase tracking-wider">Kendala Lapangan</label>
          <textarea name="kendala" value={state.kendala} onChange={handleChange} placeholder="Tuliskan kendala yang dihadapi di lapangan..." className="text-sm px-3 py-2 border border-border rounded-lg bg-surface text-text-main outline-none focus:border-accent transition-colors resize-y min-h-[80px]"></textarea>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-muted uppercase tracking-wider">Catatan Project Manager</label>
          <textarea name="catatan" value={state.catatan} onChange={handleChange} placeholder="Catatan atau instruksi dari Project Manager..." className="text-sm px-3 py-2 border border-border rounded-lg bg-surface text-text-main outline-none focus:border-accent transition-colors resize-y min-h-[80px]"></textarea>
        </div>
      </div>

      <div className="flex gap-3 flex-wrap">
        <button onClick={simpanLaporan} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-sans text-sm font-medium cursor-pointer border-none transition-colors bg-accent text-white hover:bg-[#235c42]">
          <Save size={16} /> Simpan Laporan
        </button>
        <button onClick={onPrint} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-sans text-sm font-medium cursor-pointer transition-colors bg-surface2 text-text-main border border-border hover:bg-border">
          <Printer size={16} /> Cetak PDF / Print
        </button>
        
        <div className="w-px h-10 bg-border mx-1 hidden sm:block"></div>
        
        <input 
          type="file" 
          accept=".xlsx, .xls" 
          className="hidden" 
          ref={fileInputRef} 
          onChange={handleFileUpload} 
        />
        <button onClick={() => fileInputRef.current?.click()} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-sans text-sm font-medium cursor-pointer transition-colors bg-[#e8f5ee] text-accent border border-[#a0d6b8] hover:bg-[#d4edda]">
          <Upload size={16} /> Upload XLS
        </button>
      </div>
    </div>
  );
}
