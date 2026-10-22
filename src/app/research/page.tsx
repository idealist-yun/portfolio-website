import { PageHeader } from "@/components/ui";
import ResearchMatrix from "@/components/ResearchMatrix";
import ResearchShelf from "@/components/ResearchShelf";

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <PageHeader
        wide
        eyebrow="Research"
        title="What I'm building the evidence for."
        lede="Each study sits where its domain meets a step of my method: meet the people, find the patterns, build agents from them, and test the service."
      />
      <ResearchMatrix />
      <div className="mt-20">
        <h2 className="font-serif text-2xl text-foreground">On the shelf</h2>
        <p className="mt-1 text-sm text-muted">The same studies as books. Pick one to open it.</p>
        <div className="mt-8">
          <ResearchShelf />
        </div>
      </div>
    </div>
  );
}
