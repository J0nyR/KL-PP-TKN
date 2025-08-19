import React from 'react';

export const Header = () => {
  return (
    <header className="bg-emerald-700 text-white p-4 sticky top-0 z-10 shadow">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <h1 className="text-lg md:text-xl font-bold">🌊 Environment Awareness & Pollution Prevention</h1>
        <nav className="text-sm md:text-base space-x-3">
          <a href="#home" className="hover:underline">Beranda</a>
          <a href="#silabus" className="hover:underline">Silabus</a>
          <a href="#lessonplan" className="hover:underline">Lesson Plan</a>
          <a href="#hubungan-mapel" className="hover:underline">Hubungan Mapel</a>
          <a href="#resources" className="hover:underline">Sumber</a>
          <a href="#about" className="hover:underline">Tentang</a>
        </nav>
      </div>
    </header>
  );
};