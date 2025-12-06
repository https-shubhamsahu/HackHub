"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { ArrowLeft, Loader2, Upload } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { bulkImportTSECEvents } from '@/app/tsec/actions';

export default function CreateTSECPost() {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    domain: '',
    location: '',
    teamSize: '',
    deadline: '',
    registrationLink: '',
    organizer: '',
    isTSECOnly: true
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSwitchChange = (checked: boolean) => {
    setFormData(prev => ({ ...prev, isTSECOnly: checked }));
  };

  const [jsonInput, setJsonInput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast({
        title: 'Success!',
        description: 'TSEC Post created successfully.',
        variant: 'default'
      });
      router.push('/admin');
    }, 1500);
  };

  const handleBulkImport = async () => {
    if (!jsonInput) return;
    setLoading(true);
    try {
      const result = await bulkImportTSECEvents(jsonInput);
      if (result.success) {
        toast({ title: 'Success', description: result.message });
        setJsonInput('');
        router.push('/tsec');
      } else {
        toast({ title: 'Error', description: result.error, variant: 'destructive' });
      }
    } catch (e) {
      toast({ title: 'Error', description: 'Failed to import', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-8 max-w-3xl">
      <Button asChild variant="ghost" className="mb-6">
        <Link href="/admin">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Link>
      </Button>

      <div className="grid gap-6">
        {/* Bulk Import Section */}
        <Card className="border-yellow-500/20 bg-yellow-950/10">
          <CardHeader>
            <CardTitle className="text-yellow-500 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></div>
              AI Bulk Import (JSON)
            </CardTitle>
            <CardDescription>
              Have a list of events? Paste the JSON array here to create them all at once.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder='[{"title": "Event 1", ...}, {"title": "Event 2", ...}]'
              className="font-mono text-xs h-32 bg-black/50 border-zinc-700"
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
            />
            <Button
              onClick={handleBulkImport}
              disabled={loading || !jsonInput}
              className="w-full bg-yellow-600 hover:bg-yellow-500 text-black font-bold"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Upload className="w-4 h-4 mr-2" />}
              Import JSON Data
            </Button>
          </CardContent>
        </Card>

        {/* Manual Creation Section */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Create TSEC Post</CardTitle>
            <CardDescription>
              Publish a new competition or hackathon for TSEC students.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="e.g. TSEC CodeStorm 2025"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Detailed description of the event..."
                  value={formData.description}
                  onChange={handleChange}
                  required
                  className="min-h-[120px]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="domain">Domain</Label>
                  <Select
                    name="domain"
                    onValueChange={(value) => handleSelectChange('domain', value)}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select domain" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Hackathon">Hackathon</SelectItem>
                      <SelectItem value="Coding Contest">Coding Contest</SelectItem>
                      <SelectItem value="Workshop">Workshop</SelectItem>
                      <SelectItem value="Seminar">Seminar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="organizer">Organizer</Label>
                  <Input
                    id="organizer"
                    name="organizer"
                    placeholder="e.g. TSEC CodeCell"
                    value={formData.organizer}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    name="location"
                    placeholder="e.g. New Building, 5th Floor"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="teamSize">Team Size</Label>
                  <Input
                    id="teamSize"
                    name="teamSize"
                    placeholder="e.g. 2-4 Members"
                    value={formData.teamSize}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="deadline">Deadline</Label>
                  <Input
                    id="deadline"
                    name="deadline"
                    type="date"
                    value={formData.deadline}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="registrationLink">Registration Link</Label>
                  <Input
                    id="registrationLink"
                    name="registrationLink"
                    placeholder="https://..."
                    value={formData.registrationLink}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-0.5">
                  <Label className="text-base">TSEC Exclusive</Label>
                  <p className="text-sm text-muted-foreground">
                    Restrict this event to TSEC students only
                  </p>
                </div>
                <Switch
                  checked={formData.isTSECOnly}
                  onCheckedChange={handleSwitchChange}
                />
              </div>

              <div className="space-y-2">
                <Label>Cover Image</Label>
                <div className="border-2 border-dashed rounded-lg p-8 text-center hover:bg-muted/50 transition-colors cursor-pointer">
                  <div className="flex flex-col items-center gap-2">
                    <Upload className="w-8 h-8 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Click to upload cover image
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => router.back()}>
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  Create Post
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
