import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion"; // Import Accordion components
import { professionalLessonPlanOverview } from '../data/professionalLessonPlanOverview'; // Import new data

const lessonPlans = [
    { id: 1, title: 'MARPOL Annex I', subtitle: 'Oil Pollution Prevention', description: 'Memahami pencegahan polusi minyak dari kapal sesuai MARPOL 73/78 Annex I', duration: '2×45 menit', color: 'red' },
    { id: 2, title: 'MARPOL Annex II-III', subtitle: 'Noxious Substances', description: 'Pengendalian polusi zat cair berbahaya dan zat berbahaya dalam kemasan', duration: '2×45 menit', color: 'orange' },
    { id: 3, title: 'Oil Record Book', subtitle: 'Documentation', description: 'Praktik pengisian Oil Record Book Part I dan Part II', duration: '2×45 menit', color: 'green' },
    { id: 4, title: 'Emergency Response', subtitle: 'SOPEP & SMPEP', description: 'Simulasi rencana tanggap darurat polusi laut', duration: '2×45 menit', color: 'blue' },
    { id: 5, title: 'Anti-Pollution Equipment', subtitle: 'OWS & OCM', description: 'Operasi Oil Water Separator dan Oil Content Monitor', duration: '2×45 menit', color: 'purple' },
    { id: 6, title: 'International Conventions', subtitle: 'Global Standards', description: 'Konvensi internasional dan peraturan nasional', duration: '2×45 menit', color: 'indigo' },
];

const LessonPlan = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredLessonPlans = lessonPlans.filter(lp =>
        lp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lp.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lp.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="bg-gray-50 py-10">
            <div className="max-w-6xl mx-auto p-6">
                <h1 className="text-3xl md:text-4xl font-extrabold mb-6 text-emerald-700">Lesson Plan</h1>

                <div className="mb-6">
                    <input
                        type="text"
                        id="lpSearch"
                        placeholder="🔍 Cari lesson plan..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full p-3 border rounded-lg shadow-sm"
                    />
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10"> {/* Added mb-10 for spacing */}
                    {filteredLessonPlans.map(lp => (
                        <div key={lp.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow flex flex-col">
                            <div className="flex items-center mb-4">
                                <span className={`w-12 h-12 bg-${lp.color}-100 rounded-full flex items-center justify-center text-${lp.color}-600 font-bold text-2xl mr-4`}>{lp.id}</span>
                                <div>
                                    <h2 className="font-semibold text-lg text-gray-800">{lp.title}</h2>
                                    <p className="text-sm text-gray-600">{lp.subtitle}</p>
                                </div>
                            </div>
                            <p className="text-sm text-gray-700 mb-4 flex-grow">{lp.description}</p>
                            <div className="flex justify-between items-center border-t pt-4 mt-4">
                                <span className={`text-xs font-medium bg-${lp.color}-100 text-${lp.color}-800 px-2 py-1 rounded`}>{lp.duration}</span>
                                <Link to={`/bahan-belajar/materi-ajar?lpId=${lp.id}`} className="text-emerald-600 hover:text-emerald-800 text-sm font-semibold">Lihat Detail →</Link>
                            </div>
                        </div>
                    ))}
                </div>

                {/* New section for Professional Lesson Plan Overview */}
                <div className="bg-white rounded-lg shadow-lg p-6">
                    <h3 className="text-2xl font-bold mb-6 text-emerald-700">{professionalLessonPlanOverview.title}</h3>
                    <Accordion type="multiple" className="w-full space-y-4">
                        {professionalLessonPlanOverview.sections.map((section, index) => (
                            <AccordionItem key={index} value={`prof-lp-item-${index}`}>
                                <AccordionTrigger className="font-semibold text-gray-800 bg-gray-50 hover:bg-gray-100 p-4 rounded-lg text-left">
                                    {section.heading}
                                </AccordionTrigger>
                                <AccordionContent className="pt-4">
                                    <div className="bg-gray-50 rounded-lg p-4 ml-4 border-l-4 border-gray-200">
                                        <div dangerouslySetInnerHTML={{ __html: section.content }} />
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </div>
    );
};

export default LessonPlan;