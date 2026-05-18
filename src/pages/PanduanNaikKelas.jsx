/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function PanduanNaikKelas() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-gray-800">Panduan Naik Kelas</h1>
      <p className="text-gray-600 text-lg leading-relaxed">
        Langkah gampang buat daftar QRIS, jualan online, atau dapet modal KUR.
      </p>
      <div className="p-10 bg-white rounded-2xl border-2 border-dashed border-gray-200 text-center flex flex-col items-center gap-4">
        <div className="p-4 bg-orange-50 rounded-full text-orange-400">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
        </div>
        <span className="text-gray-400 font-medium">Buku panduannya lagi ditulis, Gan!</span>
      </div>
    </div>
  );
}
