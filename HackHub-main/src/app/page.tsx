
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { competitions } from '@/lib/data';
import { CompetitionCard } from './competitions/components/competition-card';

export default function Home() {
  const latestCompetitions = competitions.slice(0, 3);

  return (
    <div className="container max-w-screen-2xl">
      <section className="relative py-20 md:py-32 text-center">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_transparent_30%,hsl(var(--background))_100%)]"></div>
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_center,_hsl(var(--primary))_0%,_transparent_70%)] opacity-30"></div>
        
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter mb-4 animate-fade-in-up">
          Unleash Your Potential.
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 animate-fade-in-up animation-delay-200">
          Discover exciting hackathons and connect with talented students to build the future, together.
        </p>
        <div className="flex justify-center gap-4 animate-fade-in-up animation-delay-400">
          <Button asChild size="lg" className="font-semibold">
            <Link href="/competitions">
              Explore Competitions
              <ArrowRight className="ml-2" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="font-semibold">
            <Link href="/hackers">Find Hackers</Link>
          </Button>
        </div>
      </section>

      <section className="py-12">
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
            <div key={competition.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 150 + 500}ms`}}>
              <CompetitionCard competition={competition} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
