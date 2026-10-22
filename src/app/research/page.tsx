import { PageHeader } from "@/components/ui";
import ResearchIndex from "@/components/ResearchIndex";
import ResearchMatrix from "@/components/ResearchMatrix";
import ResearchShelf from "@/components/ResearchShelf";

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-12 grid items-end gap-x-14 gap-y-10 lg:grid-cols-[1fr_auto]">
        <PageHeader
          wide
          eyebrow="Research"
          title="What I'm building the evidence for."
          lede="Each study sits where its domain meets a step of my method: meet the people, find the patterns, build agents from them, and test the service."
        />
        <div className="lg:justify-self-end"><ResearchShelf /></div>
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
