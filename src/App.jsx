/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import PromoGenerator from './pages/PromoGenerator.jsx';
import HargaKonsultan from './pages/HargaKonsultan.jsx';
import PanduanNaikKelas from './pages/PanduanNaikKelas.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="promo" element={<PromoGenerator />} />
          <Route path="harga" element={<HargaKonsultan />} />
          <Route path="panduan" element={<PanduanNaikKelas />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
