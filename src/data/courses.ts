import coursesRaw from './courses.json';

export interface CourseCpmk {
  kode: string;
  cpl: string;
  deskripsi: string;
}

export interface CourseWeight {
  key: string;
  label: string;
  bobot: number;
}

export interface CourseWeek {
  minggu: number;
  topik: string;
  subCpmk: string;
  metode: string;
  bobot: number;
}

export interface Course {
  kode: string;
  nama: string;
  semester: number;
  sksTotal: number;
  sksTeori: number;
  sksPraktikum: number;
  prasyarat: string;
  deskripsi: string[];
  cpls: string[];
  cpmks: CourseCpmk[];
  bobot: CourseWeight[];
  referensiUtama: string[];
  referensiPendukung: string[];
  mingguan: CourseWeek[];
}

export const COURSES: Course[] = coursesRaw as Course[];

export const SEMESTER_SUMMARY = [1, 2, 3, 4, 5, 6, 7, 8].map((sem) => {
  const items = COURSES.filter((c) => c.semester === sem);
  return {
    semester: sem,
    count: items.length,
    sksTotal: items.reduce((s, c) => s + c.sksTotal, 0),
    sksTeori: items.reduce((s, c) => s + c.sksTeori, 0),
    sksPraktikum: items.reduce((s, c) => s + c.sksPraktikum, 0),
  };
});
