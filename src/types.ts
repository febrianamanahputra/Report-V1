export type Pekerjaan = { nama: string; persen: number };
export type Bobot = { no: string; nama: string; bobot: number; realisasi: number };
export type GajiHari = { ahad: number; senin: number; selasa: number; rabu: number; kamis: number; jumat: number; sabtu: number };
export type Worker = { nama: string; jabatan: string; gaji: GajiHari };
export type RekapGaji = { pekan: number; tanggal: string; gaji: number; realisasi: number; kumulatif: number; target: number; deviasi: number };
export type Material = { no: number; nama: string; jumlah: number; sat: string };

export type AppState = {
  pekan: number;
  tglMulai: string;
  tglSelesai: string;
  cuaca: string;
  jamKerja: string;
  kumLalu: number;
  progresIni: number;
  targetKumulatif: number;
  kendala: string;
  catatan: string;

  pekerjaanIni: Pekerjaan[];
  pekerjaanDepan: Pekerjaan[];
  bobotPekerjaan: Bobot[];
  workers: Worker[];
  rekapGaji: RekapGaji[];
  materials: Material[];

  settings: {
    nama: string;
    klien: string;
    rab: number;
    sm: string;
    pm: string;
    totalPekan: number;
  }
};
