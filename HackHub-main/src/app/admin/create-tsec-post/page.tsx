'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { isAdmin } from '@/lib/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';
import { createTSECPost } from '../actions';
import { useToast } from '@/hooks/use-toast';

const DOMAINS = [
  'AI/ML', 'Web Development', 'Mobile Development', 'Blockchain',
  'IoT', 'Cybersecurity', 'Game Development', 'Data Science',
  'Cloud Computing', 'DevOps', 'AR/VR', 'Robotics'
];

export default function CreateTSECPost() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isUserLoading && (!user || !isAdmin(user.email))) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData(e.currentTarget);
      const result = await createTSECPost(formData);

      if (result.success) {
        toast({
          title: 'Success!',
          description: result.message
        });
        router.push('/tsec');
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.message
        });
      }
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message || 'Failed to create post'
      });
    } finally {
      setLoading(false);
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
    <div className="container py-8 max-w-4xl">
      <div className="mb-6">
        <Button asChild variant="ghost">
          <Link href="/admin">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-headline">Create TSEC Post</CardTitle>
          <CardDescription>
            Post a competition or event exclusive to TSEC students
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title">Competition Title *</Label>
              <Input
                id="title"
                name="title"
                placeholder="e.g., TSEC CodeFest 2025"
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Detailed description of the competition..."
                rows={5}
                required
              />
            </div>

            {/* Domain */}
            <div className="space-y-2">
              <Label htmlFor="domain">Domain *</Label>
              <Select name="domain" required>
                <SelectTrigger>
                  <SelectValue placeholder="Select domain" />
                </SelectTrigger>
                <SelectContent>
                  {DOMAINS.map(domain => (
                    <SelectItem key={domain} value={domain}>
                      {domain}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Organizer */}
            <div className="space-y-2">
              <Label htmlFor="organizer">Organizer</Label>
              <Input
                id="organizer"
                name="organizer"
                placeholder="e.g., TSEC ACM Chapter"
                defaultValue="TSEC"
              />
            </div>

            {/* Deadline and Team Size */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="deadline">Deadline *</Label>
                <Input
                  id="deadline"
                  name="deadline"
                  type="datetime-local"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="teamSize">Team Size *</Label>
                <Input
                  id="teamSize"
                  name="teamSize"
                  placeholder="e.g., 2-4 members"
                  required
                />
              </div>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                name="location"
                placeholder="e.g., TSEC Campus, Bandra"
              />
            </div>

            {/* Registration Link */}
            <div className="space-y-2">
              <Label htmlFor="registrationLink">Registration Link *</Label>
              <Input
                id="registrationLink"
                name="registrationLink"
                type="url"
                placeholder="https://..."
                required
              />
            </div>

            {/* Image URL */}
            <div className="space-y-2">
              <Label htmlFor="imageUrl">Event Banner URL</Label>
              <Input
                id="imageUrl"
                name="imageUrl"
                type="url"
                placeholder="https://..."
              />
              <p className="text-xs text-muted-foreground">
                Recommended: 1200x630px image
              </p>
            </div>

            {/* Requirements */}
            <div className="space-y-2">
              <Label htmlFor="requirements">Requirements (comma-separated)</Label>
              <Textarea
                id="requirements"
                name="requirements"
                placeholder="e.g., Laptop, Valid College ID, Prior programming experience"
                rows={3}
              />
            </div>

            {/* Prizes */}
            <div className="space-y-2">
              <Label htmlFor="prizes">Prizes (comma-separated)</Label>
              <Textarea
                id="prizes"
                name="prizes"
                placeholder="e.g., ₹50,000 Prize Pool, Internship Opportunities, Certificates"
                rows={3}
              />
            </div>

            {/* TSEC Only Toggle */}
            <div className="flex items-center space-x-2">
              <Switch id="isTSECOnly" name="isTSECOnly" defaultChecked />
              <Label htmlFor="isTSECOnly">TSEC Students Only</Label>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-4">
              <Button type="submit" disabled={loading} className="flex-1">
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Creating...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Create Post
                  </>
                )}
              </Button>
              <Button type="button" variant="outline" asChild>
                <Link href="/admin">Cancel</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
