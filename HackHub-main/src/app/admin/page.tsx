'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { isAdmin } from '@/lib/admin';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Shield, RefreshCw, Trash2, CheckCircle, XCircle, Plus, BarChart3 } from 'lucide-react';
import Link from 'next/link';
import { triggerDevfolioScrape, clearDemoData, approveScrapedCompetition, rejectScrapedCompetition } from './actions';
import { useToast } from '@/hooks/use-toast';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { ScrapedCompetition } from '@/lib/types';

export default function AdminDashboard() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [pendingPosts, setPendingPosts] = useState<ScrapedCompetition[]>([]);
  const db = useFirestore();

  useEffect(() => {
    if (!isUserLoading && (!user || !isAdmin(user.email))) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  useEffect(() => {
    fetchPendingPosts();
  }, [db]);

  const fetchPendingPosts = async () => {
    if (!db) return;

    try {
      const scrapedRef = collection(db, 'scrapedCompetitions');
      const q = query(scrapedRef, where('approvalStatus', '==', 'pending'));
      const snapshot = await getDocs(q);

      const posts = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as ScrapedCompetition[];

      setPendingPosts(posts);
    } catch (error) {
      console.error('Error fetching pending posts:', error);
    }
  };

  const handleScrapeDevfolio = async () => {
    setLoading(true);
    try {
      const result = await triggerDevfolioScrape();
      
      toast({
        title: result.success ? 'Success!' : 'Error',
        description: result.message,
        variant: result.success ? 'default' : 'destructive'
      });

      if (result.success) {
        fetchPendingPosts();
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to scrape Devfolio'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClearDemoData = async () => {
    if (!confirm('Are you sure you want to clear all demo data? This cannot be undone.')) {
      return;
    }

    setLoading(true);
    try {
      const result = await clearDemoData();
      
      toast({
        title: result.success ? 'Success!' : 'Error',
        description: result.message,
        variant: result.success ? 'default' : 'destructive'
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to clear demo data'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (postId: string) => {
    try {
      const result = await approveScrapedCompetition(postId);
      
      toast({
        title: result.success ? 'Approved!' : 'Error',
        description: result.message
      });

      if (result.success) {
        fetchPendingPosts();
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to approve post'
      });
    }
  };

  const handleReject = async (postId: string) => {
    const reason = prompt('Reason for rejection (optional):');
    
    try {
      const result = await rejectScrapedCompetition(postId, reason || '');
      
      toast({
        title: result.success ? 'Rejected' : 'Error',
        description: result.message
      });

      if (result.success) {
        fetchPendingPosts();
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to reject post'
      });
    }
  };

  if (isUserLoading) {
    return (
      <div className="container py-12 flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user || !isAdmin(user.email)) {
    return null;
  }

  return (
    <div className="container py-8 max-w-7xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold font-headline">Admin Dashboard</h1>
          </div>
          <p className="text-muted-foreground">
            Welcome back, <span className="font-semibold">{user.displayName}</span>
          </p>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="pending">
            Pending Approval ({pendingPosts.length})
          </TabsTrigger>
          <TabsTrigger value="actions">Actions</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{pendingPosts.length}</div>
                <p className="text-xs text-muted-foreground">Scraped competitions</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button asChild className="w-full" size="sm">
                  <Link href="/admin/create-tsec-post">
                    <Plus className="w-4 h-4 mr-2" />
                    New TSEC Post
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Pending Approval Tab */}
        <TabsContent value="pending" className="space-y-6">
          {pendingPosts.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <CheckCircle className="w-16 h-16 text-muted-foreground/50 mb-4" />
                <h3 className="text-xl font-semibold mb-2">All Clear!</h3>
                <p className="text-muted-foreground">No pending posts to review</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {pendingPosts.map((post) => (
                <Card key={post.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle>{post.title}</CardTitle>
                        <CardDescription className="mt-2">
                          {post.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-semibold">Domain:</span> {post.domain}
                      </div>
                      <div>
                        <span className="font-semibold">Organizer:</span> {post.organizer}
                      </div>
                      <div>
                        <span className="font-semibold">Source:</span>{' '}
                        <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                          Devfolio
                        </a>
                      </div>
                      <div>
                        <span className="font-semibold">Scraped:</span>{' '}
                        {post.scrapedAt?.toDate?.()?.toLocaleDateString() || 'N/A'}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4 border-t">
                      <Button
                        onClick={() => handleApprove(post.id)}
                        className="flex-1"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                      <Button
                        onClick={() => handleReject(post.id)}
                        variant="outline"
                        className="flex-1"
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Actions Tab */}
        <TabsContent value="actions" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Web Scraping</CardTitle>
                <CardDescription>
                  Automatically fetch competitions from Devfolio
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={handleScrapeDevfolio}
                  disabled={loading}
                  className="w-full"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Scraping...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Scrape Devfolio Now
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Demo Data</CardTitle>
                <CardDescription>
                  Remove all demo posts and competitions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={handleClearDemoData}
                  disabled={loading}
                  variant="destructive"
                  className="w-full"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear Demo Data
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Analytics Coming Soon
              </CardTitle>
              <CardDescription>
                User engagement, post performance, and more
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Analytics dashboard will be available in the next update.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
