/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function PromoGenerator() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-gray-800">Pembuat Konten Promosi</h1>
      <p className="text-gray-600 text-lg leading-relaxed">
        Bikin tulisan jualan buat WA atau IG jadi gampang banget pakai AI.
      </p>
      <div className="p-10 bg-white rounded-2xl border-2 border-dashed border-gray-200 text-center flex flex-col items-center gap-4">
        <div className="p-4 bg-blue-50 rounded-full text-blue-400">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
        </div>
        <span className="text-gray-400 font-medium">Fitur ini lagi disiapkan ya, Gan!</span>
      </div>
    </div>
  );
}
