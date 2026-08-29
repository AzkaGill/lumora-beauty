import PageHero from "../components/PageHero";
import BeautyQuizComponent from "../components/BeautyQuiz";

export default function BeautyQuizPage() {
  return (
    <div>
      <PageHero
        eyebrow="Personalised For You"
        title="Discover Your Beauty Routine"
        description="Answer a few quick questions and we'll recommend products tailored to your skin."
      />
      <div className="container-px mx-auto max-w-7xl py-14">
        <BeautyQuizComponent />
      </div>
    </div>
  );
}
