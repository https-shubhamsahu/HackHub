"use client";

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { findTeammates } from '@/app/teammates/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { WandSparkles, Loader2 } from 'lucide-react';
import { TeammateCard } from './teammate-card';
import { SKILLS_OPTIONS, INTERESTS_OPTIONS, ROLE_OPTIONS, MOTIVATION_OPTIONS } from '@/lib/data';
import { SimpleMultiSelect } from '@/components/ui/simple-multi-select';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full font-semibold">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Finding Matches...
        </>
      ) : (
        <>
          <WandSparkles className="mr-2 h-4 w-4" />
          Find My Team
        </>
      )}
    </Button>
  );
}

export function TeammateFinder() {
  const initialState = { message: '', suggestions: [] };
  const [state, dispatch] = useActionState(findTeammates, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.message && !state.suggestions?.length) {
      toast({
        variant: "destructive",
        title: "Something went wrong",
        description: state.message,
      })
    }
    if (state?.suggestions && state.suggestions.length > 0) {
        toast({
            title: "Success!",
            description: `We found ${state.suggestions.length} potential teammates for you.`,
        })
    }
  }, [state, toast]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <Card className="lg:col-span-1 bg-background/95">
        <CardContent className="pt-6">
          <form ref={formRef} action={dispatch} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Your Name</Label>
                <Input id="name" name="name" placeholder="e.g. Jane Doe" required />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="college">College</Label>
                  <Input id="college" name="college" placeholder="e.g. MIT" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="branch">Branch</Label>
                  <Input id="branch" name="branch" placeholder="e.g. CS" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="year">Year of Study</Label>
                <Select name="year" required>
                  <SelectTrigger><SelectValue placeholder="Select your year" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1st Year</SelectItem>
                    <SelectItem value="2">2nd Year</SelectItem>
                    <SelectItem value="3">3rd Year</SelectItem>
                    <SelectItem value="4">4th Year</SelectItem>
                    <SelectItem value="5">5th Year</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Skills</Label>
                <SimpleMultiSelect name="skills" options={SKILLS_OPTIONS} placeholder="Select your skills..." />
              </div>
              <div className="space-y-2">
                <Label>Interests</Label>
                <SimpleMultiSelect name="interests" options={INTERESTS_OPTIONS} placeholder="Select your interests..." />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Preferred Role</Label>
                    <Select name="role" required>
                        <SelectTrigger><SelectValue placeholder="Select role" /></SelectTrigger>
                        <SelectContent>
                            {ROLE_OPTIONS.map(role => <SelectItem key={role} value={role} className="capitalize">{role}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label>Motivation</Label>
                    <Select name="motivation" required>
                        <SelectTrigger><SelectValue placeholder="Select motivation" /></SelectTrigger>
                        <SelectContent>
                            {MOTIVATION_OPTIONS.map(m => <SelectItem key={m} value={m} className="capitalize">{m}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
              </div>
              <SubmitButton />
          </form>
        </CardContent>
      </Card>
      
      <div className="lg:col-span-2">
        {state.suggestions && state.suggestions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {state.suggestions.map((suggestion) => (
              <TeammateCard key={suggestion.userId} suggestion={suggestion} />
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full border-2 border-dashed border-border text-center p-8">
            <div className="text-muted-foreground">
              <WandSparkles className="mx-auto h-12 w-12 mb-4 text-primary" />
              <h3 className="font-headline text-xl font-semibold mb-2 text-foreground">Your future teammates await</h3>
              <p>Fill out the form to get AI-powered teammate recommendations.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
