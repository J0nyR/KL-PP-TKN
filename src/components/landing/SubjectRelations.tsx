"use client";

import React, { useState } from 'react';

const relations: { [key: string]: { title: string; content: string } } = {
    mesin: {
        title: 'Hubungan dengan Mesin Kapal (Sangat Kuat)',
        content: `<div class="bg-red-50 p-4 rounded-lg border-l-4 border-red-500"><h6 class="font-semibold text-red-800 mb-3">Integrasi Sistem Anti-Polusi dengan Mesin Kapal</h6><div class="space-y-3"><div class="bg-white p-3 rounded"><h7 class="font-medium text-gray-800">Oil Water Separator (OWS)</h7><p class="text-sm text-gray-600">Sistem pemisahan minyak dari air bilge yang terintegrasi dengan sistem mesin utama</p></div><div class="bg-white p-3 rounded"><h7 class="font-medium text-gray-800">Fuel Oil System</h7><p class="text-sm text-gray-600">Penanganan bahan bakar dan pencegahan tumpahan selama operasi mesin</p></div><div class="bg-white p-3 rounded"><h7 class="font-medium text-gray-800">Incinerator Operations</h7><p class="text-sm text-gray-600">Pembakaran limbah padat dan sludge dengan mempertimbangkan emisi gas buang</p></div><div class="bg-white p-3 rounded"><h7 class="font-medium text-gray-800">Bilge Water Management</h7><p class="text-sm text-gray-600">Pengelolaan air got kamar mesin dan sistem drainase</p></div></div></div>`
    },
    keselamatan: {
        title: 'Hubungan dengan Keselamatan Kapal (Kuat)',
        content: `<div class="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500"><h6 class="font-semibold text-orange-800 mb-3">Integrasi Keselamatan dan Pencegahan Polusi</h6><div class="space-y-3"><div class="bg-white p-3 rounded"><h7 class="font-medium text-gray-800">Emergency Response</h7><p class="text-sm text-gray-600">Prosedur tanggap darurat untuk insiden polusi dan tumpahan</p></div><div class="bg-white p-3 rounded"><h7 class="font-medium text-gray-800">Personal Protective Equipment</h7><p class="text-sm text-gray-600">APD khusus untuk penanganan bahan berbahaya dan beracun</p></div><div class="bg-white p-3 rounded"><h7 class="font-medium text-gray-800">Risk Assessment</h7><p class="text-sm text-gray-600">Penilaian risiko lingkungan dalam operasi kapal</p></div></div></div>`
    },
    navigasi: {
        title: 'Hubungan dengan Navigasi (Sedang)',
        content: `<div class="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500"><h6 class="font-semibold text-yellow-800 mb-3">Aspek Navigasi dalam Pencegahan Polusi</h6><div class="space-y-3"><div class="bg-white p-3 rounded"><h7 class="font-medium text-gray-800">Special Areas Navigation</h7><p class="text-sm text-gray-600">Navigasi di area khusus dengan aturan polusi ketat</p></div><div class="bg-white p-3 rounded"><h7 class="font-medium text-gray-800">Discharge Restrictions</h7><p class="text-sm text-gray-600">Pembatasan pembuangan berdasarkan posisi geografis</p></div></div></div>`
    },
    cargo: {
        title: 'Hubungan dengan Cargo Handling (Sangat Kuat)',
        content: `<div class="bg-red-50 p-4 rounded-lg border-l-4 border-red-500"><h6 class="font-semibold text-red-800 mb-3">Penanganan Muatan dan Pencegahan Polusi</h6><div class="space-y-3"><div class="bg-white p-3 rounded"><h7 class="font-medium text-gray-800">Hazardous Cargo Operations</h7><p class="text-sm text-gray-600">Penanganan muatan berbahaya sesuai IMDG Code</p></div><div class="bg-white p-3 rounded"><h7 class="font-medium text-gray-800">Tank Cleaning Procedures</h7><p class="text-sm text-gray-600">Prosedur pembersihan tangki dan pengelolaan limbah</p></div><div class="bg-white p-3 rounded"><h7 class="font-medium text-gray-800">Ballast Water Management</h7><p class="text-sm text-gray-600">Pengelolaan air ballast dan pencegahan invasive species</p></div></div></div>`
    },
    stabilitas: {
        title: 'Hubungan dengan Stabilitas Kapal (Kuat)',
        content: `<div class="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500"><h6 class="font-semibold text-orange-800 mb-3">Stabilitas dan Sistem Anti-Polusi</h6><div class="space-y-3"><div class="bg-white p-3 rounded"><h7 class="font-medium text-gray-800">Ballast Water Calculations</h7><p class="text-sm text-gray-600">Perhitungan stabilitas dengan mempertimbangkan air ballast</p></div><div class="bg-white p-3 rounded"><h7 class="font-medium text-gray-800">Sludge Tank Effects</h7><p class="text-sm text-gray-600">Pengaruh tangki sludge terhadap stabilitas kapal</p></div></div></div>`
    },
    komunikasi: {
        title: 'Hubungan dengan Komunikasi (Sedang)',
        content: `<div class="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500"><h6 class="font-semibold text-yellow-800 mb-3">Komunikasi dalam Pencegahan Polusi</h6><div class="space-y-3"><div class="bg-white p-3 rounded"><h7 class="font-medium text-gray-800">Pollution Reporting</h7><p class="text-sm text-gray-600">Pelaporan insiden polusi kepada otoritas</p></div><div class="bg-white p-3 rounded"><h7 class="font-medium text-gray-800">Port State Control</h7><p class="text-sm text-gray-600">Komunikasi dengan PSC terkait compliance</p></div></div></div>`
    },
    manajemen: {
        title: 'Hubungan dengan Manajemen Kapal (Kuat)',
        content: `<div class="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500"><h6 class="font-semibold text-orange-800 mb-3">Manajemen Sistem Lingkungan</h6><div class="space-y-3"><div class="bg-white p-3 rounded"><h7 class="font-medium text-gray-800">Environmental Management System</h7><p class="text-sm text-gray-600">Implementasi ISO 14001 di atas kapal</p></div><div class="bg-white p-3 rounded"><h7 class="font-medium text-gray-800">Compliance Monitoring</h7><p class="text-sm text-gray-600">Monitoring kepatuhan terhadap regulasi lingkungan</p></div><div class="bg-white p-3 rounded"><h7 class="font-medium text-gray-800">Crew Training</h7><p class="text-sm text-gray-600">Program pelatihan awak kapal tentang lingkungan</p></div></div></div>`
    }
};

