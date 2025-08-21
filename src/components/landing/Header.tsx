import React from 'react';
import { Link } from 'react-router-dom';

export const Header = () => {
  return (
    <header className="bg-emerald-700 text-white p-4 sticky top-0 z-10 shadow">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <h1 className="text-lg md:text-xl font-bold">
          <Link to="/">🌊 Environment Awareness & Pollution Prevention</Link>
        </h1>
        <nav className="text-sm md:text-base space-x-3">
          <Link to="/" className="hover:underline">Beranda</Link>
          <Link to="/perangkat-guru" className="hover:underline">Perangkat Guru</Link> {/* New link to Perangkat Guru */}
          <Link to="/materi-ajar" className="hover:underline">Materi Ajar</Link>
          <Link to="/glosarium" className="hover:underline">Glosarium</Link>
          <Link to="/sumatif" className="hover:underline">Pertanyaan Essay</Link>
          <a href="/#resources" className="hover:underline">Sumber Belajar</a>
        </nav>
      </div>
    </header>
  );
};