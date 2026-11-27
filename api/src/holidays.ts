/**
 * Hari libur nasional dan cuti bersama Indonesia menurut SKB 3 Menteri (dipakai fitur "redup pada hari libur").
 *
 * - 2026: SKB Nomor 1497/2/5 Tahun 2025 (setneg.go.id, 19 Sep 2025).
 * - 2027: SKB Nomor 1205, 3, dan 2 Tahun 2026, ditandatangani 15 Sep 2026 (kemenag.go.id, menpan.go.id, Kemenko PMK).
 *
 * Perbarui tiap tahun setelah SKB tahun berikutnya terbit (biasanya September). Tanggal Idulfitri dan Iduladha
 * mengikuti SKB; bila pemerintah menggeser tanggal lewat sidang isbat, ubah di sini. Salinan yang sama ada di
 * aplikasi TV (Holidays.kt) untuk TV mandiri; TV terhubung memakai daftar dari bundle.
 */
export type HolidayKind = "LIBUR" | "CUTI";

export interface Holiday {
  date: string;
  kind: HolidayKind;
  name: string;
}

const L = (date: string, name: string): Holiday => ({ date, kind: "LIBUR", name });
const C = (date: string, name: string): Holiday => ({ date, kind: "CUTI", name });

export const HOLIDAYS: readonly Holiday[] = [
  // 2026
  L("2026-01-01", "Tahun Baru 2026 Masehi"),
  L("2026-01-16", "Isra Mikraj Nabi Muhammad saw."),
  C("2026-02-16", "Cuti bersama Tahun Baru Imlek"),
  L("2026-02-17", "Tahun Baru Imlek 2577 Kongzili"),
  C("2026-03-18", "Cuti bersama Hari Suci Nyepi"),
  L("2026-03-19", "Hari Suci Nyepi (Tahun Baru Saka 1948)"),
  C("2026-03-20", "Cuti bersama Idulfitri"),
  L("2026-03-21", "Idulfitri 1447 H"),
  L("2026-03-22", "Idulfitri 1447 H"),
  C("2026-03-23", "Cuti bersama Idulfitri"),
  C("2026-03-24", "Cuti bersama Idulfitri"),
  L("2026-04-03", "Wafat Yesus Kristus"),
  L("2026-04-05", "Kebangkitan Yesus Kristus (Paskah)"),
  L("2026-05-01", "Hari Buruh Internasional"),
  L("2026-05-14", "Kenaikan Yesus Kristus"),
  C("2026-05-15", "Cuti bersama Kenaikan Yesus Kristus"),
  L("2026-05-27", "Iduladha 1447 H"),
  C("2026-05-28", "Cuti bersama Iduladha"),
  L("2026-05-31", "Hari Raya Waisak 2570 BE"),
  L("2026-06-01", "Hari Lahir Pancasila"),
  L("2026-06-16", "1 Muharam Tahun Baru Islam 1448 H"),
  L("2026-08-17", "Proklamasi Kemerdekaan"),
  L("2026-08-25", "Maulid Nabi Muhammad saw."),
  C("2026-12-24", "Cuti bersama Natal"),
  L("2026-12-25", "Kelahiran Yesus Kristus"),
  // 2027
  L("2027-01-01", "Tahun Baru 2027 Masehi"),
  L("2027-01-05", "Isra Mikraj Nabi Muhammad saw. 1448 H"),
  C("2027-02-05", "Cuti bersama Tahun Baru Imlek"),
  L("2027-02-06", "Tahun Baru Imlek 2578 Kongzili"),
  L("2027-03-08", "Hari Suci Nyepi (Tahun Baru Saka 1949)"),
  C("2027-03-09", "Cuti bersama Idulfitri"),
  L("2027-03-10", "Idulfitri 1448 H"),
  L("2027-03-11", "Idulfitri 1448 H"),
  C("2027-03-12", "Cuti bersama Idulfitri"),
  C("2027-03-15", "Cuti bersama Idulfitri"),
  C("2027-03-25", "Cuti bersama Wafat Yesus Kristus"),
  L("2027-03-26", "Wafat Yesus Kristus"),
  L("2027-03-28", "Kebangkitan Yesus Kristus (Paskah)"),
  L("2027-05-01", "Hari Buruh Internasional"),
  L("2027-05-06", "Kenaikan Yesus Kristus"),
  L("2027-05-17", "Iduladha 1448 H"),
  C("2027-05-18", "Cuti bersama Iduladha"),
  C("2027-05-19", "Cuti bersama Waisak"),
  L("2027-05-20", "Hari Raya Waisak 2571 BE"),
  L("2027-06-01", "Hari Lahir Pancasila"),
  L("2027-06-06", "1 Muharam Tahun Baru Islam 1449 H"),
  L("2027-08-15", "Maulid Nabi Muhammad saw."),
  L("2027-08-17", "Proklamasi Kemerdekaan"),
  C("2027-12-24", "Cuti bersama Natal"),
  L("2027-12-25", "Kelahiran Yesus Kristus"),
  L("2027-12-26", "Isra Mikraj Nabi Muhammad saw. 1449 H"),
];
