'use client';

import { useState } from 'react';
import { intelligentHackathonSuggestions, HackathonSuggestion } from '@/ai/flows/intelligent-hackathon-suggestions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/firebase/provider';
import { doc, getDoc, getFirestore } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';
import { initializeApp } from 'firebase/app';

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export function AICompetitionList() {
  const { user } = useAuth();
  const [suggestions, setSuggestions] = useState<HackathonSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getRecommendations = async () => {
    if (!user) return;

    setLoading(true);
    setError(null);

    try {
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      const userData = userDoc.data();

      if (!userData) {
        setError('User data not found.');
        setLoading(false);
        return;
      }

      const input = {
        skills: userData.skills || [],
        interests: userData.interests || [],
        experience: userData.experience || 'beginner',
      };

      const result = await intelligentHackathonSuggestions(input);
      setSuggestions(result);
    } catch (err: any) {
      setError(err.message);
    }

    setLoading(false);
  };

  return (
    <div className="mb-12">
      <div className="text-center mb-8">
        <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tighter mb-2">Personalized Recommendations</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Get hackathon suggestions tailored to your profile.</p>
        <Button onClick={getRecommendations} disabled={loading || !user} className="mt-4">
          {loading ? 'Getting Recommendations...' : 'Get Recommendations'}
        </Button>
      </div>

      {error && <p className="text-red-500 text-center">{error}</p>}

      {suggestions.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {suggestions.map((suggestion, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>{suggestion.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{suggestion.description}</p>
                <p className="mt-4 font-bold">Match Score: {suggestion.matchScore.toFixed(2)}</p>
                <a href={suggestion.url} target="_blank" rel="noopener noreferrer">
                  <Button className="mt-4">View Hackathon</Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}