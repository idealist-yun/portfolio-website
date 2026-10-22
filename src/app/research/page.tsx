import { Eyebrow } from "@/components/ui";
import ResearchIndex from "@/components/ResearchIndex";
import ResearchMatrix from "@/components/ResearchMatrix";
import ResearchShelf from "@/components/ResearchShelf";

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-12">
        <Eyebrow>Research</Eyebrow>
        <h1 className="mt-3 font-serif text-5xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-6xl">What I&apos;m building the evidence for.</h1>
        <div className="mt-8 grid items-center gap-x-14 gap-y-6 lg:grid-cols-[1fr_auto]">
          <p className="max-w-xl text-xl leading-relaxed text-foreground/80">
            Each study sits where its domain meets a step of my method: meet the people, find the patterns, build agents from them, and test the service.
          </p>
          <div className="lg:justify-self-end"><ResearchShelf /></div>
        </div>
      </div>
      <ResearchMatrix />
      <div className="mt-20">
        <h2 className="font-serif text-2xl text-foreground">All research</h2>
        <div className="mt-6">
          <ResearchIndex />
        </div>
      </div>
    </div>
  );
}
