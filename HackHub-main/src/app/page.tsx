import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { competitions } from '@/lib/data';
import { CompetitionCard } from './competitions/components/competition-card';
import { HackerBackground } from '@/components/effects/hacker-background';
import { TypewriterEffect } from '@/components/effects/typewriter';
import { TextDecrypt } from '@/components/effects/text-decrypt';

export default function Home() {
  const latestCompetitions = competitions.slice(0, 3);

  return (
    <div className="container max-w-screen-2xl relative">
      <HackerBackground />
      <section className="relative py-20 md:py-32 text-center z-10">
        {/* Removed old gradients to let the hacker background shine */}

        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter mb-4 animate-fade-in-up min-h-[1.2em]">
          <TypewriterEffect text="Unleash Your Potential." />
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 animate-fade-in-up animation-delay-200 min-h-[3em]">
          <TextDecrypt text="Discover exciting hackathons and connect with talented students to build the future, together." />
        </p>
        <div className="flex justify-center gap-4 animate-fade-in-up animation-delay-400">
          <Button asChild size="lg" className="font-semibold transition-all duration-300 hover:shadow-[0_0_20px_hsl(var(--primary))] hover:scale-105">
            <Link href="/competitions">
              Explore Competitions
              <ArrowRight className="ml-2" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="font-semibold border-primary/50 hover:border-primary hover:bg-primary/10 hover:text-primary hover:shadow-[0_0_15px_hsl(var(--primary)/0.5)] transition-all duration-300 hover:scale-105">
            <Link href="/hackers">Find Hackers</Link>
          </Button>
        </div>
      </section>

      <section className="py-12 relative z-10">
        <div className="flex justify-between items-center mb-8">
          <h2 className="font-headline text-3xl font-bold">Latest Competitions</h2>
          <Button asChild variant="link" className="text-primary hover:text-primary/80">
            <Link href="/competitions">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestCompetitions.map((competition, index) => (
            <div key={competition.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 150 + 500}ms` }}>
              <CompetitionCard competition={competition} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
