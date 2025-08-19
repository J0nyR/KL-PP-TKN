import { Header } from "../components/landing/Header";
import { Hero } from "../components/landing/Hero";
import { Syllabus } from "../components/landing/Syllabus";
import { SubjectRelations } from "../components/landing/SubjectRelations";
import { LessonPlan } from "../components/landing/LessonPlan";
import { Resources } from "../components/landing/Resources";
import { About } from "../components/landing/About";
import { Footer } from "../components/landing/Footer";

const Index = () => {
  return (
    <div className="bg-gray-100 text-gray-900 font-sans">
      <Header />
      <main>
        <Hero />
        <Syllabus />
        <SubjectRelations />
        <LessonPlan />
        <Resources />
        <About />
      </main>
      <Footer />
    </div>
  );
};

export default Index;