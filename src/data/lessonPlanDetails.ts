export const lessonPlanDetails: { [key: number]: { title: string; content: string; professionalDetails?: { heading: string; content: string }[] } } = {
  1: {
    title: 'MARPOL Annex I: Pencegahan Polusi Minyak',
    content: `
      <h4 class="font-semibold text-emerald-700 mb-2">Detail Pembelajaran MARPOL Annex I</h4>
      <p class="text-sm text-gray-700 mb-3">
        Materi ini mencakup peraturan dan prosedur untuk mencegah polusi minyak dari kapal.
        Fokus utama adalah pada operasi ruang mesin dan penanganan kargo minyak.
      </p>
      <ul class="list-disc list-inside text-sm space-y-1">
        <li>Pengenalan MARPOL 73/78 dan sejarahnya.</li>
        <li>Struktur dan isi Annex I.</li>
        <li>Persyaratan untuk Oil Water Separator (OWS) dan Oil Content Monitor (OCM).</li>
        <li>Prosedur pengisian Oil Record Book Part I.</li>
        <li>Area Khusus (Special Areas) dan pembatasan pembuangan.</li>
        <li>Pencegahan tumpahan minyak saat bunkering dan transfer kargo.</li>
      </ul>
      <p class="text-sm text-gray-700 mt-3">
        Tujuan: Memastikan siswa memahami dan mampu menerapkan peraturan Annex I untuk menjaga lingkungan laut.
      </p>
    `,
    professionalDetails: [
      {
        heading: '1. Identitas RPP / Lesson Identity',
        content: `<p class="text-sm text-gray-700">Mata Pelajaran: Kepedulian Lingkungan & Pencegahan Polusi<br/>Topik: MARPOL Annex I<br/>Durasi: 2 x 45 menit</p>`
      },
      {
        heading: '2. Tujuan Pembelajaran / Learning Objectives',
        content: `<p class="text-sm text-gray-700">Siswa mampu menjelaskan ketentuan MARPOL Annex I dan mengidentifikasi peralatan pencegahan polusi minyak.</p>`
      },
      {
        heading: '3. Learning Outcomes (Taksonomi SOLO)',
        content: `<p class="text-sm text-gray-700"><strong>Uni-structural:</strong> Menyebutkan satu aturan dasar MARPOL Annex I.<br/><strong>Multi-structural:</strong> Menjelaskan beberapa ketentuan Annex I secara terpisah.<br/><strong>Relational:</strong> Menghubungkan ketentuan Annex I dengan operasi OWS.<br/><strong>Extended Abstract:</strong> Menganalisis studi kasus tumpahan minyak dan mengusulkan solusi berdasarkan Annex I.</p>`
      },
      {
        heading: '4. Materi Pembelajaran / Learning Materials',
        content: `<ul class="list-disc list-inside text-sm space-y-1"><li>MARPOL 73/78 Annex I (teks konvensi)</li><li>Diagram OWS dan OCM</li><li>Studi kasus tumpahan minyak</li></ul>`
      },
      {
        heading: '5. Metode Pembelajaran / Teaching Methods',
        content: `<p class="text-sm text-gray-700">Ceramah interaktif, diskusi kelompok, analisis studi kasus, simulasi virtual OWS.</p>`
      },
      {
        heading: '6. Media dan Sumber Belajar / Media and Learning Resources',
        content: `<ul class="list-disc list-inside text-sm space-y-1"><li>Proyektor, papan tulis</li><li>Modul pembelajaran digital</li><li>Video animasi operasi OWS</li><li>Akses ke IMO website</li></ul>`
      },
      {
        heading: '7. Langkah-langkah Pembelajaran / Learning Activities',
        content: `<p class="text-sm text-gray-700">Pendahuluan (5 menit), Penyampaian Materi (30 menit), Diskusi & Studi Kasus (40 menit), Simulasi (10 menit), Penutup (5 menit).</p>`
      },
      {
        heading: '8. Penilaian / Assessment',
        content: `<p class="text-sm text-gray-700">Kuis singkat (formatif), observasi partisipasi diskusi, laporan simulasi.</p>`
      },
      {
        heading: '9. Profil Pelajar Pancasila / Pancasila Student Profile',
        content: `<p class="text-sm text-gray-700">Beriman, bertakwa kepada Tuhan YME, dan berakhlak mulia (peduli lingkungan), Mandiri, Bernalar Kritis.</p>`
      },
    ]
  },
  2: {
    title: 'MARPOL Annex II-III: Zat Cair Berbahaya & Kemasan',
    content: `
      <h4 class="font-semibold text-emerald-700 mb-2">Detail Pembelajaran MARPOL Annex II & III</h4>
      <p class="text-sm text-gray-700 mb-3">
        Materi ini membahas penanganan zat cair berbahaya dalam curah (Annex II) dan zat berbahaya dalam kemasan (Annex III).
      </p>
      <ul class="list-disc list-inside text-sm space-y-1">
        <li>Klasifikasi zat cair berbahaya (NLS) dan kategori polusi.</li>
        <li>Prosedur pembuangan sisa muatan dan air cucian tangki.</li>
        <li>Persyaratan untuk kapal pengangkut NLS.</li>
        <li>Hubungan dengan IMDG Code untuk zat berbahaya dalam kemasan.</li>
        <li>Penandaan, pelabelan, dan dokumentasi yang benar.</li>
      </ul>
      <p class="text-sm text-gray-700 mt-3">
        Tujuan: Membekali siswa dengan pengetahuan untuk menangani muatan berbahaya dengan aman dan sesuai regulasi.
      </p>
    `,
    professionalDetails: [
      {
        heading: '1. Identitas RPP / Lesson Identity',
        content: `<p class="text-sm text-gray-700">Mata Pelajaran: Kepedulian Lingkungan & Pencegahan Polusi<br/>Topik: MARPOL Annex II & III<br/>Durasi: 2 x 45 menit</p>`
      },
      {
        heading: '2. Tujuan Pembelajaran / Learning Objectives',
        content: `<p class="text-sm text-gray-700">Siswa mampu mengidentifikasi NLS dan zat berbahaya dalam kemasan serta menjelaskan prosedur penanganannya sesuai Annex II dan III.</p>`
      },
      {
        heading: '3. Learning Outcomes (Taksonomi SOLO)',
        content: `<p class="text-sm text-gray-700"><strong>Uni-structural:</strong> Menyebutkan satu contoh NLS.<br/><strong>Multi-structural:</strong> Menjelaskan beberapa persyaratan pelabelan muatan berbahaya.<br/><strong>Relational:</strong> Menghubungkan klasifikasi NLS dengan prosedur pembuangan.<br/><strong>Extended Abstract:</strong> Merancang checklist penanganan muatan berbahaya berdasarkan Annex II dan III.</p>`
      },
      {
        heading: '4. Materi Pembelajaran / Learning Materials',
        content: `<ul class="list-disc list-inside text-sm space-y-1"><li>MARPOL 73/78 Annex II & III</li><li>IMDG Code (contoh halaman)</li><li>Daftar NLS</li></ul>`
      },
      {
        heading: '5. Metode Pembelajaran / Teaching Methods',
        content: `<p class="text-sm text-gray-700">Diskusi kelompok, studi kasus penanganan muatan, presentasi.</p>`
      },
      {
        heading: '6. Media dan Sumber Belajar / Media and Learning Resources',
        content: `<ul class="list-disc list-inside text-sm space-y-1"><li>Contoh label muatan berbahaya</li><li>Video penanganan muatan berbahaya</li><li>Buku IMDG Code</li></ul>`
      },
      {
        heading: '7. Langkah-langkah Pembelajaran / Learning Activities',
        content: `<p class="text-sm text-gray-700">Pendahuluan (5 menit), Penyampaian Materi (30 menit), Diskusi & Studi Kasus (40 menit), Presentasi (10 menit), Penutup (5 menit).</p>`
      },
      {
        heading: '8. Penilaian / Assessment',
        content: `<p class="text-sm text-gray-700">Kuis singkat, penilaian presentasi kelompok.</p>`
      },
      {
        heading: '9. Profil Pelajar Pancasila / Pancasila Student Profile',
        content: `<p class="text-sm text-gray-700">Mandiri, Gotong Royong, Bernalar Kritis.</p>`
      },
    ]
  },
  3: {
    title: 'Oil Record Book: Dokumentasi',
    content: `
      <h4 class="font-semibold text-emerald-700 mb-2">Detail Pembelajaran Oil Record Book</h4>
      <p class="text-sm text-gray-700 mb-3">
        Fokus pada praktik pengisian Oil Record Book (ORB) Part I dan Part II.
        ORB adalah dokumen legal yang sangat penting untuk kepatuhan MARPOL.
      </p>
      <ul class="list-disc list-inside text-sm space-y-1">
        <li>Struktur dan format ORB.</li>
        <li>Kode-kode entri dan item yang wajib dicatat.</li>
        <li>Prosedur pencatatan untuk berbagai operasi (bunkering, pembuangan bilge, pengumpulan sludge).</li>
        <li>Tanggung jawab perwira dan Nakhoda dalam pengisian dan penandatanganan.</li>
        <li>Konsekuensi dari pengisian yang tidak akurat atau tidak lengkap.</li>
      </ul>
      <p class="text-sm text-gray-700 mt-3">
        Tujuan: Memastikan siswa mampu mengisi ORB dengan akurat dan memahami implikasi hukumnya.
      </p>
    `,
    professionalDetails: [
      {
        heading: '1. Identitas RPP / Lesson Identity',
        content: `<p class="text-sm text-gray-700">Mata Pelajaran: Kepedulian Lingkungan & Pencegahan Polusi<br/>Topik: Oil Record Book<br/>Durasi: 2 x 45 menit</p>`
      },
      {
        heading: '2. Tujuan Pembelajaran / Learning Objectives',
        content: `<p class="text-sm text-gray-700">Siswa mampu mengisi Oil Record Book Part I dan Part II dengan benar dan akurat.</p>`
      },
      {
        heading: '3. Learning Outcomes (Taksonomi SOLO)',
        content: `<p class="text-sm text-gray-700"><strong>Uni-structural:</strong> Menyebutkan satu kode entri ORB.<br/><strong>Multi-structural:</strong> Menjelaskan beberapa jenis operasi yang dicatat di ORB.<br/><strong>Relational:</strong> Menghubungkan operasi kamar mesin dengan entri yang sesuai di ORB.<br/><strong>Extended Abstract:</strong> Menganalisis contoh ORB yang salah dan mengidentifikasi koreksi yang diperlukan.</p>`
      },
      {
        heading: '4. Materi Pembelajaran / Learning Materials',
        content: `<ul class="list-disc list-inside text-sm space-y-1"><li>Contoh Oil Record Book kosong dan terisi</li><li>Panduan pengisian ORB</li><li>Studi kasus kesalahan pengisian ORB</li></ul>`
      },
      {
        heading: '5. Metode Pembelajaran / Teaching Methods',
        content: `<p class="text-sm text-gray-700">Praktikum pengisian ORB, simulasi pencatatan operasi, peer review.</p>`
      },
      {
        heading: '6. Media dan Sumber Belajar / Media and Learning Resources',
        content: `<ul class="list-disc list-inside text-sm space-y-1"><li>Formulir ORB fisik/digital</li><li>Video tutorial pengisian ORB</li><li>Regulasi MARPOL Annex I</li></ul>`
      },
      {
        heading: '7. Langkah-langkah Pembelajaran / Learning Activities',
        content: `<p class="text-sm text-gray-700">Pendahuluan (5 menit), Penjelasan Kode ORB (20 menit), Praktikum Pengisian (50 menit), Review & Koreksi (10 menit), Penutup (5 menit).</p>`
      },
      {
        heading: '8. Penilaian / Assessment',
        content: `<p class="text-sm text-gray-700">Penilaian praktikum pengisian ORB, kuis identifikasi kode.</p>`
      },
      {
        heading: '9. Profil Pelajar Pancasila / Pancasila Student Profile',
        content: `<p class="text-sm text-gray-700">Mandiri, Bernalar Kritis, Kreatif.</p>`
      },
    ]
  },
  4: {
    title: 'Emergency Response: SOPEP & SMPEP',
    content: `
      <h4 class="font-semibold text-emerald-700 mb-2">Detail Pembelajaran Rencana Tanggap Darurat</h4>
      <p class="text-sm text-gray-700 mb-3">
        Materi ini membahas rencana tanggap darurat kapal untuk insiden polusi, yaitu SOPEP dan SMPEP.
      </p>
      <ul class="list-disc list-inside text-sm space-y-1">
        <li>Tujuan dan komponen wajib SOPEP/SMPEP.</li>
        <li>Prosedur pelaporan insiden polusi.</li>
        <li>Tindakan segera untuk mengendalikan tumpahan.</li>
        <li>Peran dan tanggung jawab kru dalam situasi darurat.</li>
        <li>Peralatan penanggulangan tumpahan (spill kits) dan penggunaannya.</li>
        <li>Pengenalan Vessel Response Plan (VRP) untuk perairan AS.</li>
      </ul>
      <p class="text-sm text-gray-700 mt-3">
        Tujuan: Melatih siswa untuk merespons insiden polusi dengan cepat dan efektif.
      </p>
    `,
    professionalDetails: [
      {
        heading: '1. Identitas RPP / Lesson Identity',
        content: `<p class="text-sm text-gray-700">Mata Pelajaran: Kepedulian Lingkungan & Pencegahan Polusi<br/>Topik: Emergency Response Plans<br/>Durasi: 2 x 45 menit</p>`
      },
      {
        heading: '2. Tujuan Pembelajaran / Learning Objectives',
        content: `<p class="text-sm text-gray-700">Siswa mampu menjelaskan komponen SOPEP/SMPEP/VRP dan melakukan simulasi tanggap darurat tumpahan.</p>`
      },
      {
        heading: '3. Learning Outcomes (Taksonomi SOLO)',
        content: `<p class="text-sm text-gray-700"><strong>Uni-structural:</strong> Menyebutkan satu komponen SOPEP.<br/><strong>Multi-structural:</strong> Menjelaskan beberapa langkah awal respons tumpahan.<br/><strong>Relational:</strong> Menghubungkan peran kru dengan tindakan mitigasi dalam drill.<br/><strong>Extended Abstract:</strong> Mengevaluasi efektivitas drill dan mengusulkan perbaikan pada SOPEP.</p>`
      },
      {
        heading: '4. Materi Pembelajaran / Learning Materials',
        content: `<ul class="list-disc list-inside text-sm space-y-1"><li>Contoh SOPEP/SMPEP/VRP</li><li>Daftar peralatan spill kit</li><li>Skenario drill tumpahan</li></ul>`
      },
      {
        heading: '5. Metode Pembelajaran / Teaching Methods',
        content: `<p class="text-sm text-gray-700">Simulasi drill, role-playing, diskusi pasca-drill (debriefing).</p>`
      },
      {
        heading: '6. Media dan Sumber Belajar / Media and Learning Resources',
        content: `<ul class="list-disc list-inside text-sm space-y-1"><li>Video simulasi darurat</li><li>Peralatan spill kit (demonstrasi)</li><li>Checklist drill</li></ul>`
      },
      {
        heading: '7. Langkah-langkah Pembelajaran / Learning Activities',
        content: `<p class="text-sm text-gray-700">Pendahuluan (5 menit), Penjelasan Prosedur (20 menit), Simulasi Drill (50 menit), Debriefing (10 menit), Penutup (5 menit).</p>`
      },
      {
        heading: '8. Penilaian / Assessment',
        content: `<p class="text-sm text-gray-700">Observasi kinerja saat drill, penilaian partisipasi debriefing.</p>`
      },
      {
        heading: '9. Profil Pelajar Pancasila / Pancasila Student Profile',
        content: `<p class="text-sm text-gray-700">Gotong Royong, Mandiri, Bernalar Kritis.</p>`
      },
    ]
  },
  5: {
    title: 'Anti-Pollution Equipment: OWS & OCM',
    content: `
      <h4 class="font-semibold text-emerald-700 mb-2">Detail Pembelajaran Peralatan Anti-Polusi</h4>
      <p class="text-sm text-gray-700 mb-3">
        Fokus pada prinsip operasi dan pemeliharaan peralatan kunci pencegahan polusi di kapal.
      </p>
      <ul class="list-disc list-inside text-sm space-y-1">
        <li>Prinsip kerja Oil Water Separator (OWS) dan Oil Content Monitor (OCM).</li>
        <li>Operasi Sewage Treatment Plant (STP) dan Incinerator.</li>
        <li>Pengelolaan sludge dan residu minyak.</li>
        <li>Pengenalan Ballast Water Treatment System (BWTS).</li>
        <li>Pemeliharaan rutin dan troubleshooting peralatan.</li>
      </ul>
      <p class="text-sm text-gray-700 mt-3">
        Tujuan: Memastikan siswa mampu mengoperasikan dan merawat peralatan anti-polusi dengan benar.
      </p>
    `,
    professionalDetails: [
      {
        heading: '1. Identitas RPP / Lesson Identity',
        content: `<p class="text-sm text-gray-700">Mata Pelajaran: Kepedulian Lingkungan & Pencegahan Polusi<br/>Topik: Anti-Pollution Equipment<br/>Durasi: 2 x 45 menit</p>`
      },
      {
        heading: '2. Tujuan Pembelajaran / Learning Objectives',
        content: `<p class="text-sm text-gray-700">Siswa mampu menjelaskan prinsip kerja dan mengoperasikan OWS, STP, Incinerator, dan BWTS.</p>`
      },
      {
        heading: '3. Learning Outcomes (Taksonomi SOLO)',
        content: `<p class="text-sm text-gray-700"><strong>Uni-structural:</strong> Menyebutkan satu jenis peralatan anti-polusi.<br/><strong>Multi-structural:</strong> Menjelaskan fungsi beberapa peralatan anti-polusi.<br/><strong>Relational:</strong> Menghubungkan operasi OWS dengan standar pembuangan 15 ppm.<br/><strong>Extended Abstract:</strong> Mendiagnosis masalah pada OWS dan mengusulkan langkah perbaikan.</p>`
      },
      {
        heading: '4. Materi Pembelajaran / Learning Materials',
        content: `<ul class="list-disc list-inside text-sm space-y-1"><li>Manual operasi peralatan</li><li>Diagram alir sistem anti-polusi</li><li>Video demonstrasi operasi</li></ul>`
      },
      {
        heading: '5. Metode Pembelajaran / Teaching Methods',
        content: `<p class="text-sm text-gray-700">Praktikum di lab/simulator, demonstrasi, diskusi troubleshooting.</p>`
      },
      {
        heading: '6. Media dan Sumber Belajar / Media and Learning Resources',
        content: `<ul class="list-disc list-inside text-sm space-y-1"><li>Simulator OWS/STP</li><li>Model fisik peralatan</li><li>Buku referensi teknis</li></ul>`
      },
      {
        heading: '7. Langkah-langkah Pembelajaran / Learning Activities',
        content: `<p class="text-sm text-gray-700">Pendahuluan (5 menit), Penjelasan Prinsip (20 menit), Praktikum/Demonstrasi (50 menit), Troubleshooting (10 menit), Penutup (5 menit).</p>`
      },
      {
        heading: '8. Penilaian / Assessment',
        content: `<p class="text-sm text-gray-700">Observasi kinerja praktikum, kuis identifikasi komponen.</p>`
      },
      {
        heading: '9. Profil Pelajar Pancasila / Pancasila Student Profile',
        content: `<p class="text-sm text-gray-700">Mandiri, Bernalar Kritis, Kreatif.</p>`
      },
    ]
  },
  6: {
    title: 'International Conventions: Standar Global',
    content: `
      <h4 class="font-semibold text-emerald-700 mb-2">Detail Pembelajaran Konvensi Internasional</h4>
      <p class="text-sm text-gray-700 mb-3">
        Materi ini membahas berbagai konvensi internasional dan peraturan nasional yang melengkapi MARPOL.
      </p>
      <ul class="list-disc list-inside text-sm space-y-1">
        <li>Konvensi PBB tentang Hukum Laut (UNCLOS) dan relevansinya.</li>
        <li>Konvensi Manajemen Air Ballast (BWM Convention).</li>
        <li>Konvensi Sistem Anti-Fouling (AFS Convention).</li>
        <li>Peraturan nasional penting (misal, OPA 90 di AS).</li>
        <li>Peran organisasi seperti IMO, P&I Clubs, dan Port State Control (PSC).</li>
      </ul>
      <p class="text-sm text-gray-700 mt-3">
        Tujuan: Memberikan pemahaman komprehensif tentang kerangka hukum lingkungan maritim global.
      </p>
    `,
    professionalDetails: [
      {
        heading: '1. Identitas RPP / Lesson Identity',
        content: `<p class="text-sm text-gray-700">Mata Pelajaran: Kepedulian Lingkungan & Pencegahan Polusi<br/>Topik: International Conventions<br/>Durasi: 2 x 45 menit</p>`
      },
      {
        heading: '2. Tujuan Pembelajaran / Learning Objectives',
        content: `<p class="text-sm text-gray-700">Siswa mampu menjelaskan peran UNCLOS, BWM Convention, AFS Convention, dan OPA 90 dalam perlindungan lingkungan laut.</p>`
      },
      {
        heading: '3. Learning Outcomes (Taksonomi SOLO)',
        content: `<p class="text-sm text-gray-700"><strong>Uni-structural:</strong> Menyebutkan satu konvensi internasional.<br/><strong>Multi-structural:</strong> Menjelaskan tujuan beberapa konvensi secara terpisah.<br/><strong>Relational:</strong> Menghubungkan UNCLOS sebagai kerangka dasar dengan MARPOL sebagai detail teknis.<br/><strong>Extended Abstract:</strong> Menganalisis dampak legislasi nasional (misal OPA 90) terhadap operasi kapal internasional.</p>`
      },
      {
        heading: '4. Materi Pembelajaran / Learning Materials',
        content: `<ul class="list-disc list-inside text-sm space-y-1"><li>Teks konvensi (ringkasan)</li><li>Artikel tentang dampak OPA 90</li><li>Studi kasus pelanggaran konvensi</li></ul>`
      },
      {
        heading: '5. Metode Pembelajaran / Teaching Methods',
        content: `<p class="text-sm text-gray-700">Seminar, presentasi kelompok, diskusi panel.</p>`
      },
      {
        heading: '6. Media dan Sumber Belajar / Media and Learning Resources',
        content: `<ul class="list-disc list-inside text-sm space-y-1"><li>Infografis konvensi</li><li>Video dokumenter tentang hukum laut</li><li>Website IMO, USCG</li></ul>`
      },
      {
        heading: '7. Langkah-langkah Pembelajaran / Learning Activities',
        content: `<p class="text-sm text-gray-700">Pendahuluan (5 menit), Presentasi Kelompok (40 menit), Diskusi (30 menit), Tanya Jawab (10 menit), Penutup (5 menit).</p>`
      },
      {
        heading: '8. Penilaian / Assessment',
        content: `<p class="text-sm text-gray-700">Penilaian presentasi, kuis identifikasi konvensi.</p>`
      },
      {
        heading: '9. Profil Pelajar Pancasila / Pancasila Student Profile',
        content: `<p class="text-sm text-gray-700">Bernalar Kritis, Mandiri, Gotong Royong.</p>`
      },
    ]
  },
};