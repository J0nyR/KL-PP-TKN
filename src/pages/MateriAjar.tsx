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
                  <p className="text-sm text-gray-700 mb-4">MARPOL adalah konvensi internasional utama untuk pencegahan polusi lingkungan laut oleh kapal. Terdiri dari 6 Annex (lampiran) teknis yang mengatur berbagai jenis polutan:</p>
                  <ul className="space-y-3 text-sm">
                    <li><strong className="text-red-700">Annex I:</strong> Pencegahan Polusi oleh Minyak. Mengatur pembuangan limbah berminyak dari ruang mesin dan area kargo. Mewajibkan peralatan seperti Oil Water Separator (OWS), Oil Discharge Monitoring System (ODMS), dan pencatatan di Oil Record Book (ORB).</li>
                    <li><strong className="text-orange-700">Annex II:</strong> Pengendalian Polusi oleh Zat Cair Berbahaya (Noxious Liquid Substances) dalam Curah. Mengklasifikasikan bahan kimia ke dalam kategori (X, Y, Z) dan mengatur cara pembuangan sisa-sisa muatan dan air cucian tangki.</li>
                    <li><strong className="text-yellow-700">Annex III:</strong> Pencegahan Polusi oleh Zat Berbahaya dalam Kemasan. Mengatur standar pengepakan, penandaan, pelabelan, dan dokumentasi untuk muatan berbahaya, sejalan dengan IMDG Code.</li>
                    <li><strong className="text-green-700">Annex IV:</strong> Pencegahan Polusi oleh Limbah Cair (Sewage). Mengatur pembuangan limbah dari toilet dan fasilitas sanitasi lainnya, serta mewajibkan adanya Sewage Treatment Plant (STP) atau sistem penampungan.</li>
                    <li><strong className="text-blue-700">Annex V:</strong> Pencegahan Polusi oleh Sampah (Garbage). Melarang pembuangan semua jenis plastik ke laut. Mengatur secara ketat pembuangan jenis sampah lain berdasarkan jenis dan jarak dari daratan. Mewajibkan Garbage Management Plan.</li>
                    <li><strong className="text-purple-700">Annex VI:</strong> Pencegahan Polusi Udara. Membatasi emisi Sulphur Oxides (SOx) dan Nitrogen Oxides (NOx) dari mesin kapal. Mengatur zat perusak ozon dan memperkenalkan standar efisiensi energi (EEDI, SEEMP).</li>
                  </ul>
                  <button onClick={() => openQuiz('4.1.1.1', 'Cek Pemahaman: MARPOL Annexes')} className="mt-2 text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200">Cek Pemahaman</button>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 ml-4 border-l-4 border-blue-200">
                  <p className="font-bold text-gray-800 mb-2">4.1.1.2. Conventions and legislations adopted by various countries</p>
                  <p className="text-sm text-gray-700">Selain MARPOL, ada konvensi internasional lain dan peraturan nasional yang penting, seperti:</p>
                  <ul className="list-disc list-inside mt-2 text-sm space-y-1">
                      <li><strong>UNCLOS:</strong> Konvensi PBB tentang Hukum Laut yang menjadi kerangka hukum untuk semua aktivitas di lautan.</li>
                      <li><strong>BWM Convention:</strong> Mengatur pengelolaan air ballast untuk mencegah penyebaran spesies air invasif.</li>
                      <li><strong>AFS Convention:</strong> Mengontrol penggunaan sistem anti-fouling berbahaya pada lambung kapal.</li>
                      <li><strong>Peraturan Nasional:</strong> Setiap negara memiliki hukum sendiri. Contoh terkenal adalah <strong>Oil Pollution Act of 1990 (OPA 90)</strong> di Amerika Serikat yang memiliki persyaratan sangat ketat.</li>
                  </ul>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger className="font-semibold text-indigo-800 bg-indigo-50 hover:bg-indigo-100 p-4 rounded-lg text-left">
                4.1.2. ANTI-POLLUTION PROCEDURES AND ASSOCIATED EQUIPMENT
              </AccordionTrigger>
              <AccordionContent className="pt-4 space-y-6">
                <div className="bg-gray-50 rounded-lg p-4 ml-4 border-l-4 border-indigo-200">
                  <p className="font-bold text-gray-800">4.1.2.1. Control of discharge of oil</p>
                  <p className="text-sm text-gray-700 mt-2">Pembuangan minyak diatur sangat ketat. Dari ruang mesin, air bilge hanya boleh dibuang jika telah diproses melalui OWS dan kandungan minyaknya di bawah 15 ppm. Di "Area Khusus" (Special Areas) seperti Laut Mediterania, aturannya lebih ketat lagi, seringkali nol pembuangan.</p>
                  <div className="grid md:grid-cols-3 gap-3 mt-3">
                    <div className="bg-white p-3 rounded text-center"><div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2"><span className="text-red-600 text-xl">⚠️</span></div><p className="font-medium text-sm">15 ppm Rule</p><p className="text-xs text-gray-600">Batas maksimal kandungan minyak</p></div>
                    <div className="bg-white p-3 rounded text-center"><div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2"><span className="text-blue-600 text-xl">🌊</span></div><p className="font-medium text-sm">Special Areas</p><p className="text-xs text-gray-600">Area khusus dengan aturan ketat</p></div>
                    <div className="bg-white p-3 rounded text-center"><div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2"><span className="text-green-600 text-xl">🔧</span></div><p className="font-medium text-sm">OWS Equipment</p><p className="text-xs text-gray-600">Oil Water Separator</p></div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 ml-4 border-l-4 border-indigo-200">
                  <p className="font-bold text-gray-800 mb-2">4.1.2.2. Oil Record Book (ORB)</p>
                  <p className="text-sm text-gray-700 mt-2">Ini adalah dokumen legal yang wajib diisi dengan cermat. Kesalahan pengisian dapat berakibat denda besar. Terdiri dari dua bagian:</p>
                  <ul className="list-disc list-inside mt-2 text-sm space-y-2">
                      <li><strong>Part I (Machinery Space Operations):</strong> Untuk semua kapal, mencatat semua operasi terkait minyak di ruang mesin.</li>
                      <li><strong>Part II (Cargo/Ballast Operations):</strong> Hanya untuk kapal tanker minyak, mencatat operasi muatan dan ballast.</li>
                  </ul>
                  <p className="font-semibold text-sm text-gray-800 mt-3 mb-2">Kode-Kode Penting dalam ORB Part I (Contoh):</p>
                  <ul className="list-disc list-inside text-sm space-y-1">
                      <li><strong>(C) Collection of oil residues (sludge):</strong> Mencatat pengumpulan sludge dari purifier, filter, dll. ke dalam tangki sludge.</li>
                      <li><strong>(D) Disposal of oil residues:</strong> Mencatat pembuangan air bilge ke laut melalui OWS, atau pembuangan sludge ke fasilitas darat.</li>
                      <li><strong>(G) Bunkering of fuel or lubricating oil:</strong> Mencatat penerimaan bahan bakar atau minyak lumas.</li>
                      <li><strong>(H) Accidental or other exceptional discharges of oil:</strong> Mencatat tumpahan yang tidak disengaja.</li>
                  </ul>
                  <div className="grid md:grid-cols-2 gap-3 mt-3">
                    <div className="bg-white p-4 rounded border-l-4 border-orange-400"><p className="font-medium text-orange-700 mb-2">Part I - Machinery Space Operations</p><ul className="text-xs text-gray-600 space-y-1"><li>• Ballasting/deballasting of fuel oil tanks</li><li>• Cleaning of fuel oil tanks</li><li>• Discharge of bilge water</li><li>• Disposal of oil residues</li></ul></div>
                    <div className="bg-white p-4 rounded border-l-4 border-blue-400"><p className="font-medium text-blue-700 mb-2">Part II - Cargo/Ballast Operations</p><ul className="text-xs text-gray-600 space-y-1"><li>• Loading of oil cargo</li><li>• Internal transfer of oil cargo</li><li>• Unloading of oil cargo</li><li>• Ballasting of cargo tanks</li></ul></div>
                  </div>
                  <button onClick={() => openQuiz('4.1.2.2', 'Cek Pemahaman: Oil Record Book')} className="mt-2 text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded hover:bg-indigo-200">Cek Pemahaman</button>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 ml-4 border-l-4 border-indigo-200">
                  <p className="font-bold text-gray-800 mb-2">4.1.2.3. Shipboard Emergency Plans</p>
                  <p className="text-sm text-gray-700 mt-2">Rencana ini adalah panduan kru untuk merespons tumpahan secara cepat dan efektif. Komponen pentingnya meliputi:</p>
                  <ul className="list-disc list-inside mt-2 text-sm space-y-3">
                      <li>
                          <strong>SOPEP/SMPEP - Komponen Wajib:</strong>
                          <ul className="list-circle list-inside ml-4 mt-1 space-y-1">
                              <li><strong>Prosedur Pelaporan:</strong> Langkah-langkah yang harus diikuti untuk melaporkan insiden polusi kepada otoritas pantai dan pihak terkait lainnya. Termasuk daftar kontak lengkap.</li>
                              <li><strong>Tindakan Mitigasi:</strong> Prosedur untuk kru dalam mengendalikan tumpahan, seperti menghentikan transfer, menutup scupper, dan menggunakan peralatan anti-polusi (spill kits).</li>
                              <li><strong>Koordinasi Nasional & Lokal:</strong> Informasi tentang bagaimana berkoordinasi dengan tim penanggulangan tumpahan nasional atau lokal.</li>
                              <li><strong>Lampiran (Appendices):</strong> Berisi diagram kapal, daftar inventaris peralatan anti-polusi, dan informasi penting lainnya.</li>
                          </ul>
                      </li>
                      <li>
                          <strong>Vessel Response Plan (VRP) - Contoh Struktur:</strong>
                          <p className="mt-1">VRP adalah dokumen yang sangat detail dan bersifat kontrak, wajib untuk perairan AS.</p>
                          <ul className="list-circle list-inside ml-4 mt-1 space-y-1">
                              <li><strong>Informasi Umum Kapal:</strong> Detail lengkap kapal.</li>
                              <li><strong>Qualified Individual (QI):</strong> Menunjuk individu atau perusahaan di AS yang memiliki otoritas penuh untuk mengaktifkan respons tumpahan atas nama pemilik kapal.</li>
                              <li><strong>Oil Spill Response Organization (OSRO):</strong> Nama dan bukti kontrak dengan perusahaan penanggulangan tumpahan yang disetujui USCG.</li>
                              <li><strong>Salvage and Marine Firefighting (SMFF):</strong> Nama dan bukti kontrak dengan perusahaan penyelamatan dan pemadam kebakaran.</li>
                              <li><strong>Skenario Tumpahan:</strong> Perhitungan dan rencana untuk skenario tumpahan terburuk (Worst-Case Discharge).</li>
                          </ul>
                      </li>
                  </ul>
                  <p className="font-semibold text-sm text-gray-800 mt-3 mb-2">Contoh Latihan Darurat (Drill) & Peran Kru:</p>
                  <p className="text-sm mb-2"><strong>Skenario: Tumpahan Minyak Saat Bunkering di Pelabuhan</strong></p>
                  <ul className="list-decimal list-inside text-sm space-y-1">
                      <li><strong>Alarm:</strong> Perwira Jaga (Duty Officer) membunyikan alarm darurat polusi.</li>
                      <li><strong>Tindakan Awal:</strong> Chief Engineer (KKM) segera menghentikan pompa transfer bahan bakar. Tim dek menutup semua deck scupper untuk menahan tumpahan di atas kapal.</li>
                      <li><strong>Peran-peran Utama:</strong>
                          <ul className="list-disc list-inside ml-4 mt-1">
                              <li><strong>Master (Nakhoda):</strong> Komando keseluruhan, berkomunikasi dengan otoritas pelabuhan dan agen.</li>
                              <li><strong>Chief Officer (Mualim I):</strong> Bertindak sebagai On-Scene Commander di dek, memimpin tim penanggulangan tumpahan.</li>
                              <li><strong>Bosun & AB (Able Seaman):</strong> Menyiapkan dan menggunakan spill kit (sorbent pads, booms) untuk menyerap dan menahan tumpahan.</li>
                              <li><strong>Chief Engineer (KKM):</strong> Mengamankan area kamar mesin, memastikan sumber tumpahan terisolasi.</li>
                          </ul>
                      </li>
                      <li><strong>Pelaporan:</strong> Master memulai prosedur pelaporan sesuai SOPEP.</li>
                  </ul>
                  <button onClick={() => openQuiz('4.1.2.3', 'Cek Pemahaman: Emergency Plans')} className="mt-2 text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded hover:bg-indigo-200">Cek Pemahaman</button>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 ml-4 border-l-4 border-indigo-200">
                  <p className="font-bold text-gray-800">4.1.2.4. Operating procedures of anti-pollution equipment</p>
                  <p className="text-sm text-gray-700 mt-2">Awak kapal harus terlatih mengoperasikan: <strong>Oil Water Separator (OWS)</strong>, <strong>Sewage Treatment Plant (STP)</strong>, <strong>Incinerator</strong> untuk membakar limbah, dan <strong>Ballast Water Treatment System (BWTS)</strong> untuk membunuh organisme di air ballast.</p>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 mt-3">
                    <div className="bg-white p-3 rounded text-center"><div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2"><span className="text-blue-600 text-lg">🔄</span></div><p className="font-medium text-sm">Oil Water Separator</p><p className="text-xs text-gray-600">Pemisah minyak-air</p></div>
                    <div className="bg-white p-3 rounded text-center"><div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2"><span className="text-green-600 text-lg">📊</span></div><p className="font-medium text-sm">Oil Content Monitor</p><p className="text-xs text-gray-600">Monitor kandungan minyak</p></div>
                    <div className="bg-white p-3 rounded text-center"><div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2"><span className="text-yellow-600 text-lg">🗂️</span></div><p className="font-medium text-sm">Sludge Tank</p><p className="text-xs text-gray-600">Tangki lumpur minyak</p></div>
                    <div className="bg-white p-3 rounded text-center"><div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2"><span className="text-purple-600 text-lg">⚙️</span></div><p className="font-medium text-sm">Incinerator</p><p className="text-xs text-gray-600">Insinerator limbah</p></div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 ml-4 border-l-4 border-indigo-200">
                  <p className="font-bold text-gray-800">4.1.2.5. Other Management Plans</p>
                  <p className="text-sm text-gray-700 mt-2">Kapal juga harus memiliki dan menerapkan rencana pengelolaan lain seperti <strong>VOC Management Plan</strong> (untuk tanker), <strong>Garbage Management Plan</strong>, dan <strong>Ballast Water Management Plan</strong>.</p>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger className="font-semibold text-green-800 bg-green-50 hover:bg-green-100 p-4 rounded-lg text-left">
                4.1.3. PROACTIVE MEASURES TO PROTECT THE MARINE ENVIRONMENT
              </AccordionTrigger>
              <AccordionContent className="pt-4 space-y-6">
                <div className="bg-gray-50 rounded-lg p-4 ml-4 border-l-4 border-green-200">
                  <p className="font-bold text-gray-800">4.1.3.1. Proactive measures to protect the marine environment</p>
                  <p className="text-sm text-gray-700 mt-2">Kepatuhan bukan hanya tentang mengikuti aturan, tetapi juga tentang menciptakan budaya peduli lingkungan. Langkah-langkah proaktif meliputi:</p>
                  <ul className="list-disc list-inside mt-2 text-sm space-y-1">
                      <li><strong>Pelatihan dan Latihan Reguler:</strong> Memastikan semua kru memahami prosedur dan dapat merespons keadaan darurat dengan benar.</li>
                      <li><strong>Perawatan Terencana:</strong> Menjaga semua peralatan, terutama peralatan pencegahan polusi, dalam kondisi kerja yang optimal.</li>
                      <li><strong>Perencanaan Operasi:</strong> Merencanakan operasi seperti bunkering atau transfer kargo dengan cermat untuk meminimalkan risiko tumpahan.</li>
                      <li><strong>Kesadaran dan Kepemimpinan:</strong> Mendorong kesadaran lingkungan di antara semua kru, dipimpin oleh perwira senior.</li>
                  </ul>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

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