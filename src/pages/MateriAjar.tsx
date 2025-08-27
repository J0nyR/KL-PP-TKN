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
                    {currentLessonPlanDetail.professionalDetails?.map((detail, index) => (
                      <div key={index} className="mb-4 last:mb-0">
                        <h4 className="font-semibold text-gray-800 mb-2">{detail.heading}</h4>
                        <div dangerouslySetInnerHTML={{ __html: detail.content }} />
                      </div>
                    ))}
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
                  <p className="text-sm text-gray-700 mb-4">Selain MARPOL, ada berbagai konvensi internasional dan legislasi nasional yang melengkapi kerangka hukum lingkungan maritim global. Memahami ini penting untuk kepatuhan di berbagai yurisdiksi:</p>
                  <ul className="list-disc list-inside mt-2 text-sm space-y-1">
                      <li><strong>UNCLOS (United Nations Convention on the Law of the Sea):</strong> Dikenal sebagai 'Konstitusi Lautan', UNCLOS menetapkan kerangka hukum komprehensif untuk semua aktivitas di laut, termasuk perlindungan lingkungan laut. Ini adalah dasar bagi banyak konvensi lingkungan maritim lainnya.</li>
                      <li><strong>BWM Convention (Ballast Water Management Convention):</strong> Konvensi ini bertujuan mencegah penyebaran organisme akuatik invasif melalui air ballast kapal. Kapal diwajibkan memiliki Ballast Water Management Plan dan mengelola air ballast mereka sesuai standar tertentu, seringkali menggunakan Ballast Water Treatment System (BWTS).</li>
                      <li><strong>AFS Convention (Anti-fouling Systems Convention):</strong> Konvensi ini melarang penggunaan senyawa organotin berbahaya dalam cat anti-fouling pada lambung kapal dan menetapkan kontrol terhadap sistem anti-fouling lainnya untuk mencegah dampak buruk pada lingkungan laut.</li>
                      <li><strong>Peraturan Nasional (National Legislations):</strong> Banyak negara memiliki undang-undang lingkungan maritim sendiri yang bisa lebih ketat dari standar internasional. Contoh paling terkenal adalah <strong>OPA 90 (Oil Pollution Act of 1990)</strong> di Amerika Serikat, yang diberlakukan setelah tumpahan minyak Exxon Valdez. OPA 90 menetapkan tanggung jawab tak terbatas bagi pihak yang bertanggung jawab atas tumpahan minyak di perairan AS dan mewajibkan Vessel Response Plan (VRP) yang sangat detail.</li>
                      <li><strong>Perjanjian Regional:</strong> Beberapa wilayah memiliki perjanjian lingkungan khusus, seperti direktif Uni Eropa tentang polusi kapal atau perjanjian perlindungan laut regional (misalnya, Konvensi Helsinki untuk Laut Baltik).</li>
                  </ul>
                  <button onClick={() => openQuiz('4.1.1.2', 'Cek Pemahaman: Konvensi & Legislasi')} className="mt-2 text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200">Cek Pemahaman</button>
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
                  <p className="text-sm text-gray-700 mt-2 mb-4">Pengendalian pembuangan minyak dari kapal adalah aspek krusial dari pencegahan polusi laut. Aturan ini sangat ketat dan bervariasi tergantung jenis minyak, lokasi geografis, dan jenis kapal:</p>
                  <ul className="list-disc list-inside mt-2 text-sm space-y-1">
                      <li><strong>Aturan 15 ppm:</strong> Untuk air bilge dari ruang mesin, kandungan minyak dalam air yang dibuang ke laut tidak boleh melebihi 15 parts per million (ppm). Ini dipantau oleh Oil Content Monitor (OCM) yang terintegrasi dengan Oil Water Separator (OWS). Jika batas terlampaui, pembuangan otomatis berhenti dan air dikembalikan ke tangki penampungan.</li>
                      <li><strong>Area Khusus (Special Areas):</strong> MARPOL menetapkan 'Special Areas' (misalnya Laut Mediterania, Laut Baltik, Antartika) di mana standar pembuangan minyak jauh lebih ketat, seringkali melarang pembuangan minyak sama sekali (zero discharge) kecuali dalam kondisi sangat spesifik.</li>
                      <li><strong>Zona Terlarang (Prohibited Zones):</strong> Area tertentu di mana pembuangan minyak dilarang sepenuhnya, biasanya di dekat pantai atau area sensitif lingkungan lainnya.</li>
                      <li><strong>Pengecualian:</strong> Pembuangan minyak hanya diizinkan dalam situasi darurat untuk menyelamatkan nyawa di laut atau untuk mengamankan keselamatan kapal, dan harus dilaporkan segera.</li>
                      <li><strong>Pengelolaan Sludge dan Residu Minyak:</strong> Residu minyak dari pemurnian bahan bakar atau minyak lumas (sludge) tidak boleh dibuang ke laut. Mereka harus dibakar di incinerator kapal atau dibuang ke fasilitas penerima di darat.</li>
                  </ul>
                  <button onClick={() => openQuiz('4.1.2.1', 'Cek Pemahaman: Pengendalian Pembuangan Minyak')} className="mt-2 text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded hover:bg-indigo-200">Cek Pemahaman</button>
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
                  <p className="text-sm text-gray-700 mt-2 mb-4">Awak kapal harus terlatih dalam pengoperasian dan pemeliharaan berbagai peralatan anti-polusi untuk memastikan kepatuhan dan perlindungan lingkungan:</p>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 mt-3">
                    <div className="bg-white p-3 rounded text-center"><div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2"><span className="text-blue-600 text-lg">🔄</span></div><p className="font-medium text-sm">Oil Water Separator (OWS)</p><p className="text-xs text-gray-600">Memisahkan minyak dari air bilge hingga &lt;15 ppm. Terintegrasi dengan Oil Content Monitor (OCM) yang otomatis menghentikan pembuangan jika batas terlampaui.</p></div>
                    <div className="bg-white p-3 rounded text-center"><div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2"><span className="text-green-600 text-lg">🚽</span></div><p className="font-medium text-sm">Sewage Treatment Plant (STP)</p><p className="text-xs text-gray-600">Mengolah limbah cair (black & grey water) dari toilet dan fasilitas sanitasi. Beberapa dilengkapi 'comminutor' untuk menghancurkan padatan.</p></div>
                    <div className="bg-white p-3 rounded text-center"><div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2"><span className="text-yellow-600 text-lg">🔥</span></div><p className="font-medium text-sm">Incinerator</p><p className="text-xs text-gray-600">Membakar limbah padat (kertas, kain, sisa makanan) dan residu minyak (sludge) yang tidak dapat dibuang ke laut. Emisi gas buang harus memenuhi standar Annex VI.</p></div>
                    <div className="bg-white p-3 rounded text-center"><div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2"><span className="text-purple-600 text-lg">💧</span></div><p className="font-medium text-sm">Ballast Water Treatment System (BWTS)</p><p className="text-xs text-gray-600">Mengolah air ballast untuk membunuh atau menonaktifkan organisme hidup, mencegah penyebaran spesies invasif antar ekosistem laut.</p></div>
                  </div>
                  <button onClick={() => openQuiz('4.1.2.4', 'Cek Pemahaman: Peralatan Anti-Polusi')} className="mt-2 text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded hover:bg-indigo-200">Cek Pemahaman</button>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 ml-4 border-l-4 border-indigo-200">
                  <p className="font-bold text-gray-800">4.1.2.5. Other Management Plans</p>
                  <p className="text-sm text-gray-700 mt-2 mb-4">Selain rencana darurat, kapal juga diwajibkan memiliki dan menerapkan berbagai rencana pengelolaan lain untuk memastikan operasi yang ramah lingkungan:</p>
                  <ul className="list-disc list-inside mt-2 text-sm space-y-1">
                      <li><strong>VOC Management Plan (Volatile Organic Compound Management Plan):</strong> Wajib untuk kapal tanker minyak tertentu. Bertujuan untuk mengurangi emisi senyawa organik volatil (VOC) yang berasal dari kargo minyak mentah selama pemuatan, pelayaran, dan pembongkaran.</li>
                      <li><strong>Garbage Management Plan:</strong> Diwajibkan oleh MARPOL Annex V. Merinci prosedur untuk pengumpulan, penyimpanan, pemrosesan, dan pembuangan berbagai jenis sampah yang dihasilkan di kapal. Juga mewajibkan pencatatan di Garbage Record Book.</li>
                      <li><strong>Ballast Water Management Plan:</strong> Diwajibkan oleh BWM Convention. Merinci prosedur untuk pengelolaan air ballast, termasuk pertukaran air ballast atau pengolahan menggunakan BWTS, serta pencatatan yang relevan.</li>
                      <li><strong>Anti-fouling Systems (AFS):</strong> Meskipun bukan 'plan' dalam arti dokumen, kepatuhan terhadap AFS Convention sangat penting. Ini mengatur penggunaan cat anti-fouling pada lambung kapal untuk mencegah pertumbuhan organisme laut, dengan melarang zat-zat berbahaya tertentu.</li>
                  </ul>
                  <button onClick={() => openQuiz('4.1.2.5', 'Cek Pemahaman: Rencana Manajemen Lain')} className="mt-2 text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded hover:bg-indigo-200">Cek Pemahaman</button>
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
                  <p className="text-sm text-gray-700 mt-2 mb-4">Langkah-langkah proaktif melampaui sekadar kepatuhan regulasi; ini adalah tentang membangun budaya keselamatan dan lingkungan yang kuat di atas kapal. Beberapa tindakan kunci meliputi:</p>
                  <ul className="list-disc list-inside mt-2 text-sm space-y-1">
                      <li><strong>Pelatihan dan Latihan Reguler:</strong> Melakukan drill dan latihan darurat secara berkala (misalnya, tumpahan minyak, kebakaran) untuk memastikan semua kru memahami peran dan prosedur mereka, serta dapat merespons dengan cepat dan efektif. Pelatihan juga mencakup kesadaran lingkungan dan penggunaan peralatan.</li>
                      <li><strong>Perawatan Terencana (Planned Maintenance System - PMS):</strong> Menjaga semua peralatan kapal, terutama yang terkait dengan pencegahan polusi (OWS, STP, incinerator), dalam kondisi kerja optimal melalui jadwal perawatan yang ketat. Ini mencegah kegagalan peralatan yang dapat menyebabkan polusi.</li>
                      <li><strong>Perencanaan Operasi yang Cermat:</strong> Merencanakan setiap operasi (misalnya, bunkering, transfer kargo, pembersihan tangki) dengan detail untuk mengidentifikasi dan memitigasi potensi risiko polusi. Ini termasuk penggunaan checklist, pengawasan ketat, dan komunikasi yang jelas.</li>
                      <li><strong>Kesadaran dan Kepemimpinan Lingkungan:</strong> Mendorong semua kru untuk memiliki 'budaya peduli lingkungan' di mana setiap individu merasa bertanggung jawab. Kepemimpinan dari Nakhoda dan perwira senior sangat penting dalam menetapkan standar dan memberikan contoh.</li>
                      <li><strong>Pelaporan Near Misses (Nyaris Celaka):</strong> Mendorong pelaporan insiden 'nyaris celaka' yang tidak menyebabkan polusi tetapi berpotensi. Analisis insiden ini dapat mengungkap kelemahan sistem dan memungkinkan perbaikan proaktif.</li>
                      <li><strong>Sistem Manajemen Lingkungan (Environmental Management System - EMS):</strong> Implementasi EMS (misalnya, sesuai ISO 14001) membantu kapal mengelola dampak lingkungan secara sistematis, menetapkan tujuan, memantau kinerja, dan mencapai perbaikan berkelanjutan.</li>
                  </ul>
                  <button onClick={() => openQuiz('4.1.3.1', 'Cek Pemahaman: Tindakan Proaktif')} className="mt-2 text-sm bg-green-100 text-green-700 px-3 py-1 rounded hover:bg-green-200">Cek Pemahaman</button>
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