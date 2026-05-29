import { useEffect, useState } from "react";
import { Student } from "../data/students";

interface StudentCardProps {
  student: Student;
}

function ScoreBadge({
  label,
  score,
  note,
}: {
  label: string;
  score: number;
  note: string;
}) {
  const pct = Math.min((score / 100) * 100, 100);

  return (
    <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm shadow-emerald-100/40">
      <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-emerald-600/70">
        {label}
      </p>
      <p className="text-3xl font-bold text-emerald-900">{score.toFixed(2)}</p>
      <p className="mb-3 text-sm font-semibold text-emerald-700/80">({note})</p>
      <div className="h-2 w-full overflow-hidden rounded-full bg-emerald-50">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 transition-all duration-1000 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default function StudentCard({ student }: StudentCardProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 50);
    return () => clearTimeout(t);
  }, []);

  const avgScore =
    (student.nilai_matematika + student.nilai_bahasa_indonesia) / 2;

  return (
    <div
      className={`transition-all duration-500 ${
        show ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      <div className="relative mb-4 overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 via-emerald-600 to-emerald-700 p-6 text-white shadow-2xl shadow-emerald-200">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/10" />

        <div className="relative flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-3xl font-bold backdrop-blur-sm">
              {student.nama_peserta.charAt(0)}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-100">
                Data Peserta
              </p>
              <h2 className="mt-0.5 text-xl font-bold leading-tight">
                {student.nama_peserta}
              </h2>
              <p className="mt-1 text-sm text-emerald-100">{student.ttl}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-3">
        <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm shadow-emerald-100/40">
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-emerald-600/70">
            NISN
          </p>
          <p className="text-lg font-bold text-emerald-900 font-mono tracking-wider">
            {student.nisn}
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm shadow-emerald-100/40">
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-emerald-600/70">
            No. Peserta
          </p>
          <p className="text-lg font-bold text-emerald-900 font-mono tracking-wider">
            {student.no_peserta}
          </p>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3">
        <ScoreBadge
          label="Matematika"
          score={student.nilai_matematika}
          note={student.keterangan_matematika}
        />
        <ScoreBadge
          label="Bahasa Indonesia"
          score={student.nilai_bahasa_indonesia}
          note={student.keterangan_bahasa_indonesia}
        />
      </div>

      <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-emerald-800 to-emerald-900 p-4 text-white shadow-lg shadow-emerald-200/40">
        <div>
          <p className="mb-0.5 text-xs font-semibold uppercase tracking-widest text-emerald-100/80">
            Rata-rata Nilai
          </p>
          <p className="text-3xl font-bold">{avgScore.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}
