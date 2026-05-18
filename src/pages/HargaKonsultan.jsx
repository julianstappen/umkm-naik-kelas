/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function HargaKonsultan() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-gray-800">Konsultan Harga & Strategi</h1>
      <p className="text-gray-600 text-lg leading-relaxed">
        Hitung modal dan dapet saran harga jual biar jualan makin cuan.
      </p>
      <div className="p-10 bg-white rounded-2xl border-2 border-dashed border-gray-200 text-center flex flex-col items-center gap-4">
        <div className="p-4 bg-green-50 rounded-full text-green-400">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
        </div>
        <span className="text-gray-400 font-medium">Lagi diracik bumbunya, sabar ya Gan!</span>
      </div>
    </div>
  );
}
