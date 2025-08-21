import React from 'react';

export const SumberBelajar = () => {
  return (
    <section id="resources" className="max-w-6xl mx-auto p-6 py-10">
      <h3 className="text-2xl font-bold mb-6 text-emerald-700">📚 Sumber Belajar</h3>
      <p className="text-gray-700 mb-6">Temukan berbagai sumber daya untuk memperdalam pemahaman Anda tentang kepedulian lingkungan dan pencegahan polusi.</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
            <span className="text-blue-600 text-2xl">📖</span>
          </div>
          <h4 className="font-semibold mb-2">IMO Publications</h4>
          <p className="text-sm text-gray-600 mb-3">MARPOL 73/78 Consolidated Edition dan panduan implementasi</p>
          <a href="https://www.imo.org/en/OurWork/Environment/Pages/Default.aspx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 text-sm font-medium">Akses Resource →</a>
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
      <div className="mt-10">
          <h3 className="text-2xl font-bold mb-4">📚 Sumber Belajar Tambahan</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-white rounded-lg shadow p-4">
                  <h4 className="font-semibold text-emerald-700 mb-2">Publikasi Resmi</h4>
                  <ul className="list-disc list-inside space-y-1">
                      <li><a href="https://www.imo.org/en/OurWork/Environment/Pages/Default.aspx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">IMO - Marine Environment</a></li>
                      <li>MARPOL Consolidated Edition (Buku Teks)</li>
                      <li>SOLAS Convention (Terkait aspek keselamatan lingkungan)</li>
                  </ul>
              </div>
              <div className="bg-white rounded-lg shadow p-4">
                  <h4 className="font-semibold text-emerald-700 mb-2">Website & Portal Informasi</h4>
                  <ul className="list-disc list-inside space-y-1">
                      <li><a href="https://www.dnv.com/maritime/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">DNV (Classification Society)</a></li>
                      <li><a href="https://www.gard.no/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Gard (P&I Club) - Publikasi & Studi Kasus</a></li>
                      <li><a href="https://safety4sea.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Safety4Sea Portal</a></li>
                  </ul>
              </div>
          </div>
      </div>
    </section>
  );
};

export default SumberBelajar;