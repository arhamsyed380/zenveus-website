import BookACall from "@/components/BookaCall";
import CaseStudyHeroSection from "@/components/CaseStudyHeroSection";
import { caseStudies } from "@/data/caseStudy";

export async function generateStaticParams() {
  return caseStudies.map((cStudy) => ({
    caseStudyId: cStudy.id,
  }));
}

const CaseStudyPage = async ({
  params,
}: {
  params: Promise<{ caseStudyId: string }>;
}) => {
  const { caseStudyId } = await params;
  const caseStudy = caseStudies.find((cStudy) => cStudy.id === caseStudyId);

  if (!caseStudy) {
    return <h1>Case study not found</h1>;
  }

  return (
    <div className="py-10">
      <CaseStudyHeroSection caseStudy={caseStudy} />
      <BookACall />
    </div>
  );
};

export default CaseStudyPage;
