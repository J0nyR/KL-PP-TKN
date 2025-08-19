import React, { useState } from 'react';

interface QuizModalProps {
  title: string;
  questions: { q: string; a: string }[];
  onClose: () => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({ title, questions, onClose }) => {
  const [visibleAnswer, setVisibleAnswer] = useState<number | null>(null);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] flex flex-col">
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="text-lg font-bold text-emerald-700">{title}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-2xl font-bold">&times;</button>
        </div>
        <div className="p-6 overflow-y-auto space-y-4">
          {questions.map((item, index) => (
            <div key={index} className="bg-gray-50 p-4 rounded-lg">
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
          ))}
        </div>
        <div className="p-4 border-t text-right">
          <button onClick={onClose} className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700">
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};