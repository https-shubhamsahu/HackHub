"use client";

import { useState } from 'react';
import { Shield } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LoadingOverlay } from '@/components/ui/loading-overlay';
import { Competition } from '@/lib/types';
import { approveCompetition } from '@/app/admin/actions';
import { AdminOverview } from '@/components/admin/AdminOverview';
import { PendingApprovals } from '@/components/admin/PendingApprovals';
import { AdminActions } from '@/components/admin/AdminActions';
import { AdminAnalytics } from '@/components/admin/AdminAnalytics';

// Mock Data
const initialPendingPosts: Competition[] = [
  {
    id: '1',
    title: 'HackTheFuture 2025',
    summary: 'A global hackathon for students to build sustainable solutions.',
    domain: 'Sustainability',
    registrationLink: 'https://devfolio.co/hackthefuture',
    deadline: new Date('2025-10-01'),
    teamSize: '2-4',
    location: 'Online'
  },
  {
    id: '2',
    title: 'AI Innovation Challenge',
    summary: 'Build the next generation of AI apps.',
    domain: 'Artificial Intelligence',
    registrationLink: 'https://devfolio.co/ai-challenge',
    deadline: new Date('2025-10-02'),
    teamSize: '1-3',
    location: 'San Francisco, CA'
  }
];

export default function AdminDashboard() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [pendingPosts, setPendingPosts] = useState<Competition[]>(initialPendingPosts);
  const [scrapeUrl, setScrapeUrl] = useState('');

  const handleScrape = async () => {
    if (!scrapeUrl) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please enter a URL to scrape.'
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/scrape?url=${encodeURIComponent(scrapeUrl)}`);
      const result = await response.json();

      if (result.success && result.data) {
        const newCompetitions = result.data.map((comp: Competition) => ({
          ...comp,
          sourceUrl: scrapeUrl,
          scrapedAt: new Date()
        }));

        setPendingPosts(prev => [...newCompetitions, ...prev]);

        toast({
          title: 'Success!',
          description: `Successfully scraped ${newCompetitions.length} competitions.`,
          variant: 'default'
        });
        setScrapeUrl('');
      } else {
        throw new Error(result.error || 'Failed to scrape');
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to scrape competitions.'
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
    setTimeout(() => {
      setLoading(false);
      toast({
        title: 'Success!',
        description: 'All demo data has been cleared.',
        variant: 'default'
      });
      setPendingPosts([]);
    }, 1000);
  };

  const handleApprove = async (postId: string) => {
    const postToApprove = pendingPosts.find(p => p.id === postId);
    if (!postToApprove) return;

    setLoading(true);
    try {
      const result = await approveCompetition(postToApprove);
      if (result.success) {
        toast({
          title: 'Approved!',
          description: 'Competition has been approved and saved to Firestore.'
        });
        setPendingPosts(prev => prev.filter(p => p.id !== postId));
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: `Failed to approve competition: ${error}`
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReject = (postId: string) => {
    const reason = prompt('Reason for rejection (optional):');
    toast({
      title: 'Rejected',
      description: `Competition rejected. Reason: ${reason || 'None provided'}`
    });
    setPendingPosts(prev => prev.filter(p => p.id !== postId));
  };

  return (
    <div className="container py-8 max-w-7xl">
      <LoadingOverlay isLoading={loading} />
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold font-headline">Admin Dashboard</h1>
          </div>
          <p className="text-muted-foreground">
            Welcome back, <span className="font-semibold">Admin</span>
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

        <TabsContent value="overview" className="space-y-6">
          <AdminOverview pendingCount={pendingPosts.length} />
        </TabsContent>

        <TabsContent value="pending" className="space-y-6">
          <PendingApprovals
            posts={pendingPosts}
            onApprove={handleApprove}
            onReject={handleReject}
          />
        </TabsContent>

        <TabsContent value="actions" className="space-y-6">
          <AdminActions
            scrapeUrl={scrapeUrl}
            onScrapeUrlChange={setScrapeUrl}
            onScrape={handleScrape}
            onClearDemoData={handleClearDemoData}
            loading={loading}
          />
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <AdminAnalytics />
        </TabsContent>
      </Tabs>
    </div>
  );
}