export const SubjectRelations = () => {
    const [modalData, setModalData] = useState<{ title: string; content: string } | null>(null);

    const showRelation = (subject: string) => {
        if (relations[subject]) {
            setModalData(relations[subject]);
        }
    };

    const closeRelation = () => {
        setModalData(null);
    };

    return (
        <section id="hubungan-mapel" className="bg-white py-8">
            <div className="max-w-6xl mx-auto p-6">
                <h3 className="text-2xl font-bold mb-6">🔗 Hubungan Antar Mata Pelajaran Teknika</h3>

                <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-lg p-6 mb-6">
                    <h4 className="text-lg font-semibold text-emerald-800 mb-3">Integrasi Kurikulum Teknika Kapal Niaga</h4>
                    <p className="text-gray-700">Mata pelajaran Kepedulian Lingkungan & Pencegahan Polusi terintegrasi dengan berbagai mata pelajaran teknika lainnya untuk memberikan pemahaman holistik tentang operasi kapal yang aman dan ramah lingkungan.</p>
                </div>

                <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6">
                    <div className="bg-emerald-600 text-white p-4">
                        <h5 className="font-semibold">Matriks Hubungan Mata Pelajaran Teknika</h5>
                        <p className="text-emerald-100 text-sm">Klik pada sel untuk melihat detail hubungan antar mata pelajaran</p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            {/* Table content from HTML */}
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="p-3 text-left font-medium text-gray-700 border-r">Mata Pelajaran</th>
                                    <th className="p-2 text-center font-medium text-gray-700 border-r min-w-[80px]">Mesin Kapal</th>
                                    <th className="p-2 text-center font-medium text-gray-700 border-r min-w-[80px]">Keselamatan</th>
                                    <th className="p-2 text-center font-medium text-gray-700 border-r min-w-[80px]">Navigasi</th>
                                    <th className="p-2 text-center font-medium text-gray-700 border-r min-w-[80px]">Cargo Handling</th>
                                    <th className="p-2 text-center font-medium text-gray-700 border-r min-w-[80px]">Stabilitas</th>
                                    <th className="p-2 text-center font-medium text-gray-700 border-r min-w-[80px]">Komunikasi</th>
                                    <th className="p-2 text-center font-medium text-gray-700 min-w-[80px]">Manajemen</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b hover:bg-gray-50">
                                    <td className="p-3 font-medium text-emerald-700 border-r bg-emerald-50">Kepedulian Lingkungan & Pencegahan Polusi</td>
                                    <td className="p-2 text-center border-r"><button onClick={() => showRelation('mesin')} className="w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full text-xs font-bold transition-colors">●●●</button></td>
                                    <td className="p-2 text-center border-r"><button onClick={() => showRelation('keselamatan')} className="w-8 h-8 bg-orange-500 hover:bg-orange-600 text-white rounded-full text-xs font-bold transition-colors">●●</button></td>
                                    <td className="p-2 text-center border-r"><button onClick={() => showRelation('navigasi')} className="w-8 h-8 bg-yellow-500 hover:bg-yellow-600 text-white rounded-full text-xs font-bold transition-colors">●</button></td>
                                    <td className="p-2 text-center border-r"><button onClick={() => showRelation('cargo')} className="w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full text-xs font-bold transition-colors">●●●</button></td>
                                    <td className="p-2 text-center border-r"><button onClick={() => showRelation('stabilitas')} className="w-8 h-8 bg-orange-500 hover:bg-orange-600 text-white rounded-full text-xs font-bold transition-colors">●●</button></td>
                                    <td className="p-2 text-center border-r"><button onClick={() => showRelation('komunikasi')} className="w-8 h-8 bg-yellow-500 hover:bg-yellow-600 text-white rounded-full text-xs font-bold transition-colors">●</button></td>
                                    <td className="p-2 text-center"><button onClick={() => showRelation('manajemen')} className="w-8 h-8 bg-orange-500 hover:bg-orange-600 text-white rounded-full text-xs font-bold transition-colors">●●</button></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="p-4 bg-gray-50 border-t">
                        <div className="flex items-center justify-center space-x-6 text-xs">
                            <div className="flex items-center"><div className="w-4 h-4 bg-red-500 rounded-full mr-2"></div><span>Hubungan Sangat Kuat (●●●)</span></div>
                            <div className="flex items-center"><div className="w-4 h-4 bg-orange-500 rounded-full mr-2"></div><span>Hubungan Kuat (●●)</span></div>
                            <div className="flex items-center"><div className="w-4 h-4 bg-yellow-500 rounded-full mr-2"></div><span>Hubungan Sedang (●)</span></div>
                        </div>
                    </div>
                </div>

                {/* Other content from the section */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
                    <div className="bg-gradient-to-r from-emerald-600 to-blue-600 text-white p-4">
                        <h5 className="font-semibold text-lg">Integrasi SOLO Taxonomy dalam Pembelajaran Teknika</h5>
                        <p className="text-emerald-100 text-sm">Progres pembelajaran dari surface learning menuju deep learning pada mata pelajaran teknika</p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="p-3 text-left font-medium text-gray-700 border-r">Level SOLO</th>
                                    <th className="p-3 text-left font-medium text-gray-700 border-r">Karakter Pemahaman</th>
                                    <th className="p-3 text-left font-medium text-gray-700 border-r">Contoh pada Mata Kuliah Mesin Penggerak Utama Kapal</th>
                                    <th className="p-3 text-left font-medium text-gray-700 border-r">Contoh pada Mata Kuliah Kepedulian Lingkungan & Pencegahan Polusi</th>
                                    <th className="p-3 text-left font-medium text-gray-700">Keterkaitan dengan Deep Learning</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                <tr className="hover:bg-red-50"><td className="p-3 font-semibold text-red-700 border-r bg-red-50">Pre-structural</td><td className="p-3 border-r">Tidak memahami, jawaban acak</td><td className="p-3 border-r text-gray-600 italic">"Mesin kapal itu besar dan bisa jalan sendiri."</td><td className="p-3 border-r text-gray-600 italic">"Polusi itu asap hitam saja."</td><td className="p-3"><span className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs">Belum masuk deep learning</span></td></tr>
                                <tr className="hover:bg-orange-50"><td className="p-3 font-semibold text-orange-700 border-r bg-orange-50">Uni-structural</td><td className="p-3 border-r">Memahami satu aspek sederhana</td><td className="p-3 border-r">Menyebut bahwa mesin diesel menghasilkan tenaga.</td><td className="p-3 border-r">Menyebut bahwa MARPOL ada aturan tentang polusi.</td><td className="p-3"><span className="bg-orange-100 text-orange-700 px-2 py-1 rounded text-xs">Masih surface learning</span></td></tr>
                                <tr className="hover:bg-yellow-50"><td className="p-3 font-semibold text-yellow-700 border-r bg-yellow-50">Multi-structural</td><td className="p-3 border-r">Mengetahui beberapa aspek terpisah</td><td className="p-3 border-r">Menyebut bagian mesin (piston, crankshaft, silinder) tapi belum menghubungkan.</td><td className="p-3 border-r">Menyebut jenis polusi laut (oil spill, air emission, ballast water) tapi terpisah.</td><td className="p-3"><span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs">Tahap surface learning, hafalan fakta</span></td></tr>
                                <tr className="hover:bg-green-50"><td className="p-3 font-semibold text-green-700 border-r bg-green-50">Relational</td><td className="p-3 border-r">Menghubungkan berbagai aspek, pemahaman sistematis</td><td className="p-3 border-r">Menjelaskan bagaimana siklus pembakaran menghasilkan tenaga yang diteruskan ke propeller.</td><td className="p-3 border-r">Menjelaskan hubungan antara emisi mesin, penggunaan bahan bakar, dan regulasi MARPOL Annex VI.</td><td className="p-3"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">Mulai deep learning, integrasi konsep</span></td></tr>
                                <tr className="hover:bg-blue-50"><td className="p-3 font-semibold text-blue-700 border-r bg-blue-50">Extended Abstract</td><td className="p-3 border-r">Generalisasi, transfer pengetahuan ke konteks baru</td><td className="p-3 border-r">Menganalisis masalah kerusakan mesin, memberi solusi troubleshooting, serta mengaitkannya dengan efisiensi bahan bakar & keselamatan kapal.</td><td className="p-3 border-r">Merancang prosedur operasi mesin yang ramah lingkungan, menghubungkan regulasi internasional dengan praktik di engine room (misalnya penggunaan OWS, low sulfur fuel, EEXI).</td><td className="p-3"><span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">Puncak deep learning: berpikir kritis, reflektif, aplikatif</span></td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Cards */}
                    <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-6 border-l-4 border-red-500"><div className="flex items-center mb-3"><span className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white font-bold mr-3">⚙️</span><h6 className="font-semibold text-red-800">Mesin Kapal</h6></div><p className="text-sm text-red-700 mb-3">Hubungan sangat kuat dalam operasi sistem anti-polusi, OWS, dan incinerator</p><ul className="text-xs text-red-600 space-y-1"><li>• Oil Water Separator operations</li><li>• Bilge water management</li><li>• Fuel oil handling procedures</li><li>• Waste heat recovery systems</li></ul></div>
                    <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-6 border-l-4 border-orange-500"><div className="flex items-center mb-3"><span className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold mr-3">🛡️</span><h6 className="font-semibold text-orange-800">Keselamatan Kapal</h6></div><p className="text-sm text-orange-700 mb-3">Integrasi dalam prosedur darurat dan manajemen risiko lingkungan</p><ul className="text-xs text-orange-600 space-y-1"><li>• Emergency response procedures</li><li>• Spill containment methods</li><li>• Personal protective equipment</li><li>• Risk assessment protocols</li></ul></div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border-l-4 border-blue-500"><div className="flex items-center mb-3"><span className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-3">📦</span><h6 className="font-semibold text-blue-800">Cargo Handling</h6></div><p className="text-sm text-blue-700 mb-3">Penanganan muatan berbahaya dan pencegahan polusi cargo</p><ul className="text-xs text-blue-600 space-y-1"><li>• Hazardous cargo procedures</li><li>• Tank cleaning operations</li><li>• Ballast water management</li><li>• Cargo residue disposal</li></ul></div>
                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border-l-4 border-green-500"><div className="flex items-center mb-3"><span className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold mr-3">⚖️</span><h6 className="font-semibold text-green-800">Stabilitas Kapal</h6></div><p className="text-sm text-green-700 mb-3">Perhitungan stabilitas dengan mempertimbangkan tangki anti-polusi</p><ul className="text-xs text-green-600 space-y-1"><li>• Ballast water calculations</li><li>• Sludge tank considerations</li><li>• Free surface effects</li><li>• Load line compliance</li></ul></div>
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border-l-4 border-purple-500"><div className="flex items-center mb-3"><span className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold mr-3">📡</span><h6 className="font-semibold text-purple-800">Komunikasi</h6></div><p className="text-sm text-purple-700 mb-3">Pelaporan insiden polusi dan komunikasi dengan otoritas</p><ul className="text-xs text-purple-600 space-y-1"><li>• Pollution reporting procedures</li><li>• Port state control communication</li><li>• Emergency notification systems</li><li>• Documentation requirements</li></ul></div>
                    <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg p-6 border-l-4 border-indigo-500"><div className="flex items-center mb-3"><span className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold mr-3">👥</span><h6 className="font-semibold text-indigo-800">Manajemen Kapal</h6></div><p className="text-sm text-indigo-700 mb-3">Sistem manajemen lingkungan dan compliance management</p><ul className="text-xs text-indigo-600 space-y-1"><li>• Environmental management systems</li><li>• Compliance monitoring</li><li>• Crew training programs</li><li>• Audit and inspection procedures</li></ul></div>
                </div>
            </div>

            {modalData && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h5 className="text-lg font-semibold text-gray-800">{modalData.title}</h5>
                                <button onClick={closeRelation} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
                            </div>
                            <div dangerouslySetInnerHTML={{ __html: modalData.content }} />
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};