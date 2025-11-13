"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { CompetitionCard } from "./competition-card";
import type { Competition } from "@/lib/types";

const filters = ["All", "AI", "Web", "IoT", "Robotics", "Open Source", "Cybersecurity"];

interface CompetitionListProps {
  competitions: Competition[];
}

export function CompetitionList({ competitions }: CompetitionListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredCompetitions = competitions.filter((competition) => {
    const matchesFilter = activeFilter === "All" || competition.domain.toLowerCase() === activeFilter.toLowerCase();
    const matchesSearch = competition.title.toLowerCase().includes(searchTerm.toLowerCase()) || competition.summary.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search competitions..."
            className="pl-10 text-base h-12"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? "default" : "outline"}
              onClick={() => setActiveFilter(filter)}
              className="shrink-0 font-semibold"
            >
              {filter}
            </Button>
          ))}
        </div>
      </div>
      {filteredCompetitions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCompetitions.map((competition) => (
            <CompetitionCard key={competition.id} competition={competition} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-muted-foreground">
          <p className="text-lg">No competitions found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
