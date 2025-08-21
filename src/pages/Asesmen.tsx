import React from 'react';
import { Link } from 'react-router-dom';

const Asesmen = () => {
  return (
    <div className="max-w-6xl mx-auto p-6 py-10">
      <h1 className="text-3xl md:text-4xl font-extrabold mb-6 text-emerald-700">Asesmen</h1>
      <p className="text-gray-700 mb-8">Bagian ini berisi berbagai alat asesmen untuk menguji pemahaman dan kompetensi siswa.</p>

      <div className="grid md:grid-cols-2 gap-6">
        <Link to="/asesmen/pertanyaan-essay" className="block bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center mb-4">
            <span className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-2xl mr-4">📝</span>
            <div>
              <h2 className="font-semibold text-xl text-gray-800">Pertanyaan Essay</h2>
              <p className="text-sm text-gray-600">Uji pemahaman dengan soal-soal komprehensif.</p>
            </div>
          </div>
          <p className="text-emerald-600 hover:text-emerald-800 text-sm font-semibold">Mulai Ujian →</p>
        </Link>
      </div>
    </div>
  );
};

export default Asesmen;