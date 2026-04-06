import React from 'react';
import { AppState } from '../types';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

interface Props {
  state: AppState;
}

export default function PrintLayout({ state }: Props) {
  const fmtDate = (d: string) => {
    try {
      return format(new Date(d), 'd MMMM yyyy', { locale: id });
    } catch {
      return d;
    }
  };

  const tglRange = `${fmtDate(state.tglMulai)} – ${fmtDate(state.tglSelesai)}`;
  const realisasi = state.kumLalu + state.progresIni;
  const deviasi = realisasi - state.targetKumulatif;

  const totalGajiPekan = state.workers.reduce((s, w) =>
    s + Object.values(w.gaji).reduce((a, b) => a + (b || 0), 0), 0);

  const hariList = ['ahad', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'] as const;
  const perHari = hariList.map(h => state.workers.reduce((s, w) => s + (w.gaji[h] || 0), 0));

  return (
    <div id="print-area" className="hidden print:block">
      {/* SHEET 1 – SAMPUL */}
      <div className="print-page">
        <div className="mb-[6pt]">
          <table className="pt border border-[#888]">
            <tbody>
              <tr>
                <td className="w-[22%] p-[10pt] align-middle bg-info">
                  <div className="text-[8pt] font-bold">KLIEN</div>
                  <div className="text-[11pt] font-bold mt-[4pt]">{state.settings.klien}</div>
                </td>
                <td className="w-[50%] p-[10pt] text-center align-middle bg-amber">
                  <div className="text-[13pt] font-bold leading-[1.5]">LAPORAN PROGRES PEKANAN</div>
                  <div className="text-[11pt] font-bold">KOMPLEKS IDI</div>
                </td>
                <td className="w-[28%] p-[10pt] align-middle bg-info">
                  <div className="text-[8pt] font-bold">PEKAN KE:</div>
                  <div className="text-[22pt] font-bold text-center mt-[2pt]">{state.pekan}</div>
                  <div className="text-[8pt] text-center mt-[2pt]">{tglRange}</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <table className="w-full border-collapse mb-[8pt]">
          <tbody>
            <tr>
              <td className="w-[55%] p-[6pt_8pt] border-[0.5pt] border-[#aaa] align-top text-[8.5pt] leading-[1.7]">
                <strong>RENOVASI BANGUNAN</strong><br />
                {state.settings.nama}<br /><br />
                <strong>PIC PROJECT :</strong><br />
                Site Manager : {state.settings.sm}<br />
                Project Manager : {state.settings.pm}<br /><br />
                RAB: Rp {state.settings.rab.toLocaleString('id-ID')}<br />
                WAKTU PEKERJAAN: {state.settings.totalPekan} Pekan
              </td>
              <td className="w-[45%] p-0 border-[0.5pt] border-[#aaa] align-top">
                <table className="w-full border-collapse">
                  <tbody>
                    <tr><td className="p-[4pt_8pt] border-b-[0.5pt] border-[#ddd] bg-yellow">KUMULATIF PEKAN LALU:</td>
                      <td className="p-[4pt_8pt] border-b-[0.5pt] border-[#ddd] font-bold text-right bg-yellow">{state.kumLalu.toFixed(4)}%</td></tr>
                    <tr><td className="p-[4pt_8pt] border-b-[0.5pt] border-[#ddd] bg-yellow">PEKAN INI :</td>
                      <td className="p-[4pt_8pt] border-b-[0.5pt] border-[#ddd] font-bold text-right bg-yellow">{state.progresIni.toFixed(4)}%</td></tr>
                    <tr><td className="p-[4pt_8pt] border-b-[0.5pt] border-[#ddd] bg-yellow">KUMULATIF RENCANA :</td>
                      <td className="p-[4pt_8pt] border-b-[0.5pt] border-[#ddd] font-bold text-right bg-yellow">{state.targetKumulatif.toFixed(4)}%</td></tr>
                    <tr><td className="p-[4pt_8pt] border-b-[0.5pt] border-[#ddd] bg-yellow">KUMULATIF REALISASI:</td>
                      <td className="p-[4pt_8pt] border-b-[0.5pt] border-[#ddd] font-bold text-right bg-yellow">{realisasi.toFixed(4)}%</td></tr>
                    <tr><td className="p-[4pt_8pt] bg-yellow">DEVIASI :</td>
                      <td className={`p-[4pt_8pt] font-bold text-right bg-yellow ${deviasi < 0 ? 'text-[#cc0000]' : ''}`}>{deviasi.toFixed(4)}%</td></tr>
                  </tbody>
                </table>
                <table className="w-full border-collapse mt-[4pt]">
                  <tbody>
                    <tr><td colSpan={2} className="p-[4pt_8pt] font-bold text-center bg-yellow">
                      Progres Pekan Ini: <span className="text-[11pt]">{state.progresIni.toFixed(4)}%</span>
                    </td></tr>
                    <tr><td colSpan={2} className="p-[2pt_8pt] text-center text-[7.5pt] bg-yellow">
                      Dari Target TS: {state.targetKumulatif.toFixed(4)}%
                    </td></tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>

        <table className="pt">
          <tbody>
            <tr><td colSpan={2} className="bold bg-green tc fs10">PROGRES PEKERJAAN PEKAN INI</td>
              <td colSpan={2} className="bold bg-green tc fs10">RENCANA PEKERJAAN PEKAN DEPAN</td></tr>
            <tr>
              <td colSpan={2} className="p-0 align-top">
                <table className="w-full border-collapse">
                  <tbody>
                    {state.pekerjaanIni.map((p, i) => (
                      <tr key={i}><td className="p-[3pt_6pt]">- {p.nama}</td><td className="tc p-[3pt_6pt]">(Progress {p.persen}%)</td></tr>
                    ))}
                  </tbody>
                </table>
              </td>
              <td colSpan={2} className="p-0 align-top">
                <table className="w-full border-collapse">
                  <tbody>
                    {state.pekerjaanDepan.map((p, i) => (
                      <tr key={i}><td className="p-[3pt_6pt]">- {p.nama}</td><td className="tc p-[3pt_6pt]">(Progress {p.persen}%)</td></tr>
                    ))}
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SHEET 7 – LAPORAN PEKANAN */}
      <div className="print-page">
        <div className="text-center p-[6pt_0] text-[12pt] font-bold bg-[#1a7a4a] text-white mb-[6pt]">
          REKAP LAPORAN HARIAN
        </div>
        <table className="pt mb-[6pt]">
          <tbody>
            <tr>
              <td rowSpan={2} className="w-[18%] align-top bg-info">
                <div className="small bold">PEMILIK</div>
                <div className="bold">{state.settings.klien}</div>
                <div className="small bold mt-[6pt]">Manajemen Konstruksi</div>
                <div>RENOVKI.COM</div>
                <div className="small bold mt-[6pt]">Kontraktor Pelaksana</div>
                <div>PT. Renovasi Konstruksi Indonesia</div>
              </td>
              <td className="w-[42%] align-top bg-amber">
                <div className="bold">NAMA PROYEK:</div>
                <div>RENOVASI BANGUNAN</div>
                <div>JL A. PETTARANI KOMP. IDI</div>
              </td>
              <td className="w-[40%] align-top bg-info">
                <table className="w-full border-collapse text-[8pt]">
                  <tbody>
                    <tr><td>Laporan Pekan Ke</td><td className="bold bg-yellow tc">{state.pekan}</td></tr>
                    <tr><td>Hari</td><td>{format(new Date(state.tglSelesai), 'EEEE', { locale: id })}</td></tr>
                    <tr><td>Tanggal</td><td>{fmtDate(state.tglSelesai)}</td></tr>
                    <tr><td>Jam Kerja</td><td>{state.jamKerja}</td></tr>
                  </tbody>
                </table>
              </td>
            </tr>
            <tr>
              <td colSpan={2} className="bg-info">
                <div className="bold small mb-[3pt]">Keadaan Cuaca Hari Ini</div>
                <div className="flex gap-[8pt]">
                  {['Cerah', 'Mendung', 'Gerimis', 'Hujan'].map(c => (
                    <div key={c} className={`border border-[#aaa] p-[1pt_5pt] min-w-[40pt] text-center text-[7.5pt] ${c === state.cuaca ? 'bg-[#c6efce] font-bold' : ''}`}>{c}</div>
                  ))}
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <table className="pt mb-[6pt]">
          <tbody>
            <tr><td colSpan={6} className="bold bg-hdr p-[5pt_8pt] text-[9pt]">URAIAN KEGIATAN</td></tr>
            <tr><td colSpan={6} className="p-[6pt_8pt] whitespace-pre-line text-[8pt] leading-[1.8]">
              {state.pekerjaanIni.map(p => `· ${p.nama} (Progress ${p.persen}%)`).join('\n')}
            </td></tr>
          </tbody>
        </table>

        <table className="pt w-[60%] float-left mr-[4%] mb-[8pt]">
          <thead>
            <tr>
              <th className="bg-hdr w-[8%]">NO.</th>
              <th className="bg-hdr w-[55%]">JENIS TENAGA KERJA</th>
              <th className="bg-hdr w-[20%]">JUMLAH</th>
              <th className="bg-hdr w-[17%]">SAT</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="tc">1</td><td>Kepala Tukang</td><td className="tc bold">{state.workers.filter(w => w.jabatan === 'Kepala Tukang').length || 1}</td><td className="tc">org</td></tr>
            <tr><td className="tc">2</td><td>Tukang Batu</td><td className="tc bold">{state.workers.filter(w => w.jabatan === 'Tukang').length || 4}</td><td className="tc">org</td></tr>
            <tr><td className="tc">3</td><td>Tukang Kayu</td><td className="tc bold"></td><td className="tc">org</td></tr>
            <tr><td className="tc">4</td><td>Tukang Besi</td><td className="tc bold"></td><td className="tc">org</td></tr>
            <tr><td className="tc">5</td><td>Tukang Cat</td><td className="tc bold">2</td><td className="tc">org</td></tr>
            <tr><td className="tc">6</td><td>Tukang Listrik</td><td className="tc bold">1</td><td className="tc">org</td></tr>
            <tr><td className="tc">7</td><td>Buruh</td><td className="tc bold">{state.workers.filter(w => w.jabatan === 'Buruh').length || 4}</td><td className="tc">org</td></tr>
          </tbody>
        </table>

        <table className="pt w-[36%] float-left mb-[8pt]">
          <tbody>
            <tr><th colSpan={2} className="bg-hdr">CATATAN PROJECT MANAGER</th></tr>
            <tr><td colSpan={2} className="p-[6pt] min-h-[60pt] whitespace-pre-line text-[8pt]">{state.catatan || '–'}</td></tr>
            {state.kendala && (
              <>
                <tr><th colSpan={2} className="bg-hdr">KENDALA LAPANGAN</th></tr>
                <tr><td colSpan={2} className="p-[6pt] text-[8pt]">{state.kendala}</td></tr>
              </>
            )}
          </tbody>
        </table>

        <div className="clear-both mt-[8pt]">
          <table className="pt">
            <tbody>
              <tr>
                <td className="w-[50%] p-[6pt] text-center">
                  <div className="mb-[40pt] text-[8pt]">Dilaporkan Oleh</div>
                  <div className="bold">{state.settings.sm}</div>
                  <div className="small">Pelaksana Lapangan</div>
                </td>
                <td className="w-[50%] p-[6pt] text-center">
                  <div className="mb-[40pt] text-[8pt]">Diperiksa Oleh</div>
                  <div className="bold">{state.settings.pm}</div>
                  <div className="small">Project Manager</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* SHEET 5 – GAJI TUKANG */}
      <div className="print-page">
        <div className="text-center p-[5pt_0] text-[12pt] font-bold bg-[#1a7a4a] text-white mb-[2pt]">
          ABSEN TUKANG
        </div>
        <div className="text-center p-[4pt_0] text-[10pt] font-bold bg-[#2d9e63] text-white mb-[6pt]">
          DAFTAR GAJI HARIAN PEKERJA
        </div>
        <table className="pt w-[60%] mb-[6pt]">
          <tbody>
            <tr><td className="bold w-[35%]">NAMA PROYEK</td><td>:</td><td>{state.settings.nama}</td></tr>
            <tr><td className="bold">JENIS PEKERJAAN</td><td>:</td><td>RENOVASI</td></tr>
            <tr><td className="bold">LOKASI</td><td>:</td><td>Kompleks IDI</td></tr>
            <tr><td className="bold">TANGGAL</td><td>:</td><td>{fmtDate(state.tglMulai)} s/d {fmtDate(state.tglSelesai)}</td></tr>
            <tr><td className="bold">PEKAN KE-</td><td>:</td><td>{state.pekan}</td></tr>
            <tr><td className="bold">PELAKSANA</td><td>:</td><td>{state.settings.sm}</td></tr>
          </tbody>
        </table>

        <table className="pt">
          <thead>
            <tr>
              <th className="bg-hdr w-[4%]" rowSpan={2}>NO.</th>
              <th className="bg-hdr w-[14%]" rowSpan={2}>NAMA</th>
              <th className="bg-hdr w-[13%]" rowSpan={2}>JABATAN</th>
              <th className="bg-hdr" colSpan={7}>NILAI GAJI HARIAN</th>
              <th className="bg-hdr w-[13%]" rowSpan={2}>TOTAL TIAP PEKERJA</th>
              <th className="bg-hdr w-[8%]" rowSpan={2}>KET.</th>
            </tr>
            <tr>
              {['AHAD', 'SENIN', 'SELASA', 'RABU', 'KAMIS', 'JUMAT', 'SABTU'].map((h, i) => (
                <th key={h} className={`bg-hdr2 w-[8%] ${i === 0 ? 'red' : ''}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {state.workers.map((w, i) => {
              const total = hariList.reduce((s, h) => s + (w.gaji[h] || 0), 0);
              return (
                <tr key={i}>
                  <td className="tc">{i + 1}</td>
                  <td>{w.nama}</td>
                  <td className="tc">{w.jabatan}</td>
                  {hariList.map(h => {
                    const v = w.gaji[h] || 0;
                    return <td key={h} className={`tc ${v > 0 ? 'abs-day-hadir' : 'abs-day-off'}`}>{v > 0 ? v.toLocaleString('id-ID') : '-'}</td>;
                  })}
                  <td className="tc bold bg-cyan">{total.toLocaleString('id-ID')}</td>
                  <td></td>
                </tr>
              );
            })}
            <tr className="abs-total-row">
              <td colSpan={3} className="bold tc">TOTAL PER HARI</td>
              {perHari.map((v, i) => <td key={i} className="tc bold">{v > 0 ? v.toLocaleString('id-ID') : '-'}</td>)}
              <td className="tc bold bg-lgreen">{totalGajiPekan.toLocaleString('id-ID')}</td>
              <td></td>
            </tr>
          </tbody>
        </table>

        <table className="pt w-[50%] mt-[4pt]">
          <tbody>
            <tr className="abs-total-row">
              <td colSpan={2} className="bold">TOTAL KESELURUHAN SEPEKAN</td>
              <td className="bold tc bg-lgreen">Rp {totalGajiPekan.toLocaleString('id-ID')}</td>
            </tr>
          </tbody>
        </table>

        <div className="mt-[20pt] text-right text-[8pt]">
          <div className="mb-[36pt]">Dibuat Oleh</div>
          <div className="bold">{state.settings.sm}</div>
          <div>PELAKSANA</div>
        </div>
      </div>

      {/* SHEET 4 – STOK MATERIAL */}
      <div className="print-page">
        <div className="text-center p-[6pt] text-[12pt] font-bold bg-[#1a7a4a] text-white mb-[4pt]">
          LAPORAN STOK MATERIAL
        </div>
        <table className="pt w-full mb-[4pt] text-[8pt]">
          <tbody>
            <tr>
              <td className="w-[50%]">
                <table className="w-full border-collapse">
                  <tbody>
                    <tr><td className="w-[40%] bold">Nama Pekerjaan</td><td>: Renovasi Rumah Tinggal</td></tr>
                    <tr><td className="bold">Lokasi</td><td>: Kompleks IDI</td></tr>
                    <tr><td className="bold">Penanggung Jawab</td><td>: Pelaksana Lapangan</td></tr>
                  </tbody>
                </table>
              </td>
              <td className="w-[50%]">
                <table className="w-full border-collapse">
                  <tbody>
                    <tr><td className="w-[40%] bold">Pekan</td><td>: {state.pekan} dari {state.settings.totalPekan} pekan</td></tr>
                    <tr><td className="bold">Tanggal</td><td>: {tglRange}</td></tr>
                    <tr><td className="bold">Proyek</td><td>: {state.settings.nama}</td></tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>

        <table className="pt text-[7.5pt]">
          <thead>
            <tr>
              <th className="bg-hdr w-[4%]" rowSpan={2}>NO.</th>
              <th className="bg-hdr w-[18%]" rowSpan={2}>BAHAN/MATERIAL</th>
              <th className="bg-hdr" colSpan={2}>TOTAL MASUK</th>
              <th className="bg-hdr" colSpan={2}>STOK PEKAN LALU</th>
              <th className="bg-hdr" colSpan={2}>MASUK PEKAN INI</th>
              <th className="bg-hdr" colSpan={2}>PEMAKAIAN PEKAN INI</th>
              <th className="bg-hdr" colSpan={2}>STOK TERSISA</th>
              <th className="bg-hdr" colSpan={2}>HARGA BAHAN TERSISA</th>
            </tr>
            <tr>
              {['JML', 'SAT', 'JML', 'SAT', 'JML', 'SAT', 'JML', 'SAT', 'JML', 'SAT', 'HARGA SAT', 'JML HARGA'].map((h, i) => (
                <th key={i} className="bg-hdr2">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {state.materials.map((m, i) => (
              <tr key={i}>
                <td className="tc">{m.no}</td>
                <td>{m.nama}</td>
                <td className="tc">-</td><td className="tc">-</td>
                <td className="tc">-</td><td className="tc">-</td>
                <td className="tc">-</td><td className="tc">-</td>
                <td className="tc">-</td><td className="tc">-</td>
                <td className={`tc bold ${m.jumlah > 0 ? 'bg-lgreen' : ''}`}>{m.jumlah || '-'}</td>
                <td className="tc">{m.sat}</td>
                <td className="tc">-</td>
                <td className="tc">-</td>
              </tr>
            ))}
            <tr className="mat-total-row">
              <td colSpan={12} className="bold tr">TOTAL NILAI HARGA BAHAN YANG TERSISA</td>
              <td colSpan={2} className="bold tc">Rp 8.297.000</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
