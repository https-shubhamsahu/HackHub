import { CompetitionList } from "./components/competition-list";
import { competitions } from "@/lib/data";
import { AICompetitionList } from "./components/ai-competition-list";

export default function CompetitionsPage() {
  return (
    <div className="container max-w-screen-2xl py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter mb-2">
          Discover Your Next Challenge
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Browse through a curated list of hackathons and competitions. Filter by your interests and find the perfect event to participate in.
        </p>
      </div>
      <AICompetitionList />
      <CompetitionList competitions={competitions} />
    </div>
  );
}
