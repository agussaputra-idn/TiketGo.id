"use client";
import React, { useState } from 'react';

// Daftar Bandara Populer di Indonesia
const airports = [
  { code: 'PKU', city: 'Pekanbaru', name: 'Sultan Syarif Kasim II' },
  { code: 'CGK', city: 'Jakarta', name: 'Soekarno-Hatta' },
  { code: 'SUB', city: 'Surabaya', name: 'Juanda' },
  { code: 'DPS', city: 'Bali', name: 'Ngurah Rai' },
  { code: 'KNO', city: 'Medan', name: 'Kualanamu' },
  { code: 'BPN', city: 'Balikpapan', name: 'Sepinggan' },
];

export default function Home() {
  // State untuk menyimpan memori pilihan user
  const [from, setFrom] = useState(airports[0]); // Default: PKU
  const [to, setTo] = useState(airports[1]);     // Default: CGK
  
  // State untuk memunculkan daftar pilihan (Dropdown)
  const [showFromList, setShowFromList] = useState(false);
  const [showToList, setShowToList] = useState(false);

  // Fungsi saat tombol cari ditekan
  const handleSearch = () => {
    alert(`Siap Komandan!\n\nMencari tiket dari: ${from.city} (${from.code})\nTujuan ke: ${to.city} (${to.code})\n\n[Nantinya Link AccessTrade Traveloka akan dipicu dari sini]`);
  };

  return (
    <main className="min-h-screen bg-gray-50 font-sans">
      {/* Navbar */}
      <nav className="bg-blue-600 p-4 flex justify-between items-center shadow-md relative z-20">
        <div className="text-3xl font-extrabold tracking-tight text-white px-4 md:px-8">
          TiketGo<span className="text-yellow-400">.id</span>
        </div>
        <div className="text-sm font-medium hidden md:block text-white bg-blue-700 px-4 py-2 rounded-full mr-8">
          ✈️ Bandingkan. Pilih. Berangkat.
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-blue-600 pb-32 pt-12 px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Jelajah Dunia, <span className="text-yellow-400">Harga Terjaga</span>
          </h1>
          <p className="text-blue-100 text-lg md:text-xl font-medium">
            Mesin pencari tiket pesawat termurah.
          </p>
        </div>
      </div>

      {/* Widget Pencarian */}
      <div className="max-w-5xl mx-auto px-4 -mt-20 relative z-30">
        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 border border-gray-100">
          
          <div className="flex border-b-2 border-gray-100 mb-6">
            <button className="py-3 px-8 text-blue-600 font-bold border-b-4 border-blue-600 flex items-center gap-2 text-lg">
              ✈️ Pesawat
            </button>
            <button className="py-3 px-8 text-gray-400 font-semibold hover:text-blue-600 transition-colors flex items-center gap-2 text-lg cursor-not-allowed">
              🏨 Hotel (Segera)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            
            {/* Input Asal (Interaktif) */}
            <div className="col-span-1 relative">
              <div 
                onClick={() => { setShowFromList(!showFromList); setShowToList(false); }}
                className="border-2 border-gray-200 hover:border-blue-400 transition-colors rounded-xl p-3 cursor-pointer bg-white"
              >
                <label className="block text-xs text-gray-500 font-bold mb-1 uppercase tracking-wider cursor-pointer">Dari</label>
                <div className="font-bold text-gray-900 text-lg">{from.city} ({from.code})</div>
                <div className="text-sm text-gray-500 line-clamp-1">{from.name}</div>
              </div>
              
              {/* Dropdown Asal */}
              {showFromList && (
                <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">
                  {airports.map((airport) => (
                    <div 
                      key={airport.code} 
                      onClick={() => { setFrom(airport); setShowFromList(false); }}
                      className="p-3 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-0"
                    >
                      <div className="font-bold text-gray-800">{airport.city} ({airport.code})</div>
                      <div className="text-xs text-gray-500">{airport.name}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Input Tujuan (Interaktif) */}
            <div className="col-span-1 relative">
              <div 
                onClick={() => { setShowToList(!showToList); setShowFromList(false); }}
                className="border-2 border-gray-200 hover:border-blue-400 transition-colors rounded-xl p-3 cursor-pointer bg-white"
              >
                <label className="block text-xs text-gray-500 font-bold mb-1 uppercase tracking-wider cursor-pointer">Ke</label>
                <div className="font-bold text-gray-900 text-lg">{to.city} ({to.code})</div>
                <div className="text-sm text-gray-500 line-clamp-1">{to.name}</div>
              </div>

              {/* Dropdown Tujuan */}
              {showToList && (
                <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">
                  {airports.map((airport) => (
                    <div 
                      key={airport.code} 
                      onClick={() => { setTo(airport); setShowToList(false); }}
                      className="p-3 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-0"
                    >
                      <div className="font-bold text-gray-800">{airport.city} ({airport.code})</div>
                      <div className="text-xs text-gray-500">{airport.name}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Input Tanggal (Statik untuk UI saat ini) */}
            <div className="col-span-1 border-2 border-gray-200 rounded-xl p-3 bg-gray-50">
              <label className="block text-xs text-gray-500 font-bold mb-1 uppercase tracking-wider">Tanggal Pergi</label>
              <div className="font-bold text-gray-900 text-lg">Besok</div>
              <div className="text-sm text-blue-600 font-semibold">1 Penumpang, Ekonomi</div>
            </div>

            {/* Tombol Cari (Aktif) */}
            <div className="col-span-1 h-full">
              <button 
                onClick={handleSearch}
                className="w-full h-full min-h-[76px] bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-extrabold text-xl rounded-xl shadow-lg transition-transform hover:scale-105 flex items-center justify-center gap-2"
              >
                🔍 Cari Tiket
              </button>
            </div>

          </div>
        </div>
      </div>
      
    </main>
  );
}