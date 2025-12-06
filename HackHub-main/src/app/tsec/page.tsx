"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Users, Trophy, ExternalLink, Loader2, Database } from 'lucide-react';
import Link from 'next/link';
import { getTSECEvents, seedTSECEvents } from './actions';
import { useToast } from '@/hooks/use-toast';
import { TSECPost } from '@/lib/types';

export default function TSECPage() {
  const [events, setEvents] = useState<TSECPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    const result = await getTSECEvents();
    if (result.success && result.data) {
      setEvents(result.data);
    }
    setLoading(false);
  };

  const handleSeed = async () => {
    setSeeding(true);
    try {
      const result = await seedTSECEvents();
      if (result.success) {
        toast({ title: "Success", description: result.message });
        loadEvents();
      } else {
        toast({ title: "Error", description: result.error, variant: "destructive" });
      }
    } catch (e) {
      toast({ title: "Error", description: "Failed to seed.", variant: "destructive" });
    } finally {
      setSeeding(false);
    }
  };

  const formatDate = (date: any) => {
    if (!date) return 'TBA';
    // Handle Firestore Timestamp (check for seconds property to support serialized objects)
    if (date.seconds !== undefined) {
      return new Date(date.seconds * 1000).toLocaleDateString();
    }
    // Handle Date object
    if (date instanceof Date) {
      return date.toLocaleDateString();
    }
    // Handle string (serialized Date)
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="container py-8 max-w-7xl min-h-screen">
      {/* Header with College Branding */}
      <div className="relative mb-16 pt-10">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-transparent to-transparent blur-3xl -z-10"></div>
        <div className="flex flex-col items-center justify-center space-y-6 text-center">

          {/* Logo Container with Gold Glow */}
          <div className="relative group">
            <div className="absolute inset-0 bg-yellow-500/30 blur-2xl rounded-full group-hover:bg-yellow-500/50 transition-all duration-500"></div>
            <div className="relative w-32 h-32 md:w-40 md:h-40 bg-black/40 backdrop-blur-md rounded-2xl border-2 border-yellow-500/50 p-4 flex items-center justify-center shadow-[0_0_30px_rgba(234,179,8,0.2)]">
              <img
                src="/tsec-logo.png"
                alt="TSEC Logo"
                className="w-full h-full object-contain drop-shadow-lg"
              />
            </div>
          </div>

          <div className="space-y-4 max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight text-white">
              <span className="text-yellow-500 drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]">TSEC</span>
              <span className="text-blue-400"> Competitions</span>
            </h1>
            <p className="text-xl text-zinc-300 font-light">
              Official hackathons and coding battles by
              <span className="font-semibold text-yellow-500"> Thakur Shyamnarayan Engineering College</span>
            </p>
          </div>
        </div>
      </div>

      {/* Loading State or Empty State */}
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-10 h-10 text-yellow-500 animate-spin" />
        </div>
      ) : events.length === 0 ? (
        <div className="text-center py-20 space-y-4">
          <p className="text-zinc-500">No events found in the database.</p>
          <Button onClick={handleSeed} disabled={seeding} className="bg-yellow-500 text-black hover:bg-yellow-400">
            {seeding ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Database className="w-4 h-4 mr-2" />}
            Seed Default Events
          </Button>
        </div>
      ) : (
        /* Posts Grid - Hacker Style with TSEC Colors */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((post) => (
            <Card key={post.id} className="group bg-black/40 backdrop-blur-sm border-2 border-blue-900/30 hover:border-yellow-500/50 transition-all duration-300 overflow-hidden hover:shadow-[0_0_20px_rgba(29,78,216,0.2)]">
              {/* Image */}
              {post.imageUrl && (
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                  {post.isTSECOnly && (
                    <Badge className="absolute top-3 right-3 bg-yellow-500 text-black font-bold border-none hover:bg-yellow-400">
                      TSEC Exclusive
                    </Badge>
                  )}
                </div>
              )}

              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2 text-white group-hover:text-yellow-500 transition-colors font-headline tracking-wide">
                      {post.title}
                    </CardTitle>
                    <Badge variant="outline" className="mb-2 border-blue-500/50 text-blue-400">{post.domain}</Badge>
                  </div>
                </div>
                <CardDescription className="line-clamp-3 text-zinc-400">
                  {post.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Details */}
                <div className="space-y-3 text-sm text-zinc-300">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-blue-500" />
                    <span>{formatDate(post.deadline)}</span>
                  </div>

                  {post.location && (
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-blue-500" />
                      <span>{post.location}</span>
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-blue-500" />
                    <span>{post.teamSize}</span>
                  </div>

                  {post.prizes && post.prizes.length > 0 && (
                    <div className="flex items-start gap-3">
                      <Trophy className="w-4 h-4 text-yellow-500 mt-1" />
                      <div className="flex-1">
                        <span className="font-semibold text-yellow-500 block mb-1">Rewards</span>
                        <ul className="grid grid-cols-2 gap-x-2 gap-y-1">
                          {post.prizes.map((prize: string, idx: number) => (
                            <li key={idx} className="text-xs text-zinc-400 flex items-center gap-1">
                              <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                              {prize}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t border-blue-900/20 mt-4">
                  <Button asChild className="flex-1 bg-blue-600 hover:bg-blue-500 text-white border-none font-bold">
                    <a href={post.registrationLink} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Register
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="border-yellow-500/50 text-yellow-500 hover:bg-yellow-500/10 hover:text-yellow-400">
                    <Link href="/teammates">
                      Find Team
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
