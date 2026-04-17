import React from 'react';
import { Search, MapPin, Calendar, Plane } from 'lucide-react';

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20 px-6 relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Satu Pencarian,<br />Seluruh Perjalanan Beres.
          </h1>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl">
            TiketGo membantu Anda merancang roadmap perjalanan mulai dari tiket pesawat hingga atraksi wisata di kota tujuan.
          </p>

          {/* Search Box */}
          <div className="bg-white p-4 md:p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2 items-center text-slate-800">
            <div className="flex-grow flex items-center gap-3 px-4 py-3 border-b md:border-b-0 md:border-r border-slate-100 w-full">
              <MapPin className="text-blue-600" size={20} />
              <input type="text" placeholder="Ke mana tujuan Anda?" className="outline-none w-full font-medium" />
            </div>
            <div className="flex-grow flex items-center gap-3 px-4 py-3 w-full">
              <Calendar className="text-blue-600" size={20} />
              <input type="text" placeholder="Kapan berangkat?" className="outline-none w-full font-medium" />
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl font-bold flex items-center gap-2 w-full md:w-auto transition-all">
              <Search size={20} />
              Cari Tiket
            </button>
          </div>
        </div>

        {/* Dekorasi Abstract */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-800 -skew-x-12 translate-x-1/2 opacity-50"></div>
      </section>

      {/* Roadmap Preview Section */}
      <section className="max-w-6xl mx-auto py-20 px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-800">Alur Perjalanan TiketGo</h2>
          <p className="text-slate-500 mt-2">Kami membimbing Anda di setiap langkah liburan.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { step: '01', title: 'Terbang', desc: 'Tiket termurah dari Traveloka/Tiket.com', icon: Plane },
            { step: '02', title: 'Mobil', desc: 'Jemputan bandara & sewa mobil lepas kunci', icon: Plane },
            { step: '03', title: 'Stay', desc: 'Hotel & Vila pilihan dekat pusat kota', icon: Plane },
            { step: '04', title: 'Play', desc: 'Tiket masuk atraksi & hiburan lokal', icon: Plane },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all text-center group">
              <div className="text-4xl font-black text-slate-100 group-hover:text-blue-50 transition-colors mb-4">{item.step}</div>
              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-slate-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}