import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { QuizModal } from "../components/QuizModal";
import { quizData } from "../data/quizData";
import { lessonPlanDetails } from "../data/lessonPlanDetails"; // Import lessonPlanDetails

type Quiz = {
  title: string;
  questions: { q: string; a: string }[];
};

const MateriAjar = () => {
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeAccordionItems, setActiveAccordionItems] = useState<string[]>(["item-1", "item-2"]); // State for active accordions

  useEffect(() => {
    const lpId = searchParams.get('lpId');
    if (lpId) {
      // If a lesson plan ID is present, ensure the 'lesson-plan-detail' accordion is open
      setActiveAccordionItems(prev => {
        if (!prev.includes('lesson-plan-detail')) {
          return [...prev, 'lesson-plan-detail'];
        }
        return prev;
      });
      // Optionally, scroll to the new accordion item
      setTimeout(() => {
        document.getElementById('lesson-plan-detail-accordion')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [searchParams]);

  const openQuiz = (topicId: string, title: string) => {
    if (quizData[topicId]) {
      setActiveQuiz({ title, questions: quizData[topicId] });
    }
  };

  const lpId = searchParams.get('lpId');
  const currentLessonPlanDetail = lpId ? lessonPlanDetails[parseInt(lpId)] : null;

  return (
    <>
      <div className="max-w-6xl mx-auto p-6 py-10">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-6 text-emerald-700">Materi Ajar</h1>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="border-l-4 border-emerald-500 pl-4">
            <h2 className="text-xl font-bold text-emerald-700 mb-2">Function 4: Controlling the Operation of the Ship and Care for Persons on Board at the Operational Level</h2>
            <p className="text-gray-600">Kompetensi utama dalam pengendalian operasi kapal dan perawatan personel di atas kapal pada tingkat operasional.</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="bg-emerald-50 rounded-lg p-4 mb-6">
            <h3 className="text-lg font-semibold text-emerald-800 mb-2">Competence 4.1: ENSURE COMPLIANCE WITH POLLUTION PREVENTION</h3>
            <p className="text-emerald-700">Memastikan kepatuhan terhadap pencegahan polusi lingkungan laut.</p>
          </div>

          <Accordion type="multiple" value={activeAccordionItems} onValueChange={setActiveAccordionItems} className="w-full space-y-4">
            {currentLessonPlanDetail && (
              <AccordionItem value="lesson-plan-detail" id="lesson-plan-detail-accordion">
                <AccordionTrigger className="font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 p-4 rounded-lg text-left">
                  Detail Lesson Plan: {currentLessonPlanDetail.title}
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-6">
                  <div className="bg-gray-50 rounded-lg p-4 ml-4 border-l-4 border-emerald-200">
                    <div dangerouslySetInnerHTML={{ __html: currentLessonPlanDetail.content }} />
                  </div>
                </AccordionContent>
              </AccordionItem>
            )}

            <AccordionItem value="item-1">
              <AccordionTrigger className="font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 p-4 rounded-lg text-left">
                4.1.1. PRECAUTIONS TO BE TAKEN TO PREVENT POLLUTION OF THE MARINE ENVIRONMENT REQUIREMENTS
              </AccordionTrigger>
              <AccordionContent className="pt-4 space-y-6">
                <div className="bg-gray-50 rounded-lg p-4 ml-4 border-l-4 border-blue-200">
                  <p className="font-bold text-gray-800 mb-2">4.1.1.1. MARPOL 73/78 Technical Annexes</p>
                  <p className="text-sm text-gray-700 mb-4">MARPOL adalah konvensi internasional utama untuk pencegahan polusi lingkungan laut oleh kapal...</p>
                  <button onClick={() => openQuiz('4.1.1.1', 'Cek Pemahaman: MARPOL Annexes')} className="mt-2 text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200">Cek Pemahaman</button>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 ml-4 border-l-4 border-blue-200">
                  <p className="font-bold text-gray-800 mb-2">4.1.1.2. Conventions and legislations adopted by various countries</p>
                  <p className="text-sm text-gray-700">Selain MARPOL, ada konvensi internasional lain dan peraturan nasional yang penting...</p>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger className="font-semibold text-indigo-800 bg-indigo-50 hover:bg-indigo-100 p-4 rounded-lg text-left">
                4.1.2. ANTI-POLLUTION PROCEDURES AND ASSOCIATED EQUIPMENT
              </AccordionTrigger>
              <AccordionContent className="pt-4 space-y-6">
                <div className="bg-gray-50 rounded-lg p-4 ml-4 border-l-4 border-indigo-200">
                  <p className="font-bold text-gray-800 mb-2">4.1.2.2. Oil Record Book (ORB)</p>
                  <p className="text-sm text-gray-700 mt-2">Ini adalah dokumen legal yang wajib diisi dengan cermat...</p>
                  <button onClick={() => openQuiz('4.1.2.2', 'Cek Pemahaman: Oil Record Book')} className="mt-2 text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded hover:bg-indigo-200">Cek Pemahaman</button>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 ml-4 border-l-4 border-indigo-200">
                  <p className="font-bold text-gray-800 mb-2">4.1.2.3. Shipboard Emergency Plans</p>
                  <p className="text-sm text-gray-700 mt-2">Rencana ini adalah panduan kru untuk merespons tumpahan secara cepat dan efektif...</p>
                  <button onClick={() => openQuiz('4.1.2.3', 'Cek Pemahaman: Emergency Plans')} className="mt-2 text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded hover:bg-indigo-200">Cek Pemahaman</button>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
      {activeQuiz && (
        <QuizModal
          title={activeQuiz.title}
          questions={activeQuiz.questions}
          onClose={() => setActiveQuiz(null)}
        />
      )}
    </>
  );
};

export default MateriAjar;