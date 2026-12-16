import { Experience, Education, Certificates, Footer } from "@/components/sections";

export default function ExperiencePage() {
  return (
    <>
      <div className="pt-20">
        <Experience />
        <Education />
        <Certificates />
      </div>
      <Footer />
    </>
  );
}
