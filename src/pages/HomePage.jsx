/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function HomePage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-8 rounded-3xl text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Halo, Juragan! 👋</h1>
          <p className="text-lg opacity-90 leading-snug">Siap buat UMKM kita naik kelas hari ini?</p>
        </div>
        <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        <div className="p-6 bg-white rounded-2xl border-2 border-gray-100 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-2 font-sans">Menu Bantuan</h2>
          <p className="text-gray-500 leading-relaxed">Pilih layanan di bawah ini untuk bantu jualan juragan makin laris.</p>
        </div>
      </div>
    </div>
  );
}
