import React, { useState } from 'react';
import { sumatifQuizData } from '../data/sumatifQuizData';

const PertanyaanEssay = () => {
  const [visibleAnswer, setVisibleAnswer] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredQuestions = sumatifQuizData.filter(item =>
    item.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.a.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-6 py-10">
      <h1 className="text-3xl md:text-4xl font-extrabold mb-6 text-emerald-700">Pertanyaan Essay</h1>
      <p className="text-gray-700 mb-6">Uji pemahaman Anda dengan 100 soal komprehensif dari semua sub-topik materi ajar.</p>

      <div className="mb-6">
        <input
          type="text"
          placeholder="🔍 Cari pertanyaan atau jawaban..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 border rounded-lg shadow-sm"
        />
      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="p-6 space-y-4">
          {filteredQuestions.length > 0 ? (
            filteredQuestions.map((item, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg border-l-4 border-emerald-200">
                <p className="font-semibold text-gray-800 mb-2">{index + 1}. {item.q}</p>
                {visibleAnswer === index ? (
                  <p className="text-sm text-emerald-800 bg-emerald-50 p-2 rounded"><strong>Jawaban:</strong> {item.a}</p>
                ) : (
                  <button
                    onClick={() => setVisibleAnswer(index)}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    Lihat Jawaban
                  </button>
                )}
              </div>
            ))
          ) : (
            <p className="text-center text-gray-600">Tidak ada pertanyaan yang cocok dengan pencarian Anda.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PertanyaanEssay;