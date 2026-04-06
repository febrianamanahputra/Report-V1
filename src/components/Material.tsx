import React from 'react';
import { AppState } from '../types';

interface Props {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export default function MaterialTab({ state, setState }: Props) {
  const updateMaterial = (i: number, key: 'nama' | 'jumlah' | 'sat', val: string) => {
    const newMaterials = [...state.materials];
    if (key === 'jumlah') {
      newMaterials[i][key] = parseFloat(val) || 0;
    } else {
      newMaterials[i][key] = val;
    }
    setState(s => ({ ...s, materials: newMaterials }));
  };

  const removeMaterial = (i: number) => {
    const newMaterials = [...state.materials];
    newMaterials.splice(i, 1);
    newMaterials.forEach((m, idx) => m.no = idx + 1);
    setState(s => ({ ...s, materials: newMaterials }));
  };

  const addMaterial = () => {
    const nama = prompt('Nama material:');
    if (!nama) return;
    const sat = prompt('Satuan (zak, ret, btg, lbr, dll):') || 'unit';
    const no = state.materials.length + 1;
    setState(s => ({
      ...s,
      materials: [...s.materials, { no, nama, jumlah: 0, sat }]
    }));
  };

  return (
    <div className="animate-in fade-in duration-300">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
        <div className="bg-surface border border-border rounded-xl p-5">
          <div className="text-xs font-medium uppercase tracking-wide text-muted mb-2">Total Nilai Bahan Tersisa</div>
          <div className="text-2xl font-semibold tracking-tight leading-none">Rp 8.297.000</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5">
          <div className="text-xs font-medium uppercase tracking-wide text-muted mb-2">Jumlah Item Material</div>
          <div className="text-2xl font-semibold tracking-tight leading-none">{state.materials.length}</div>
        </div>
      </div>

      <p className="text-base font-semibold text-text-main mb-4 flex items-center gap-2 before:content-[''] before:block before:w-1 before:h-4 before:bg-accent before:rounded-sm">
        Stok Material
      </p>
      <div className="bg-surface border border-border rounded-xl p-5">
        <div className="grid grid-cols-[40px_1fr_90px_70px] gap-3 pb-2.5 border-b border-border text-[11px] font-semibold text-muted uppercase tracking-wider">
          <span>#</span><span>Bahan / Material</span><span>Stok Tersisa</span><span>Satuan</span>
        </div>
        <div className="divide-y divide-border">
          {state.materials.map((m, i) => {
            const hasStock = m.jumlah > 0;
            return (
              <div key={i} className="grid grid-cols-[32px_1fr_auto_auto] gap-3 items-center py-2.5 text-sm">
                <span className="text-[11px] text-muted font-mono">{m.no}</span>
                <input
                  type="text"
                  value={m.nama}
                  onChange={(e) => updateMaterial(i, 'nama', e.target.value)}
                  className="text-sm px-2 py-1 border border-transparent hover:border-border focus:border-accent rounded bg-transparent outline-none transition-colors"
                />
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min="0"
                    value={m.jumlah}
                    onChange={(e) => updateMaterial(i, 'jumlah', e.target.value)}
                    className={`w-[70px] text-sm px-2 py-1 font-mono border border-transparent hover:border-border focus:border-accent rounded bg-transparent outline-none transition-colors ${hasStock ? 'text-accent font-semibold' : ''}`}
                  />
                  <input
                    type="text"
                    value={m.sat}
                    onChange={(e) => updateMaterial(i, 'sat', e.target.value)}
                    className="w-[55px] text-xs px-2 py-1 text-muted border border-transparent hover:border-border focus:border-accent rounded bg-transparent outline-none transition-colors"
                  />
                  <button onClick={() => removeMaterial(i)} className="px-2 py-1 text-xs bg-[#fdecea] text-danger border border-[#f5b3ae] rounded hover:bg-danger hover:text-white transition-colors">✕</button>
                </div>
              </div>
            );
          })}
        </div>
        <button onClick={addMaterial} className="w-full mt-3 py-2.5 border-2 border-dashed border-border rounded-lg text-sm text-muted hover:border-accent hover:text-accent hover:bg-[#e8f5ee] transition-colors flex items-center justify-center gap-2">
          + Tambah item material
        </button>
      </div>
    </div>
  );
}
