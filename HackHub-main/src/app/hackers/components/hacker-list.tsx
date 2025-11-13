
'use client';

import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import type { UserProfile } from '@/lib/types';
import { HackerCard } from './hacker-card';
import { Loader2 } from 'lucide-react';
import { SKILLS_OPTIONS, INTERESTS_OPTIONS } from '@/lib/data';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";


const skillFilters = ["All", ...SKILLS_OPTIONS.slice(0, 6)];
const interestFilters = ["All", ...INTERESTS_OPTIONS.slice(0, 6)];

export function HackerList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [skillFilter, setSkillFilter] = useState("All");
  const [interestFilter, setInterestFilter] = useState("All");

  const firestore = useFirestore();
  const usersCollectionRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'users');
  }, [firestore]);

  const { data: profiles, isLoading } = useCollection<UserProfile>(usersCollectionRef);

  const filteredProfiles = useMemo(() => {
    if (!profiles) return [];

    return profiles.filter((profile) => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch =
        profile.name.toLowerCase().includes(searchLower) ||
        profile.college.toLowerCase().includes(searchLower) ||
        profile.skills.some(skill => skill.toLowerCase().includes(searchLower)) ||
        profile.interests.some(interest => interest.toLowerCase().includes(searchLower));

      const matchesSkill = skillFilter === 'All' || profile.skills.map(s => s.toLowerCase()).includes(skillFilter.toLowerCase());
      const matchesInterest = interestFilter === 'All' || profile.interests.map(i => i.toLowerCase()).includes(interestFilter.toLowerCase());

      return matchesSearch && matchesSkill && matchesInterest;
    });
  }, [profiles, searchTerm, skillFilter, interestFilter]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by name, college, skill, or interest..."
            className="pl-10 text-base h-12"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-2 overflow-x-auto pb-2">
            <Select value={skillFilter} onValueChange={setSkillFilter}>
                <SelectTrigger className="w-full md:w-[180px] h-12 text-base">
                    <SelectValue placeholder="Filter by skill" />
                </SelectTrigger>
                <SelectContent>
                    {skillFilters.map((filter) => (
                        <SelectItem key={filter} value={filter}>{filter}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
             <Select value={interestFilter} onValueChange={setInterestFilter}>
                <SelectTrigger className="w-full md:w-[180px] h-12 text-base">
                    <SelectValue placeholder="Filter by interest" />
                </SelectTrigger>
                <SelectContent>
                    {interestFilters.map((filter) => (
                        <SelectItem key={filter} value={filter}>{filter}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-16">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      ) : filteredProfiles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProfiles.map((profile) => (
            <HackerCard key={profile.id} profile={profile} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-muted-foreground border-2 border-dashed border-border rounded-lg">
          <p className="text-lg font-semibold">No hackers found.</p>
          <p>Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
