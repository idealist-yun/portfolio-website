import type { Metadata } from "next";
import GreenhouseOptions from "@/components/GreenhouseOptions";

// Working page for the final presentation: three budget versions of the Treehouse in one model.
// Not linked from anywhere and kept out of search engines.
export const metadata: Metadata = {
  title: "Treehouse budget options",
  robots: { index: false, follow: false },
};

export default function GreenhouseOptionsPage() {
  return (
    <div className="pb-12 pt-10">
      <div className="mx-auto mb-4 max-w-5xl px-6">
        <h1 className="font-serif text-3xl font-semibold text-foreground">Treehouse: three budget versions</h1>
      </div>
      <GreenhouseOptions />
    </div>
  );
}
