import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kebijakan Privasi',
  description:
    'Kebijakan privasi Piala Dunia 2026: data yang dikumpulkan, cookie analitik (Google Tag Manager, Google Analytics, Vercel Analytics), dan cara menghubungi kami.',
  alternates: { canonical: '/privasi' },
};

export default function PrivasiPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-display font-bold text-3xl sm:text-4xl uppercase mb-2">Kebijakan Privasi</h1>
      <p className="text-text-dim text-sm mb-8">Terakhir diperbarui: 3 Desember 2026</p>
      <div className="space-y-6 text-text-muted leading-relaxed">
        <section>
          <h2 className="font-display font-bold text-lg uppercase text-text mb-2">Data yang kami kumpulkan</h2>
          <p>
            Situs ini tidak punya akun, formulir, atau kolom komentar. Kami tidak meminta nama, email, atau data
            pribadi lain dari pengunjung. Data yang terkumpul hanya data penggunaan anonim lewat layanan analitik di bawah.
          </p>
        </section>
        <section>
          <h2 className="font-display font-bold text-lg uppercase text-text mb-2">Cookie dan analitik</h2>
          <p className="mb-2">Kami memakai layanan pihak ketiga berikut untuk memahami cara situs dipakai:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Google Tag Manager dan Google Analytics: mencatat halaman yang dibuka, jenis perangkat, browser, dan perkiraan lokasi lewat cookie.</li>
            <li>Vercel Analytics: statistik kunjungan dan performa halaman.</li>
          </ul>
          <p className="mt-2">
            Kamu bisa menolak atau menghapus cookie lewat pengaturan browser. Situs tetap bisa dipakai tanpa cookie.
          </p>
        </section>
        <section>
          <h2 className="font-display font-bold text-lg uppercase text-text mb-2">Preferensi tersimpan di perangkatmu</h2>
          <p>Tema tampilan dan pilihan prediksi disimpan di browser (localStorage) dan tidak dikirim ke server kami.</p>
        </section>
        <section>
          <h2 className="font-display font-bold text-lg uppercase text-text mb-2">Layanan pihak ketiga lain</h2>
          <p>Gambar latar beranda dimuat dari picsum.photos, dan lambang tim dari crests.football-data.org. Saat itu browser kamu meminta file dari server mereka, sehingga alamat IP kamu terlihat oleh layanan tersebut.</p>
        </section>
        <section>
          <h2 className="font-display font-bold text-lg uppercase text-text mb-2">Kontak</h2>
          <p>
            Pertanyaan tentang privasi bisa dikirim ke{' '}
            <a href="mailto:ganoolmovie5th@gmail.com" className="text-accent hover:text-accent-hover">ganoolmovie5th@gmail.com</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
