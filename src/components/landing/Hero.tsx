import React from 'react';

export const Hero = () => {
  return (
    <section id="home" className="bg-emerald-600 text-white">
      <div className="max-w-6xl mx-auto p-8 md:p-12">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-2">Kepedulian Lingkungan & Pencegahan Polusi</h2>
        <p className="opacity-90 mb-4">SMKN 9 Pontianak — Program Studi Teknika Kapal Niaga · Semester Ganjil · 2×45 menit/minggu · 18 pertemuan</p>
        <div className="flex flex-wrap gap-2 text-emerald-900">
          <span className="bg-white/90 rounded-full px-3 py-1 text-sm">SOLO Fase E (Extended Abstract)</span>
          <span className="bg-white/90 rounded-full px-3 py-1 text-sm">Deep Learning Pedagogi</span>
          <span className="bg-white/90 rounded-full px-3 py-1 text-sm">Kompetensi 4.1 (IMO MC 7.04)</span>
        </div>
      </div>
    </section>
  );
};