import { useState, useRef, useCallback } from "react";
import { findStudentByNISN, Student } from "./data/students";
import StudentCard from "./components/StudentCard";
import Toast from "./components/Toast";

interface ToastData {
  id: number;
  message: string;
}

export default function App() {
  const [nisn, setNisn] = useState("");
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const [shake, setShake] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = (message: string) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
  };

  const handleSearch = async () => {
    const trimmed = nisn.trim();
    if (!trimmed) {
      addToast("Harap masukkan NISN terlebih dahulu.");
      triggerShake();
      return;
    }
    if (!/^\d+$/.test(trimmed)) {
      addToast("NISN hanya boleh berisi angka.");
      triggerShake();
      return;
    }

    setLoading(true);
    setStudent(null);
    setSearched(false);

    await new Promise((res) => setTimeout(res, 800));

    const found = findStudentByNISN(trimmed);
    setLoading(false);
    setSearched(true);

    if (found) {
      setStudent(found);
    } else {
      addToast(`NISN "${trimmed}" tidak ditemukan dalam database.`);
      triggerShake();
    }
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 600);
  };

  const handleReset = () => {
    setNisn("");
    setStudent(null);
    setSearched(false);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-emerald-100/50 to-white flex flex-col items-center justify-start py-12 px-4">
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-2">
        {toasts.map((t) => (
          <Toast
            key={t.id}
            message={t.message}
            onClose={() => removeToast(t.id)}
          />
        ))}
      </div>

      <div className="mb-10 text-center">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 shadow-xl shadow-emerald-200 mb-4">
          <svg
            className="h-8 w-8 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.627 48.627 0 0 1 12 20.904a48.627 48.627 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 3.741-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
            />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-emerald-900 tracking-tight">
          Cek Nilai TKA 2026
        </h1>
        <p className="mt-2 text-emerald-700/80 text-sm">
          Masukkan NISN untuk melihat data dan hasil ujian peserta
        </p>
      </div>

      <div className="w-full max-w-md">
        <div
          className={`relative flex items-center rounded-2xl bg-white shadow-xl shadow-emerald-200/60 ring-1 ring-emerald-200 transition-all duration-300 focus-within:ring-2 focus-within:ring-emerald-400 focus-within:shadow-emerald-100 ${
            shake ? "animate-shake" : ""
          }`}
        >
          <div className="pointer-events-none pl-4 text-emerald-500">
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
          </div>
          <input
            ref={inputRef}
            type="text"
            inputMode="numeric"
            pattern="\d*"
            maxLength={10}
            value={nisn}
            onChange={(e) => setNisn(e.target.value.replace(/\D/g, ""))}
            onKeyDown={handleKeyDown}
            placeholder="Masukkan NISN..."
            className="flex-1 bg-transparent px-3 py-4 text-sm text-emerald-900 placeholder-emerald-400 outline-none font-mono tracking-wider"
          />
          {nisn && (
            <button
              onClick={() => {
                setNisn("");
                setStudent(null);
                setSearched(false);
              }}
              className="mr-2 flex h-7 w-7 items-center justify-center rounded-full text-emerald-400 hover:bg-emerald-50 hover:text-emerald-600 transition-colors"
            >
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
          <button
            onClick={handleSearch}
            disabled={loading}
            className="m-1.5 flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-200 transition-all hover:from-emerald-600 hover:to-emerald-800 hover:shadow-lg active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <svg
                  className="h-4 w-4 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  />
                </svg>
                Mencari...
              </>
            ) : (
              "Cari"
            )}
          </button>
        </div>
      </div>

      <div className="mt-8 w-full max-w-md">
        {loading && (
          <div className="space-y-3 animate-pulse">
            <div className="h-32 rounded-3xl bg-white/60" />
            <div className="grid grid-cols-2 gap-3">
              <div className="h-20 rounded-2xl bg-white/60" />
              <div className="h-20 rounded-2xl bg-white/60" />
              <div className="col-span-2 h-20 rounded-2xl bg-white/60" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="h-24 rounded-2xl bg-white/60" />
              <div className="h-24 rounded-2xl bg-white/60" />
            </div>
            <div className="h-16 rounded-2xl bg-white/60" />
          </div>
        )}

        {!loading && student && (
          <div>
            <StudentCard key={student.nisn} student={student} />
          </div>
        )}

        {!loading && searched && !student && (
          <div className="flex flex-col items-center justify-center rounded-3xl bg-white p-10 text-center shadow-xl shadow-emerald-100 border border-emerald-100 animate-fade-in">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-3xl">
              ?
            </div>
            <h3 className="text-lg font-bold text-emerald-900">
              Data Tidak Ditemukan
            </h3>
            <p className="mt-1.5 text-sm text-emerald-700/80">
              NISN yang kamu masukkan tidak terdaftar dalam sistem.
            </p>
            <button
              onClick={handleReset}
              className="mt-5 rounded-xl bg-emerald-50 px-6 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-100 transition-colors"
            >
              Coba Lagi
            </button>
          </div>
        )}

        {!loading && !searched && (
          <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-emerald-200 bg-white/50 p-10 text-center">
            <div className="mb-3 text-4xl">TKA</div>
            <p className="text-sm font-medium text-emerald-700/80">
              Masukkan NISN di atas untuk memulai pencarian
            </p>
          </div>
        )}
      </div>

      <footer className="mt-12 text-center text-xs text-emerald-700/70">
        © {new Date().getFullYear()} Cek Nilai TKA 2026.{" "}
        <span className="mx-2 inline-block">|</span> Made by Codemate
      </footer>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          15% { transform: translateX(-6px); }
          30% { transform: translateX(6px); }
          45% { transform: translateX(-4px); }
          60% { transform: translateX(4px); }
          75% { transform: translateX(-2px); }
          90% { transform: translateX(2px); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.4s ease-out;
        }
      `}</style>
    </div>
  );
}
