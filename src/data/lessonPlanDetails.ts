export const lessonPlanDetails: { [key: number]: { title: string; content: string } } = {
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
  },
};