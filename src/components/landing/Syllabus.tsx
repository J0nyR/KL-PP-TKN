"use client";

import React, { useState, useRef } from 'react';

const syllabusData = [
    { meeting: '1-2', topic: 'MARPOL 73/78 Annex I', subtopic: 'Oil Pollution Prevention', duration: '4×45 menit', method: 'Ceramah, Diskusi, Studi Kasus' },
    { meeting: '3-4', topic: 'MARPOL 73/78 Annex II-III', subtopic: 'Noxious Liquid & Packaged Substances', duration: '4×45 menit', method: 'Ceramah, Praktikum Virtual' },
    { meeting: '5-6', topic: 'MARPOL 73/78 Annex IV-V', subtopic: 'Sewage & Garbage Management', duration: '4×45 menit', method: 'Diskusi, Project Based Learning' },
    { meeting: '7-8', topic: 'MARPOL 73/78 Annex VI', subtopic: 'Air Pollution Prevention', duration: '4×45 menit', method: 'Ceramah, Simulasi' },
    { meeting: '9', topic: 'UTS', subtopic: 'Ujian Tengah Semester', duration: '2×45 menit', method: 'Tes Tertulis & Praktik' },
    { meeting: '10-11', topic: 'Oil Record Book', subtopic: 'Part I & II Operations', duration: '4×45 menit', method: 'Praktikum, Case Study' },
    { meeting: '12-13', topic: 'Emergency Response Plans', subtopic: 'SOPEP, SMPEP, VRP', duration: '4×45 menit', method: 'Simulasi, Role Playing' },
    { meeting: '14-15', topic: 'Anti-Pollution Equipment', subtopic: 'OWS, OCM, Incinerator', duration: '4×45 menit', method: 'Praktikum, Hands-on' },
    { meeting: '16-17', topic: 'International Conventions', subtopic: 'National Legislations', duration: '4×45 menit', method: 'Seminar, Presentasi' },
    { meeting: '18', topic: 'UAS', subtopic: 'Ujian Akhir Semester', duration: '2×45 menit', method: 'Tes Komprehensif' },
];

