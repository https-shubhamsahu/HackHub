'use client';

import { useEffect, useState } from 'react';
import { collection, getDocs, query, where, orderBy } from 'firebase/firestore';
import { useFirestore, useUser } from '@/firebase';
import { TSECPost } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Users, Trophy, ExternalLink, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { isAdmin } from '@/lib/admin';

export default function TSECPage() {
  const [posts, setPosts] = useState<TSECPost[]>([]);
  const [loading, setLoading] = useState(true);
  const db = useFirestore();
  const { user } = useUser();
  const userIsAdmin = isAdmin(user?.email);

  useEffect(() => {
    const fetchPosts = async () => {
      if (!db) return;

      try {
        const postsRef = collection(db, 'tsecPosts');
        const q = query(
          postsRef,
          where('status', '==', 'active'),
          orderBy('createdAt', 'desc')
        );
        
        const snapshot = await getDocs(q);
        const fetchedPosts = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as TSECPost[];

        setPosts(fetchedPosts);
      } catch (error) {
        console.error('Error fetching TSEC posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [db]);

  if (loading) {
    return (
      <div className="container py-12">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8 max-w-7xl">
      {/* Header */}
      <div className="relative mb-12">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-purple-500/20 to-pink-500/20 blur-3xl -z-10"></div>
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary via-purple-500 to-pink-500 flex items-center justify-center animate-pulse">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold font-headline bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
            TSEC Competitions
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Exclusive hackathons and competitions for{' '}
            <span className="font-semibold text-foreground">Thakur Shyamnarayan Engineering College</span>
          </p>
          
          {userIsAdmin && (
            <div className="flex justify-center gap-4 mt-6">
              <Button asChild variant="default" size="lg">
                <Link href="/admin/create-tsec-post">
                  Create TSEC Post
                </Link>
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Posts Grid */}
      {posts.length === 0 ? (
        <Card className="border-2 border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Sparkles className="w-16 h-16 text-muted-foreground/50 mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Active Competitions</h3>
            <p className="text-muted-foreground text-center max-w-md">
              Check back soon for exciting TSEC-exclusive hackathons and competitions!
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Card key={post.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden border-2 hover:border-primary/50">
              {/* Image */}
              {post.imageUrl && (
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={post.imageUrl} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  {post.isTSECOnly && (
                    <Badge className="absolute top-3 right-3 bg-primary/90 backdrop-blur">
                      TSEC Only
                    </Badge>
                  )}
                </div>
              )}

              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </CardTitle>
                    <Badge variant="secondary" className="mb-2">{post.domain}</Badge>
                  </div>
                </div>
                <CardDescription className="line-clamp-3">
                  {post.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Details */}
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>Deadline: {post.deadline?.toDate?.()?.toLocaleDateString() || 'TBA'}</span>
                  </div>
                  
                  {post.location && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{post.location}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>Team Size: {post.teamSize}</span>
                  </div>

                  {post.prizes && post.prizes.length > 0 && (
                    <div className="flex items-start gap-2 text-muted-foreground">
                      <Trophy className="w-4 h-4 mt-0.5" />
                      <div className="flex-1">
                        <span className="font-semibold text-foreground">Prizes:</span>
                        <ul className="list-disc list-inside">
                          {post.prizes.map((prize, idx) => (
                            <li key={idx} className="text-xs">{prize}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-4">
                  <Button asChild className="flex-1" size="sm">
                    <a href={post.registrationLink} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Register
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <Link href="/teammates">
                      Find Teammates
                    </Link>
                  </Button>
                </div>

                {/* Engagement Stats */}
                <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
                  <span>{post.interestedUserIds?.length || 0} interested</span>
                  <span className="text-primary">{post.organizer}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
