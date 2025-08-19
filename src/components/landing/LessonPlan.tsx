"use client";

import React, { useState } from 'react';

const lessonPlans = [
    { id: 1, title: 'MARPOL Annex I', subtitle: 'Oil Pollution Prevention', description: 'Memahami pencegahan polusi minyak dari kapal sesuai MARPOL 73/78 Annex I', duration: '2×45 menit', color: 'red' },
    { id: 2, title: 'MARPOL Annex II-III', subtitle: 'Noxious Substances', description: 'Pengendalian polusi zat cair berbahaya dan zat berbahaya dalam kemasan', duration: '2×45 menit', color: 'orange' },
    { id: 3, title: 'Oil Record Book', subtitle: 'Documentation', description: 'Praktik pengisian Oil Record Book Part I dan Part II', duration: '2×45 menit', color: 'green' },
    { id: 4, title: 'Emergency Response', subtitle: 'SOPEP & SMPEP', description: 'Simulasi rencana tanggap darurat polusi laut', duration: '2×45 menit', color: 'blue' },
    { id: 5, title: 'Anti-Pollution Equipment', subtitle: 'OWS & OCM', description: 'Operasi Oil Water Separator dan Oil Content Monitor', duration: '2×45 menit', color: 'purple' },
    { id: 6, title: 'International Conventions', subtitle: 'Global Standards', description: 'Konvensi internasional dan peraturan nasional', duration: '2×45 menit', color: 'indigo' },
];

export const LessonPlan = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredLessonPlans = lessonPlans.filter(lp =>
        lp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lp.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lp.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <section id="lessonplan" className="bg-gray-50 py-8">
            <div className="max-w-6xl mx-auto p-6">
                <h3 className="text-2xl font-bold mb-6">📝 Lesson Plan</h3>

                <div className="mb-4">
                    <input
                        type="text"
                        id="lpSearch"
                        placeholder="🔍 Cari lesson plan..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full p-3 border rounded-lg"
                    />
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredLessonPlans.map(lp => (
                        <div key={lp.id} className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition-shadow">
                            <div className="flex items-center mb-3">
                                <span className={`w-10 h-10 bg-${lp.color}-100 rounded-full flex items-center justify-center text-${lp.color}-600 font-bold mr-3`}>{lp.id}</span>
                                <div>
                                    <h4 className="font-semibold">{lp.title}</h4>
                                    <p className="text-sm text-gray-600">{lp.subtitle}</p>
                                </div>
                            </div>
                            <p className="text-sm text-gray-700 mb-3">{lp.description}</p>
                            <div className="flex justify-between items-center">
                                <span className={`text-xs bg-${lp.color}-100 text-${lp.color}-700 px-2 py-1 rounded`}>{lp.duration}</span>
                                <button className="text-emerald-600 hover:text-emerald-800 text-sm font-medium">Detail →</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};