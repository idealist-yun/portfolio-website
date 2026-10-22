import { PageHeader } from "@/components/ui";
import ResearchList from "@/components/ResearchList";
import ResearchMatrix from "@/components/ResearchMatrix";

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
        <h2 className="font-serif text-2xl text-foreground">Published and in progress</h2>
        <div className="mt-6">
          <ResearchList statuses={["Published", "In Progress"]} hideFilter />
        </div>
      </div>
    </div>
  );
}
