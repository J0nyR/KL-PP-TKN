import React from 'react';

export const Header = () => {
  return (
    <header className="bg-emerald-700 text-white p-4 sticky top-0 z-10 shadow">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <h1 className="text-lg md:text-xl font-bold">
          <a href="/">🌊 Environment Awareness & Pollution Prevention</a>
        </h1>
        <nav className="text-sm md:text-base space-x-3">
          <a href="/" className="hover:underline">Beranda</a> {/* Link to root for Beranda */}
          <a href="/silabus" className="hover:underline">Silabus</a> {/* Link to new Silabus page */}
          <a href="/materi-ajar" className="hover:underline">Materi Ajar</a>
          <a href="/glosarium" className="hover:underline">Glosarium</a>
          <a href="/lesson-plan" className="hover:underline">Lesson Plan</a>
          <a href="/sumatif" className="hover:underline">Pertanyaan Essay</a> {/* Updated text */}
          <a href="/#resources" className="hover:underline">Sumber Belajar</a>
        </nav>
      </div>
    </header>
  );
};