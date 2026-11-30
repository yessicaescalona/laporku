"use client";

import { useState } from "react";
import { hapusLaporan } from "./actions";

export default function TombolHapus({ kode }: { kode: string }) {
  const [konfirmasi, setKonfirmasi] = useState(false);

  return (
    <div className="mt-4">
      {!konfirmasi ? (
        <button
          type="button"
          onClick={() => setKonfirmasi(true)}
          className="rounded-xl bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
        >
          Hapus Laporan
        </button>
      ) : (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
          <p className="font-semibold text-red-700">
            Yakin ingin menghapus laporan {kode}?
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            <form action={hapusLaporan}>
              <input type="hidden" name="kode" value={kode} />
              <button
                type="submit"
                className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
              >
                Ya, Hapus
              </button>
            </form>

            <button
              type="button"
              onClick={() => setKonfirmasi(false)}
              className="rounded-lg bg-gray-200 px-4 py-2 font-semibold text-gray-700 hover:bg-gray-300"
            >
              Batal
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
