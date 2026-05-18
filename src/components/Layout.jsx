/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Megaphone, Calculator, GraduationCap } from 'lucide-react';

export default function Layout() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50 pb-24 font-sans text-gray-900">
      {/* Header Atas */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10 px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-sm">
            U
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg leading-none text-blue-900">UMKM</span>
            <span className="text-xs font-medium text-blue-600 tracking-wider">NAIK KELAS</span>
          </div>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="max-w-md mx-auto px-4 py-6">
        <Outlet />
      </main>

      {/* Navigasi Bawah (Mobile First) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-2 py-2 flex justify-around items-center z-20 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
        <Link 
          to="/" 
          className={`flex flex-col items-center flex-1 py-1 rounded-xl transition-all duration-200 ${isActive('/') ? 'text-blue-600 bg-blue-50/50 scale-105' : 'text-gray-400'}`}
        >
          <Home size={24} className={isActive('/') ? 'stroke-[2.5px]' : 'stroke-[2px]'} />
          <span className={`text-[11px] mt-1 font-semibold ${isActive('/') ? 'opacity-100' : 'opacity-80'}`}>Beranda</span>
        </Link>
        <Link 
          to="/promo" 
          className={`flex flex-col items-center flex-1 py-1 rounded-xl transition-all duration-200 ${isActive('/promo') ? 'text-blue-600 bg-blue-50/50 scale-105' : 'text-gray-400'}`}
        >
          <Megaphone size={24} className={isActive('/promo') ? 'stroke-[2.5px]' : 'stroke-[2px]'} />
          <span className={`text-[11px] mt-1 font-semibold ${isActive('/promo') ? 'opacity-100' : 'opacity-80'}`}>Buat Promosi</span>
        </Link>
        <Link 
          to="/harga" 
          className={`flex flex-col items-center flex-1 py-1 rounded-xl transition-all duration-200 ${isActive('/harga') ? 'text-blue-600 bg-blue-50/50 scale-105' : 'text-gray-400'}`}
        >
          <Calculator size={24} className={isActive('/harga') ? 'stroke-[2.5px]' : 'stroke-[2px]'} />
          <span className={`text-[11px] mt-1 font-semibold ${isActive('/harga') ? 'opacity-100' : 'opacity-80'}`}>Konsultasi Harga</span>
        </Link>
      </nav>
    </div>
  );
}
