
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Users, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';
import type { Competition } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

interface CompetitionCardProps {
  competition: Competition;
}

export function CompetitionCard({ competition }: CompetitionCardProps) {
  const [formattedDate, setFormattedDate] = useState<string | null>(null);

  useEffect(() => {
    // Formatting the date on the client-side to avoid hydration mismatch
    setFormattedDate(format(competition.deadline, 'MMM dd, yyyy'));
  }, [competition.deadline]);

  return (
    <div className="p-[1px] relative group overflow-hidden">
      <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500 revolving-border"></div>
      <Card className={cn(
        "flex flex-col h-full bg-background transition-all duration-300 ease-in-out relative z-10",
        "group-hover:bg-background/95"
      )}>
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="font-headline text-xl mb-2">{competition.title}</CardTitle>
            <Badge variant="secondary" className="capitalize whitespace-nowrap">{competition.domain}</Badge>
          </div>
          <CardDescription>{competition.summary}</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          <div className="flex items-center text-sm text-muted-foreground gap-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {formattedDate ? (
                <span>{formattedDate}</span>
              ) : (
                <Skeleton className="h-4 w-20" />
              )}
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>{competition.teamSize}</span>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button asChild className="w-full font-semibold">
            <Link href={competition.registrationLink} target="_blank">
              View Details <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
