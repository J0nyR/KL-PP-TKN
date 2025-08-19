import React, { useState } from 'react';

const glossaryData = [
  { term: 'MARPOL', indonesian: 'Konvensi Internasional untuk Pencegahan Polusi dari Kapal.', english: 'The International Convention for the Prevention of Pollution from Ships.' },
  { term: 'SOPEP', indonesian: 'Rencana Darurat Polusi Minyak di Atas Kapal.', english: 'Shipboard Oil Pollution Emergency Plan.' },
  { term: 'SMPEP', indonesian: 'Rencana Darurat Polusi Laut di Atas Kapal.', english: 'Shipboard Marine Pollution Emergency Plan.' },
  { term: 'OWS', indonesian: 'Pemisah Air Berminyak.', english: 'Oily Water Separator.' },
  { term: 'ORB', indonesian: 'Buku Catatan Minyak.', english: 'Oil Record Book.' },
  { term: 'VRP', indonesian: 'Rencana Tanggap Kapal.', english: 'Vessel Response Plan.' },
  { term: 'Sludge', indonesian: 'Residu minyak yang tidak dapat diproses dari pemurnian bahan bakar atau minyak lumas.', english: 'Non-processable oil residue from fuel or lubricating oil purification.' },
  { term: 'Bilge', indonesian: 'Air yang terkumpul di bagian terendah kapal, seringkali terkontaminasi minyak.', english: 'Water that collects in the lowest parts of a ship, often contaminated with oil.' },
  { term: 'Incinerator', indonesian: 'Peralatan untuk membakar limbah padat dan sludge di atas kapal.', english: 'Equipment used to burn solid waste and sludge on board.' },
  { term: 'STP', indonesian: 'Instalasi Pengolahan Limbah Cair.', english: 'Sewage Treatment Plant.' },
  { term: 'BWTS', indonesian: 'Sistem Pengolahan Air Ballast.', english: 'Ballast Water Treatment System.' },
  { term: 'P&I Club', indonesian: 'Klub Perlindungan dan Ganti Rugi, asuransi maritim.', english: 'Protection and Indemnity Club, a form of marine insurance.' },
  { term: 'PSC', indonesian: 'Pengawasan Negara Pelabuhan.', english: 'Port State Control.' },
];

const Glosarium = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTerms = glossaryData.filter(item =>
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.indonesian.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.english.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-6 py-10">
      <h1 className="text-3xl md:text-4xl font-extrabold mb-6 text-emerald-700">Glosarium Istilah Maritim</h1>
      <div className="mb-6">
        <input
          type="text"
          placeholder="🔍 Cari istilah..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 border rounded-lg shadow-sm"
        />
      </div>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-emerald-600 text-white">
              <tr>
                <th className="p-3 text-left font-semibold">Istilah (Term)</th>
                <th className="p-3 text-left font-semibold">Bahasa Indonesia</th>
                <th className="p-3 text-left font-semibold">English</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredTerms.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="p-3 font-bold text-emerald-800">{item.term}</td>
                  <td className="p-3">{item.indonesian}</td>
                  <td className="p-3">{item.english}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Glosarium;