export const Syllabus = () => {
    const [isTopic411Open, setTopic411Open] = useState(true);
    const [isTopic412Open, setTopic412Open] = useState(true);
    const tableRef = useRef<HTMLTableElement>(null);

    const exportTableToCSV = (filename: string) => {
        if (!tableRef.current) return;

        const rows = Array.from(tableRef.current.querySelectorAll('tr'));
        const esc = (t: string = '') => {
            const s = t.replace(/[\n\r]+/g, ' ').replace(/\s+/g, ' ').trim();
            return /[",]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
        };
        const csv = rows.map(r => Array.from(r.children).map(td => esc((td as HTMLElement).innerText)).join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        a.click();
        URL.revokeObjectURL(a.href);
    };

    return (
        <section id="silabus" className="max-w-6xl mx-auto p-6">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">📘 Silabus (18 Pertemuan)</h3>
                <div className="space-x-2">
                    <button onClick={() => exportTableToCSV('silabus.csv')} className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700 text-sm">📊 Export CSV</button>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                <div className="border-l-4 border-emerald-500 pl-4 mb-6">
                    <h4 className="text-xl font-bold text-emerald-700 mb-2">Function 4: Controlling the Operation of the Ship and Care for Persons on Board at the Operational Level</h4>
                    <p className="text-gray-600">Kompetensi utama dalam pengendalian operasi kapal dan perawatan personel di atas kapal pada tingkat operasional</p>
                </div>

                <div className="mb-8">
                    <div className="bg-emerald-50 rounded-lg p-4 mb-4">
                        <h5 className="text-lg font-semibold text-emerald-800 mb-2">Competence 4.1: ENSURE COMPLIANCE WITH POLLUTION PREVENTION</h5>
                        <p className="text-emerald-700">Memastikan kepatuhan terhadap pencegahan polusi lingkungan laut</p>
                    </div>

                    <div className="ml-4 mb-6">
                        <div className="bg-blue-50 rounded-lg p-4 mb-3">
                            <button onClick={() => setTopic411Open(!isTopic411Open)} className="w-full text-left flex items-center justify-between">
                                <h6 className="font-semibold text-blue-800">4.1.1. PRECAUTIONS TO BE TAKEN TO PREVENT POLLUTION OF THE MARINE ENVIRONMENT REQUIREMENTS</h6>
                                <span className="toggle-icon text-blue-600">{isTopic411Open ? '▼' : '▶'}</span>
                            </button>
                        </div>
                        {!isTopic411Open ? null : (
                            <div className="ml-6 space-y-3">
                                {/* Content for 4.1.1 */}
                                <div className="bg-gray-50 rounded-lg p-4">
                                    <p className="font-medium text-gray-800 mb-2 block">4.1.1.1. MARPOL 73/78 Technical Annexes</p>
                                    <p className="text-sm text-gray-600 mb-3">Pemahaman mendalam tentang Annex I sampai VI dari MARPOL 73/78</p>
                                    <div className="grid md:grid-cols-2 gap-3">
                                        <div className="bg-white p-3 rounded border-l-4 border-red-400"><p className="font-medium text-red-700">Annex I - Oil Pollution</p><p className="text-xs text-gray-600">Pencegahan polusi minyak dari kapal</p></div>
                                        <div className="bg-white p-3 rounded border-l-4 border-orange-400"><p className="font-medium text-orange-700">Annex II - Noxious Liquid Substances</p><p className="text-xs text-gray-600">Pengendalian polusi zat cair berbahaya</p></div>
                                        <div className="bg-white p-3 rounded border-l-4 border-yellow-400"><p className="font-medium text-yellow-700">Annex III - Harmful Substances in Packaged Form</p><p className="text-xs text-gray-600">Pencegahan polusi zat berbahaya dalam kemasan</p></div>
                                        <div className="bg-white p-3 rounded border-l-4 border-green-400"><p className="font-medium text-green-700">Annex IV - Sewage</p><p className="text-xs text-gray-600">Pencegahan polusi limbah cair dari kapal</p></div>
                                        <div className="bg-white p-3 rounded border-l-4 border-blue-400"><p className="font-medium text-blue-700">Annex V - Garbage</p><p className="text-xs text-gray-600">Pencegahan polusi sampah dari kapal</p></div>
                                        <div className="bg-white p-3 rounded border-l-4 border-purple-400"><p className="font-medium text-purple-700">Annex VI - Air Pollution</p><p className="text-xs text-gray-600">Pencegahan polusi udara dari kapal</p></div>
                                    </div>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-4">
                                    <p className="font-medium text-gray-800 mb-2 block">4.1.1.2. Conventions and Legislations</p>
                                    <p className="text-sm text-gray-600 mb-3">Konvensi dan peraturan yang diadopsi berbagai negara</p>
                                    <div className="space-y-2">
                                        <div className="bg-white p-3 rounded flex items-center"><span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-sm mr-3">🌍</span><div><p className="font-medium">International Conventions</p><p className="text-xs text-gray-600">IMO, UNCLOS, Basel Convention</p></div></div>
                                        <div className="bg-white p-3 rounded flex items-center"><span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-sm mr-3">🏛️</span><div><p className="font-medium">National Legislations</p><p className="text-xs text-gray-600">Peraturan nasional berbagai negara</p></div></div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="ml-4 mb-6">
                        <div className="bg-indigo-50 rounded-lg p-4 mb-3">
                            <button onClick={() => setTopic412Open(!isTopic412Open)} className="w-full text-left flex items-center justify-between">
                                <h6 className="font-semibold text-indigo-800">4.1.2. ANTI-POLLUTION PROCEDURES AND ASSOCIATED EQUIPMENT</h6>
                                <span className="toggle-icon text-indigo-600">{isTopic412Open ? '▼' : '▶'}</span>
                            </button>
                        </div>
                        {!isTopic412Open ? null : (
                            <div className="ml-6 space-y-3">
                                {/* Content for 4.1.2 */}
                                <div className="bg-gray-50 rounded-lg p-4">
                                    <p className="font-medium text-gray-800 mb-2 block">4.1.2.1. Control of Discharge of Oil</p>
                                    <p className="text-sm text-gray-600 mb-3">Pengendalian pembuangan minyak dari kapal</p>
                                    <div className="grid md:grid-cols-3 gap-3">
                                        <div className="bg-white p-3 rounded text-center"><div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2"><span className="text-red-600 text-xl">⚠️</span></div><p className="font-medium text-sm">15 ppm Rule</p><p className="text-xs text-gray-600">Batas maksimal kandungan minyak</p></div>
                                        <div className="bg-white p-3 rounded text-center"><div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2"><span className="text-blue-600 text-xl">🌊</span></div><p className="font-medium text-sm">Special Areas</p><p className="text-xs text-gray-600">Area khusus dengan aturan ketat</p></div>
                                        <div className="bg-white p-3 rounded text-center"><div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2"><span className="text-green-600 text-xl">🔧</span></div><p className="font-medium text-sm">OWS Equipment</p><p className="text-xs text-gray-600">Oil Water Separator</p></div>
                                    </div>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-4">
                                    <p className="font-medium text-gray-800 mb-2 block">4.1.2.2. Oil Record Book</p>
                                    <p className="text-sm text-gray-600 mb-3">Buku catatan minyak untuk operasi kapal</p>
                                    <div className="grid md:grid-cols-2 gap-3">
                                        <div className="bg-white p-4 rounded border-l-4 border-orange-400"><p className="font-medium text-orange-700 mb-2">Part I - Machinery Space Operations</p><ul className="text-xs text-gray-600 space-y-1"><li>• Ballasting/deballasting of fuel oil tanks</li><li>• Cleaning of fuel oil tanks</li><li>• Discharge of bilge water</li><li>• Disposal of oil residues</li></ul></div>
                                        <div className="bg-white p-4 rounded border-l-4 border-blue-400"><p className="font-medium text-blue-700 mb-2">Part II - Cargo/Ballast Operations</p><ul className="text-xs text-gray-600 space-y-1"><li>• Loading of oil cargo</li><li>• Internal transfer of oil cargo</li><li>• Unloading of oil cargo</li><li>• Ballasting of cargo tanks</li></ul></div>
                                    </div>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-4">
                                    <p className="font-medium text-gray-800 mb-2 block">4.1.2.3. Emergency Response Plans</p>
                                    <p className="text-sm text-gray-600 mb-3">Rencana tanggap darurat polusi laut</p>
                                    <div className="space-y-3">
                                        <div className="bg-white p-4 rounded"><div className="flex items-center mb-2"><span className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold text-sm mr-3">🚨</span><p className="font-medium text-red-700">SOPEP (Shipboard Oil Pollution Emergency Plan)</p></div><p className="text-xs text-gray-600 ml-11">Rencana darurat polusi minyak di atas kapal</p></div>
                                        <div className="bg-white p-4 rounded"><div className="flex items-center mb-2"><span className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-sm mr-3">⚡</span><p className="font-medium text-purple-700">SMPEP (Shipboard Marine Pollution Emergency Plan)</p></div><p className="text-xs text-gray-600 ml-11">Rencana darurat polusi laut untuk minyak dan/atau zat cair berbahaya</p></div>
                                        <div className="bg-white p-4 rounded"><div className="flex items-center mb-2"><span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-sm mr-3">🛡️</span><p className="font-medium text-green-700">VRP (Vessel Response Plan)</p></div><p className="text-xs text-gray-600 ml-11">Rencana tanggap kapal untuk pencegahan dan penanggulangan polusi</p></div>
                                    </div>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-4">
                                    <p className="font-medium text-gray-800 mb-2 block">4.1.2.4. Operating Procedures of Anti-Pollution Equipment</p>
                                    <p className="text-sm text-gray-600 mb-3">Prosedur operasi peralatan anti-polusi</p>
                                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
                                        <div className="bg-white p-3 rounded text-center"><div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2"><span className="text-blue-600 text-lg">🔄</span></div><p className="font-medium text-sm">Oil Water Separator</p><p className="text-xs text-gray-600">Pemisah minyak-air</p></div>
                                        <div className="bg-white p-3 rounded text-center"><div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2"><span className="text-green-600 text-lg">📊</span></div><p className="font-medium text-sm">Oil Content Monitor</p><p className="text-xs text-gray-600">Monitor kandungan minyak</p></div>
                                        <div className="bg-white p-3 rounded text-center"><div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2"><span className="text-yellow-600 text-lg">🗂️</span></div><p className="font-medium text-sm">Sludge Tank</p><p className="text-xs text-gray-600">Tangki lumpur minyak</p></div>
                                        <div className="bg-white p-3 rounded text-center"><div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2"><span className="text-purple-600 text-lg">⚙️</span></div><p className="font-medium text-sm">Incinerator</p><p className="text-xs text-gray-600">Insinerator limbah</p></div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <table ref={tableRef} className="w-full">
                    <thead className="bg-emerald-600 text-white">
                        <tr>
                            <th className="p-3 text-left">Pertemuan</th>
                            <th className="p-3 text-left">Topik</th>
                            <th className="p-3 text-left">Sub-Topik</th>
                            <th className="p-3 text-left">Durasi</th>
                            <th className="p-3 text-left">Metode</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {syllabusData.map((item, index) => (
                            <tr key={index} className="hover:bg-gray-50">
                                <td className="p-3 font-medium">{item.meeting}</td>
                                <td className="p-3">{item.topic}</td>
                                <td className="p-3">{item.subtopic}</td>
                                <td className="p-3">{item.duration}</td>
                                <td className="p-3">{item.method}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
};