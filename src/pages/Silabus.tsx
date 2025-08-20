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

const Silabus = () => { // Renamed from Syllabus to Silabus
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
        <section id="silabus" className="max-w-6xl mx-auto p-6 py-10"> {/* Added py-10 for spacing */}
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">📘 Silabus (18 Pertemuan)</h3>
                <div className="space-x-2">
                    <button onClick={() => exportTableToCSV('silabus.csv')} className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700 text-sm">📊 Export CSV</button>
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

export default Silabus;