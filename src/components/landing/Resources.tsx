import React from 'react';

export const Resources = () => {
  return (
    <section id="resources" className="max-w-6xl mx-auto p-6">
      <h3 className="text-2xl font-bold mb-6">📚 Sumber Belajar</h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
            <span className="text-blue-600 text-2xl">📖</span>
          </div>
          <h4 className="font-semibold mb-2">IMO Publications</h4>
          <p className="text-sm text-gray-600 mb-3">MARPOL 73/78 Consolidated Edition dan panduan implementasi</p>
          <a href="#" className="text-blue-600 hover:text-blue-800 text-sm font-medium">Akses Resource →</a>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
            <span className="text-green-600 text-2xl">🎥</span>
          </div>
          <h4 className="font-semibold mb-2">Video Tutorial</h4>
          <p className="text-sm text-gray-600 mb-3">Simulasi operasi peralatan anti-polusi dan prosedur darurat</p>
          <a href="#" className="text-green-600 hover:text-green-800 text-sm font-medium">Tonton Video →</a>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
            <span className="text-purple-600 text-2xl">🔬</span>
          </div>
          <h4 className="font-semibold mb-2">Virtual Lab</h4>
          <p className="text-sm text-gray-600 mb-3">Simulasi interaktif Oil Water Separator dan Oil Content Monitor</p>
          <a href="#" className="text-purple-600 hover:text-purple-800 text-sm font-medium">Mulai Simulasi →</a>
        </div>
      </div>
    </section>
  );
};