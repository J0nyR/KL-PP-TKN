import React from 'react';
import { Link } from 'react-router-dom';

const PerangkatGuru = () => {
  return (
    <div className="max-w-6xl mx-auto p-6 py-10">
      <h1 className="text-3xl md:text-4xl font-extrabold mb-6 text-emerald-700">Perangkat Guru</h1>
      <p className="text-gray-700 mb-8">Bagian ini berisi sumber daya dan perangkat yang mendukung proses pengajaran.</p>

      <div className="grid md:grid-cols-2 gap-6">
        <Link to="/perangkat-guru/silabus" className="block bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center mb-4">
            <span className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-2xl mr-4">📘</span>
            <div>
              <h2 className="font-semibold text-xl text-gray-800">Silabus</h2>
              <p className="text-sm text-gray-600">Struktur kurikulum dan jadwal pertemuan.</p>
            </div>
          </div>
          <p className="text-emerald-600 hover:text-emerald-800 text-sm font-semibold">Lihat Silabus →</p>
        </Link>

        <Link to="/perangkat-guru/lesson-plan" className="block bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center mb-4">
            <span className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 text-2xl mr-4">📝</span>
            <div>
              <h2 className="font-semibold text-xl text-gray-800">Lesson Plan</h2>
              <p className="text-sm text-gray-600">Rencana pembelajaran terperinci per topik.</p>
            </div>
          </div>
          <p className="text-emerald-600 hover:text-emerald-800 text-sm font-semibold">Lihat Lesson Plan →</p>
        </Link>
      </div>
    </div>
  );
};

export default PerangkatGuru;