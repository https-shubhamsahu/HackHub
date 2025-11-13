
'use client';

import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Loader2 } from 'lucide-react';
import { EventCard } from './event-card';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, Timestamp } from 'firebase/firestore';
import type { Event } from '@/lib/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const domainFilters = ["All", "AI", "Web", "IoT", "Robotics", "Design", "Cybersecurity"];
type SortOption = 'upcoming' | 'past';

export function EventList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [domainFilter, setDomainFilter] = useState("All");
  const [sortOption, setSortOption] = useState<SortOption>('upcoming');

  const firestore = useFirestore();
  const eventsCollectionRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'events');
  }, [firestore]);

  const eventsQuery = useMemoFirebase(() => {
    if (!eventsCollectionRef) return null;
    const direction = sortOption === 'upcoming' ? 'asc' : 'desc';
    return query(eventsCollectionRef, orderBy('dateTime', direction));
  }, [eventsCollectionRef, sortOption]);

  const { data: events, isLoading } = useCollection<Event>(eventsQuery);

  const filteredEvents = useMemo(() => {
    if (!events) return [];

    const now = new Date();
    return events
      .map(event => ({
        ...event,
        dateTime: (event.dateTime as Timestamp)?.toDate(),
      }))
      .filter((event) => {
        const matchesTime = sortOption === 'upcoming' ? event.dateTime >= now : event.dateTime < now;
        const matchesDomain = domainFilter === 'All' || event.domain.toLowerCase() === domainFilter.toLowerCase();
        const searchLower = searchTerm.toLowerCase();
        const matchesSearch =
          event.title.toLowerCase().includes(searchLower) ||
          event.description.toLowerCase().includes(searchLower) ||
          event.host.toLowerCase().includes(searchLower);

        return matchesTime && matchesDomain && matchesSearch;
      });
  }, [events, searchTerm, domainFilter, sortOption]);

  return (
    <div className="space-y-8">
      <Tabs value={sortOption} onValueChange={(value) => setSortOption(value as SortOption)}>
        <div className="flex flex-col md:flex-row gap-4 mb-8">
            <TabsList className="grid grid-cols-2 w-full max-w-xs h-12 text-base">
                <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                <TabsTrigger value="past">Past</TabsTrigger>
            </TabsList>
            <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
                type="search"
                placeholder="Search by title, host, or keyword..."
                className="pl-10 text-base h-12"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            </div>
            <Select value={domainFilter} onValueChange={setDomainFilter}>
                <SelectTrigger className="w-full md:w-[180px] h-12 text-base">
                    <SelectValue placeholder="Filter by domain" />
                </SelectTrigger>
                <SelectContent>
                    {domainFilters.map((filter) => (
                        <SelectItem key={filter} value={filter}>{filter}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-16">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
        ) : filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-muted-foreground border-2 border-dashed border-border rounded-lg">
            <p className="text-lg font-semibold">No events found.</p>
            <p>Try adjusting your search or filters.</p>
          </div>
        )}
      </Tabs>
    </div>
  );
}
