import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const MateriAjar = () => {
  return (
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

        <Accordion type="multiple" defaultValue={["item-1", "item-2"]} className="w-full space-y-4">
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
              </div>
              <div className="bg-gray-50 rounded-lg p-4 ml-4 border-l-4 border-indigo-200">
                <p className="font-bold text-gray-800 mb-2">4.1.2.2. Oil Record Book (ORB)</p>
                <p className="text-sm text-gray-700 mt-2">Ini adalah dokumen legal yang wajib diisi dengan cermat. Kesalahan pengisian dapat berakibat denda besar. Terdiri dari dua bagian:</p>
                <ul className="list-disc list-inside mt-2 text-sm space-y-2">
                    <li><strong>Part I (Machinery Space Operations):</strong> Untuk semua kapal, mencatat semua operasi terkait minyak di ruang mesin.</li>
                    <li><strong>Part II (Cargo/Ballast Operations):</strong> Hanya untuk kapal tanker minyak, mencatat operasi muatan dan ballast.</li>
                </ul>
                <p className="font-semibold text-sm text-gray-800 mt-3 mb-2">SOP Pengisian Jurnal (ORB):</p>
                <ul className="list-decimal list-inside text-sm space-y-1">
                    <li><strong>Gunakan Kode yang Tepat:</strong> Setiap operasi memiliki kode huruf (misal, C untuk pengumpulan dan pembuangan sludge) dan item numerik (misal, 12.1 untuk identitas tangki).</li>
                    <li><strong>Kronologis:</strong> Semua entri harus dicatat secara berurutan berdasarkan waktu kejadian.</li>
                    <li><strong>Tanpa Penundaan:</strong> Catat operasi segera setelah selesai.</li>
                    <li><strong>Tanda Tangan:</strong> Setiap operasi harus ditandatangani oleh perwira yang bertanggung jawab, dan setiap halaman yang sudah terisi penuh harus ditandatangani oleh Nakhoda (Master).</li>
                    <li><strong>Koreksi Kesalahan:</strong> Jika terjadi kesalahan, jangan dihapus atau ditimpa. Coret dengan satu garis lurus, tulis koreksi di sebelahnya, dan beri paraf.</li>
                    <li><strong>Contoh Entri (Part I):</strong> Pembuangan 2 m³ air bilge dari Bilge Tank ke laut melalui OWS. Dicatat dengan kode D, item 15 (jumlah dibuang), 16 (posisi kapal), dan 17 (waktu).</li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 ml-4 border-l-4 border-indigo-200">
                <p className="font-bold text-gray-800 mb-2">4.1.2.3. Shipboard Emergency Plans</p>
                <p className="text-sm text-gray-700 mt-2">Rencana ini adalah panduan kru untuk merespons tumpahan secara cepat dan efektif. Komponen pentingnya meliputi:</p>
                <ul className="list-disc list-inside mt-2 text-sm space-y-3">
                    <li>
                        <strong>SOPEP/SMPEP (Shipboard Oil/Marine Pollution Emergency Plan):</strong>
                        <ul className="list-circle list-inside ml-4 mt-1 space-y-1">
                            <li><strong>Prosedur Pelaporan:</strong> Siapa yang harus dihubungi (Coastal State, Port Authority, P&I Club), informasi apa yang harus diberikan, dan daftar kontak lengkap.</li>
                            <li><strong>Langkah-langkah Pengendalian Tumpahan:</strong> Tindakan segera yang harus diambil kru untuk menghentikan atau meminimalkan tumpahan, baik dari operasi rutin (misal, bunkering) maupun insiden (kandas, tabrakan).</li>
                            <li><strong>Koordinasi:</strong> Prosedur untuk berkoordinasi dengan otoritas darat dan tim penanggulangan tumpahan.</li>
                            <li><strong>Lampiran (Appendices):</strong> Berisi informasi spesifik kapal seperti General Arrangement Plan, kapasitas tangki, lokasi peralatan anti-polusi (spill kits), dan diagram perpipaan.</li>
                        </ul>
                    </li>
                    <li>
                        <strong>VRP (Vessel Response Plan):</strong>
                        <p className="mt-1">Ini adalah persyaratan khusus untuk berlayar di perairan Amerika Serikat (di bawah OPA 90) dan lebih detail dari SOPEP.</p>
                        <ul className="list-circle list-inside ml-4 mt-1 space-y-1">
                            <li><strong>Qualified Individual (QI):</strong> Menunjuk individu atau perusahaan di AS yang memiliki otoritas penuh untuk mengaktifkan respons tumpahan atas nama pemilik kapal.</li>
                            <li><strong>Kontrak OSRO & SMFF:</strong> Wajib memiliki kontrak dengan Oil Spill Response Organization (OSRO) dan Salvage and Marine Firefighting (SMFF) provider yang telah disetujui.</li>
                            <li><strong>Worst-Case Discharge Scenarios:</strong> Rencana harus mencakup skenario tumpahan terburuk dan bagaimana menanganinya.</li>
                            <li><strong>Drill & Exercise:</strong> Persyaratan latihan dan drill yang lebih ketat dan terjadwal.</li>
                        </ul>
                    </li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 ml-4 border-l-4 border-indigo-200">
                <p className="font-bold text-gray-800">4.1.2.4. Operating procedures of anti-pollution equipment</p>
                <p className="text-sm text-gray-700 mt-2">Awak kapal harus terlatih mengoperasikan: <strong>Oil Water Separator (OWS)</strong>, <strong>Sewage Treatment Plant (STP)</strong>, <strong>Incinerator</strong> untuk membakar limbah, dan <strong>Ballast Water Treatment System (BWTS)</strong> untuk membunuh organisme di air ballast.</p>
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
  );
};

export default MateriAjar;