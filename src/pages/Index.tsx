import { Hero } from "../components/landing/Hero";
import { SubjectRelations } from "../components/landing/SubjectRelations";
import { LessonPlan } from "../components/landing/LessonPlan";
import { Resources } from "../components/landing/Resources";

const Index = () => {
  return (
    <>
      <Hero />
      <SubjectRelations />
      <LessonPlan />
      <Resources />
    </>
  );
};

export default Index;