import React from 'react';

export const About = () => {
  return (
    <section id="about" className="bg-emerald-50 py-8">
      <div className="max-w-4xl mx-auto p-6 text-center">
        <h3 className="text-2xl font-bold mb-4">🎓 Tentang Program</h3>
        <p className="text-gray-700 mb-6">Program pembelajaran Kepedulian Lingkungan & Pencegahan Polusi dirancang untuk mempersiapkan calon perwira kapal niaga yang kompeten dalam menerapkan standar internasional pencegahan polusi laut sesuai MARPOL 73/78 dan konvensi IMO lainnya.</p>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-emerald-600 text-2xl">🌊</span>
            </div>
            <h4 className="font-semibold mb-2">Standar IMO</h4>
            <p className="text-sm text-gray-600">Sesuai dengan Model Course 7.04 IMO untuk kompetensi pencegahan polusi</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-emerald-600 text-2xl">🎯</span>
            </div>
            <h4 className="font-semibold mb-2">SOLO Taxonomy</h4>
            <p className="text-sm text-gray-600">Menggunakan pendekatan SOLO Fase E (Extended Abstract) untuk pembelajaran mendalam</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-emerald-600 text-2xl">🚢</span>
            </div>
            <h4 className="font-semibold mb-2">Praktik Industri</h4>
            <p className="text-sm text-gray-600">Pembelajaran berbasis praktik dengan simulasi kondisi nyata di kapal</p>
          </div>
        </div>
      </div>
    </section>
  );
};