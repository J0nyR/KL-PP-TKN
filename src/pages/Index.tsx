import { Hero } from "../components/landing/Hero";
import { Syllabus } from "../components/landing/Syllabus";
import { SubjectRelations } from "../components/landing/SubjectRelations";
import { LessonPlan } from "../components/landing/LessonPlan";
import { Resources } from "../components/landing/Resources";

const Index = () => {
  return (
    <>
      <Hero />
      <Syllabus />
      <SubjectRelations />
      <LessonPlan />
      <Resources />
    </>
  );
};

export default Index;