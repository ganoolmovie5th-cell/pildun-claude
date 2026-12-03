import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="font-display font-bold text-7xl text-accent mb-2">404</p>
        <h1 className="font-display font-bold text-2xl uppercase mb-2">Halaman tidak ditemukan</h1>
        <p className="text-text-muted mb-8">
          Halaman yang kamu cari tidak ada atau sudah dipindahkan.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center text-sm">
          <Link href="/" className="bg-accent hover:bg-accent-hover text-white font-semibold px-6 py-2.5 rounded-lg transition-colors">
            Beranda
          </Link>
          <Link href="/matches" className="border border-line hover:bg-surface-2 text-text font-medium px-6 py-2.5 rounded-lg transition-colors">
            Pertandingan
          </Link>
          <Link href="/groups" className="border border-line hover:bg-surface-2 text-text font-medium px-6 py-2.5 rounded-lg transition-colors">
            Grup
          </Link>
        </div>
      </div>
    </div>
  );
}
