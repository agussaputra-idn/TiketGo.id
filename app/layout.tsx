import './globals.css';
import { DM_Sans } from 'next/font/google';

const dmSans = DM_Sans({ subsets: ['latin'] });

export const metadata = {
  title: 'TiketGo.id - Solusi Perjalanan End-to-End',
  description: 'Cari tiket pesawat, hotel, dan aktivitas wisata dalam satu roadmap.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${dmSans.className} bg-slate-50 text-slate-900`}>
        {/* Navbar Sederhana */}
        <nav className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">TG</div>
              <span className="text-xl font-bold tracking-tight text-blue-900">TiketGo<span className="text-blue-500">.id</span></span>
            </div>
            <div className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
              <a href="#" className="hover:text-blue-600">Pesawat</a>
              <a href="#" className="hover:text-blue-600">Hotel</a>
              <a href="#" className="hover:text-blue-600">Sewa Mobil</a>
            </div>
          </div>
        </nav>

        {children}

        <footer className="bg-white border-t border-slate-200 py-10 mt-20 text-center">
          <p className="text-slate-400 text-sm">© 2026 TiketGo.id. Official Affiliate Partner.</p>
        </footer>
      </body>
    </html>
  );
}