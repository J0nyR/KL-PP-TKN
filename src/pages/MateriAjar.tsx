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

        <Accordion type="multiple" defaultValue={["item-1"]} className="w-full space-y-4">
          <AccordionItem value="item-1">
            <AccordionTrigger className="font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 p-4 rounded-lg text-left">
              4.1.1. PRECAUTIONS TO BE TAKEN TO PREVENT POLLUTION OF THE MARINE ENVIRONMENT REQUIREMENTS
            </AccordionTrigger>
            <AccordionContent className="pt-4 space-y-3">
              <div className="bg-gray-50 rounded-lg p-4 ml-4">
                <p className="font-medium text-gray-800 mb-1">4.1.1.1. MARPOL 73/78 Technical Annexes</p>
                <p className="text-sm text-gray-600">Annex I to VI of MARPOL 73/78 in detail.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 ml-4">
                <p className="font-medium text-gray-800">4.1.1.2. Conventions and legislations adopted by various countries.</p>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger className="font-semibold text-indigo-800 bg-indigo-50 hover:bg-indigo-100 p-4 rounded-lg text-left">
              4.1.2. ANTI-POLLUTION PROCEDURES AND ASSOCIATED EQUIPMENT
            </AccordionTrigger>
            <AccordionContent className="pt-4 space-y-3">
              <div className="bg-gray-50 rounded-lg p-4 ml-4">
                <p className="font-medium text-gray-800">4.1.2.1. Control of discharge of oil.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 ml-4">
                <p className="font-medium text-gray-800">4.1.2.2. Oil Record Book (Part I – Machinery space Operations) and Part II – Cargo/Ballast operations).</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 ml-4">
                <p className="font-medium text-gray-800">4.1.2.3. Shipboard Oil Pollution Emergency Plan (SOPEP) including Shipboard Marine Pollution Emergency Plans (SMPEP) for Oil and/or noxious Liquid substances and Vessel Response Plan (VRP).</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 ml-4">
                <p className="font-medium text-gray-800">4.1.2.4. Operating procedures of anti-pollution equipment, sewage plant, incinerator, comminutor, ballast water treatment plant.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 ml-4">
                <p className="font-medium text-gray-800">4.1.2.5. Volatile Organic Compound (VOC) Management Plan, Garbage Management system, Anti-fouling systems, Ballast Water Management and their discharge criteria.</p>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger className="font-semibold text-green-800 bg-green-50 hover:bg-green-100 p-4 rounded-lg text-left">
              4.1.3. PROACTIVE MEASURES TO PROTECT THE MARINE ENVIRONMENT
            </AccordionTrigger>
            <AccordionContent className="pt-4 space-y-3">
              <div className="bg-gray-50 rounded-lg p-4 ml-4">
                <p className="font-medium text-gray-800">4.1.3.1. Proactive measures to protect the marine environment.</p>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
};

export default MateriAjar;