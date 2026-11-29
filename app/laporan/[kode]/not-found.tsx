
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-blue-50 px-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
        <h1 className="text-6xl font-bold text-blue-700">
          404
        </h1>

        <h2 className="mt-4 text-2xl font-bold text-gray-800">
          Laporan Tidak Ditemukan
        </h2>

        <p className="mt-3 text-gray-600">
          Maaf, kode laporan yang kamu cari tidak tersedia
          atau sudah tidak ditemukan.
        </p>

        <Link
          href="/laporan"
          className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Kembali ke Daftar Laporan
        </Link>
      </div>
    </main>
  );
}
